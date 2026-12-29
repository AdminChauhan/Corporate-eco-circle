import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export const runtime = "nodejs";

const DAILY_WORDS_LIMIT = 5000;
const DAILY_PHOTOS_LIMIT = 5;
const COOKIE_NAME = "cec_ai_guest_quota";

type QuotaState = {
  day: string;
  wordsUsed: number;
  photosUsed: number;
};

type RouteBody = {
  mode?: "chat" | "image";
  prompt?: string;
  lang?: "en" | "hinglish";
  privateChat?: boolean;
  trackQuota?: boolean;
  scope?: string;
  fileName?: string;
  fileMime?: string;
  fileBase64?: string;
};

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function cleanEnvValue(val: string | undefined): string {
  return (val || "").trim().replace(/^["']|["']$/g, "");
}

function getSecret(): string {
  return (
    cleanEnvValue(process.env.CEC_AI_COOKIE_SECRET) ||
    cleanEnvValue(process.env.GEMINI_API_KEY) ||
    "cec-ai-dev-secret"
  );
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSecret())
    .update(payloadB64)
    .digest("base64url");
}

function readQuota(req: NextRequest): QuotaState {
  const raw = req.cookies.get(COOKIE_NAME)?.value;
  const today = todayKey();
  if (!raw) return { day: today, wordsUsed: 0, photosUsed: 0 };

  const parts = raw.split(".");
  if (parts.length !== 2) return { day: today, wordsUsed: 0, photosUsed: 0 };
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return { day: today, wordsUsed: 0, photosUsed: 0 };

  const expected = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return { day: today, wordsUsed: 0, photosUsed: 0 };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as Partial<QuotaState>;
    if (parsed.day !== today) return { day: today, wordsUsed: 0, photosUsed: 0 };
    return {
      day: today,
      wordsUsed: Number(parsed.wordsUsed) || 0,
      photosUsed: Number(parsed.photosUsed) || 0,
    };
  } catch {
    return { day: today, wordsUsed: 0, photosUsed: 0 };
  }
}

function writeQuotaCookie(res: NextResponse, state: QuotaState) {
  const payloadB64 = Buffer.from(JSON.stringify(state), "utf8").toString("base64url");
  const sig = signPayload(payloadB64);
  res.cookies.set(COOKIE_NAME, `${payloadB64}.${sig}`, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

async function generateWithGeminiImage(params: {
  apiKey: string;
  prompt: string;
  fileName?: string;
  fileMime?: string;
  fileBase64?: string;
}): Promise<{ imageDataUrl: string | null }> {
  const { apiKey, prompt, fileName, fileMime, fileBase64 } = params;
  const configuredModel = cleanEnvValue(process.env.GEMINI_IMAGE_MODEL);

  const imgPrompt = fileBase64
    ? `${prompt || "Recreate this image cleanly."} (Reference file attached: ${fileName || "image"})`
    : prompt || "Create a clean HRMS logo.";

  const imagenModel =
    configuredModel && configuredModel.startsWith("imagen")
      ? configuredModel
      : "imagen-3.0-generate-002";

  const imagenEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    imagenModel
  )}:predict?key=${encodeURIComponent(apiKey)}`;

  const imgRes = await fetch(imagenEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      instances: [{ prompt: imgPrompt }],
      parameters: { sampleCount: 1 },
    }),
  });

  if (imgRes.ok) {
    const imgJson = (await imgRes.json()) as {
      predictions?: { bytesBase64Encoded?: string; mimeType?: string }[];
    };
    const b64 = imgJson.predictions?.[0]?.bytesBase64Encoded;
    if (b64) {
      const mime = imgJson.predictions?.[0]?.mimeType || "image/png";
      return { imageDataUrl: `data:${mime};base64,${b64}` };
    }
  } else {
    const errText = await imgRes.text().catch(() => "");
    console.warn(
      "CEC AI Imagen fallback:",
      imagenModel,
      imgRes.status,
      errText.slice(0, 200)
    );
  }

  const nativeModels =
    configuredModel && !configuredModel.startsWith("imagen")
      ? [configuredModel, "gemini-2.5-flash-image"]
      : ["gemini-2.5-flash-image"];

  for (const model of nativeModels) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const parts: Record<string, unknown>[] = [{ text: imgPrompt }];
    if (fileBase64 && fileMime) {
      parts.push({
        inlineData: { mimeType: fileMime, data: fileBase64 },
      });
    }

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts }],
        generationConfig: {
          responseModalities: ["IMAGE", "TEXT"],
        },
      }),
    });

    if (!res.ok) continue;

    const json = (await res.json()) as {
      candidates?: {
        content?: {
          parts?: { inlineData?: { mimeType?: string; data?: string } }[];
        };
      }[];
    };

    const inline = json.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)
      ?.inlineData;
    if (inline?.data) {
      const mime = inline.mimeType || "image/png";
      return { imageDataUrl: `data:${mime};base64,${inline.data}` };
    }
  }

  return { imageDataUrl: null };
}

async function callGeminiChatWithFallback(params: {
  apiKey: string;
  parts: Record<string, unknown>[];
}) {
  const primary = cleanEnvValue(process.env.GEMINI_CHAT_MODEL) || "gemini-3.5-flash-lite";
  const models = Array.from(
    new Set([primary, "gemini-2.5-flash", "gemini-2.5-flash-lite"])
  );

  let lastError = "Gemini API error.";
  let lastStatus = 502;

  for (const model of models) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(params.apiKey)}`;

    for (let attempt = 0; attempt < 2; attempt++) {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: params.parts }],
        }),
      });

      const json = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
        candidates?: {
          content?: { parts?: { text?: string }[] };
        }[];
      };

      if (res.ok) {
        const text =
          json.candidates?.[0]?.content?.parts
            ?.map((p) => p.text || "")
            .join("\n")
            .trim() || "No response.";
        return { ok: true as const, text };
      }

      lastStatus = res.status;
      lastError = json?.error?.message || "Gemini API error.";

      const isTransient =
        res.status === 429 ||
        res.status === 503 ||
        /high demand|overloaded|unavailable/i.test(lastError);

      if (!isTransient) {
        return { ok: false as const, status: lastStatus, error: lastError };
      }

      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }

  return { ok: false as const, status: lastStatus, error: lastError };
}

