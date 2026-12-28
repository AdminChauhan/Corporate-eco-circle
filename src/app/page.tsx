"use client";
import CecAiWidget from "@/components/CecAiWidget";
import HomeHeroChatbot from "@/components/HomeHeroChatbot";






import CecAiCoreDiagram from "@/components/CecAiCoreDiagram";






import CecChatbot from "@/components/CecChatbot";






import { useEffect, useState } from "react";






import {






  X,






  Send,






  CheckCircle2,






  AlertCircle,






  Loader2,






  MessageSquare,






  Share2,






  Globe,






  Briefcase,






  FileText,






  FolderOpen,






  ChevronRight,






  Mail,






  MapPin






} from "lucide-react";
import CecHeroSlide from "@/components/CecHeroSlide";










const WEB3FORMS_KEY = "8e143a58-98d2-4fee-bce8-d7251759d90f";










type Phase = "words" | "cec" | "exit" | "done";






type ActivePage = "home" | "structure" | "feedback" | "case-studies" | "applications" | "tools" | "technology" | "products" | "ai-technology";






type ShapeKind = "circle" | "box";










const FEEDBACK_TARGETS = [






  { id: "REVU", label: "REVU", kind: "Application", status: "65% Complete", icon: MessageSquare },






  { id: "VIRO", label: "VIRO", kind: "Application", status: "Coming Soon", icon: Share2 },






  { id: "NOVRA", label: "NOVRA", kind: "Application", status: "Coming Soon", icon: Globe },






  { id: "HRMS", label: "HRMS", kind: "Tool", status: "Live", icon: Briefcase },






  { id: "Resume Tracker", label: "Resume Tracker", kind: "Tool", status: "Live", icon: FileText },






  { id: "Document Converter", label: "Document Converter", kind: "Tool", status: "Live | 20+ Tools", icon: FolderOpen }






];










interface StructureModule {






  logo?: string;






  id: string;






  name: string;






  type: "Tool" | "Application";






  isLive: boolean;






  status: string;






  tagline: string;






  whatItDoes: string;






  shape: ShapeKind;






  dots: string[];






  icon: typeof MessageSquare;






}










const ORDERED_STRUCTURE: StructureModule[] = [






  {






    id: "hrms",






    name: "HRMS",    logo: "/logos/logo-hrms.png",










    type: "Tool",






    isLive: true,






    status: "LIVE",






    tagline: "Human Resource Management Tool",






    whatItDoes:






      "Leave records, leave applications, holiday creation and management, expense management, document creation and editing, and upcoming HR workforce features.",






    shape: "circle",






    dots: ["Leave", "Holidays", "Expenses", "Documents"],






    icon: Briefcase






  },






  {






    id: "resume-tracker",






    name: "Resume Tracker",    logo: "/logos/logo-resume-tracker.png",










    type: "Tool",






    isLive: true,






    status: "LIVE",






    tagline: "AI Hiring & Selection Tool",






    whatItDoes:






      "Create and post job openings directly, with AI-powered interviews, candidate screening, and automated selection workflows.",






    shape: "box",






    dots: ["Job Post", "AI Interview", "Screening", "Selection"],






    icon: FileText






  },






  {






    id: "document-converter",






    name: "Document Converter",    logo: "/logos/logo-doc-converter.png",










    type: "Tool",






    isLive: true,






    status: "LIVE | 20+ TOOLS",






    tagline: "20+ Smart File Utilities",






    whatItDoes:






      "Convert PDF to Excel, edit PDFs, add signatures and stamps to PDFs, convert PDF to Word and PDF to PPT, turn images into editable files, and more.",






    shape: "circle",






    dots: ["PDF to Excel", "Edit PDF", "Sign", "PDF to Word", "PPT", "OCR"],






    icon: FolderOpen






  },






  {






    id: "revu",






    name: "REVU",    logo: "/logos/logo-revu.png",










    type: "Application",






    isLive: false,






    status: "NOT LIVE | 65%",






    tagline: "Messaging Application",






    whatItDoes:






      "Video calls, audio calls, real-time chatting, groups, communities, security controls, status updates, private chat, spam protection, and more.",






    shape: "box",






    dots: ["Video Call", "Audio", "Groups", "Security", "Status"],






    icon: MessageSquare






  },






  {






    id: "viro",






    name: "VIRO",    logo: "/logos/logo-viro.png",










    type: "Application",






    isLive: false,






    status: "NOT LIVE | SOON",






    tagline: "Social Media Application",






    whatItDoes:






      "Create reels and posts, direct messaging, picture filters, stories, and group chatting designed for creators and teams.",






    shape: "circle",






    dots: ["Reels", "Posts", "Filters", "Stories", "Chat"],






    icon: Share2






  },






  {






    id: "novra",






    name: "NOVRA",    logo: "/logos/logo-novra.png",










    type: "Application",






    isLive: false,






    status: "NOT LIVE | SOON",






    tagline: "Open Discussion & Community Application",






    whatItDoes:






      "Real-time public feeds, long-form threads, topic-based spaces, live audio rooms, verified creator monetization, and community events.",






    shape: "box",






    dots: ["Threads", "Spaces", "Live Audio", "Events"],






    icon: Globe






  }






];










const QUICK_LINKS: { label: string; target: ActivePage }[] = [






  { label: "HOME", target: "home" },






  { label: "Products", target: "products" },






  { label: "Technology", target: "technology" },






  { label: "Case Studies", target: "case-studies" },






  { label: "AI Technology", target: "ai-technology" },






  { label: "Applications", target: "applications" },






  { label: "Tools", target: "tools" }






];










const MORE_ITEMS: { label: string; target: ActivePage }[] = [






  { label: "Products", target: "products" },






  { label: "Technology", target: "technology" },






  { label: "Case Studies", target: "case-studies" },






  { label: "AI Technology", target: "ai-technology" },






  { label: "Applications", target: "applications" },






  { label: "Tools", target: "tools" }






];










const CASE_STUDIES = [






  {






    id: "cs-resume-tracker",






    tool: "Resume Tracker",






    category: "Enterprise HR & Recruitment Operations",






    title: "Streamlining High-Volume Hiring with AI Interviews & Screening",






    challenge:






      "Manual resume sorting, repetitive phone screenings, and tracking candidate stages across spreadsheets slowed down hiring and caused delays in shortlisting.",






    solution:






      "Deployed Resume Tracker with shareable job application links, automated rule-based screening, and timed AI voice interviews to evaluate candidates consistently.",






    outcome:






      "Faster shortlisting cycle, standardized candidate evaluation, and significant reduction in manual HR screening hours.",






    modules: ["Resume Tracker", "AI Interview", "Screening", "Selection"]






  },






  {






    id: "cs-hrms",






    tool: "HRMS",






    category: "Corporate Operations & People Management",






    title: "Centralizing Workforce Operations, Leave & Expenses in One Portal",






    challenge:






      "Employee leave requests, holiday calendars, expense claims, and appreciation records were scattered across emails and manual files, making tracking difficult.",






    solution:






      "Implemented HRMS to unify leave management, holiday creation, expense tracking, document creation and editing, and reporting inside one structured workspace.",






    outcome:






      "Cleaner approval workflows, transparent leave and expense records, and easier monthly reporting for management.",






    modules: ["HRMS", "Leave", "Holidays", "Expenses", "Reports"]






  },






  {






    id: "cs-document-converter",






    tool: "Document Converter",






    category: "Business Admin & Documentation Teams",






    title: "Simplifying Daily Document Workflows with 20+ In-House Utilities",






    challenge:






      "Teams relied on multiple external tools to convert PDFs to Word, Excel, or PPT, add digital signatures and stamps, and edit documents, creating security and workflow friction.",






    solution:






      "Consolidated 20+ smart utilities into Document Converter, enabling quick PDF conversions, editing, signing and stamping, and OCR-based image-to-editable workflows.",






    outcome:






      "Faster document turnaround, reduced dependency on third-party tools, and a single secure place for daily file tasks.",






    modules: ["Document Converter", "PDF to Excel", "Edit PDF", "Sign", "OCR"]






  }






];














const TECHNOLOGY_PILLARS = [






  {






    id: "web-engine",






    tag: "Frontend Architecture",






    title: "Modern Web Interface",






    summary:






      "Modular web applications engineered for fast routing, responsive layouts, and clean separation between tools and applications.",






    highlights: ["Desktop & Mobile Ready", "Isolated Module Views", "Low-Latency UI"]






  },






  {






    id: "automation",






    tag: "Operations Layer",






    title: "Workflow Automation",






    summary:






      "Structured approvals, status tracking, and repeatable operational stages designed to minimize manual handoffs.",






    highlights: ["State-Driven Flows", "Audit-Friendly Records", "Team Visibility"]






  },






  {






    id: "documents",






    tag: "File Intelligence",






    title: "Document & File Processing",






    summary:






      "Multi-format conversion, layout editing, annotations, and text extraction consolidated into one workspace.",






    highlights: ["Format Conversion", "Editing & Stamping", "Text Extraction"]






  },






  {






    id: "hiring-ai",






    tag: "Talent Workflows",






    title: "Assisted Hiring & Screening",






    summary:






      "Standardized candidate evaluation, structured interview stages, and consistent shortlisting workflows.",






    highlights: ["Structured Screening", "Timed Evaluations", "Consistent Review"]






  },






  {






    id: "privacy-controls",






    tag: "Governance",






    title: "Access & Privacy Controls",






    summary:






      "Least-privilege permissions, encrypted transport, input validation, and minimal public metadata exposure.",






    highlights: ["Role-Scoped Access", "Encrypted Transport", "Minimal Exposure"]






  },






  {






    id: "cloud-delivery",






    tag: "Reliability",






    title: "Cloud Delivery",






    summary:






      "Continuous releases, high availability, and independent module updates without disrupting active teams.",






    highlights: ["Zero-Friction Rollouts", "High Availability", "Scalable Routing"]






  }






];










