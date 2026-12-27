"use client";

import React from "react";

export default function CecAiCoreDiagram() {
  return (
    <div className="relative flex w-full items-center justify-center py-6">
      <svg
        viewBox="0 0 400 400"
        className="h-auto w-full max-w-[440px] select-none overflow-visible"
        role="img"
        aria-label="CEC AI Core animated architecture diagram"
      >
        {/* Outer rotating ring (CW) */}
        <g className="cec-ai-ring-cw">
          <circle
            cx="200"
            cy="200"
            r="180"
            fill="none"
            stroke="#C59B27"
            strokeWidth="2.2"
            strokeDasharray="1.5 11"
            strokeLinecap="round"
            opacity="0.9"
          />
          <g transform="translate(200, 20)">
            <rect
              x="-38"
              y="-11"
              width="76"
              height="22"
              rx="11"
              fill="#141414"
              stroke="#C59B27"
              strokeWidth="1.2"
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              fill="#F7F3EB"
              fontSize="8.2"
              fontWeight="800"
              letterSpacing="1.2"
            >
              AI CORE
            </text>
          </g>
          <g transform="translate(355.88, 290)">
            <rect
              x="-46"
              y="-11"
              width="92"
              height="22"
              rx="11"
              fill="#F7F3EB"
              stroke="#141414"
              strokeWidth="1.2"
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              fill="#141414"
              fontSize="8.2"
              fontWeight="800"
              letterSpacing="1.1"
            >
              AUTO SYNC
            </text>
          </g>
          <g transform="translate(44.12, 290)">
            <rect
              x="-42"
              y="-11"
              width="84"
              height="22"
              rx="11"
              fill="#C59B27"
              stroke="#141414"
              strokeWidth="1"
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              fill="#141414"
              fontSize="8.2"
              fontWeight="800"
              letterSpacing="1.1"
            >
              LIVE 24/7
            </text>
          </g>
        </g>

        {/* Middle rotating ring (CCW) */}
        <g className="cec-ai-ring-ccw">
          <circle
            cx="200"
            cy="200"
            r="142"
            fill="none"
            stroke="#141414"
            strokeWidth="1.8"
            strokeDasharray="1 9"
            strokeLinecap="round"
            opacity="0.38"
          />
          <g transform="translate(342, 200)">
            <rect
              x="-40"
              y="-10"
              width="80"
              height="20"
              rx="10"
              fill="#141414"
              stroke="#C59B27"
              strokeWidth="1.1"
            />
            <text
              x="0"
              y="3.2"
              textAnchor="middle"
              fill="#C59B27"
              fontSize="7.8"
              fontWeight="800"
              letterSpacing="1"
            >
              VOICE AI
            </text>
          </g>
          <g transform="translate(58, 200)">
            <rect
              x="-50"
              y="-10"
              width="100"
              height="20"
              rx="10"
              fill="#F7F3EB"
              stroke="#C59B27"
              strokeWidth="1.1"
            />
            <text
              x="0"
              y="3.2"
              textAnchor="middle"
              fill="#141414"
              fontSize="7.8"
              fontWeight="800"
              letterSpacing="0.9"
            >
              SMART RULES
            </text>
          </g>
        </g>

        {/* Inner rotating ring (Fast CW) */}
        <g className="cec-ai-ring-fast">
          <circle
            cx="200"
            cy="200"
            r="104"
            fill="none"
            stroke="#C59B27"
            strokeWidth="2.5"
            strokeDasharray="34 26 8 26"
            strokeLinecap="round"
            opacity="0.85"
          />
          <g transform="translate(304, 200)">
            <rect x="-28" y="-8.5" width="56" height="17" rx="8.5" fill="#141414" />
            <text
              x="0"
              y="2.8"
              textAnchor="middle"
              fill="#F7F3EB"
              fontSize="7"
              fontWeight="800"
              letterSpacing="0.9"
            >
              EN • HI
            </text>
          </g>
          <g transform="translate(96, 200)">
            <rect x="-32" y="-8.5" width="64" height="17" rx="8.5" fill="#C59B27" />
            <text
              x="0"
              y="2.8"
              textAnchor="middle"
              fill="#141414"
              fontSize="7"
              fontWeight="800"
              letterSpacing="0.9"
            >
              OPS HUB
            </text>
          </g>
        </g>

        {/* Center core */}
        <circle
          cx="200"
          cy="200"
          r="58"
          fill="#141414"
          stroke="#C59B27"
          strokeWidth="2"
          className="cec-ai-core-glow"
        />
        <text
          x="200"
          y="196"
          textAnchor="middle"
          fill="#F7F3EB"
          fontSize="20"
          fontWeight="900"
          letterSpacing="3"
        >
          CEC
        </text>
        <text
          x="200"
          y="214"
          textAnchor="middle"
          fill="#C59B27"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="2.2"
        >
          AI ENGINE
        </text>
      </svg>
    </div>
  );
}