export async function GET(req: NextRequest) {
  const q = readQuota(req);
  return NextResponse.json({
    wordsRemaining: Math.max(0, DAILY_WORDS_LIMIT - q.wordsUsed),
    photosRemaining: Math.max(0, DAILY_PHOTOS_LIMIT - q.photosUsed),
    wordsLimit: DAILY_WORDS_LIMIT,
    photosLimit: DAILY_PHOTOS_LIMIT,
  });
}

export async function POST(req: NextRequest) {
  const quota = readQuota(req);
  const body = (await req.json().catch(() => null)) as RouteBody | null;

  const isPrivateChat = Boolean(body?.privateChat);
  const shouldTrackQuota = Boolean(isPrivateChat && body?.trackQuota);
  const mode: "chat" | "image" =
    isPrivateChat && body?.mode === "image" ? "image" : "chat";
  const lang = body?.lang === "hinglish" ? "hinglish" : "en";
  const prompt = (body?.prompt || "").trim();

  if (!prompt && !(isPrivateChat && body?.fileBase64)) {
    return NextResponse.json({ error: "Prompt or file required." }, { status: 400 });
  }

  const currentWordsRemaining = Math.max(0, DAILY_WORDS_LIMIT - quota.wordsUsed);
  const currentPhotosRemaining = Math.max(0, DAILY_PHOTOS_LIMIT - quota.photosUsed);

  if (shouldTrackQuota) {
    if (mode === "image") {
      if (quota.photosUsed >= DAILY_PHOTOS_LIMIT) {
        return NextResponse.json(
          {
            error:
              lang === "en"
                ? "Daily guest photo limit reached (5 photos/day per device)."
                : "Aaj ki guest photo limit (5 photos/day per device) khatam ho gayi.",
            wordsRemaining: currentWordsRemaining,
            photosRemaining: 0,
          },
          { status: 429 }
        );
      }
    } else {
      const incomingWords = Math.max(1, countWords(prompt));
      if (quota.wordsUsed + incomingWords > DAILY_WORDS_LIMIT) {
        return NextResponse.json(
          {
            error:
              lang === "en"
                ? "Daily guest chat limit reached (5,000 words/day per device)."
                : "Aaj ki guest chat limit (5,000 words/day per device) khatam ho gayi.",
            wordsRemaining: currentWordsRemaining,
            photosRemaining: currentPhotosRemaining,
          },
          { status: 429 }
        );
      }
    }
  }

  const apiKey = cleanEnvValue(process.env.GEMINI_API_KEY);
  if (!apiKey) {
    return NextResponse.json({
      text:
        lang === "en"
          ? "GEMINI_API_KEY is not configured in .env.local yet."
          : ".env.local me GEMINI_API_KEY set nahi hai.",
      imageDataUrl: null,
      imageAvailable: false,
      ...(shouldTrackQuota
        ? {
            wordsRemaining: currentWordsRemaining,
            photosRemaining: currentPhotosRemaining,
          }
        : {}),
    });
  }

  try {
    const langInstruction =
      lang === "hinglish"
        ? "Reply in natural Hinglish. Be concise and helpful."
        : "Reply clearly and concisely in English.";

    const scopeInstruction = !isPrivateChat
      ? " Stay strictly focused on the Corporate Eco Circle website, applications, tools, contact, slides, and navigation. Do not answer personal questions."
      : "";

    const instruction = `${langInstruction}${scopeInstruction}`;

    if (mode === "image") {
      const { imageDataUrl } = await generateWithGeminiImage({
        apiKey,
        prompt,
        fileName: body?.fileName,
        fileMime: body?.fileMime,
        fileBase64: body?.fileBase64,
      });

      if (imageDataUrl) {
        const nextQuota: QuotaState = {
          ...quota,
          photosUsed: quota.photosUsed + 1,
        };
        const res = NextResponse.json({
          text: lang === "en" ? "Image generated." : "Image ready hai.",
          imageDataUrl,
          imageAvailable: true,
          ...(shouldTrackQuota
            ? {
                wordsRemaining: currentWordsRemaining,
                photosRemaining: Math.max(0, DAILY_PHOTOS_LIMIT - nextQuota.photosUsed),
              }
            : {}),
        });
        if (shouldTrackQuota) {
          writeQuotaCookie(res, nextQuota);
        }
        return res;
      }

      return NextResponse.json({
        text:
          lang === "en"
            ? "Image generation is not enabled on this API key yet (your photo quota was not used). Text chat and file analysis still work."
            : "Is API key par abhi image generation enabled nahi hai (aapka photo quota nahi kata). Text chat aur file analysis chal raha hai.",
        imageDataUrl: null,
        imageAvailable: false,
        ...(shouldTrackQuota
          ? {
              wordsRemaining: currentWordsRemaining,
              photosRemaining: currentPhotosRemaining,
            }
          : {}),
      });
    }

    const parts: Record<string, unknown>[] = [
      {
        text: `${instruction}\nUser request: ${prompt || "Analyze the attached file."}`,
      },
    ];

    if (isPrivateChat && body?.fileBase64 && body?.fileMime) {
      parts.push({
        inlineData: {
          mimeType: body.fileMime,
          data: body.fileBase64,
        },
      });
    }

    const aiResult = await callGeminiChatWithFallback({ apiKey, parts });

    if (!aiResult.ok) {
      const isBusy =
        aiResult.status === 429 ||
        aiResult.status === 503 ||
        /high demand|overloaded|unavailable/i.test(aiResult.error);

      return NextResponse.json(
        {
          error: isBusy
            ? lang === "en"
              ? "CEC AI is momentarily busy. Please retry in a few seconds."
              : "CEC AI abhi thoda busy hai, kuch seconds baad dobara bhejo."
            : aiResult.error,
          ...(shouldTrackQuota
            ? {
                wordsRemaining: currentWordsRemaining,
                photosRemaining: currentPhotosRemaining,
              }
            : {}),
        },
        { status: isBusy ? 503 : 502 }
      );
    }

    const outText = aiResult.text;
    const nextQuota: QuotaState = {
      ...quota,
      wordsUsed: quota.wordsUsed + countWords(prompt) + countWords(outText),
    };

    const res = NextResponse.json({
      text: outText,
      imageDataUrl: null,
      imageAvailable: false,
      ...(shouldTrackQuota
        ? {
            wordsRemaining: Math.max(0, DAILY_WORDS_LIMIT - nextQuota.wordsUsed),
            photosRemaining: currentPhotosRemaining,
          }
        : {}),
    });
    if (shouldTrackQuota) {
      writeQuotaCookie(res, nextQuota);
    }
    return res;
  } catch (err) {
    console.error("CEC AI route error:", err);
    return NextResponse.json(
      {
        error: "Failed to reach Gemini API.",
        ...(shouldTrackQuota
          ? {
              wordsRemaining: currentWordsRemaining,
              photosRemaining: currentPhotosRemaining,
            }
          : {}),
      },
      { status: 500 }
    );
  }
}