const AI_PILLARS = [






  {






    id: "ai-core",






    tag: "System Core • Neural Processing",






    title: "Autonomous Assistive AI Engine",






    description:






      "Structured assistance layers supporting parsing, indexing, and operational consistency across CEC modules without exposing internal models or evaluation weights.",






    points: ["Modular Task Assistance", "Predictable Output Formatting", "Isolated Execution Boundaries"],






    img: "/images/ai-core.png"






  },






  {






    id: "ai-screening",






    tag: "Talent Acquisition • Resume Tracker",






    title: "Screening & Shortlisting Engine",






    description:






      "Aligns incoming applications against structured role criteria so hiring leads spend less time on manual sorting before human review.",






    points: ["Rubric-Aligned Filtering", "Faster Shortlist Queue", "Consistent Review Stages"],






    img: "/images/ai-screening.png"






  },






  {






    id: "ai-voice",






    tag: "Candidate Experience • Voice Assessment",






    title: "Guided Voice Interview Flow",






    description:






      "Runs timed structured prompts with clear summaries and transcripts so interviewers can compare responses fairly.",






    points: ["Timed Prompt Flow", "Structured Summaries", "Auditable Review Notes"],






    img: "/images/ai-voice.png"






  },






  {






    id: "ai-ocr",






    tag: "File Intelligence • Document Converter",






    title: "Document Processing & OCR",






    description:






      "Turns multi-format files, tables, and scanned documents into clean, searchable outputs ready for administrative handoffs.",






    points: ["Layout-Aware Extraction", "Table & Format Conversion", "Ready-to-File Outputs"],






    img: "/images/ai-ocr.png"






  },






  {






    id: "ai-triage",






    tag: "Operations & HR • Ticket Management",






    title: "Smart Workflow Routing & Triage",






    description:






      "Categorizes requests, approvals, and feedback queues by workflow state so nothing stalls in a shared inbox.",






    points: ["State-Driven Routing", "Clear Ownership", "Reduced Approval Lag"],






    img: "/images/ai-triage.png"






  }






];






function BrandLogo({






  logo,






  name,






  fallback: FallbackIcon,






}: {






  logo?: string;






  name: string;






  fallback: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;






}) {






  if (!logo) {






    return <FallbackIcon className="w-5 h-5 shrink-0" style={{ color: "#C59B27" }} />;






  }






  return (






    <span className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-white border border-[#141414]/15 p-2 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">






      <img






        src={logo}






        alt={name}






        className="w-full h-full object-contain"






        onError={(e) => {






          e.currentTarget.style.display = "none";






        }}






      />






    </span>






  );






}






const WHY_CEC_CARDS = [






  {






    index: "01",






    tag: "Unified Stack",






    title: "Stop Paying for 6 Disconnected Tools",






    body: "HRMS, Resume Tracker, and Document Converter live under one roof—eliminating tab-switching, duplicate seats, and broken handoffs."






  },






  {






    index: "02",






    tag: "Real Workflows",






    title: "Hiring Built for Ground Reality",






    body: "Rule-based screening, 60-second English & Hindi voice AI interviews, and candidate appeal flows work together out of the box."






  },






  {






    index: "03",






    tag: "Future Orbit",






    title: "From Tools to Social & Community",






    body: "As REVU, VIRO, and NOVRA roll out, your ecosystem scales from internal operations to messaging and community without starting over."






  },






  {






    index: "04",






    tag: "Clean Governance",






    title: "Admin Clarity Without Enterprise Bloat",






    body: "Smart Admin & Admin controls, structured reporting, and direct product feedback keep teams fast and accountable."






  }






];






const SECOND_PAGE_CARDS = [






  {






    corner: "AI First",






    title: "Intelligent Automation",






    description: "Structured AI workflows built into screening, routing, and document operations with human review."






  },






  {






    corner: "Privacy",






    title: "Isolated Data Boundaries",






    description: "Strict access controls and tenant separation so organizational records stay protected."






  },






  {






    corner: "Innovation",






    title: "Connected Product Suite",






    description: "Unified tools and applications engineered for rapid iteration without fragmented silos."






  },






  {






    corner: "Future Structure",






    title: "Scalable Architecture",






    description: "Modular foundations designed to expand across teams, regions, and upcoming releases."






  }






];






const CIRCLE_PATH_D = "M 250,56 A 134,134 0 1,1 249.9,56 Z";






const BOX_PATH_D =






  "M 64,62 L 436,62 Q 464,62 464,90 L 464,290 Q 464,318 436,318 L 64,318 Q 36,318 36,290 L 36,90 Q 36,62 64,62 Z";










export default function Home() {






  const [step, setStep] = useState(1);






  const [phase, setPhase] = useState<Phase>("words");






  const [showReflection, setShowReflection] = useState(false);










  const [activePage, setActivePage] = useState<ActivePage>("home");






  const [moreOpen, setMoreOpen] = useState(false);






  const [pageReflection, setPageReflection] = useState(false);










  const [liftedDot, setLiftedDot] = useState<Record<string, number | null>>({});






  const [activeOrbitId, setActiveOrbitId] = useState<string>("hrms");










  const [selectedType, setSelectedType] = useState("");






  const [isSubmitting, setIsSubmitting] = useState(false);






  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");






  const [statusMessage, setStatusMessage] = useState("");










  const [contactSubmitting, setContactSubmitting] = useState(false);






  const [contactStatus, setContactStatus] = useState<"idle" | "success" | "error">("idle");






  const [contactMessage, setContactMessage] = useState("");










  useEffect(() => {






    const t1 = setTimeout(() => setStep(2), 650);






    const t2 = setTimeout(() => setStep(3), 1300);






    const tCec = setTimeout(() => setPhase("cec"), 2000);






    const tExit = setTimeout(() => setPhase("exit"), 2650);






    const tDone = setTimeout(() => {






      setPhase("done");






      setShowReflection(true);






    }, 3000);










    return () => {






      clearTimeout(t1);






      clearTimeout(t2);






      clearTimeout(tCec);






      clearTimeout(tExit);






      clearTimeout(tDone);






    };






  }, []);










  const toggleDotLift = (moduleId: string, dotIdx: number, e: React.MouseEvent) => {






    e.stopPropagation();






    setActiveOrbitId(moduleId);






    setLiftedDot((prev) => ({






      ...prev,






      [moduleId]: prev[moduleId] === dotIdx ? null : dotIdx






    }));






  };










  const openPage = (target: ActivePage) => {






    setActivePage(target);






    setMoreOpen(false);






    setPageReflection(false);






    if (target === "feedback") {






      setFormStatus("idle");






    }






    window.scrollTo({ top: 0, behavior: "smooth" });






    setTimeout(() => setPageReflection(true), 40);






  };










  const handleFeedbackSubmit = async (e: React.FormEvent<HTMLFormElement>) => {






    e.preventDefault();






    if (!selectedType) return;










    setIsSubmitting(true);






    setFormStatus("idle");










    const formData = new FormData(e.currentTarget);






    formData.append("access_key", WEB3FORMS_KEY);






    formData.append("module", selectedType);










    try {






      const response = await fetch("https://api.web3forms.com/submit", {






        method: "POST",






        body: formData






      });






      const data = await response.json();






      if (data.success) {






        setFormStatus("success");






        setStatusMessage(`Your feedback for ${selectedType} has been submitted.`);






        (e.target as HTMLFormElement).reset();






        setSelectedType("");






      } else {






        setFormStatus("error");






        setStatusMessage("Submission failed. Please try again.");






      }






    } catch {






      setFormStatus("error");






      setStatusMessage("Network error. Please check your connection.");






    } finally {






      setIsSubmitting(false);






    }






  };










  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {






    e.preventDefault();






    setContactSubmitting(true);






    setContactStatus("idle");










    const formData = new FormData(e.currentTarget);






    formData.append("access_key", WEB3FORMS_KEY);






    formData.append("subject", "Contact Us - Corporate Eco Circle");










    try {






      const response = await fetch("https://api.web3forms.com/submit", {






        method: "POST",






        body: formData






      });






      const data = await response.json();






      if (data.success) {






        setContactStatus("success");






        setContactMessage("Your message has been sent to Corporate Eco Circle.");






        (e.target as HTMLFormElement).reset();






      } else {






        setContactStatus("error");






        setContactMessage("Submission failed. Please try again.");






      }






    } catch {






      setContactStatus("error");






      setContactMessage("Network error. Please check your connection.");






    } finally {






      setContactSubmitting(false);






    }






  };










  if (phase !== "done") {






    return (






      <main






        style={{ backgroundColor: "#141414", color: "#F4F4F2" }}






        className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-6 overflow-hidden transition-all duration-500 ${






          phase === "exit" ? "opacity-0 scale-105" : "opacity-100 scale-100"






        }`}






      >






        <div className="relative flex flex-col items-center justify-center min-h-[220px] min-w-[260px]">






          <div






            className={`flex flex-col items-center gap-3 text-center transition-all duration-500 ${






              phase === "words"






                ? "opacity-100 scale-100"






                : "opacity-0 scale-50 pointer-events-none"






            }`}






          >






            <span






              style={{ color: "#F4F4F2" }}






              className={`text-4xl sm:text-7xl font-black uppercase tracking-[0.22em] transition-all duration-500 ${






                step >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"






              }`}






            >






              CORPORATE






            </span>










            <span






              style={{ color: "#D4AF37" }}






              className={`text-2xl sm:text-4xl font-bold uppercase tracking-[0.4em] transition-all duration-500 ${






                step >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"






              }`}






            >






              ECO






            </span>










            <span






              style={{ color: "#F4F4F2" }}






              className={`text-2xl sm:text-4xl font-bold uppercase tracking-[0.4em] transition-all duration-500 ${






                step >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"






              }`}






            >






              CIRCLE






            </span>






          </div>










          <div






            style={{ borderColor: "#D4AF37", backgroundColor: "#141414" }}






            className={`absolute inset-0 m-auto w-36 h-36 sm:w-44 sm:h-44 border-2 flex items-center justify-center transition-all duration-500 ${






              phase === "cec"






                ? "opacity-100 scale-100"






                : phase === "exit"






                ? "opacity-0 scale-125"






                : "opacity-0 scale-50 pointer-events-none"






            }`}






          >






            <span






              style={{ color: "#D4AF37" }}






              className="text-4xl sm:text-5xl font-black tracking-[0.28em] pl-[0.28em]"






            >






              CEC






            </span>






          </div>






        </div>










        <button






          type="button"






          onClick={() => {






            setPhase("done");






            setShowReflection(true);






          }}






          style={{ color: "#F4F4F2" }}






          className="mt-10 text-xs uppercase tracking-[0.25em] opacity-70 hover:opacity-100 transition-opacity"






        >






          Skip






        </button>






      </main>






    );






  }










  const isFeedback = activePage === "feedback";






  const isStructure = activePage === "structure";






  const isCaseStudies = activePage === "case-studies";






  const isApplications = activePage === "applications";






  const isTools = activePage === "tools";






  const isTechnology = activePage === "technology";






  const isProducts = activePage === "products";






  const isAiTechnology = activePage === "ai-technology";






  const isSubPage = isStructure || isFeedback || isCaseStudies || isApplications || isTools || isTechnology || isProducts || isAiTechnology;










  const toolsList = ORDERED_STRUCTURE.filter((m) => m.type === "Tool");






  const appsList = ORDERED_STRUCTURE.filter((m) => m.type === "Application");






  const focusedModule =






    ORDERED_STRUCTURE.find((m) => m.id === activeOrbitId) || ORDERED_STRUCTURE[0];










  const renderInteractiveStage = (item: StructureModule) => {






    const activeDotIdx = liftedDot[item.id];






    const isCircle = item.shape === "circle";






    const pathId = `path-${item.id}`;






    const durationSec = isCircle ? 18 : 22;






    const total = item.dots.length;






    const isDocumentConverter = item.id === "document-converter";






    const labelLines = isDocumentConverter ? ["DOCUMENT", "CONVERTER"] : [item.name];










    return (






      <div






        onClick={() => setActiveOrbitId(item.id)}






        className="ai-pulse relative min-h-[380px] p-5 border border-[#C59B27]/40 bg-[#141414] text-[#F4F4F2] overflow-hidden flex items-center justify-center cursor-pointer"






      >






        <svg viewBox="0 0 500 380" className="w-full max-w-[540px] h-[360px]">






          <defs>






            <path id={pathId} d={isCircle ? CIRCLE_PATH_D : BOX_PATH_D} />






          </defs>










          <use






            href={`#${pathId}`}






            fill="none"






            stroke="rgba(212, 175, 55, 0.55)"






            strokeWidth="1.6"






            strokeDasharray="7 7"






          />










          {isCircle ? (






            <g>






              <circle






                cx="250"






                cy="190"






                r="76"






                fill="rgba(212, 175, 55, 0.1)"






                stroke="#D4AF37"






                strokeWidth="2"






              />






              {labelLines.length === 2 ? (






                <>






                  <text






                    x="250"






                    y="175"






                    textAnchor="middle"






                    fill="#D4AF37"






                    fontSize="11.5"






                    fontWeight="900"






                    letterSpacing="1.8"






                  >






                    {labelLines[0]}






                  </text>






                  <text






                    x="250"






                    y="192"






                    textAnchor="middle"






                    fill="#D4AF37"






                    fontSize="11.5"






                    fontWeight="900"






                    letterSpacing="1.8"






                  >






                    {labelLines[1]}






                  </text>






                  <text






                    x="250"






                    y="213"






                    textAnchor="middle"






                    fill="rgba(255,255,255,0.78)"






                    fontSize="9"






                    letterSpacing="1.6"






                  >






                    {item.isLive ? "LIVE" : "COMING SOON"}






                  </text>






                </>






              ) : (






                <>






                  <text






                    x="250"






                    y="184"






                    textAnchor="middle"






                    fill="#D4AF37"






                    fontSize="14"






                    fontWeight="900"






                    letterSpacing="2.4"






                  >






                    {item.name}






                  </text>






                  <text






                    x="250"






                    y="205"






                    textAnchor="middle"






                    fill="rgba(255,255,255,0.78)"






                    fontSize="9.5"






                    letterSpacing="1.6"






                  >






                    {item.isLive ? "LIVE" : "COMING SOON"}






                  </text>






                </>






              )}






            </g>






          ) : (






            <g>






              <rect






                x="110"






                y="142"






                width="280"






                height="96"






                rx="14"






                fill="rgba(212, 175, 55, 0.1)"






                stroke="#D4AF37"






                strokeWidth="2"






              />






              <text






                x="250"






                y="182"






                textAnchor="middle"






                fill="#D4AF37"






                fontSize="15"






                fontWeight="900"






                letterSpacing="2.6"






              >






                {item.name}






              </text>






              <text






                x="250"






                y="206"






                textAnchor="middle"






                fill="rgba(255,255,255,0.78)"






                fontSize="10"






                letterSpacing="1.8"






              >






                {item.isLive ? "LIVE" : "COMING SOON"}






              </text>






            </g>






          )}










          {item.dots.map((label, dIdx) => {






            const isUp = activeDotIdx === dIdx;






            const offsetSec = -(durationSec / total) * dIdx;






            const boxWidth = Math.max(76, label.length * 7.6 + 24);










            return (






              <g






                key={label}






                onClick={(e) => toggleDotLift(item.id, dIdx, e)}






                style={{






                  transform: isUp ? "translateY(-12px)" : "translateY(0px)",






                  transition: "transform 0.25s ease"






                }}






              >






                <animateMotion






                  dur={`${durationSec}s`}






                  begin={`${offsetSec}s`}






                  repeatCount="indefinite"






                  rotate="0"






                >






                  <mpath href={`#${pathId}`} />






                </animateMotion>










                <rect






                  x={-boxWidth / 2}






                  y={-15}






                  width={boxWidth}






                  height={30}






                  rx={15}






                  fill={isUp ? "#D4AF37" : "#1C1C1F"}






                  stroke={isUp ? "#F2D272" : "rgba(212,175,55,0.75)"}






                  strokeWidth="1.3"






                />






                <text






                  x="0"






                  y="3.5"






                  textAnchor="middle"






                  fill={isUp ? "#141414" : "#FFFFFF"}






                  fontSize="9.5"






                  fontWeight="700"






                  letterSpacing="0.7"






                >






                  {label}






                </text>






              </g>






            );






          })}






        </svg>






      </div>






    );






  };










  return (






    <main






      style={{






        backgroundColor: isFeedback ? "#FFFFFF" : "#F4F4F2",






        color: "#141414"






      }}






      className="min-h-screen flex flex-col justify-between selection:bg-[#141414] selection:text-[#D4AF37] overflow-x-hidden"






    >






      <style jsx>{`






        @keyframes reflectionSweep {






          0% {






            transform: translateX(-140%) skewX(-22deg);






            opacity: 0;






          }






          25% {






            opacity: 0.55;






          }






          100% {






            transform: translateX(280%) skewX(-22deg);






            opacity: 0;






          }






        }






        @keyframes thoughtExpand {






          0% {






            opacity: 0;






            transform: translateY(-10px);






          }






          100% {






            opacity: 1;






            transform: translateY(0);






          }






        }






        @keyframes galaxyDrift {






          0% {






            transform: rotate(0deg) scale(1);






          }






          50% {






            transform: rotate(180deg) scale(1.04);






          }






          100% {






            transform: rotate(360deg) scale(1);






          }






        }






        @keyframes aiPulse {






          0%,






          100% {






            box-shadow: 0 0 0 0 rgba(197, 155, 39, 0.28);






          }






          50% {






            box-shadow: 0 0 24px 4px rgba(197, 155, 39, 0.18);






          }






        }






        @keyframes colorShift {






          0% {






            background: linear-gradient(135deg, #141414 0%, #2a220c 55%, #c59b27 100%);






          }






          50% {






            background: linear-gradient(135deg, #1d1a12 0%, #8e6d16 55%, #141414 100%);






          }






          100% {






            background: linear-gradient(135deg, #141414 0%, #2a220c 55%, #c59b27 100%);






          }






        }






        .reflection-bar {






          animation: reflectionSweep 1.15s ease-out forwards;






        }






        .thought-expand {






          animation: thoughtExpand 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards;






        }






        .galaxy-ring {






          animation: galaxyDrift 28s linear infinite;






        }






        .ai-pulse {






          animation: aiPulse 2.8s ease-in-out infinite;






        }






        .color-shift-card {






          animation: colorShift 7s ease-in-out infinite;






        }






      `}</style>










      {/* SHARED TOP HEADER */}






      <header






        style={{






          backgroundColor: isFeedback ? "#FFFFFF" : "#F4F4F2",






          borderColor: "rgba(20,20,20,0.15)"






        }}






        className="sticky top-0 z-50 px-6 sm:px-10 py-5 border-b"






      >






        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">






          <button






            type="button"






            onClick={() => openPage("home")}






            style={{ color: "#141414" }}






            className="text-lg sm:text-2xl font-black tracking-tight text-left"






          >






            Corporate <span style={{ color: "#C59B27" }}>Eco</span> Circle






          </button>










          <div className="flex items-center gap-6 text-xs font-semibold uppercase tracking-[0.22em]">






            {isSubPage ? (






              <button






                type="button"






                onClick={() => openPage("home")}






                className="inline-flex items-center gap-1.5 text-[#C59B27] hover:opacity-75 transition-opacity"






              >






                Close <X className="w-4 h-4" />






              </button>






            ) : (






              <>






                <button






                  type="button"






                  onClick={() => setMoreOpen((prev) => !prev)}






                  className={`transition-colors ${






                    moreOpen ? "text-[#C59B27]" : "hover:text-[#C59B27]"






                  }`}






                >






                  More






                </button>






                <button






                  type="button"






                  onClick={() => openPage("structure")}






                  className="hover:text-[#C59B27] transition-colors"






                >






                  Structure






                </button>






                <button






                  type="button"






                  onClick={() => openPage("feedback")}






                  className="hover:text-[#C59B27] transition-colors"






                >






                  Feedback






                </button>






              </>






            )}






          </div>






        </div>






      </header>










      {/* TOP-TO-BOTTOM MORE SLIDE PANEL */}






      {moreOpen && !isSubPage && (






        <div






          style={{






            backgroundColor: "#F4F4F2",






            borderColor: "rgba(20, 20, 20, 0.14)"






          }}






          className="thought-expand sticky top-[73px] z-40 w-full border-b px-6 sm:px-10 py-5"






        >






          <div className="max-w-7xl mx-auto">






            <div className="w-full p-5 sm:p-6 border border-[#C59B27]/45 bg-[#141414] text-[#F4F4F2] shadow-xl">






              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">






                {MORE_ITEMS.map((item) => (






                  <button






                    key={item.label}






                    type="button"






                    onClick={() => openPage(item.target)}






                    className="text-left px-4 py-3 border border-white/15 bg-white/5 hover:border-[#C59B27] hover:bg-[#C59B27]/15 text-xs font-bold uppercase tracking-[0.18em] text-[#F4F4F2] transition-all"






                  >






                    {item.label}






                  </button>






                ))}






              </div>






            </div>






          </div>






        </div>






      )}










      {/* PAGE 1: HOME + 3 ADDITIONAL SECTIONS */}






      {activePage === "home" && (






        <div className="flex-1 w-full">






<section className="w-full min-h-screen relative overflow-hidden">
  <CecHeroSlide />
</section>














                  {/* 2ND PAGE SECTION: AI ARCHITECTURE & 4 CORNER-TAGGED CARDS */}






        <section






          id="second-ai-page"






          className="relative w-full min-h-[85vh] bg-[#141414] text-[#F4F4F2] px-6 sm:px-10 py-16 border-t border-[#C59B27]/25 flex items-center mt-0"






        >






          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">






            <div className="lg:col-span-5">






              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#C59B27]/35 bg-[#1C1C1C] shadow-2xl">
                <img src="/images/2nd-ai.jpg" alt="CEC AI Core Architecture" className="h-full w-full object-cover object-center" />






                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/75 via-transparent to-transparent" />






              </div>






            </div>










            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">






              {SECOND_PAGE_CARDS.map((card) => (






                <div






                  key={card.corner}






                  className="relative rounded-2xl bg-[#1B1B1B] border border-white/12 hover:border-[#C59B27]/60 p-6 pt-11 transition-colors"






                >






                  <span






                    className="absolute top-3.5 left-3.5 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] rounded-md text-[#141414]"






                    style={{ backgroundColor: "#C59B27" }}






                  >






                    {card.corner}






                  </span>






                  <h3 className="text-xl font-black text-[#F4F4F2]">{card.title}</h3>






                  <p className="text-sm text-[#F4F4F2]/75 mt-2 leading-relaxed">{card.description}</p>






                </div>






              ))}






            </div>






          </div>






        </section>






        {/* WHY CEC SLIDE */}
{/* 3RD SLIDE: ABOUT CORPORATE ECO CIRCLE (WHITE-CREAM THEME) */}
      {!isSubPage && <HomeHeroChatbot />}
<section






          id="about-cec-page"






          className="relative w-full bg-[#F7F3EB] text-[#141414] px-6 sm:px-10 py-20 border-t border-[#141414]/10"






        >






          <div className="max-w-7xl mx-auto">






            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">






              {/* Left Intro & Mission */}






              <div className="lg:col-span-5">






                <span






                  className="inline-block px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] rounded-md text-[#141414]"






                  style={{ backgroundColor: "#C59B27" }}






                >






                  About CEC






                </span>






                <h2 className="text-3xl sm:text-5xl font-black tracking-tight mt-4 text-[#141414] leading-tight">






                  One Connected Circle for Work &amp; Apps






                </h2>






                <p className="text-sm sm:text-base text-[#141414]/75 mt-5 leading-relaxed">






                  Corporate Eco Circle (CEC) is a unified digital ecosystem designed to replace fragmented workplace tools and disconnected apps with one connected circle.






                </p>






                <p className="text-sm sm:text-base text-[#141414]/75 mt-4 leading-relaxed">






                  Our mission is simple: bring essential HR operations, structured AI workflows, everyday document utilities, and upcoming social applications under a single roof—without unnecessary enterprise bloat.






                </p>










                <div className="flex flex-wrap gap-2 mt-7">






                  {["AI First", "Privacy", "Innovation", "Future Structure"].map((pillar) => (






                    <span






                      key={pillar}






                      className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] rounded-md bg-white border border-[#141414]/15 text-[#141414]"






                    >






                      {pillar}






                    </span>






                  ))}






                </div>






              </div>










              {/* Right Ecosystem Snapshot */}






              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">






                <div className="rounded-2xl bg-white border border-[#141414]/12 p-6 shadow-xs">






                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-700">






                    Live &amp; Active Tools






                  </span>






                  <h3 className="text-xl font-black text-[#141414] mt-2">






                    Enterprise Suite






                  </h3>






                  <ul className="mt-4 space-y-3 text-sm text-[#141414]/80">






                    <li>






                      <strong className="text-[#141414]">HRMS:</strong> Leave, expense, appreciation, and report management.






                    </li>






                    <li>






                      <strong className="text-[#141414]">Resume Tracker:</strong> Shareable links, automated screening, 60s English &amp; Hindi voice AI interviews, and appeal flows.






                    </li>






                    <li>






                      <strong className="text-[#141414]">Document Converter:</strong> 20+ smart file conversion utilities in one workspace.






                    </li>






                  </ul>






                </div>










                <div className="rounded-2xl bg-white border border-[#141414]/12 p-6 shadow-xs">






                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-700">






                    Upcoming Applications






                  </span>






                  <h3 className="text-xl font-black text-[#141414] mt-2">






                    Next in Orbit






                  </h3>






                  <ul className="mt-4 space-y-3 text-sm text-[#141414]/80">






                    <li>






                      <strong className="text-[#141414]">REVU:</strong> Messaging built for speed and clarity.






                    </li>






                    <li>






                      <strong className="text-[#141414]">VIRO:</strong> Social media experience designed for meaningful feeds.






                    </li>






                    <li>






                      <strong className="text-[#141414]">NOVRA:</strong> Community and social networking platform.






                    </li>






                  </ul>






                </div>






              </div>






            </div>






          </div>






        </section>










        <section






          id="why-cec-page"






          className="relative w-full bg-[#141414] text-[#F4F4F2] px-6 sm:px-10 py-20 border-t border-[#C59B27]/25"






        >






          <div className="max-w-7xl mx-auto">






            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">






              <div>






                <span className="inline-block px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] rounded-md bg-[#C59B27] text-[#141414]">






                  Why CEC






                </span>






                <h2 className="text-3xl sm:text-5xl font-black tracking-tight mt-4">






                  Why Teams Switch to Corporate Eco Circle






                </h2>






              </div>






              <p className="text-sm sm:text-base text-[#F4F4F2]/75 max-w-xl leading-relaxed">






                Market tools solve isolated checkboxes. CEC connects HR operations, AI screening, document utilities, and upcoming apps into one operating circle.






              </p>






            </div>










            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">






              {WHY_CEC_CARDS.map((item) => (






                <div






                  key={item.index}






                  className="rounded-2xl bg-[#1B1B1B] border border-white/12 hover:border-[#C59B27]/65 p-7 transition-colors flex flex-col justify-between"






                >






                  <div>






                    <div className="flex items-center justify-between gap-4 mb-5">






                      <span className="text-xs font-black tracking-[0.2em] text-[#C59B27]">






                        {item.tag}






                      </span>






                      <span className="text-2xl font-black text-white/20">






                        {item.index}






                      </span>






                    </div>






                    <h3 className="text-xl sm:text-2xl font-black text-[#F4F4F2]">






                      {item.title}






                    </h3>






                    <p className="text-sm sm:text-base text-[#F4F4F2]/75 mt-3 leading-relaxed">






                      {item.body}






                    </p>






                  </div>






                </div>






              ))}






            </div>






          </div>






        </section>






















          <section className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-14 border-t border-[#141414]/15">






            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">






              <div className="lg:col-span-5">






                <div className="color-shift-card min-h-[340px] p-8 border border-[#C59B27]/40 text-white flex flex-col justify-between">






                  <div className="space-y-4">






                    <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#F2D272]">






                      Build for smart corporate business technologies (AI)






                    </span>






                    <div className="space-y-2 pt-2">






                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight">






                        Build for smart Corporate technologies + AI Technologies






                      </h3>






                    </div>






                  </div>










                  <div className="flex items-center justify-end gap-3 pt-6">






                    <a






                      href="https://x.com"






                      target="_blank"






                      rel="noreferrer"






                      aria-label="X"






                      className="w-10 h-10 flex items-center justify-center border border-white/25 bg-black/30 hover:border-[#F2D272] text-white transition-colors"






                    >






                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">






                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />






                      </svg>






                    </a>






                    <a






                      href="https://linkedin.com"






                      target="_blank"






                      rel="noreferrer"






                      aria-label="LinkedIn"






                      className="w-10 h-10 flex items-center justify-center border border-white/25 bg-black/30 hover:border-[#F2D272] transition-colors"






                    >






                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#F2D272" aria-hidden="true">






                        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C8 9.76 8.5 9.26 8.5 8.63C8.48 7.99 8 7.5 7.24 7.5C6.48 7.5 6 7.99 6 8.63C6 9.26 6.47 9.76 7.21 9.76H7.23ZM18 17.34V13.59C18 11.58 16.93 10.65 15.5 10.65C14.35 10.65 13.84 11.28 13.55 11.73V10.67H11.33C11.36 11.26 11.33 17.34 11.33 17.34H13.55V13.62C13.55 13.42 13.56 13.22 13.62 13.08C13.78 12.68 14.15 12.27 14.76 12.27C15.56 12.27 15.88 12.88 15.88 13.77V17.34H18Z" />






                      </svg>






                    </a>






                  </div>






                </div>






              </div>










              <div className="lg:col-span-7 p-8 sm:p-10 border border-[#141414]/15 bg-white space-y-8">






                <div className="space-y-4">






                  <h2 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] text-[#141414]">






                    Ready to transform your business with{" "}






                    <span style={{ color: "#C59B27" }}>CEC</span>






                  </h2>










                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-[#141414]/80 pt-1">






                    <span className="inline-flex items-center gap-2 font-medium">






                      <Mail className="w-4 h-4" style={{ color: "#C59B27" }} />






                      r80433194@gmail.com






                    </span>






                    <span className="inline-flex items-center gap-2 font-medium">






                      <MapPin className="w-4 h-4" style={{ color: "#C59B27" }} />






                      Bawal, Rewari Haryana India 123501






                    </span>






                  </div>






                </div>










                <div className="border-t border-[#141414]/15 pt-6 space-y-5">






                  <h3 className="text-2xl font-black text-[#141414]">






                    Contact <span style={{ color: "#C59B27" }}>Us!</span>






                  </h3>










                  <form onSubmit={handleContactSubmit} className="space-y-4">






                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">






                      <input






                        type="text"






                        name="name"






                        required






                        placeholder="Name"






                        className="w-full px-4 py-3 bg-[#F4F4F2] border border-[#141414]/20 focus:border-[#C59B27] text-sm text-[#141414] outline-none"






                      />






                      <input






                        type="text"






                        name="surname"






                        required






                        placeholder="Surname"






                        className="w-full px-4 py-3 bg-[#F4F4F2] border border-[#141414]/20 focus:border-[#C59B27] text-sm text-[#141414] outline-none"






                      />






                    </div>










                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">






                      <input






                        type="email"






                        name="email"






                        required






                        placeholder="Email"






                        className="w-full px-4 py-3 bg-[#F4F4F2] border border-[#141414]/20 focus:border-[#C59B27] text-sm text-[#141414] outline-none"






                      />






                      <input






                        type="tel"






                        name="phone"






                        required






                        placeholder="Phone Number"






                        className="w-full px-4 py-3 bg-[#F4F4F2] border border-[#141414]/20 focus:border-[#C59B27] text-sm text-[#141414] outline-none"






                      />






                    </div>










                    <textarea






                      name="message"






                      required






                      rows={4}






                      placeholder="What are you contacting us about?"






                      className="w-full px-4 py-3 bg-[#F4F4F2] border border-[#141414]/20 focus:border-[#C59B27] text-sm text-[#141414] outline-none resize-none"






                    />










                    <button






                      type="submit"






                      disabled={contactSubmitting}






                      style={{






                        background:






                          "linear-gradient(135deg, #D4AF37 0%, #F2D272 50%, #C59B27 100%)",






                        color: "#141414"






                      }}






                      className="w-full py-4 text-xs font-black uppercase tracking-[0.25em] flex items-center justify-center gap-2 hover:brightness-105 disabled:opacity-50"






                    >






                      {contactSubmitting ? (






                        <>






                          Submitting <Loader2 className="w-4 h-4 animate-spin" />






                        </>






                      ) : (






                        <>






                          Submit <Send className="w-4 h-4" />






                        </>






                      )}






                    </button>










                    {contactStatus === "success" && (






                      <div className="p-3.5 border border-[#C59B27]/50 bg-[#C59B27]/12 text-sm text-[#141414] flex items-center gap-2">






                        <CheckCircle2 className="w-4 h-4" style={{ color: "#C59B27" }} />






                        {contactMessage}






                      </div>






                    )}






                    {contactStatus === "error" && (






                      <div className="p-3.5 border border-red-500/40 bg-red-500/10 text-sm text-red-700 flex items-center gap-2">






                        <AlertCircle className="w-4 h-4" />






                        {contactMessage}






                      </div>






                    )}






                  </form>






                </div>






              </div>






            </div>






          </section>










          <section className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-14 border-t border-[#141414]/15">






            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">






              <div className="md:col-span-5 flex items-center gap-5">






                <span className="text-4xl sm:text-5xl font-black tracking-[0.2em] text-[#141414]">






                  CEC






                </span>






                <span className="h-16 w-[2px] bg-[#C59B27]" />






                <div className="leading-tight">






                  <div className="text-lg font-black uppercase tracking-[0.2em] text-[#141414]">






                    Corporate






                  </div>






                  <div






                    className="text-lg font-black uppercase tracking-[0.2em]"






                    style={{ color: "#C59B27" }}






                  >






                    Eco






                  </div>






                  <div className="text-lg font-black uppercase tracking-[0.2em] text-[#141414]">






                    Circle






                  </div>






                  <p className="text-xs text-[#141414]/65 mt-1">






                    Enterprise tools and applications ecosystem.






                  </p>






                </div>






              </div>










              <div className="md:col-span-4 space-y-3">






                <h3 className="text-xs font-black uppercase tracking-[0.24em] text-[#C59B27]">






                  Quick Links






                </h3>






                <ul className="space-y-2 text-sm font-semibold text-[#141414]/85">






                  {QUICK_LINKS.map((link) => (






                    <li key={link.label}>






                      <button






                        type="button"






                        onClick={() => openPage(link.target)}






                        className="hover:text-[#C59B27] transition-colors"






                      >






                        {link.label}






                      </button>






                    </li>






                  ))}






                </ul>






              </div>










              <div className="md:col-span-3 space-y-3">






                <h3 className="text-xs font-black uppercase tracking-[0.24em] text-[#C59B27]">






                  Location






                </h3>






                <p className="text-sm text-[#141414]/85 leading-relaxed">






                  Bawal, Rewari Haryana India 123501






                </p>






              </div>






            </div>






          </section><footer className="border-t border-[#141414]/15 px-6 sm:px-10 py-6">






            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#141414]/65">






              <div className="flex w-full items-center justify-between gap-4">
  <span className="text-xs text-neutral-400">version 3</span>
  <p className="text-xs text-neutral-400 text-right">Corporate Eco Circle. All rights reserved.</p>
</div>






            </div>






          </footer>






        </div>






      )}










      {/* PAGE 2: STRUCTURE */}






      {isStructure && (






        <section className="relative flex-1 w-full bg-[#F4F4F2] px-6 sm:px-10 py-12 overflow-hidden">






          {pageReflection && (






            <div






              style={{






                background:






                  "linear-gradient(90deg, transparent, rgba(197,155,39,0.32), rgba(255,255,255,0.7), transparent)"






              }}






              className="reflection-bar pointer-events-none fixed inset-y-0 left-0 w-1/3 z-40"






            />






          )}










          <div className="max-w-7xl mx-auto space-y-16">






            <div className="space-y-8">






              <div className="border-b border-[#141414]/15 pb-4">






                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#141414]">






                  <span style={{ color: "#C59B27" }}>Tools</span>






                </h1>






              </div>










              <div className="space-y-8">






                {toolsList.map((item, idx) => {






                  const Icon = item.icon;






                  const cardOnLeft = idx % 2 === 0;










                  const infoCard = (






                    <div className="p-7 sm:p-8 border border-[#141414]/15 bg-white flex flex-col justify-between gap-4">






                      <div className="flex items-center justify-between gap-3">






                        <div className="flex items-center gap-3">






                          <BrandLogo logo={(item as { logo?: string }).logo} name={item.name} fallback={Icon} />






                          <h2 className="text-2xl sm:text-3xl font-black text-[#141414]">






                            {item.name}






                          </h2>






                        </div>






                        <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] bg-emerald-100 text-emerald-800 border border-emerald-300">






                          {item.status}






                        </span>






                      </div>






                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#141414]/55">






                        {item.tagline}






                      </p>






                      <p className="text-sm sm:text-base text-[#141414]/80 leading-relaxed">






                        {item.whatItDoes}






                      </p>






                    </div>






                  );










                  const stage = renderInteractiveStage(item);










                  return (






                    <div key={item.id} className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">






                      {cardOnLeft ? <>{infoCard}{stage}</> : <>{stage}{infoCard}</>}






                    </div>






                  );






                })}






              </div>






            </div>










            <div className="space-y-8">






              <div className="border-b border-[#141414]/15 pb-4">






                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#141414]">






                  <span style={{ color: "#C59B27" }}>Applications</span>






                </h2>






              </div>










              <div className="space-y-8">






                {appsList.map((item, idx) => {






                  const Icon = item.icon;






                  const overallIdx = toolsList.length + idx;






                  const cardOnLeft = overallIdx % 2 === 0;










                  const infoCard = (






                    <div className="p-7 sm:p-8 border border-[#141414]/15 bg-white flex flex-col justify-between gap-4">






                      <div className="flex items-center justify-between gap-3">






                        <div className="flex items-center gap-3">






                          <BrandLogo logo={(item as { logo?: string }).logo} name={item.name} fallback={Icon} />






                          <h3 className="text-2xl sm:text-3xl font-black text-[#141414]">






                            {item.name}






                          </h3>






                        </div>






                        <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] bg-amber-100 text-amber-800 border border-amber-300">






                          {item.status}






                        </span>






                      </div>






                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#141414]/55">






                        {item.tagline}






                      </p>






                      <p className="text-sm sm:text-base text-[#141414]/80 leading-relaxed">






                        {item.whatItDoes}






                      </p>






                    </div>






                  );










                  const stage = renderInteractiveStage(item);










                  return (






                    <div key={item.id} className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">






                      {cardOnLeft ? <>{infoCard}{stage}</> : <>{stage}{infoCard}</>}






                    </div>






                  );






                })}






              </div>






            </div>










            <div className="relative p-8 sm:p-12 border border-[#D4AF37]/40 bg-[#090B12] text-[#F4F4F2] overflow-hidden">






              <div






                className="pointer-events-none absolute inset-0"






                style={{






                  background:






                    "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.22), rgba(118,142,214,0.14) 42%, rgba(9,11,18,0.96) 76%)"






                }}






              />






              <div






                className="galaxy-ring pointer-events-none absolute -inset-24 rounded-full opacity-35"






                style={{






                  background:






                    "conic-gradient(from 0deg, transparent, rgba(255,255,255,0.35), rgba(212,175,55,0.4), transparent, rgba(164,190,255,0.3), transparent)"






                }}






              />










              <div className="relative z-10 flex flex-col items-center gap-10">






                <div className="text-center">






                  <p className="text-[11px] uppercase tracking-[0.32em] text-[#D4AF37] font-bold">






                    Corporate Eco Circle






                  </p>






                  <h2 className="text-2xl sm:text-4xl font-black mt-1">






                    Corporate Business Solutions with <span className="text-[#D4AF37]">CEC</span>






                  </h2>






                </div>










                <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">






                  <div className="flex flex-col gap-3">






                    {toolsList.map((t) => {






                      const active = activeOrbitId === t.id;






                      return (






                        <button






                          key={t.id}






                          type="button"






                          onClick={() => setActiveOrbitId(t.id)}






                          className={`p-4 border text-left transition-all flex items-center justify-between ${






                            active






                              ? "border-[#D4AF37] bg-[#D4AF37]/20"






                              : "border-white/20 bg-white/5 hover:border-[#D4AF37]/60"






                          }`}






                        >






                          <div>






                            <div className="text-sm font-black text-white">{t.name}</div>






                            <div className="text-[11px] text-white/65">Tool</div>






                          </div>






                          <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">






                            LIVE






                          </span>






                        </button>






                      );






                    })}






                  </div>










                  <div className="flex items-center justify-center py-4">






                    <div






                      className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-full border-2 border-[#D4AF37]/80 flex flex-col items-center justify-center text-center shadow-[0_0_70px_rgba(212,175,55,0.35)]"






                      style={{






                        background:






                          "radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(212,175,55,0.14) 45%, rgba(12,15,26,0.95) 80%)"






                      }}






                    >






                      <span className="text-4xl sm:text-5xl font-black tracking-[0.25em] pl-[0.25em] text-[#D4AF37]">






                        CEC






                      </span>






                      <span className="text-[10px] uppercase tracking-[0.24em] text-white/80 mt-2 px-4">






                        {focusedModule.name} | {focusedModule.isLive ? "LIVE" : "NOT LIVE"}






                      </span>






                    </div>






                  </div>










                  <div className="flex flex-col gap-3">






                    {appsList.map((a) => {






                      const active = activeOrbitId === a.id;






                      return (






                        <button






                          key={a.id}






                          type="button"






                          onClick={() => setActiveOrbitId(a.id)}






                          className={`p-4 border text-left transition-all flex items-center justify-between ${






                            active






                              ? "border-[#D4AF37] bg-[#D4AF37]/20"






                              : "border-white/20 bg-white/5 hover:border-[#D4AF37]/60"






                          }`}






                        >






                          <div>






                            <div className="text-sm font-black text-white">{a.name}</div>






                            <div className="text-[11px] text-white/65">Application</div>






                          </div>






                          <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] bg-amber-500/20 text-amber-300 border border-amber-400/40">






                            NOT LIVE






                          </span>






                        </button>






                      );






                    })}






                  </div>






                </div>






              </div>






            </div>






          </div>






        </section>






      )}










      {/* DEDICATED PAGE: TOOLS ONLY */}






      {isTools && (






        <section className="relative flex-1 w-full bg-[#F4F4F2] px-6 sm:px-10 py-12 overflow-hidden">






          {pageReflection && (






            <div






              style={{






                background:






                  "linear-gradient(90deg, transparent, rgba(197,155,39,0.32), rgba(255,255,255,0.7), transparent)"






              }}






              className="reflection-bar pointer-events-none fixed inset-y-0 left-0 w-1/3 z-40"






            />






          )}










          <div className="max-w-7xl mx-auto space-y-10">






            <div className="border-b border-[#141414]/15 pb-4">






              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#141414]">






                <span style={{ color: "#C59B27" }}>Tools</span>






              </h1>






            </div>










            <div className="space-y-8">






              {toolsList.map((item, idx) => {






                const Icon = item.icon;






                const cardOnLeft = idx % 2 === 0;






                const infoCard = (






                  <div className="p-7 sm:p-8 border border-[#141414]/15 bg-white flex flex-col justify-between gap-4">






                    <div className="flex items-center justify-between gap-3">






                      <div className="flex items-center gap-3">






                        <BrandLogo logo={(item as { logo?: string }).logo} name={item.name} fallback={Icon} />






                        <h2 className="text-2xl sm:text-3xl font-black text-[#141414]">{item.name}</h2>






                      </div>






                      <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] bg-emerald-100 text-emerald-800 border border-emerald-300">






                        {item.status}






                      </span>






                    </div>






                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#141414]/55">{item.tagline}</p>






                    <p className="text-sm sm:text-base text-[#141414]/80 leading-relaxed">{item.whatItDoes}</p>






                  </div>






                );






                const stage = renderInteractiveStage(item);






                return (






                  <div key={item.id} className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">






                    {cardOnLeft ? <>{infoCard}{stage}</> : <>{stage}{infoCard}</>}






                  </div>






                );






              })}






            </div>






          </div>






        </section>






      )}










      {/* DEDICATED PAGE: APPLICATIONS ONLY */}






      {isApplications && (






        <section className="relative flex-1 w-full bg-[#F4F4F2] px-6 sm:px-10 py-12 overflow-hidden">






          {pageReflection && (






            <div






              style={{






                background:






                  "linear-gradient(90deg, transparent, rgba(197,155,39,0.32), rgba(255,255,255,0.7), transparent)"






              }}






              className="reflection-bar pointer-events-none fixed inset-y-0 left-0 w-1/3 z-40"






            />






          )}










          <div className="max-w-7xl mx-auto space-y-10">






            <div className="border-b border-[#141414]/15 pb-4">






              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#141414]">






                <span style={{ color: "#C59B27" }}>Applications</span>






              </h1>






            </div>










            <div className="space-y-8">






              {appsList.map((item, idx) => {






                const Icon = item.icon;






                const cardOnLeft = idx % 2 === 0;






                const infoCard = (






                  <div className="p-7 sm:p-8 border border-[#141414]/15 bg-white flex flex-col justify-between gap-4">






                    <div className="flex items-center justify-between gap-3">






                      <div className="flex items-center gap-3">






                        <BrandLogo logo={(item as { logo?: string }).logo} name={item.name} fallback={Icon} />






                        <h2 className="text-2xl sm:text-3xl font-black text-[#141414]">{item.name}</h2>






                      </div>






                      <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] bg-amber-100 text-amber-800 border border-amber-300">






                        {item.status}






                      </span>






                    </div>






                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#141414]/55">{item.tagline}</p>






                    <p className="text-sm sm:text-base text-[#141414]/80 leading-relaxed">{item.whatItDoes}</p>






                  </div>






                );






                const stage = renderInteractiveStage(item);






                return (






                  <div key={item.id} className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">






                    {cardOnLeft ? <>{infoCard}{stage}</> : <>{stage}{infoCard}</>}






                  </div>






                );






              })}






            </div>






          </div>






        </section>






      )}










            {/* DEDICATED PAGE: AI TECHNOLOGY */}






      {isAiTechnology && (






        <section className="relative flex-1 w-full bg-[#F4F4F2] px-6 sm:px-10 py-12 overflow-hidden">






          {pageReflection && (






            <div






              style={{






                background:






                  "linear-gradient(90deg, transparent, rgba(197,155,39,0.32), rgba(255,255,255,0.7), transparent)"






              }}






              className="reflection-bar pointer-events-none fixed inset-y-0 left-0 w-1/3 z-40"






            />






          )}










          <div className="max-w-7xl mx-auto space-y-16">






            <div className="border-b border-[#141414]/15 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">






              <div>






                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#141414]">






                  AI <span style={{ color: "#C59B27" }}>Technology</span>






                </h1>






                <p className="text-sm text-[#141414]/65 mt-2 max-w-2xl">






                  Assistive capabilities powering Corporate Eco Circle workflows with human-in-the-loop review and privacy boundaries.






                </p>






              </div>






              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C59B27]">






                Human-Centric & Verifiable






              </span>






            </div>










            <div className="space-y-14">






              {AI_PILLARS.map((pillar, idx) => {






                const textOnLeft = idx % 2 === 0;










                const textSection = (






                  <div className="flex flex-col justify-center space-y-5 p-2">






                    <div>






                      <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">






                        {pillar.tag}






                      </span>






                      <h2 className="text-2xl sm:text-3xl font-black text-[#141414] mt-1">






                        {pillar.title}






                      </h2>






                    </div>










                    <p className="text-sm sm:text-base text-[#141414]/80 leading-relaxed">






                      {pillar.description}






                    </p>










                    <div className="space-y-2.5 pt-2">






                      {pillar.points.map((pt) => (






                        <div key={pt} className="flex items-center gap-2.5 text-xs font-bold text-[#141414]/90">






                          <span className="w-1.5 h-1.5 bg-[#C59B27] shrink-0" />






                          <span>{pt}</span>






                        </div>






                      ))}






                    </div>






                  </div>






                );










                const imageSection = (






                  <div className="relative aspect-[4/3] border border-[#141414]/15 overflow-hidden bg-white group shadow-sm">






                    <img






                      src={pillar.img}






                      alt={pillar.title}






                      className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-500"






                    />






                  </div>






                );










                return (






                  <div






                    key={pillar.id}






                    className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center border-b border-[#141414]/10 pb-12 last:border-0 last:pb-0"






                  >






                    {textOnLeft ? (






                      <>






                        {textSection}






                        {imageSection}






                      </>






                    ) : (






                      <>






                        <div className="lg:order-2">{textSection}</div>






                        <div className="lg:order-1">{imageSection}</div>






                      </>






                    )}






                  </div>






                );






              })}






            </div>






          </div>






        </section>






      )}










      {/* DEDICATED PAGE: PRODUCTS CATALOG */}






      {isProducts && (






        <section className="relative flex-1 w-full bg-[#F4F4F2] px-6 sm:px-10 py-12 overflow-hidden">






          {pageReflection && (






            <div






              style={{






                background:






                  "linear-gradient(90deg, transparent, rgba(197,155,39,0.32), rgba(255,255,255,0.7), transparent)"






              }}






              className="reflection-bar pointer-events-none fixed inset-y-0 left-0 w-1/3 z-40"






            />






          )}










          <div className="max-w-7xl mx-auto space-y-14">






            <div className="border-b border-[#141414]/15 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">






              <div>






                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#141414]">






                  Our <span style={{ color: "#C59B27" }}>Products</span>






                </h1>






                <p className="text-sm text-[#141414]/65 mt-2 max-w-2xl">






                  Ready-to-use enterprise tools and upcoming applications organized under the Corporate Eco Circle ecosystem.






                </p>






              </div>






              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C59B27]">






                3 Live | 3 Roadmap






              </span>






            </div>










            <div className="space-y-6">






              <div className="flex items-center justify-between border-b border-[#141414]/10 pb-3">






                <h2 className="text-xl sm:text-2xl font-black text-[#141414]">






                  Live <span style={{ color: "#C59B27" }}>Tools</span>






                </h2>






                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-800">






                  Ready to Deploy






                </span>






              </div>










              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">






                {toolsList.map((tool) => {






                  const Icon = tool.icon;






                  return (






                    <article






                      key={tool.id}






                      className="p-7 border border-[#141414]/15 bg-white flex flex-col justify-between gap-6"






                    >






                      <div className="space-y-3">






                        <div className="flex items-center justify-between gap-2">






                          <div className="flex items-center gap-2.5">






                            <BrandLogo logo={(tool as { logo?: string }).logo} name={tool.name} fallback={Icon} />






                            <h3 className="text-2xl font-black text-[#141414]">{tool.name}</h3>






                          </div>






                          <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] bg-emerald-100 text-emerald-800 border border-emerald-300">






                            {tool.status}






                          </span>






                        </div>






                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#141414]/55">






                          {tool.tagline}






                        </p>






                        <p className="text-sm text-[#141414]/80 leading-relaxed">






                          {tool.whatItDoes}






                        </p>






                      </div>










                      <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#141414]/10">






                        <button






                          type="button"






                          onClick={() => openPage("case-studies")}






                          className="px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.16em] border border-[#141414]/20 hover:border-[#C59B27] text-[#141414] transition-colors"






                        >






                          Case Study






                        </button>






                        <button






                          type="button"






                          onClick={() => {






                            setSelectedType(tool.name);






                            openPage("feedback");






                          }}






                          className="px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.16em] bg-[#141414] text-[#F4F4F2] hover:bg-[#C59B27] hover:text-[#141414] transition-colors"






                        >






                          Feedback






                        </button>






                      </div>






                    </article>






                  );






                })}






              </div>






            </div>










            <div className="space-y-6">






              <div className="flex items-center justify-between border-b border-[#141414]/10 pb-3">






                <h2 className="text-xl sm:text-2xl font-black text-[#141414]">






                  Upcoming <span style={{ color: "#C59B27" }}>Applications</span>






                </h2>






                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-800">






                  In Roadmap






                </span>






              </div>










              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">






                {appsList.map((app) => {






                  const Icon = app.icon;






                  return (






                    <article






                      key={app.id}






                      className="p-7 border border-[#141414]/15 bg-white flex flex-col justify-between gap-6"






                    >






                      <div className="space-y-3">






                        <div className="flex items-center justify-between gap-2">






                          <div className="flex items-center gap-2.5">






                            <BrandLogo logo={(app as { logo?: string }).logo} name={app.name} fallback={Icon} />






                            <h3 className="text-2xl font-black text-[#141414]">{app.name}</h3>






                          </div>






                          <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] bg-amber-100 text-amber-800 border border-amber-300">






                            {app.status}






                          </span>






                        </div>






                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#141414]/55">






                          {app.tagline}






                        </p>






                        <p className="text-sm text-[#141414]/80 leading-relaxed">






                          {app.whatItDoes}






                        </p>






                      </div>










                      <div className="flex items-center justify-between pt-4 border-t border-[#141414]/10">






                        <button






                          type="button"






                          onClick={() => {






                            setSelectedType(app.name);






                            openPage("feedback");






                          }}






                          className="px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.16em] border border-[#141414]/20 hover:border-[#C59B27] text-[#141414] transition-colors"






                        >






                          Share Feedback






                        </button>






                      </div>






                    </article>






                  );






                })}






              </div>






            </div>






          </div>






        </section>






      )}










      {/* DEDICATED PAGE: TECHNOLOGY OVERVIEW */}






      {isTechnology && (






        <section className="relative flex-1 w-full bg-[#F4F4F2] px-6 sm:px-10 py-12 overflow-hidden">






          {pageReflection && (






            <div






              style={{






                background:






                  "linear-gradient(90deg, transparent, rgba(197,155,39,0.32), rgba(255,255,255,0.7), transparent)"






              }}






              className="reflection-bar pointer-events-none fixed inset-y-0 left-0 w-1/3 z-40"






            />






          )}










          <div className="max-w-7xl mx-auto space-y-10">






            <div className="border-b border-[#141414]/15 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">






              <div>






                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#141414]">






                  Core <span style={{ color: "#C59B27" }}>Technology</span>






                </h1>






                <p className="text-sm text-[#141414]/65 mt-2 max-w-2xl">






                  High-level capabilities powering Corporate Eco Circle across workforce operations, hiring, and document utilities.






                </p>






              </div>






              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C59B27]">






                Capability Overview






              </span>






            </div>










            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">






              {TECHNOLOGY_PILLARS.map((pillar) => (






                <article






                  key={pillar.id}






                  className="p-7 border border-[#141414]/15 bg-white flex flex-col justify-between gap-5"






                >






                  <div className="space-y-3">






                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#C59B27]">






                      {pillar.tag}






                    </span>






                    <h2 className="text-2xl font-black text-[#141414]">






                      {pillar.title}






                    </h2>






                    <p className="text-sm text-[#141414]/80 leading-relaxed">






                      {pillar.summary}






                    </p>






                  </div>










                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#141414]/10">






                    {pillar.highlights.map((item) => (






                      <span






                        key={item}






                        className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] bg-[#F4F4F2] border border-[#141414]/15 text-[#141414]"






                      >






                        {item}






                      </span>






                    ))}






                  </div>






                </article>






              ))}






            </div>






          </div>






        </section>






      )}










      {/* PAGE 4: FULL-SCREEN CASE STUDIES */}






      {isCaseStudies && (






        <section className="relative flex-1 w-full bg-[#F4F4F2] px-6 sm:px-10 py-12 overflow-hidden">






          {pageReflection && (






            <div






              style={{






                background:






                  "linear-gradient(90deg, transparent, rgba(197,155,39,0.32), rgba(255,255,255,0.7), transparent)"






              }}






              className="reflection-bar pointer-events-none fixed inset-y-0 left-0 w-1/3 z-40"






            />






          )}










          <div className="max-w-7xl mx-auto space-y-10">






            <div className="border-b border-[#141414]/15 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">






              <div>






                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#141414]">






                  Case <span style={{ color: "#C59B27" }}>Studies</span>






                </h1>






                <p className="text-sm text-[#141414]/65 mt-2 max-w-2xl">






                  Real operational scenarios demonstrating how Corporate Eco Circle tools simplify hiring, workforce management, and document workflows.






                </p>






              </div>






              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C59B27]">






                3 Live Tool Use Cases






              </span>






            </div>










            <div className="grid grid-cols-1 gap-8">






              {CASE_STUDIES.map((cs, index) => (






                <article






                  key={cs.id}






                  className="p-8 sm:p-10 border border-[#141414]/15 bg-white space-y-6"






                >






                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#141414]/10 pb-4">






                    <div className="space-y-1">






                      <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#C59B27]">






                        Case Study 0{index + 1} | {cs.category}






                      </span>






                      <h2 className="text-2xl sm:text-3xl font-black text-[#141414]">






                        {cs.title}






                      </h2>






                    </div>






                    <span className="self-start sm:self-center px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] bg-emerald-100 text-emerald-800 border border-emerald-300 shrink-0">






                      {cs.tool} | Live






                    </span>






                  </div>










                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">






                    <div className="p-5 border border-[#141414]/10 bg-[#F4F4F2]/60 space-y-2">






                      <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#141414]">






                        Challenge






                      </h3>






                      <p className="text-sm text-[#141414]/80 leading-relaxed">






                        {cs.challenge}






                      </p>






                    </div>










                    <div className="p-5 border border-[#141414]/10 bg-[#F4F4F2]/60 space-y-2">






                      <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#C59B27]">






                        Solution






                      </h3>






                      <p className="text-sm text-[#141414]/80 leading-relaxed">






                        {cs.solution}






                      </p>






                    </div>










                    <div className="p-5 border border-[#C59B27]/40 bg-[#C59B27]/10 space-y-2">






                      <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#141414]">






                        Outcome






                      </h3>






                      <p className="text-sm text-[#141414]/85 leading-relaxed">






                        {cs.outcome}






                      </p>






                    </div>






                  </div>










                  <div className="flex flex-wrap items-center gap-2 pt-2">






                    {cs.modules.map((tag) => (






                      <span






                        key={tag}






                        className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] border border-[#141414]/20 bg-[#F4F4F2] text-[#141414]"






                      >






                        {tag}






                      </span>






                    ))}






                  </div>






                </article>






              ))}






            </div>






          </div>






        </section>






      )}










      {/* PAGE 3: FULL-SCREEN PURE WHITE FEEDBACK PAGE */}






      {isFeedback && (






        <section className="relative flex-1 w-full bg-[#FFFFFF] px-6 sm:px-12 lg:px-16 py-12 overflow-hidden">






          {pageReflection && (






            <div






              style={{






                background:






                  "linear-gradient(90deg, transparent, rgba(197,155,39,0.32), rgba(255,255,255,0.75), transparent)"






              }}






              className="reflection-bar pointer-events-none fixed inset-y-0 left-0 w-1/3 z-40"






            />






          )}










          <div className="w-full max-w-7xl mx-auto">






            <div className="mb-10 pb-6 border-b border-[#141414]/15">






              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#141414]">






                Share Your <span style={{ color: "#C59B27" }}>Experience</span>






              </h1>






              <p className="text-sm text-[#141414]/65 mt-2">






                Select an application or tool below to unlock the thought and feedback box.






              </p>






            </div>










            <form onSubmit={handleFeedbackSubmit} className="space-y-7 w-full">






              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">






                <div>






                  <label className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#141414]/80 mb-2">






                    Your <span style={{ color: "#C59B27" }}>Name</span>






                  </label>






                  <input






                    type="text"






                    name="first_name"






                    required






                    placeholder="Enter first name"






                    className="w-full px-4 py-3.5 bg-[#FFFFFF] border border-[#141414]/20 focus:border-[#C59B27] text-sm text-[#141414] placeholder:text-[#141414]/35 outline-none transition-all"






                  />






                </div>










                <div>






                  <label className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#141414]/80 mb-2">






                    <span style={{ color: "#C59B27" }}>Sur</span>name






                  </label>






                  <input






                    type="text"






                    name="surname"






                    required






                    placeholder="Enter surname"






                    className="w-full px-4 py-3.5 bg-[#FFFFFF] border border-[#141414]/20 focus:border-[#C59B27] text-sm text-[#141414] placeholder:text-[#141414]/35 outline-none transition-all"






                  />






                </div>










                <div>






                  <label className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#141414]/80 mb-2">






                    Email <span style={{ color: "#C59B27" }}>Address</span>






                  </label>






                  <input






                    type="email"






                    name="email"






                    required






                    placeholder="you@domain.com"






                    className="w-full px-4 py-3.5 bg-[#FFFFFF] border border-[#141414]/20 focus:border-[#C59B27] text-sm text-[#141414] placeholder:text-[#141414]/35 outline-none transition-all"






                  />






                </div>






              </div>










              <div>






                <label className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#141414]/80 mb-3">






                  Select <span style={{ color: "#C59B27" }}>Type</span> (App or Tool)






                </label>










                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">






                  {FEEDBACK_TARGETS.map((item) => {






                    const Icon = item.icon;






                    const isSelected = selectedType === item.id;






                    return (






                      <button






                        key={item.id}






                        type="button"






                        onClick={() => setSelectedType(item.id)}






                        className={`text-left p-4 border transition-all duration-300 flex flex-col gap-2 ${






                          isSelected






                            ? "border-[#C59B27] bg-[#C59B27]/12"






                            : "border-[#141414]/15 bg-[#FFFFFF] hover:border-[#C59B27]/60"






                        }`}






                      >






                        <div className="flex items-center justify-between">






                          <Icon






                            className="w-4 h-4"






                            style={{ color: isSelected ? "#C59B27" : "#141414" }}






                          />






                          <span






                            className="text-[10px] font-semibold uppercase tracking-[0.18em]"






                            style={{ color: isSelected ? "#C59B27" : "rgba(20,20,20,0.45)" }}






                          >






                            {item.kind}






                          </span>






                        </div>










                        <div className="flex items-center justify-between">






                          <span className="text-sm font-bold text-[#141414]">{item.label}</span>






                          <ChevronRight






                            className="w-4 h-4"






                            style={{ color: isSelected ? "#C59B27" : "#141414" }}






                          />






                        </div>






                        <span className="text-[11px] text-[#141414]/55">{item.status}</span>






                      </button>






                    );






                  })}






                </div>






              </div>










              {selectedType && (






                <div className="thought-expand pt-1">






                  <label className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#141414] mb-2">






                    Thought / Feedback for{" "}






                    <span style={{ color: "#C59B27" }}>{selectedType}</span>






                  </label>






                  <textarea






                    name="message"






                    required






                    rows={6}






                    placeholder={`Share your ideas, issues, or suggestions for ${selectedType}...`}






                    className="w-full px-5 py-4 bg-[#FFFFFF] border border-[#C59B27]/60 focus:border-[#C59B27] text-sm text-[#141414] placeholder:text-[#141414]/40 outline-none resize-none transition-all"






                  />






                </div>






              )}










              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">






                <span className="text-xs text-[#141414]/55">






                  {selectedType






                    ? `Selected target: ${selectedType}`






                    : "Please select an app or tool above to unlock thoughts."}






                </span>










                <button






                  type="submit"






                  disabled={!selectedType || isSubmitting}






                  style={{






                    background:






                      "linear-gradient(135deg, #D4AF37 0%, #F2D272 50%, #C59B27 100%)",






                    color: "#141414"






                  }}






                  className="sm:min-w-[280px] px-8 py-4 text-xs font-black uppercase tracking-[0.26em] flex items-center justify-center gap-2.5 transition-all hover:brightness-105 disabled:opacity-40 disabled:cursor-not-allowed"






                >






                  {isSubmitting ? (






                    <>






                      Submitting <Loader2 className="w-4 h-4 animate-spin" />






                    </>






                  ) : (






                    <>






                      Submit Feedback <Send className="w-4 h-4" />






                    </>






                  )}






                </button>






              </div>










              {formStatus === "success" && (






                <div className="p-4 border border-[#C59B27]/50 bg-[#C59B27]/12 text-[#141414] text-sm font-medium flex items-center gap-2.5">






                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "#C59B27" }} />{" "}






                  {statusMessage}






                </div>






              )}










              {formStatus === "error" && (






                <div className="p-4 border border-red-500/40 bg-red-500/10 text-red-700 text-sm flex items-center gap-2.5">






                  <AlertCircle className="w-4 h-4 shrink-0" /> {statusMessage}






                </div>






              )}






            </form>






          </div>






        </section>






      )}

      {!isSubPage && <CecAiWidget />}
</main>






  );






}
