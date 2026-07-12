import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import Lenis from "lenis";
import { AnimatePresence, motion, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate, animate } from "motion/react";
import {
  ArrowRight,
  Award,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Medal,
  Rocket,
  Sparkles,
  Trophy,
  X,
  MonitorPlay,
  Flame,
  BookOpen,
  Layers,
  Settings,
} from "lucide-react";

const asset = (path: string) => new URL(path, import.meta.url).href;

const heroPortrait = asset("../../photos/my photos/formal aesthetic photo.png");
const portraitFallback = asset("../../photos/my photos/portrait of me.jpeg");
const placePrepLanding = asset("../imports/placeprep/landing.png");
const placePrepDashboard = asset("../imports/placeprep/dashboard.png");

const photos = {
  hackathon36: [
    asset("../../photos/36 hour hackathon/team photo.png"),
    asset("../../photos/36 hour hackathon/team presenting to judges.jpg"),
    asset("../../photos/36 hour hackathon/team in new princ clg.jpg"),
    asset("../../photos/36 hour hackathon/hackaton participation certification.jpg"),
  ],
  hackathon: [
    asset("../../photos/24 hour internal hackathon/IMG-20260207-WA0037.jpg.jpeg"),
    asset("../../photos/24 hour internal hackathon/IMG-20260215-WA0072.jpg.jpeg"),
    asset("../../photos/my photos/presenting to judges image.jpeg"),
  ],
  robotics: [
    asset("../../photos/robotics/IMG_20240222_121345 (1).jpg"),
    asset("../../photos/robotics/IMG_20240222_121346 (1).jpg"),
    asset("../../photos/robotics/IMG_20240222_121339 (1).jpg"),
  ],
  conference: [
    asset("../../photos/my photos/presenting on stage.jpeg"),
    asset("../../photos/my photos/presenting on stage 2.jpeg"),
    asset("../../photos/my photos/focused presenting image.jpeg"),
  ],
  formal: [
    asset("../../photos/my photos/formal in suit.png"),
    asset("../../photos/my photos/formal aesthetic photo.png"),
    asset("../../photos/my photos/portrait of me.jpeg"),
  ],
};

const resumeHref = asset("../../photos/certifications/Mohanavelan_S_Unofficial_Transcript_Updated.pdf");

// ── Shared motion vocabulary ─────────────────────────────────
const EASE = [0.22, 1, 0.36, 1] as const;
const DUR = 0.5;
const CARD_HOVER = { y: -4, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } };
const VIEWPORT = { once: true, amount: 0.2 } as const;
const itemVariant = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: DUR, ease: EASE } },
};
const containerVariant = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const orbitNodes = [
  { id: "projects", label: "Projects", position: "top-[6%] left-1/2 -translate-x-1/2", icon: Rocket },
  { id: "achievements", label: "Achievements", position: "left-[1%] top-[43%]", icon: Trophy },
  { id: "skills", label: "Skills", position: "right-[4%] top-[43%]", icon: BrainCircuit },
  { id: "certifications", label: "Certifications", position: "bottom-[12%] left-[13%]", icon: Award },
  { id: "journey", label: "Journey", position: "bottom-[4%] left-1/2 -translate-x-1/2", icon: CalendarDays },
];

const projects = [
  {
    name: "PlacePrep",
    tag: "AI + Full Stack",
    icon: "P",
    accent: "from-orange-500 to-amber-300",
    description: "Placement preparation platform with progress tracking, coding labs, interview readiness and analytics.",
    problem: "Students prepare across too many scattered tools, which makes consistency and progress visibility hard.",
    solution: "A focused workspace that brings tasks, coding practice, analytics and readiness signals into one product flow.",
    stack: ["React", "Node", "AI", "PostgreSQL", "Analytics"],
    github: "#",
    demo: "#",
    backgroundImage: placePrepDashboard,
    previewImages: [placePrepDashboard, placePrepLanding],
    windows: ["Progress Intel", "Coding Lab", "Analytics", "Readiness"],
  },
  {
    name: "OpportunityOS",
    tag: "Personal AI OS",
    icon: "O",
    accent: "from-cyan-400 to-blue-500",
    description: "An intelligence layer that turns opportunities, learning signals and tasks into a focused operating system.",
    problem: "Useful opportunities are easy to miss when notes, deadlines and goals live in separate places.",
    solution: "A personal operating layer that captures signals, ranks next moves and keeps action close to context.",
    stack: ["React", "LLMs", "Automation", "Knowledge Graph", "Product Systems"],
    github: "#",
    demo: "#",
    backgroundImage: "",
    previewImages: [],
    placeholder: "Architecture diagram / opportunity flow placeholder",
    windows: ["Opportunity Feed", "AI Assistant", "Intelligence Layer", "Opportunity Radar"],
  },
  {
    name: "BERT Emotion Analysis",
    tag: "NLP",
    icon: "B",
    accent: "from-purple-500 to-fuchsia-400",
    description: "Transformer-based emotion classification pipeline for nuanced text understanding and insight extraction.",
    problem: "Basic sentiment systems miss emotional nuance in short, ambiguous text.",
    solution: "A BERT pipeline tuned for emotion labels, evaluation clarity and interpretable model behavior.",
    stack: ["Python", "BERT", "NLP", "Transformers", "Evaluation"],
    github: "#",
    demo: "#",
    backgroundImage: "",
    previewImages: [],
    placeholder: "Model visualization / NLP flow placeholder",
    windows: ["Dataset", "Training Metrics", "Emotion Classes"],
  },
  {
    name: "Breast Cancer Prediction",
    tag: "Machine Learning",
    icon: "M",
    accent: "from-emerald-400 to-cyan-300",
    description: "Predictive health model focused on clean feature engineering, interpretability and reliable evaluation.",
    problem: "Health prediction models need clarity, careful validation and explainable signals.",
    solution: "A structured ML workflow with clean preprocessing, model comparison and readable evaluation metrics.",
    stack: ["Python", "Scikit-learn", "Pandas", "ML", "Interpretability"],
    github: "#",
    demo: "#",
    backgroundImage: "",
    previewImages: [],
    placeholder: "Prediction dashboard / evaluation screenshot placeholder",
    windows: ["Feature Set", "Model Score", "Risk Signals", "Validation"],
  },
];

const achievements = [
  {
    category: "36 Hour Hackathon",
    title: "36 Hour Hackathon At New Prince",
    date: "2026",
    context: "A longer build sprint with external judging, team coordination and presentation pressure.",
    description: "Built, refined and presented as a team in a real event setting, with enough time pressure to test both execution and clarity.",
    learnings: "Leadership, scope control, product storytelling, judge communication and staying useful under fatigue.",
    photos: photos.hackathon36,
    tags: ["Leadership", "Teamwork", "Presentation", "Problem Solving"],
  },
  {
    category: "24 Hour Hackathon",
    title: "24 Hour Internal Hackathon",
    date: "2026",
    context: "Built and presented under time pressure with a product-focused team workflow.",
    description: "A practical sprint that strengthened rapid problem framing, demo preparation and communication with judges.",
    learnings: "Teamwork, problem solving, presentation rhythm and turning rough ideas into a visible product story.",
    photos: photos.hackathon,
    tags: ["Teamwork", "Problem Solving", "Presentation"],
  },
  {
    category: "Workshops",
    title: "KUKA Robot Programming",
    date: "2024",
    context: "Hands-on exposure to robotics, automation and industrial programming.",
    description: "Worked close to real robotics systems and learned how precision, safety and process thinking shape automation.",
    learnings: "Robotics fundamentals, movement planning, automation discipline and practical engineering confidence.",
    photos: photos.robotics,
    tags: ["Robotics", "Automation", "Programming"],
  },
  {
    category: "Conferences",
    title: "Research And Stage Presentations",
    date: "2025",
    context: "Presented ideas in formal academic and professional settings.",
    description: "Developed confidence in explaining technical work clearly to mixed audiences.",
    learnings: "Research communication, audience awareness, narrative structure and professional presence.",
    photos: photos.conference,
    tags: ["Research", "Networking", "Speaking"],
  },
  {
    category: "Leadership",
    title: "Product Builder Mindset",
    date: "2026",
    context: "Leading personal projects from idea to working product.",
    description: "Focused on building useful systems such as PlacePrep and OpportunityOS with more polish and accountability.",
    learnings: "Ownership, product judgment, prioritization and long-term execution.",
    photos: photos.formal,
    tags: ["Ownership", "Execution", "Product"],
  },
];

const journey = [
  {
    year: "2023",
    title: "Started B.Tech AI & DS",
    description: "Built foundations in programming, mathematics, databases and product curiosity.",
    learnings: "Learned how to connect academic concepts with practical software experiments.",
    photos: [portraitFallback],
    tone: "from-cyan-400/20 to-blue-500/10",
  },
  {
    year: "2024",
    title: "KUKA Robotics",
    description: "Moved from classroom theory into physical automation and robot programming.",
    learnings: "Precision, sequencing and engineering discipline became part of the way I build.",
    photos: photos.robotics,
    tone: "from-amber-400/20 to-orange-500/10",
  },
  {
    year: "2025",
    title: "Hackathons + AI & ML Projects",
    description: "Shipped applied AI experiments and tested product ideas through hackathons and presentations.",
    learnings: "Models became more useful when paired with clean data, evaluation, teamwork and clear user outcomes.",
    photos: photos.hackathon36,
    tone: "from-purple-400/20 to-fuchsia-500/10",
    proof: ["36-hour hackathon", "NLP experiments", "Conference presentations"],
  },
  {
    year: "2026",
    title: "PlacePrep + OpportunityOS",
    description: "Building product-grade systems around learning, placement readiness and personal intelligence.",
    learnings: "The current focus is polish, reliability, storytelling and recruiter-visible impact.",
    photos: [placePrepDashboard, placePrepLanding, ...photos.formal],
    tone: "from-emerald-400/20 to-cyan-500/10",
    proof: ["PlacePrep", "OpportunityOS", "Product systems"],
  },
];

const skillGroups = [
  {
    title: "Backend",
    icon: Code2,
    detail: "Designing product APIs, data models and reliable feature flows.",
    items: ["Java", "Spring Boot", "SQL", "PostgreSQL", "API Design", "System Thinking"],
  },
  {
    title: "AI",
    icon: BrainCircuit,
    detail: "Building intelligent workflows with practical model evaluation and product fit.",
    items: ["AI/ML", "NLP", "LLMs", "BERT", "Prompt Engineering", "Model Evaluation"],
  },
  {
    title: "Cloud",
    icon: Cloud,
    detail: "Deploying and connecting systems with a focus on maintainable infrastructure.",
    items: ["Azure Cloud", "Deployment", "Monitoring", "Infrastructure", "CI/CD"],
  },
];

const credentialGroups = [
  {
    category: "AI & LLM",
    items: [
      { title: "Claude 101", issuer: "Anthropic", preview: asset("../../photos/certifications/claude 101 certificate.pdf") },
      { title: "Claude Code 101", issuer: "Anthropic", preview: asset("../../photos/certifications/Claude code 101.pdf") },
      { title: "AI Capabilities", issuer: "HP LIFE", preview: asset("../../photos/certifications/Ai for beginners certificate.pdf") },
      { title: "Generative AI Workshop", issuer: "Workshop", preview: asset("../../photos/certifications/generative ai workshop.pdf") },
    ],
  },
  {
    category: "Data & Analytics",
    items: [
      { title: "HP AI for Beginners", issuer: "HP LIFE", preview: asset("../../photos/certifications/Ai for beginners certificate.pdf") },
      { title: "HP Data Analytics", issuer: "HP LIFE", preview: asset("../../photos/certifications/Data Science and Analytics certificate.pdf") },
      { title: "DS & ML Roadmap", issuer: "GUVI", preview: asset("../../photos/certifications/HCL GUVI Certification - ds and ml roadmap.png") },
      { title: "Decode Data Science", issuer: "GUVI", preview: asset("../../photos/certifications/HCL GUVI Certification - decode data science.png") },
    ],
  },
  {
    category: "Engineering",
    items: [
      { title: "KUKA Robot Programming", issuer: "KUKA", preview: asset("../../photos/certifications/Kuka Robot programming.pdf") },
      { title: "Kotlin Training", issuer: "Spoken Tutorial", preview: asset("../../photos/certifications/MOHANAVELAN S kotlin training.pdf") },
      { title: "RDBMS", issuer: "IBM SkillsBuild", preview: asset("../../photos/certifications/MOHANAVELAN S RDBMS.pdf") },
      { title: "Java Certificate", issuer: "Programming", preview: asset("../../photos/certifications/MOHANAVELAN-S-Java-Certificate.pdf") },
    ],
  },
  {
    category: "Workshops",
    items: [
      { title: "R Language Workshop", issuer: "Workshop", preview: asset("../../photos/certifications/r language workshop.jpg") },
      { title: "Research Conference", issuer: "Conference", preview: asset("../../photos/certifications/research paper international conference participation.jpg") },
      { title: "Speaking Participation", issuer: "Participation", preview: asset("../../photos/certifications/speaking participation.jpg") },
      { title: "Git Certificate", issuer: "Programming", preview: asset("../../photos/certifications/MOHANAVELAN-S-Git-Certificate.pdf") },
    ],
  },
];

function navigateTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-slate-950/60 shadow-xl shadow-black/25 backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="mb-12 max-w-4xl">
      <p className="mb-4 text-sm font-bold uppercase tracking-[.3em] text-cyan-300">{eyebrow}</p>
      <h2 className="text-5xl font-black tracking-[-.025em] md:text-7xl uppercase text-white">{title}</h2>
      {copy && <p className="mt-5 text-xl md:text-2xl leading-9 text-white/60">{copy}</p>}
    </div>
  );
}

function ActionButton({
  children,
  onClick,
  href,
  variant = "primary",
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary";
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 15 });
  const springY = useSpring(y, { stiffness: 120, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.15);
    y.set((clientY - centerY) * 0.15);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const className =
    variant === "primary"
      ? "inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 px-6.5 py-3.5 text-sm md:text-base font-semibold text-white shadow-2xl shadow-purple-600/25 transition-all hover:shadow-[0_0_20px_rgba(147,51,234,0.4)] cursor-pointer"
      : "inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[.045] px-6.5 py-3.5 text-sm md:text-base font-semibold text-white/88 backdrop-blur-xl transition-all hover:border-cyan-300/40 hover:bg-white/[.08] cursor-pointer";

  if (href) {
    return (
      <motion.a
        className={className}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ x: springX, y: springY }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={className}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.button>
  );
}

function ConnectedDivider({ label }: { label: string }) {
  return (
    <div className="relative z-10 mx-auto flex max-w-[1500px] items-center gap-5 px-6 lg:px-12">
      <motion.div
        className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-300/30 to-purple-300/20"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
      <span className="rounded-full border border-white/10 bg-white/[.045] px-4 py-2 text-xs uppercase tracking-[.22em] text-white/42 backdrop-blur-xl">
        {label}
      </span>
      <motion.div
        className="h-px flex-1 bg-gradient-to-r from-purple-300/20 via-amber-300/25 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.08 }}
      />
    </div>
  );
}

function RevealSection({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={REVEAL.initial}
      whileInView={REVEAL.animate}
      viewport={VIEWPORT}
      transition={REVEAL.transition}
    >
      {children}
    </motion.section>
  );
}

// ── Shared Carousel ───────────────────────────────────────────
const REVEAL = { initial: { opacity: 0, y: 32 }, animate: { opacity: 1, y: 0 }, transition: { duration: DUR, ease: EASE } };

function Carousel({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const checkScroll = useCallback(() => {
    if (!ref.current) return;
    setCanLeft(ref.current.scrollLeft > 4);
    setCanRight(ref.current.scrollLeft < ref.current.scrollWidth - ref.current.clientWidth - 4);
  }, []);

  const scroll = (dir: "left" | "right") =>
    ref.current?.scrollBy({ left: dir === "left" ? -340 : 340, behavior: "smooth" });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();
    return () => el.removeEventListener("scroll", checkScroll);
  }, [checkScroll]);

  const arrowBase =
    "absolute top-1/2 z-10 -translate-y-1/2 flex size-9 items-center justify-center rounded-full border border-white/12 bg-slate-950/80 text-white backdrop-blur-md transition hover:border-cyan-300/40 hover:text-cyan-300";

  return (
    <div className={`relative ${className}`}>
      <div
        ref={ref}
        className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide snap-x snap-mandatory"
      >
        {children}
      </div>
      <button
        onClick={() => scroll("left")}
        className={`${arrowBase} -left-4 ${!canLeft ? "pointer-events-none opacity-0" : ""}`}
        aria-label="Scroll left"
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        onClick={() => scroll("right")}
        className={`${arrowBase} -right-4 ${!canRight ? "pointer-events-none opacity-0" : ""}`}
        aria-label="Scroll right"
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
}


// ── StatStrip count-up hook ───────────────────────────────────
function useCountUp(target: number, decimals = 0, active: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const dur = 1300;
    const raf = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) requestAnimationFrame(raf);
      else setVal(target);
    };
    requestAnimationFrame(raf);
  }, [active, target]);
  return decimals ? val.toFixed(decimals) : Math.floor(val).toString();
}

function StatTile({
  icon: Icon,
  target,
  suffix,
  label,
  color,
  decimals = 0,
  active,
}: {
  icon: React.ElementType;
  target: number;
  suffix: string;
  label: string;
  color: string;
  decimals?: number;
  active: boolean;
}) {
  const display = useCountUp(target, decimals, active);
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex flex-1 flex-col items-center gap-1 rounded-xl border border-white/8 bg-white/[.04] px-4 py-4 text-center cursor-default transition-all duration-300 hover:border-cyan-300/30 hover:bg-white/[.07] hover:shadow-[0_0_15px_rgba(6,182,212,0.06)]"
    >
      <div className={`text-xl font-bold tracking-tight ${color}`}>
        {display}
        {suffix}
      </div>
      <div className="text-[10px] uppercase tracking-wider text-white/50">{label}</div>
    </motion.div>
  );
}

function HeroOrbitNodeCardContent({ id }: { id: string }) {
  switch (id) {
    case "placeprep":
      return (
        <div className="flex flex-col h-[110px] justify-between font-sans">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-orange-400 animate-pulse" />
              <span className="text-xs font-black text-white tracking-wide">PlacePrep</span>
            </div>
            <span className="text-[9.5px] bg-orange-500/15 text-orange-400 border border-orange-400/20 px-2 py-0.5 rounded-full font-mono uppercase font-bold">AI Hub</span>
          </div>
          <div className="flex items-end justify-between mt-3">
            <div className="space-y-0.5">
              <span className="text-[8px] text-white/40 block uppercase tracking-wider font-semibold">Readiness Score</span>
              <span className="text-sm font-black text-white tracking-tight">92% Match</span>
            </div>
            <div className="text-[9px] text-orange-300 font-mono font-bold bg-white/[0.04] px-1.5 py-0.5 rounded">
              DSA 5/5
            </div>
          </div>
          <div className="mt-2 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-orange-500 to-amber-300 w-[92%]" />
          </div>
        </div>
      );
    case "opportunityos":
      return (
        <div className="flex flex-col h-[110px] justify-between font-sans">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-black text-white tracking-wide">OpportunityOS</span>
            </div>
            <span className="text-[9.5px] bg-cyan-500/15 text-cyan-400 border border-cyan-400/20 px-2 py-0.5 rounded-full font-mono uppercase font-bold">Live</span>
          </div>
          <div className="mt-2 flex flex-col justify-center flex-1">
            <span className="text-[8px] text-white/40 uppercase tracking-wider font-semibold">Matched Signals</span>
            <p className="text-[10px] text-cyan-200/90 font-medium truncate mt-0.5">Stripe Dev Matching Platform</p>
          </div>
          <div className="flex justify-between items-center mt-2 border-t border-white/5 pt-1.5 text-[9px] text-white/50">
            <span className="font-bold">95% Match Score</span>
            <span className="text-cyan-400 font-mono">Feed ➜</span>
          </div>
        </div>
      );
    case "bert":
      return (
        <div className="flex flex-col h-[110px] justify-between font-sans">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-purple-400 animate-pulse" />
              <span className="text-xs font-black text-white tracking-wide">BERT Model</span>
            </div>
            <span className="text-[9.5px] bg-purple-500/15 text-purple-400 border border-purple-400/20 px-2 py-0.5 rounded-full font-mono uppercase font-bold">NLP</span>
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="flex justify-between text-[8px] text-white/50 font-medium">
              <span>Joy Classification</span>
              <span className="font-mono text-purple-300 font-bold">94.8%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="bg-purple-500 h-full w-[94.8%]" />
            </div>
          </div>
          <div className="text-[8.5px] text-white/40 text-right font-mono mt-1">
            Inference: 12ms
          </div>
        </div>
      );
    case "hackathon":
      return (
        <div className="flex flex-col h-[110px] justify-between font-sans">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs font-black text-white tracking-wide">Hackathons</span>
            </div>
            <span className="text-[9.5px] bg-amber-500/15 text-amber-400 border border-amber-400/20 px-2 py-0.5 rounded-full font-mono uppercase font-bold">Winner</span>
          </div>
          <div className="flex gap-2.5 items-center mt-2.5">
            <div className="size-11 rounded border border-white/10 overflow-hidden shrink-0 bg-red-800">
              <div className="w-full h-full bg-gradient-to-br from-red-600 to-amber-600 flex items-center justify-center text-[9px] font-bold text-white">TEAM</div>
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-white truncate">HP AI Winner</p>
              <p className="text-[8px] text-white/40 truncate">36h Build Sprint</p>
            </div>
          </div>
        </div>
      );
    case "certifications":
      return (
        <div className="flex flex-col h-[110px] justify-between font-sans">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-black text-white tracking-wide">Certifications</span>
            </div>
            <span className="text-[8.5px] text-emerald-400 border border-emerald-400/20 bg-emerald-400/5 px-2 py-0.5 rounded font-mono font-bold uppercase">Done</span>
          </div>
          <div className="mt-2.5 flex gap-2.5 items-center">
            <div className="size-10 rounded bg-gradient-to-tr from-cyan-500 to-emerald-400 flex items-center justify-center text-slate-950 font-black text-xs shrink-0">✓</div>
            <div className="min-w-0 font-sans">
              <p className="text-[10px] font-bold text-white truncate">Azure AI Engineer</p>
              <p className="text-[8px] text-white/40 truncate">Microsoft Verified</p>
            </div>
          </div>
        </div>
      );
    case "journey":
      return (
        <div className="flex flex-col h-[110px] justify-between font-sans">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-rose-400 animate-pulse" />
              <span className="text-xs font-black text-white tracking-wide">Living Journey</span>
            </div>
            <span className="text-[9.5px] text-rose-300 font-mono font-bold">2023-2026</span>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <span className="text-[8px] text-white/40 block uppercase tracking-wider font-semibold">Milestones Completed</span>
            <div className="flex justify-between items-center gap-1.5 text-[8.5px] text-white/50">
              <span className="line-through text-white/30">Basics</span>
              <span className="line-through text-white/30">Robotics</span>
              <span className="text-cyan-300 font-bold">Product</span>
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
}

function OrbitRing({ 
  radius, 
  duration, 
  reverse = false, 
  nodes 
}: { 
  radius: number; 
  duration: number; 
  reverse?: boolean; 
  nodes: { id: string; label: string; icon: React.ElementType; sectionId: string }[] 
}) {
  const rotation = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const controls = animate(rotation, reverse ? -360 : 360, {
      ease: "linear",
      duration,
      repeat: Infinity,
    });
    return () => controls.stop();
  }, [isHovered, reverse, duration, rotation]);

  const counterRotation = useTransform(rotation, (val) => -val);

  return (
    <div 
      className="absolute border border-white/[0.03] rounded-full pointer-events-none flex items-center justify-center"
      style={{
        width: radius * 2,
        height: radius * 2,
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        style={{ rotate: rotation, width: "100%", height: "100%", transformStyle: "preserve-3d" }}
        className="relative"
      >
        {nodes.map((node, index) => {
          const angle = (index * 360) / nodes.length;
          const rad = (angle * Math.PI) / 180;
          const x = radius * Math.cos(rad);
          const y = radius * Math.sin(rad);

          return (
            <motion.div
              key={node.id}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={() => navigateTo(node.sectionId)}
              style={{
                x,
                y,
                rotate: counterRotation, // keep upright!
                transformStyle: "preserve-3d",
              }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer pointer-events-auto group z-20"
            >
              <div 
                style={{ transform: "rotateX(-55deg) rotateY(8deg)" }} // counteract perspective tilt
                className="w-64 rounded-2xl border border-white/10 bg-slate-950/95 p-4.5 shadow-2xl backdrop-blur-md transition-all hover:scale-105 hover:border-cyan-300/45 hover:shadow-[0_0_20px_rgba(6,182,212,0.18)]"
              >
                <HeroOrbitNodeCardContent id={node.id} />
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

function Hero() {
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const card1X = useTransform(springX, [-400, 400], [-45, 45]);
  const card1Y = useTransform(springY, [-400, 400], [-45, 45]);

  const card2X = useTransform(springX, [-400, 400], [45, -45]);
  const card2Y = useTransform(springY, [-400, 400], [45, -45]);

  const portraitX = useTransform(springX, [-400, 400], [-18, 18]);
  const portraitY = useTransform(springY, [-400, 400], [-18, 18]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const roles = ["AI & Data Science Student", "Full-Stack Developer", "Product Builder"];
  const [roleIdx, setRoleIdx] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative z-10 mx-auto max-w-[1800px] px-6 pb-16 pt-8 lg:px-12 min-h-[calc(100vh-80px)] flex flex-col justify-center overflow-hidden"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_auto]">
        {/* Left Column */}
        <motion.div
          className="space-y-6"
          variants={containerVariant}
          initial="hidden"
          animate="show"
        >
          {/* Eyebrow Pill */}
          <motion.div
            variants={itemVariant}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[.05] px-4 py-2 text-sm text-white/70 backdrop-blur-md"
          >
            <span>Hello, I'm</span>
            <span>👋</span>
          </motion.div>

          {/* Name Reveal with Clip Mask */}
          <div className="overflow-hidden py-1">
            <motion.h1
              variants={{
                hidden: { y: "100%", opacity: 0 },
                show: { y: 0, opacity: 1, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="text-6xl font-extrabold leading-[1.04] tracking-[-0.03em] md:text-8xl"
            >
              Mohanavelan{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
                S
              </span>
            </motion.h1>
          </div>

          {/* Subhead with Role Cycler */}
          <motion.div variants={itemVariant} className="max-w-xl space-y-3">
            <div className="h-10 text-xl md:text-2xl font-semibold text-white/90 flex items-center">
              <span className="text-white/40">I am a&nbsp;</span>
              <span className="relative inline-block h-8 overflow-hidden w-80 md:w-[450px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIdx}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="absolute left-0 bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent font-bold"
                  >
                    {roles[roleIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
            <p className="text-lg md:text-xl leading-8 text-white/60">
              Building intelligent systems that solve real-world problems.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={itemVariant} className="flex flex-wrap gap-3">
            <ActionButton onClick={() => navigateTo("projects")}>
              Explore My Work <ArrowRight className="size-4" />
            </ActionButton>
            <ActionButton href={resumeHref} variant="secondary">
              <Download className="size-4" /> View Resume
            </ActionButton>
          </motion.div>

          {/* Social Icons */}
          <motion.div variants={itemVariant} className="flex gap-3">
            {([
              { href: "#", label: "GitHub", icon: Github },
              { href: "#", label: "LinkedIn", icon: Linkedin },
              { href: "mailto:mohanavelan@example.com", label: "Email", icon: Mail },
            ] as { href: string; label: string; icon: React.ElementType }[]).map(({ href, label, icon: Icon }) => (
              <motion.a
                key={label}
                href={href}
                whileHover={CARD_HOVER}
                className="flex size-10 items-center justify-center rounded-full border border-white/12 bg-white/[.05] text-white/55 transition hover:border-cyan-300/40 hover:text-cyan-300"
                aria-label={label}
              >
                <Icon className="size-4" />
              </motion.a>
            ))}
          </motion.div>

          {/* Highlights/Stats Strip */}
          <motion.div
            ref={statsRef}
            variants={itemVariant}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4"
          >
            <StatTile icon={GraduationCap} target={8.06} suffix="" label="CGPA" color="text-cyan-300" decimals={2} active={statsVisible} />
            <StatTile icon={Rocket} target={15} suffix="+" label="Projects" color="text-purple-300" active={statsVisible} />
            <StatTile icon={Award} target={5} suffix="+" label="Certifications" color="text-amber-300" active={statsVisible} />
            <StatTile icon={Trophy} target={3} suffix="+" label="Internships" color="text-emerald-300" active={statsVisible} />
          </motion.div>
        </motion.div>

        {/* Right Column: Avatar + Interactive Orbit System (3D tilted) */}
        <div className="relative hidden lg:flex lg:items-center lg:justify-center" style={{ width: 900, height: 900 }}>
          {/* Slow Ambient glow pulse */}
          <motion.div
            className="absolute inset-0 rounded-full bg-cyan-400/[0.04] blur-3xl pointer-events-none"
            animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Concentric 3D Tilting Orbits container */}
          <div 
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{
              transform: "perspective(1000px) rotateX(55deg) rotateY(-8deg)",
              transformStyle: "preserve-3d",
            }}
          >
            {/* Ring 1 (Radius: 220px) — Projects */}
            <OrbitRing
              radius={220}
              duration={26}
              nodes={[
                { id: "placeprep", label: "PlacePrep", icon: Rocket, sectionId: "projects" },
                { id: "opportunityos", label: "OpportunityOS", icon: BrainCircuit, sectionId: "projects" }
              ]}
            />

            {/* Ring 2 (Radius: 320px) — BERT + Journey */}
            <OrbitRing
              radius={320}
              duration={36}
              reverse
              nodes={[
                { id: "bert", label: "BERT Emotion", icon: Trophy, sectionId: "projects" },
                { id: "journey", label: "Living Journey", icon: CalendarDays, sectionId: "journey" }
              ]}
            />

            {/* Ring 3 (Radius: 415px) — Skills + Certifications */}
            <OrbitRing
              radius={415}
              duration={46}
              nodes={[
                { id: "hackathon", label: "Hackathons", icon: Trophy, sectionId: "achievements" },
                { id: "certifications", label: "Certifications", icon: Award, sectionId: "achievements" }
              ]}
            />
          </div>

          {/* Central Portrait w/ slow floating motion */}
          <motion.div 
            style={{ x: portraitX, y: portraitY }}
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 size-72 overflow-hidden rounded-full border-2 border-cyan-400/50 shadow-[0_0_80px_rgba(6,182,212,0.55)] pointer-events-auto cursor-pointer"
            onClick={() => navigateTo("about")}
          >
            <img
              src={heroPortrait}
              alt="Mohanavelan S"
              className="h-full w-full object-cover object-[52%_18%]"
            />
          </motion.div>

          {/* Floating Asset 1: PlacePrep Coding Lab */}
          <motion.div
            className="absolute left-[-80px] top-4 z-10 w-44 rounded-xl border border-white/8 bg-slate-950/80 p-2.5 shadow-2xl backdrop-blur-md pointer-events-none"
            style={{ x: card1X, y: card1Y }}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex items-center gap-1 border-b border-white/8 pb-1.5 mb-1.5">
              <span className="size-1.5 rounded-full bg-red-400" />
              <span className="size-1.5 rounded-full bg-amber-400" />
              <span className="size-1.5 rounded-full bg-emerald-400" />
              <span className="ml-1 text-[8px] uppercase tracking-wider text-white/30 font-mono">coding_lab.tsx</span>
            </div>
            <pre className="text-[7.5px] text-cyan-300 font-mono leading-normal">
{`const verifyCode = () => {
  const score = analyze(code);
  return score > 0.85;
};`}
            </pre>
          </motion.div>

          {/* Floating Asset 2: OpportunityOS Signal */}
          <motion.div
            className="absolute right-[-80px] bottom-16 z-10 w-40 rounded-xl border border-white/8 bg-slate-950/80 p-2.5 shadow-2xl backdrop-blur-md pointer-events-none"
            style={{ x: card2X, y: card2Y }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <div className="text-[7px] uppercase tracking-[.18em] text-white/40">Active Signals</div>
            <div className="mt-1 flex items-center justify-between text-[9px] font-bold text-emerald-400">
              <span>Stripe Match</span>
              <span>95%</span>
            </div>
            <div className="mt-1 h-1 w-full rounded-full bg-white/5 overflow-hidden">
              <div className="h-full w-[95%] bg-gradient-to-r from-cyan-400 to-emerald-400" />
            </div>
          </motion.div>

          {/* Floating Asset 3: BERT NLP Output */}
          <motion.div
            className="absolute left-[0px] bottom-[-20px] z-10 w-36 rounded-xl border border-white/8 bg-slate-950/80 p-2.5 shadow-2xl backdrop-blur-md pointer-events-none"
            style={{ x: card1Y, y: card2X }}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          >
            <div className="text-[7px] uppercase tracking-[.18em] text-purple-300">BERT Classifier</div>
            <div className="mt-1 flex items-center justify-between text-[8px] text-white/70">
              <span>Emotion: Joy</span>
              <span className="font-mono text-purple-400">94.8%</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator pill */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden flex-col items-center gap-2 lg:flex pointer-events-none"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border border-white/20 p-1.5 bg-slate-950/20 backdrop-blur-sm">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_1px_rgba(34,211,238,0.5)]"
          />
        </div>
      </motion.div>
    </section>
  );
}

function ProgressIntel() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-[10px] text-white/70">
        <span>Readiness Score</span>
        <span className="text-orange-400 font-bold">85%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: "85%" }} transition={{ duration: 1 }} className="h-full bg-gradient-to-r from-orange-500 to-amber-400" />
      </div>
      <div className="flex gap-2 justify-between items-center text-[8px] text-white/40">
        <span>Target: 90%</span>
        <span className="rounded bg-orange-500/10 px-1 text-orange-400 font-semibold">Active</span>
      </div>
    </div>
  );
}

function CodingLab() {
  return (
    <div className="flex flex-col gap-1 font-mono text-[8px] leading-relaxed text-cyan-300">
      <div className="text-white/40">// Auto-verifying snippet...</div>
      <div><span className="text-purple-400">const</span> evaluateCode = (code) =&gt; &#123;</div>
      <div className="pl-2">  <span className="text-purple-400">const</span> metrics = analyzeAST(code);</div>
      <div className="pl-2">  <span className="text-purple-400">return</span> metrics.complexity &lt; 10;</div>
      <div>&#125;;</div>
      <div className="text-emerald-400 mt-0.5">// Result: PASS (O(n) complexity)</div>
    </div>
  );
}

function PlacePrepAnalytics() {
  return (
    <div className="flex flex-col gap-1 text-[9px] text-white/70">
      <div className="flex justify-between border-b border-white/5 pb-1">
        <span>Daily DSA Practice</span>
        <span className="text-emerald-400 font-bold">5 / 5</span>
      </div>
      <div className="flex justify-between border-b border-white/5 pb-1">
        <span>Mock Interviews</span>
        <span className="text-orange-400 font-bold">2 / 3</span>
      </div>
      <div className="flex justify-between">
        <span>Resume Scans</span>
        <span className="text-cyan-400 font-bold">12</span>
      </div>
    </div>
  );
}

function PlacementReadiness() {
  return (
    <div className="flex flex-col items-center gap-1.5 py-1">
      <div className="relative flex size-12 items-center justify-center rounded-full border border-white/10 bg-slate-900/50">
        <span className="text-[11px] font-extrabold text-white">92%</span>
        <svg className="absolute inset-0 size-full -rotate-90">
          <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="transparent" />
          <circle cx="24" cy="24" r="20" stroke="#f97316" strokeWidth="2" strokeDasharray={`${2 * Math.PI * 20}`} strokeDashoffset={`${2 * Math.PI * 20 * (1 - 0.92)}`} fill="transparent" strokeLinecap="round" />
        </svg>
      </div>
      <span className="text-[8px] uppercase tracking-wider text-white/50">Placement Fit</span>
    </div>
  );
}

function FloatingWidget({ name, activeProject }: { name: string; activeProject: string }) {
  let content = null;
  if (name === "Progress Intel") content = <ProgressIntel />;
  else if (name === "Coding Lab") content = <CodingLab />;
  else if (name === "Analytics" || name === "Intelligence Layer") content = <PlacePrepAnalytics />;
  else if (name === "Readiness") content = <PlacementReadiness />;
  else if (name === "Opportunity Feed") {
    content = (
      <div className="flex flex-col gap-1.5 text-[8px] text-white/70">
        <div className="rounded bg-white/5 p-1 border-l-2 border-cyan-400">
          <span className="font-semibold text-white">Frontend Dev @ Stripe</span>
          <div className="text-[7.5px] text-white/40">Match: 95% • 2h ago</div>
        </div>
        <div className="rounded bg-white/5 p-1 border-l-2 border-purple-400">
          <span className="font-semibold text-white">AI Fellow @ Cohere</span>
          <div className="text-[7.5px] text-white/40">Match: 91% • 1d ago</div>
        </div>
      </div>
    );
  } else if (name === "AI Assistant") {
    content = (
      <div className="flex flex-col gap-1 text-[8px] text-white/70">
        <div className="text-white/40 italic">"Find active roles matching NLP..."</div>
        <div className="rounded bg-cyan-950/40 p-1 border border-cyan-400/20 text-cyan-300 font-mono text-[7.5px]">
          Found 3 matches. Top: BERT pipeline engineer.
        </div>
      </div>
    );
  } else if (name === "Opportunity Radar") {
    content = (
      <div className="relative flex h-14 items-center justify-center rounded border border-white/5 bg-black/30 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(6,182,212,0.15)_1px,transparent_1px)] bg-[size:10px_10px]" />
        <span className="animate-ping absolute size-3 rounded-full bg-cyan-400/30" />
        <span className="relative size-1.5 rounded-full bg-cyan-400" />
        <span className="absolute bottom-1 right-1 text-[7px] text-white/30 uppercase tracking-widest font-mono">Radar ON</span>
      </div>
    );
  } else if (name === "Dataset") {
    content = (
      <div className="flex flex-col gap-1 font-mono text-[7.5px] text-purple-300">
        <div className="border-b border-white/5 pb-1 text-white/40">tokens: [CLS] great fit [SEP]</div>
        <div className="flex justify-between text-white/70">
          <span>Attention L4:</span>
          <span className="text-purple-400 font-bold">active</span>
        </div>
        <div className="text-emerald-400">// label: joy (0.94)</div>
      </div>
    );
  } else if (name === "Training Metrics") {
    content = (
      <div className="flex flex-col gap-1 text-[8.5px] text-white/70">
        <div className="flex justify-between">
          <span>Epoch 3 Loss</span>
          <span className="text-purple-400 font-mono font-bold">0.124</span>
        </div>
        <div className="flex justify-between">
          <span>Precision</span>
          <span className="text-cyan-400 font-mono font-bold">94.2%</span>
        </div>
      </div>
    );
  } else if (name === "Emotion Classes") {
    content = (
      <div className="flex flex-col gap-1 text-[8px] text-white/70">
        <div className="flex justify-between items-center">
          <span>Joy</span>
          <div className="h-1.5 w-16 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-[94%] bg-purple-500" />
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span>Surprise</span>
          <div className="h-1.5 w-16 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-[4%] bg-cyan-400" />
          </div>
        </div>
      </div>
    );
  } else if (name === "Feature Set") {
    content = (
      <div className="grid grid-cols-2 gap-1 font-mono text-[7px] text-white/50">
        <div className="bg-white/5 p-0.5 rounded">radius: 17.9</div>
        <div className="bg-white/5 p-0.5 rounded">texture: 10.3</div>
        <div className="bg-white/5 p-0.5 rounded">area: 1001</div>
        <div className="bg-white/5 p-0.5 rounded">smooth: 0.12</div>
      </div>
    );
  } else if (name === "Model Score") {
    content = (
      <div className="flex flex-col gap-1 text-[8.5px] text-white/70">
        <div className="flex justify-between">
          <span>AUC-ROC</span>
          <span className="text-emerald-400 font-mono font-bold">0.978</span>
        </div>
        <div className="flex justify-between">
          <span>F1 Score</span>
          <span className="text-cyan-400 font-mono font-bold">96.5%</span>
        </div>
      </div>
    );
  } else if (name === "Risk Signals") {
    content = (
      <div className="flex flex-col gap-1 text-[8px] text-white/70">
        <div className="flex items-center gap-1.5 text-red-400">
          <span className="size-1.5 rounded-full bg-red-400 animate-pulse" />
          <span className="font-bold">Malignant Risk: High</span>
        </div>
        <span className="text-[7.5px] text-white/40">Confidence level: 98%</span>
      </div>
    );
  } else if (name === "Validation") {
    content = (
      <div className="flex flex-col gap-1 text-[8.5px] text-white/70">
        <div className="flex justify-between">
          <span>5-Fold CV</span>
          <span className="text-emerald-400 font-bold">PASS</span>
        </div>
        <div className="flex justify-between">
          <span>OOB Score</span>
          <span className="text-cyan-400 font-bold">96.8%</span>
        </div>
      </div>
    );
  }

  let accent = "border-orange-500/30 text-orange-400";
  if (activeProject === "OpportunityOS") accent = "border-cyan-500/30 text-cyan-400";
  else if (activeProject === "BERT Emotion Analysis") accent = "border-purple-500/30 text-purple-400";
  else if (activeProject === "Breast Cancer Prediction") accent = "border-emerald-500/30 text-emerald-400";

  return (
    <div className="rounded-xl border border-white/8 bg-slate-950/75 p-3 shadow-2xl backdrop-blur-md">
      <div className="mb-2 text-[8px] font-bold uppercase tracking-[0.15em] text-white/40 flex items-center justify-between">
        <span>{name}</span>
        <span className={`size-1 rounded-full bg-current ${accent.split(" ")[1]}`} />
      </div>
      {content}
    </div>
  );
}

function ProjectExplorer({ onOpenProject }: { onOpenProject: (proj: any) => void }) {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const project = projects[activeProjectIdx];

  return (
    <RevealSection id="projects" className="relative z-10 mx-auto max-w-[1700px] px-6 py-20 lg:px-12 overflow-hidden">
      {/* Dynamic ambient color background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            background: project.name === "PlacePrep"
              ? "radial-gradient(circle 400px at 70% 50%, rgba(249,115,22,0.06), transparent 80%)"
              : project.name === "OpportunityOS"
              ? "radial-gradient(circle 400px at 70% 50%, rgba(6,182,212,0.06), transparent 80%)"
              : project.name === "BERT Emotion Analysis"
              ? "radial-gradient(circle 400px at 70% 50%, rgba(168,85,247,0.06), transparent 80%)"
              : "radial-gradient(circle 400px at 70% 50%, rgba(16,185,129,0.06), transparent 80%)"
          }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 blur-[100px]"
        />
      </div>

      <div className="relative z-10 mb-10">
        <SectionTitle
          eyebrow="✦ Interactive Workspaces"
          title="Dynamic Project Environments"
          copy="Click through my core products and research platforms to interact with their system states in real-time."
        />
      </div>

      <div className="relative z-10 grid gap-8 grid-cols-1 lg:grid-cols-[280px_1.1fr_1.3fr]">
        {/* Left Column: Project Navigation */}
        <div className="flex flex-row lg:flex-col gap-2.5 overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 border-b lg:border-b-0 lg:border-r border-white/15 pr-0 lg:pr-8 scrollbar-hide">
          {projects.map((proj, idx) => {
            const active = idx === activeProjectIdx;
            return (
              <button
                key={proj.name}
                onClick={() => setActiveProjectIdx(idx)}
                className={`group flex items-center gap-4 rounded-xl px-5 py-4 text-left transition-all cursor-pointer w-full shrink-0 lg:shrink ${
                  active 
                    ? "bg-white/[0.05] border border-white/10 shadow-lg text-white" 
                    : "border border-transparent text-white/50 hover:text-white/80 hover:bg-white/[0.02]"
                }`}
              >
                <span className={`flex size-8 items-center justify-center rounded-lg text-sm font-bold transition ${
                  active ? "bg-cyan-400 text-slate-950" : "bg-white/10 text-white"
                }`}>
                  {proj.icon}
                </span>
                <div className="flex flex-col">
                  <span className="text-sm md:text-base font-bold leading-tight">{proj.name}</span>
                  <span className="text-[10px] uppercase tracking-wider text-white/30">{proj.tag}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Center Column: Project Details */}
        <div className="flex flex-col justify-between min-h-[460px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={project.name}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="space-y-6"
            >
              <div>
                <span className="rounded-full border border-white/10 bg-white/[.045] px-3.5 py-1 text-xs text-cyan-200">
                  {project.tag}
                </span>
                <h3 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5.5xl text-white uppercase">{project.name}</h3>
                <p className="mt-4 text-base md:text-lg leading-relaxed text-white/60">{project.description}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/8 bg-white/[0.01] p-6">
                  <p className="text-sm font-bold uppercase tracking-[.18em] text-cyan-200">The Problem</p>
                  <p className="mt-2 text-xs md:text-sm leading-relaxed text-white/52">{project.problem}</p>
                </div>
                <div className="rounded-xl border border-white/8 bg-white/[0.01] p-6">
                  <p className="text-sm font-bold uppercase tracking-[.18em] text-purple-300">The Solution</p>
                  <p className="mt-2 text-xs md:text-sm leading-relaxed text-white/52">{project.solution}</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-white/40">Technology Stack</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span 
                      key={item} 
                      className="rounded-lg border border-white/8 bg-white/[.04] px-4 py-2 text-sm text-white/70 font-mono"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-white/8 pt-6">
            <ActionButton onClick={() => onOpenProject(project)}>
              Enter Workspace <MonitorPlay className="size-4 animate-pulse" />
            </ActionButton>
            <ActionButton href={project.demo} variant="secondary">Live Demo <ExternalLink className="size-4" /></ActionButton>
            <ActionButton href={project.github} variant="secondary"><Github className="size-4" /> GitHub</ActionButton>
          </div>
        </div>

        {/* Right Column: Video Panel + Floating Widgets */}
        <div className="relative flex flex-col justify-center min-h-[460px] overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-6">
          <div className="absolute inset-0 z-0">
            <AnimatePresence mode="wait">
              <motion.video
                key={project.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.35 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                src={
                  project.name === "PlacePrep" 
                    ? "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0227e3dc1643d54d2496ad847ca45a6&profile_id=139&oauth2_token_id=57447761"
                    : project.name === "OpportunityOS"
                    ? "https://player.vimeo.com/external/538571007.hd.mp4?s=d85202868ff1c9b68e5399580a15e6a9ee82b6e5&profile_id=174&oauth2_token_id=57447761"
                    : "https://player.vimeo.com/external/435674703.hd.mp4?s=6f481e355c3c0abf19bb4459f1ad5d2886f4ef64&profile_id=174&oauth2_token_id=57447761"
                }
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover filter brightness-75 contrast-110"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/20" />
          </div>

          <div className="absolute top-4 left-4 flex items-center gap-1.5 z-20">
            <span className="size-2 rounded-full bg-red-400/80" />
            <span className="size-2 rounded-full bg-amber-400/80" />
            <span className="size-2 rounded-full bg-emerald-400/80" />
          </div>
          <div className="absolute top-4 right-4 text-[9px] uppercase tracking-[.2em] text-white/35 z-20 font-mono">system_status: ACTIVE</div>

          {/* Live Floating Widgets */}
          <div className="relative z-10 grid grid-cols-2 gap-3 p-2 mt-6">
            {project.windows.map((win, idx) => {
              const floatY = idx % 2 === 0 ? [-3, 3, -3] : [3, -3, 3];
              const floatDuration = idx % 2 === 0 ? 5 + idx : 4 + idx;
              return (
                <motion.div
                  key={win}
                  animate={{ y: floatY }}
                  transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut" }}
                >
                  <FloatingWidget name={win} activeProject={project.name} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

function MockCertificateThumbnail({ title, issuer }: { title: string; issuer: string }) {
  return (
    <div className="w-full h-full relative bg-slate-900 border-4 border-amber-500/20 p-3 flex flex-col justify-between text-center overflow-hidden font-serif select-none">
      {/* Decorative inner border */}
      <div className="absolute inset-1 border border-amber-500/10 pointer-events-none" />
      {/* Background watermark/seal */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-20 rounded-full border border-amber-500/5 flex items-center justify-center rotate-12 opacity-40 pointer-events-none">
        <span className="text-[5px] font-sans font-bold text-amber-500/10 tracking-widest uppercase">VERIFIED</span>
      </div>

      {/* Header */}
      <div className="space-y-0.5 relative z-10">
        <h5 className="text-[6.5px] uppercase tracking-[0.2em] text-amber-400 font-bold font-sans">Certificate of Completion</h5>
        <div className="h-[1px] w-6 bg-amber-500/25 mx-auto" />
      </div>

      {/* Body */}
      <div className="space-y-0.5 relative z-10 my-auto">
        <p className="text-[4.5px] text-white/40 italic font-sans">This is to certify that</p>
        <h6 className="text-[8px] font-extrabold text-white tracking-tight leading-none uppercase">MOHANAVELAN S</h6>
        <p className="text-[4.5px] text-white/35 leading-tight font-sans max-w-[85%] mx-auto">
          has successfully completed all requirements for
        </p>
        <p className="text-[7.5px] font-bold text-cyan-300 leading-tight block truncate px-1">{title}</p>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-end border-t border-white/5 pt-1 relative z-10 font-sans">
        <div className="text-left">
          <span className="text-[4px] block text-white/30">ISSUER</span>
          <span className="text-[5.5px] font-bold text-white/70">{issuer}</span>
        </div>
        
        {/* Seal Stamp */}
        <div className="size-5 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center rotate-[-15deg]">
          <span className="text-[3.5px] font-bold text-amber-400 tracking-tighter">SECURE</span>
        </div>
        
        <div className="text-right">
          <span className="text-[4px] block text-white/30">CREDENTIAL ID</span>
          <span className="text-[4px] font-mono text-cyan-400/80">MV-{(title + issuer).length}</span>
        </div>
      </div>
    </div>
  );
}

function PolaroidStack({ items, currentIndex, onNext, onPreview }: { items: any[]; currentIndex: number; onNext: () => void; onPreview: (url: string) => void }) {
  const stackItems = [];
  for (let i = 0; i < Math.min(items.length, 3); i++) {
    const itemIdx = (currentIndex + i) % items.length;
    stackItems.push({ item: items[itemIdx], depth: i });
  }

  stackItems.reverse();

  return (
    <div className="relative w-72 h-[340px] mx-auto flex items-center justify-center select-none">
      {stackItems.map(({ item, depth }) => {
        const isTop = depth === 0;
        const rotate = isTop ? -2 : depth === 1 ? 4 : -5;
        const yOffset = depth * 12;
        const scale = 1 - depth * 0.05;
        const opacity = 1 - depth * 0.25;

        const preview = item.photos && item.photos[0] ? item.photos[0] : "";
        const isPdf = preview.endsWith(".pdf");
        const isImage = !isPdf && preview !== "";

        return (
          <motion.div
            key={`${item.title}-${depth}`}
            style={{ zIndex: 10 - depth }}
            animate={{
              scale,
              y: yOffset,
              rotate,
              opacity,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            whileHover={isTop ? { scale: 1.03, rotate: 1 } : {}}
            onClick={() => {
              if (isTop) {
                onNext();
              }
            }}
            className={`absolute w-64 rounded-lg border border-white/10 bg-slate-900 p-3 pb-6 shadow-[0_15px_35px_rgba(0,0,0,0.5)] cursor-pointer flex flex-col ${
              isTop ? "ring-1 ring-white/20" : "pointer-events-none"
            }`}
          >
            {/* Polaroid Media area */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-black/40 border border-white/5">
              {item.type === "certification" ? (
                <MockCertificateThumbnail title={item.title} issuer={item.date} />
              ) : isImage ? (
                <img src={preview} alt={item.title} className="h-full w-full object-cover" />
              ) : isPdf ? (
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-white/[.08] to-white/[.02] text-[9px] uppercase tracking-[.2em] text-white/40">
                  PDF Proof
                </div>
              ) : (
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-cyan-500/10 to-purple-500/10 text-[9px] uppercase tracking-[.2em] text-white/40">
                  No Image
                </div>
              )}

              {isTop && preview && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPreview(preview);
                  }}
                  className="absolute bottom-2 right-2 rounded bg-black/85 border border-white/15 px-2 py-0.5 text-[8px] font-bold text-cyan-300 transition hover:bg-black hover:text-white pointer-events-auto"
                >
                  View Full
                </button>
              )}
            </div>

            {/* Polaroid Caption */}
            <div className="mt-4 text-center">
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-cyan-400/80">{item.category}</span>
              <p className="mt-1 font-mono text-[10px] text-white/60 font-semibold truncate px-2">{item.title}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function Achievements() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activePreview, setActivePreview] = useState<string | null>(null);

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  const allAchievementsAndCertifications = useMemo(() => {
    const originalMapped = achievements.map(item => ({
      ...item,
      type: "achievement" as const,
      displayCategory: item.category.includes("Hackathon") ? "Hackathons" : item.category
    }));
    
    const certsMapped = credentialGroups.flatMap(group => 
      group.items.map(item => ({
        category: "Certifications",
        displayCategory: "Certifications",
        title: item.title,
        date: item.issuer,
        photos: [item.preview],
        tags: [item.issuer, "Verified"],
        type: "certification" as const,
        context: `Official credential issued by ${item.issuer}.`,
        description: `Successfully completed all certification requirements, practical labs and assessments.`,
        learnings: "Industry-standard methodologies, cloud infrastructure, AI model deployments and verification skills."
      }))
    );

    return [...originalMapped, ...certsMapped];
  }, []);

  const categories = useMemo(() => {
    return ["All", "Hackathons", "Certifications", "Workshops", "Conferences", "Leadership"];
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return allAchievementsAndCertifications;
    return allAchievementsAndCertifications.filter(a => a.displayCategory === activeCategory);
  }, [activeCategory, allAchievementsAndCertifications]);

  const currentItem = filtered[currentIndex] || null;

  const handleNext = () => {
    if (filtered.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % filtered.length);
  };

  return (
    <RevealSection id="achievements" className="relative z-10 mx-auto max-w-[1700px] px-6 py-20 lg:px-12">
      <div className="mb-6">
        <SectionTitle
          eyebrow="✦ Milestones & Proof"
          title="Memory Gallery"
          copy="Click on the polaroids to flip through the deck and explore detailed logs of my journey."
        />
      </div>

      {/* Category filter pills */}
      <div className="mb-10 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            {activeCategory === cat && (
              <motion.span
                layoutId="active-achievement-cat"
                className="absolute inset-0 rounded-full border border-cyan-300/30 bg-cyan-300/10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className={`relative z-10 ${activeCategory === cat ? "text-cyan-200" : "text-white/50 hover:text-white/80"}`}>
              {cat}
            </span>
          </button>
        ))}
      </div>

      {/* Polaroid & Log Layout */}
      <div className="grid gap-12 grid-cols-1 md:grid-cols-[300px_1fr] items-center">
        {/* Polaroid Stack */}
        <div className="flex flex-col items-center">
          {filtered.length > 0 ? (
            <>
              <PolaroidStack 
                items={filtered} 
                currentIndex={currentIndex} 
                onNext={handleNext} 
                onPreview={(url) => setActivePreview(url)} 
              />
              <span className="mt-4 text-[10px] uppercase tracking-wider text-white/30 font-mono">
                Card {currentIndex + 1} of {filtered.length} • Click card to cycle
              </span>
            </>
          ) : (
            <div className="h-64 flex items-center justify-center text-white/30 text-xs">
              No milestones in this category.
            </div>
          )}
        </div>

        {/* Storytelling Log */}
        <div className="min-h-[280px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {currentItem ? (
              <motion.div
                key={`${currentItem.title}-${currentIndex}`}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-cyan-500/10 border border-cyan-400/20 px-3 py-0.5 text-[10px] font-bold text-cyan-300 uppercase tracking-widest">
                    {currentItem.category}
                  </span>
                  <span className="text-xs text-white/40 font-semibold">{currentItem.date}</span>
                </div>

                <h4 className="text-2xl font-extrabold text-white tracking-tight leading-tight">{currentItem.title}</h4>

                {currentItem.context && (
                  <div className="border-l-2 border-white/10 pl-3">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Context</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">{currentItem.context}</p>
                  </div>
                )}

                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Overview</p>
                  <p className="text-xs leading-relaxed text-white/70">{currentItem.description}</p>
                </div>

                {currentItem.learnings && (
                  <div className="rounded-xl border border-white/5 bg-white/[0.015] p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-300">Key Learnings & Takeaways</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/55">{currentItem.learnings}</p>
                  </div>
                )}

                {currentItem.tags && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {currentItem.tags.map((tag: string) => (
                      <span key={tag} className="rounded-full bg-white/[.03] border border-white/8 px-2.5 py-0.5 text-[9px] text-white/45">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      {/* Fullscreen Certificate Modal */}
      <AnimatePresence>
        {activePreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePreview(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] max-w-4xl w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 p-2 shadow-2xl backdrop-blur-2xl"
            >
              <button
                onClick={() => setActivePreview(null)}
                className="absolute right-4 top-4 z-50 flex size-8 items-center justify-center rounded-full bg-slate-950/85 border border-white/10 text-white/70 transition hover:text-white hover:border-cyan-300/30 cursor-pointer"
              >
                ✕
              </button>
              {activePreview.endsWith(".pdf") ? (
                <iframe src={activePreview} className="h-[80vh] w-full rounded-xl border-none bg-white/5" title="Certificate Preview" />
              ) : (
                <img src={activePreview} alt="Certificate Preview" className="max-h-[80vh] w-full rounded-xl object-contain mx-auto" />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </RevealSection>
  );
}

function Journey() {
  const [expandedYear, setExpandedYear] = useState<string | null>("2026");
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const handleYearClick = (year: string) => {
    setExpandedYear(year);
    const element = document.getElementById(`journey-year-${year}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <RevealSection id="journey" className="relative z-10 mx-auto max-w-[1500px] px-6 py-20 lg:px-12">
      <div className="mb-12 text-center md:text-left">
        <SectionTitle
          eyebrow="✦ Career & Milestone Map"
          title="Interactive Journey Path"
          copy="A high-fidelity visualization of my engineering timeline, from foundational studies to deploying full-stack products."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.5fr] gap-12 items-start" ref={containerRef}>
        
        {/* Left Sticky Panel: Career Index Stats & Jump Map */}
        <div className="lg:sticky lg:top-28 space-y-6">
          {/* Quick Metrics */}
          <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6 space-y-4">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/30">Career Index Summary</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[9px] font-mono text-white/40 block">YEARS ACTIVE</span>
                <span className="text-xl font-black text-cyan-300 font-mono">4+ Years</span>
              </div>
              <div>
                <span className="text-[9px] font-mono text-white/40 block">SHIPPED PROJECTS</span>
                <span className="text-xl font-black text-purple-300 font-mono">6+ Apps</span>
              </div>
              <div>
                <span className="text-[9px] font-mono text-white/40 block">HACKATHONS</span>
                <span className="text-xl font-black text-amber-300 font-mono">3 Complete</span>
              </div>
              <div>
                <span className="text-[9px] font-mono text-white/40 block">AI INTERACTION</span>
                <span className="text-xl font-black text-emerald-300 font-mono">92% Core</span>
              </div>
            </div>
          </div>

          {/* Timeline Node Nav */}
          <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/30 mb-4">Chronological Jump Index</h4>
            <div className="flex flex-col gap-2.5">
              {journey.map((item) => {
                const isActive = expandedYear === item.year;
                return (
                  <button
                    key={item.year}
                    onClick={() => handleYearClick(item.year)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isActive 
                        ? "border-cyan-500/30 bg-cyan-400/5 text-cyan-200" 
                        : "border-white/5 bg-transparent text-white/50 hover:border-white/10 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`size-2 rounded-full ${isActive ? "bg-cyan-400 animate-pulse" : "bg-white/20"}`} />
                      <span className="text-xs font-mono font-bold">{item.year}</span>
                    </div>
                    <span className="text-[9px] font-mono truncate max-w-[120px] text-white/30 text-right">{item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right timeline path */}
        <div className="relative">
          {/* SVG Connector Path */}
          <svg className="absolute left-[22px] top-8 bottom-8 w-[6px] h-full hidden md:block overflow-visible" fill="none">
            <line x1="3" y1="0" x2="3" y2="100%" stroke="rgba(255,255,255,0.05)" strokeWidth="5" />
            <motion.line
              x1="3" y1="0" x2="3" y2="100%"
              stroke="url(#journeyGradient)"
              strokeWidth="5"
              style={{ pathLength: scrollYProgress }}
            />
            <defs>
              <linearGradient id="journeyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#fb923c" />
              </linearGradient>
            </defs>
          </svg>

          <div className="space-y-12">
            {journey.map((item, i) => {
              const isExpanded = expandedYear === item.year;
              return (
                <motion.div
                  key={item.year}
                  id={`journey-year-${item.year}`}
                  className="relative md:pl-20"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: DUR, ease: EASE, delay: i * 0.08 }}
                >
                  {/* Interactive Node Indicator */}
                  <span 
                    onClick={() => setExpandedYear(isExpanded ? null : item.year)}
                    className={`absolute left-0 top-5.5 hidden size-12 items-center justify-center rounded-full border transition-all cursor-pointer z-20 md:flex text-sm font-mono font-bold ${
                      isExpanded 
                        ? "border-cyan-400 bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.5)]" 
                        : "border-white/20 bg-slate-950 text-white/60 hover:border-cyan-400/50 hover:text-cyan-200"
                    }`}
                  >
                    {item.year.slice(2)}
                  </span>

                  <div 
                    onClick={() => setExpandedYear(isExpanded ? null : item.year)}
                    className={`group border rounded-2xl p-8 bg-slate-950/40 backdrop-blur-sm transition-all cursor-pointer ${
                      isExpanded 
                        ? "border-cyan-500/30 bg-slate-950/80 shadow-[0_12px_40px_rgba(6,182,212,0.08)]" 
                        : "border-white/5 hover:border-white/12 hover:bg-white/[0.015]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-mono uppercase tracking-[.22em] text-cyan-300">{item.year}</span>
                        <h3 className="mt-1.5 text-2xl font-extrabold text-white group-hover:text-cyan-300 transition-colors">{item.title}</h3>
                      </div>
                      <span className="text-[10px] text-white/30 font-mono uppercase tracking-wider bg-white/[0.03] border border-white/5 px-3 py-1.5 rounded-full">
                        {isExpanded ? "Collapse ▲" : "Expand ▼"}
                      </span>
                    </div>

                    <p className="mt-4 text-sm md:text-base leading-relaxed text-white/60">{item.description}</p>
                    <p className="mt-2.5 text-xs md:text-sm italic leading-relaxed text-white/45">Learned: {item.learnings}</p>

                    {/* Expanded Proof Details */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-6 pt-6 border-t border-white/5 grid gap-6 grid-cols-1 sm:grid-cols-[1.1fr_1.3fr] items-center">
                            {/* Left: Milestones */}
                            <div className="space-y-3.5">
                              <p className="text-[10px] font-mono uppercase tracking-wider text-white/40">Milestones & Achievements</p>
                              <div className="flex flex-wrap gap-2">
                                {item.proof ? (
                                  item.proof.map((p) => (
                                    <span key={p} className="rounded-full border border-white/8 bg-white/[0.03] px-3.5 py-1 text-xs text-white/60">
                                      ✓ {p}
                                    </span>
                                  ))
                                ) : (
                                  <span className="text-xs text-white/30 italic font-mono">Foundational studies</span>
                                )}
                              </div>
                            </div>

                            {/* Right: Polaroid proofs collage inside expandable area */}
                            <div className="flex items-center gap-4 overflow-x-auto py-2.5 scrollbar-hide">
                              {item.photos.map((photo, pIdx) => (
                                <motion.div
                                  key={photo}
                                  initial={{ rotate: -8, scale: 0.85, opacity: 0 }}
                                  animate={{ rotate: pIdx % 2 === 0 ? -3 : 3, scale: 1, opacity: 1 }}
                                  transition={{ type: "spring", stiffness: 100, damping: 12, delay: pIdx * 0.05 }}
                                  className="relative w-40 shrink-0 aspect-[4/3] rounded-xl border border-white/10 bg-slate-900 p-1.5 shadow-xl overflow-hidden"
                                >
                                  <img 
                                    src={photo} 
                                    alt="Proof document" 
                                    className="h-full w-full object-cover rounded-lg" 
                                  />
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </RevealSection>
  );
}

function BrandIcon({ name, className = "size-8" }: { name: string; className?: string }) {
  switch (name.toLowerCase()) {
    case "python":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M14.25.18c.9.2 1.66.75 2 1.58l.08.18v2.1h-4.3c-2.3 0-3 .6-3 3v2.8h-2c-1.8 0-3.3 1.5-3.3 3.3v2c0 1.8 1.5 3.3 3.3 3.3h1.3v-1.7c0-2.3.7-3 3-3h4.3c2.3 0 3-.7 3-3v-2.8h2c1.8 0 3.3-1.5 3.3-3.3v-2c0-1.8-1.5-3.3-3.3-3.3H20c0-2.3-.7-3-3-3h-2.75z" fill="#3776AB" />
          <path d="M9.75 23.82c-.9-.2-1.66-.75-2-1.58l-.08-.18v-2.1h4.3c2.3 0 3-.6 3-3v-2.8h2c1.8 0 3.3-1.5 3.3-3.3v-2c0-1.8-1.5-3.3-3.3-3.3h-1.3v1.7c0 2.3-.7 3-3 3h-4.3c-2.3 0-3 .7-3 3v2.8h-2c-1.8 0-3.3 1.5-3.3 3.3v2c0 1.8 1.5 3.3 3.3 3.3H4c0 2.3.7 3 3 3h2.75z" fill="#FFE873" />
        </svg>
      );
    case "java":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M2 18.5c0 1.5 1.5 2.5 3.5 3s4.5.5 6.5.5 4.5-.2 5.5-.7 1.5-1.3 1.5-2.3c0-.8-.3-1.4-1-1.9s-1.7-.8-3-1c-1.3-.2-2.7-.3-4-.3s-2.7 0-3.7.1c-1 .1-1.8.3-2.3.5-.5.2-1 .4-1.3.7-.3.2-.7.6-.7 1.4zm18.5-5.5c-1 0-1.8.4-2.5 1.1-.7.7-1 1.7-1 3 0 1.2.3 2.2 1 3s1.5 1.2 2.5 1.2c.9 0 1.7-.4 2.2-1.1.5-.7.8-1.7.8-3 0-1.2-.3-2.2-.8-3-.5-.7-1.3-1.2-2.2-1.2z" fill="#F89820" />
          <path d="M12.5 3c-.5 0-1 .2-1.4.5-.4.3-.7.8-.7 1.3 0 .8.5 1.5 1.5 2s2.5.8 4.5 1c2 .2 3.8.3 5.3.3h.8c.8 0 1.5-.2 1.9-.5.4-.3.6-.8.6-1.3 0-.8-.5-1.5-1.5-2s-2.5-.8-4.5-1c-2-.2-3.8-.3-5.3-.3z" fill="#5382A1" />
        </svg>
      );
    case "javascript":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <rect width="24" height="24" rx="3" fill="#F7DF1E" />
          <text x="13" y="19" fontSize="13" fontWeight="bold" fontFamily="sans-serif" fill="#000">JS</text>
        </svg>
      );
    case "typescript":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <rect width="24" height="24" rx="3" fill="#3178C6" />
          <text x="12" y="19" fontSize="12" fontWeight="bold" fontFamily="sans-serif" fill="#FFF">TS</text>
        </svg>
      );
    case "cpp":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm-1 14.5c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5c1.8 0 3.3 1 4 2.5l-1.8.8c-.4-.8-1.2-1.3-2.2-1.3-1.4 0-2.5 1.1-2.5 2.5s1.1 2.5 2.5 2.5c1 0 1.8-.5 2.2-1.3l1.8.8c-.7 1.5-2.2 2.5-4 2.5z" fill="#00599C" />
          <path d="M18.5 11h-1.5V9.5h-1V11h-1.5v1h1.5v1.5h1V12h1.5v-1zm4 0h-1.5V9.5h-1V11H18.5v1h1.5v1.5h1V12h1.5v-1z" fill="#00599C" />
        </svg>
      );
    case "sql":
    case "postgres":
    case "mysql":
    case "databases":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <ellipse cx="12" cy="5" rx="9" ry="3" fill="#336791" stroke="#336791" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" fill="none" stroke="#336791" />
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" fill="none" stroke="#336791" />
        </svg>
      );
    case "react":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 11.38c0-.36-.28-.7-.78-.97-1.4-.77-3.72-1.2-6.52-1.2h-.1c-1.57-2.36-3.4-4.22-5.4-5.32-1.28-.7-2.45-1-3.4-.73-.9.27-1.57.94-1.92 1.9-.62 1.76-.02 4.4 1.73 7.37-2.9 1.15-5.2 2.54-6.55 4-.86.93-1.26 1.83-1.16 2.65.1.86.7 1.62 1.68 2.12 1.4.72 3.73 1.12 6.52 1.12h.1c1.57 2.37 3.4 4.23 5.4 5.3 1.28.7 2.45 1 3.4.73.9-.27 1.57-.93 1.92-1.9.62-1.76.02-4.4-1.73-7.37 2.9-1.15 5.2-2.54 6.55-4 .86-.93 1.26-1.83 1.16-2.65zm-12 3.62c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" fill="#61DAFB" />
        </svg>
      );
    case "node":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L1.73 5.92v12.16L12 24l10.27-5.92V5.92L12 0zm-1 19.33L4.62 15.1v-6.24L11 12.51v6.82zm1-.7l6.38-4.22v-6.24L13 12.51v6.12z" fill="#339933" />
        </svg>
      );
    case "spring":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.5 15.5c-.83.83-2.17.83-3 0l-3-3-1.5 1.5c-.83.83-2.17.83-3 0s-.83-2.17 0-3l4.5-4.5c.83-.83 2.17-.83 3 0s.83 2.17 0 3l-3 3 1.5 1.5c.83.83.83 2.17 0 3z" fill="#6DB33F" />
        </svg>
      );
    case "express":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="5" width="20" height="14" rx="2" fill="#333" />
          <text x="4" y="14" fontSize="6" fontWeight="bold" fontFamily="sans-serif" fill="#FFF">Express</text>
        </svg>
      );
    case "nextjs":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0a12 12 0 1 0 12 12A12.013 12.013 0 0 0 12 0zm6.1 18.25l-7.4-9.6H9.2v7.2H7.7v-9.6h1.9l6.9 9.1v-9.1h1.5v12.4z" fill="#000000" />
        </svg>
      );
    case "mongodb":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C9 4 5 8 5 12c0 3.87 3.13 7 7 7s7-3.13 7-7c0-4-4-8-7-12zm-1 15V6.75c-1.5.75-2.5 2.25-2.5 4.25S9.5 14.25 11 15zm2 0c1.5-.75 2.5-2.25 2.5-4.25S15.5 7.5 14 6.75V15z" fill="#47A248" />
        </svg>
      );
    case "redis":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L2 5v14l10 5 10-5V5L12 0zm-8 6.5L12 3l8 3.5v3L12 13 4 9.5v-3z" fill="#DC382D" />
          <path d="M4 11.5L12 15l8-3.5v3L12 21l-8-6.5v-3z" fill="#DC382D" />
        </svg>
      );
    case "git":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.55 11.89L12.11.45a1.6 1.6 0 0 0-2.26 0L8.4 1.9l3.35 3.35a1.88 1.88 0 0 1 .6 1.63 1.88 1.88 0 0 1-1.63.6A1.88 1.88 0 0 1 9.1 6.85L5.75 3.5 1.45 7.8a1.6 1.6 0 0 0 0 2.26l11.44 11.44a1.6 1.6 0 0 0 2.26 0l9.4-9.4a1.6 1.6 0 0 0 0-2.21z" fill="#F05032" />
        </svg>
      );
    case "docker":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.98 8.002h2.119v-2.12h-2.12v2.12zm-2.65 0h2.119V5.88h-2.12v2.12zm-.002-2.65h2.12v-2.12h-2.12v2.12zM8.68 8.002H10.8v-2.12H8.68v2.12zm-2.65 0h2.12v-2.12H8.68v2.12zm-.002-2.65h2.12v-2.12h-2.12v2.12zm-2.65 5.3H5.5V8.53H3.38v2.12zm-.002-2.65h2.12v-2.12h-2.12v2.12zm0-2.65h2.12v-2.12h-2.12v2.12zm20.35 4.77c-.12-1.2-.85-2.25-1.95-2.5-1.2-.28-2.52.28-3.12 1.35-.12-.08-.25-.13-.38-.18V2.12c0-1.17-.95-2.12-2.12-2.12s-2.12.95-2.12 2.12v1.06c0 1.17-.95 2.12-2.12 2.12H7.28c-1.17 0-2.12.95-2.12 2.12v3.7H3.04c-1.17 0-2.12.95-2.12 2.12v2.12c0 4.14 3.36 7.5 7.5 7.5h11.12c4.14 0 7.5-3.36 7.5-7.5v-1.6c0-.52-.15-1.02-.45-1.45z" fill="#2496ED" />
        </svg>
      );
    case "azure":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M5.4 19L2 15l8.6-11L14 8l-8.6 11zm13.2 0l-5.4-8 3.4-3 5.4 7-3.4 4z" fill="#0089D6" />
        </svg>
      );
    case "figma":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C8.7 0 6 2.7 6 6v3c0 3.3 2.7 6 6 6s6-2.7 6-6V6c0-3.3-2.7-6-6-6zm0 18c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6V18h-6z" fill="#F24E1E" />
          <circle cx="9" cy="6" r="3" fill="#FF7262" />
          <circle cx="9" cy="12" r="3" fill="#A259FF" />
          <circle cx="15" cy="6" r="3" fill="#1ABC9C" />
          <circle cx="15" cy="12" r="3" fill="#1ABC9C" />
        </svg>
      );
    case "postman":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm1.5 17.25c-.83.83-2.17.83-3 0l-3-3-1.5 1.5c-.83.83-2.17.83-3 0s-.83-2.17 0-3l4.5-4.5c.83-.83 2.17-.83 3 0s.83 2.17 0 3l-3 3 1.5 1.5c.83.83.83 2.17 0 3z" fill="#FF6C37" />
          <path d="M18 6l-3.5 3.5 1.5 1.5L19.5 7.5 18 6z" fill="#FF6C37" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
      );
  }
}

const BRAND_COLORS: Record<string, string> = {
  python: "rgba(55, 118, 171, 0.15)",
  java: "rgba(248, 152, 32, 0.15)",
  javascript: "rgba(247, 223, 30, 0.12)",
  typescript: "rgba(49, 120, 198, 0.15)",
  cpp: "rgba(0, 89, 156, 0.15)",
  sql: "rgba(51, 103, 145, 0.15)",
  postgres: "rgba(51, 103, 145, 0.15)",
  mysql: "rgba(51, 103, 145, 0.15)",
  react: "rgba(97, 218, 251, 0.15)",
  node: "rgba(51, 153, 51, 0.15)",
  spring: "rgba(109, 179, 63, 0.15)",
  express: "rgba(255, 255, 255, 0.1)",
  nextjs: "rgba(255, 255, 255, 0.1)",
  mongodb: "rgba(71, 162, 72, 0.15)",
  redis: "rgba(220, 56, 45, 0.15)",
  git: "rgba(240, 80, 50, 0.15)",
  docker: "rgba(36, 150, 237, 0.15)",
  azure: "rgba(0, 137, 214, 0.15)",
  figma: "rgba(242, 78, 30, 0.15)",
  postman: "rgba(255, 108, 55, 0.15)"
};

function SkillCard({ skill, index, onOpenSkill }: { skill: any; index: number; onOpenSkill: (name: string) => void }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const color = BRAND_COLORS[skill.logo] || "rgba(34, 211, 238, 0.12)";
  const borderGlow = color.replace("0.15", "0.35").replace("0.12", "0.32").replace("0.1", "0.25");
  const hasProfile = skill.name === "Python" || skill.name === "Java" || skill.name === "Spring Boot" || skill.name === "SQL" || skill.name === "PostgreSQL" || skill.name === "AI/ML" || skill.name === "NLP" || skill.name === "LLMs" || skill.name === "BERT" || skill.name === "Azure";

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => hasProfile && onOpenSkill(skill.name === "Python" ? "AI/ML" : skill.name)}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, delay: index * 0.03, ease: EASE }}
      whileHover={hasProfile ? { y: -6, scale: 1.02 } : { y: -4 }}
      className={`group relative flex flex-col items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 p-8 text-center overflow-hidden min-h-[170px] ${
        hasProfile ? "cursor-pointer hover:border-cyan-400/40 shadow-lg shadow-cyan-500/[0.02]" : "cursor-default"
      }`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: useMotionTemplate`radial-gradient(110px circle at ${mouseX}px ${mouseY}px, ${color}, transparent 80%)`,
          border: `1px solid ${borderGlow}`
        }}
      />
      {hasProfile && (
        <span className="absolute top-3 right-3 text-[9px] uppercase tracking-wider text-cyan-400/30 font-mono transition group-hover:text-cyan-400">
          Analyze ➜
        </span>
      )}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
        <div className="transition-transform duration-300 group-hover:scale-110">
          <BrandIcon name={skill.logo} className="size-14 text-cyan-300 transition-all duration-300 filter drop-shadow-[0_0_8px_rgba(34,211,238,0.25)] group-hover:drop-shadow-[0_0_16px_rgba(34,211,238,0.65)]" />
        </div>
        <h4 className="mt-5 font-extrabold text-white text-lg tracking-tight">{skill.name}</h4>
        <p className="mt-2.5 text-xs leading-relaxed text-white/50 px-2">{skill.desc}</p>
      </div>
    </motion.div>
  );
}

function Skills({ onOpenSkill }: { onOpenSkill: (name: string) => void }) {
  const [activeTab, setActiveTab] = useState("languages");

  const skillTabs = [
    {
      id: "languages",
      label: "Languages",
      skills: [
        { name: "Python", logo: "python", desc: "Machine Learning, NLP, Scripting" },
        { name: "Java", logo: "java", desc: "Enterprise Applications, DSA" },
        { name: "JavaScript", logo: "javascript", desc: "Frontend Logic, Web Systems" },
        { name: "TypeScript", logo: "typescript", desc: "Type-Safe Client Development" },
        { name: "C++", logo: "cpp", desc: "Problem Solving, Performance" },
        { name: "SQL", logo: "sql", desc: "Relational Queries & Optimization" },
      ]
    },
    {
      id: "frameworks",
      label: "Frameworks",
      skills: [
        { name: "React", logo: "react", desc: "Interactive UI, Custom Hooks" },
        { name: "Node.js", logo: "node", desc: "Scalable Backends, APIs" },
        { name: "Spring Boot", logo: "spring", desc: "Secure Java APIs, Microservices" },
        { name: "Express", logo: "express", desc: "Lightweight APIs & Middleware" },
        { name: "Next.js", logo: "nextjs", desc: "Server-side Rendering, SEO" },
      ]
    },
    {
      id: "databases",
      label: "Databases",
      skills: [
        { name: "PostgreSQL", logo: "postgres", desc: "Robust Relational Storage" },
        { name: "MongoDB", logo: "mongodb", desc: "Flexible Document Store" },
        { name: "Redis", logo: "redis", desc: "Caching, Performance Optimization" },
        { name: "MySQL", logo: "mysql", desc: "Traditional RDBMS Databases" },
      ]
    },
    {
      id: "tools",
      label: "Tools",
      skills: [
        { name: "Git", logo: "git", desc: "Version Control & Team Workflows" },
        { name: "Docker", logo: "docker", desc: "Containerized Deployments" },
        { name: "Azure", logo: "azure", desc: "Cloud Hosting & Architecture" },
        { name: "Figma", logo: "figma", desc: "Design-to-Code Alignment" },
        { name: "Postman", logo: "postman", desc: "API Lifecycle Testing" },
      ]
    }
  ];

  const currentTab = skillTabs.find(tab => tab.id === activeTab) || skillTabs[0];

  return (
    <RevealSection id="skills" className="relative z-10 mx-auto max-w-[1600px] px-6 py-20 lg:px-12">
      <div className="mb-8">
        <SectionTitle
          eyebrow="✦ Stack & Capabilities"
          title="How I Build"
          copy="A curated set of technologies and tools I use to turn ideas into working applications."
        />
      </div>

      {/* Category filter pills with sliding layout indicator */}
      <div className="mb-10 flex flex-wrap gap-3 border-b border-white/8 pb-5">
        {skillTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="relative rounded-full px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            {activeTab === tab.id && (
              <motion.span
                layoutId="active-skill-tab"
                className="absolute inset-0 rounded-full border border-cyan-300/30 bg-cyan-300/10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className={`relative z-10 ${activeTab === tab.id ? "text-cyan-200" : "text-white/50 hover:text-white/80"}`}>
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3">
        <AnimatePresence mode="wait">
          {currentTab.skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} onOpenSkill={onOpenSkill} />
          ))}
        </AnimatePresence>
      </div>
    </RevealSection>
  );
}

function ContactCard({ children, accentClass, spotlightColor }: { children: React.ReactNode; accentClass: string; spotlightColor: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-6 flex flex-col justify-between min-h-[340px] cursor-default"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 80%)`,
          border: `1px solid ${spotlightColor.replace("0.08", "0.25").replace("0.1", "0.3")}`
        }}
      />
      <div className={`absolute inset-0 bg-gradient-to-br ${accentClass} opacity-[0.03] blur-3xl pointer-events-none`} />
      
      <div className="relative z-10 flex flex-col justify-between h-full flex-1">
        {children}
      </div>
    </motion.div>
  );
}

function Contact() {
  return (
    <footer id="contact" className="relative z-10 mx-auto max-w-[1500px] px-6 py-20 lg:px-12">
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
        {/* Video Showcase Card */}
        <ContactCard accentClass="from-cyan-400/10 to-transparent" spotlightColor="rgba(34, 211, 238, 0.08)">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[.22em] text-white/42">Demo Showcase</span>
            <span className="size-2 rounded-full bg-cyan-400 animate-pulse" />
          </div>

          <div className="my-6 flex flex-col items-center justify-center flex-1">
            <div className="group/play relative cursor-pointer flex size-16 items-center justify-center rounded-full bg-cyan-400/10 border border-cyan-400/40 text-cyan-300 transition-all hover:scale-110 hover:bg-cyan-400/20 hover:shadow-[0_0_24px_rgba(34,211,238,0.3)]">
              <span className="ml-1 triangle text-cyan-200">
                <svg viewBox="0 0 24 24" className="size-6 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
            <p className="mt-4 font-semibold text-white">PlacePrep Product Walkthrough</p>
            <p className="mt-1 text-xs text-white/42">Click to watch the platform showcase demo</p>
          </div>

          <div className="flex items-center justify-between text-xs text-white/30 border-t border-white/8 pt-3">
            <span>Duration: 2m 45s</span>
            <span>HD Showcase</span>
          </div>
        </ContactCard>

        {/* Let's Connect Card */}
        <ContactCard accentClass="from-purple-600/10 to-transparent" spotlightColor="rgba(147, 51, 234, 0.08)">
          <div>
            <p className="text-xs uppercase tracking-[.22em] text-cyan-300">Get in Touch</p>
            <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-white">Let's build something intelligent.</h3>
            <p className="mt-2 text-sm leading-6 text-white/52">Open to software engineering, AI engineering, and product opportunities.</p>
          </div>

          <div className="my-4 flex gap-3">
            {([
              { href: "#", label: "GitHub", icon: Github },
              { href: "#", label: "LinkedIn", icon: Linkedin },
              { href: "mailto:mohanavelan@example.com", label: "Email", icon: Mail },
            ] as { href: string; label: string; icon: React.ElementType }[]).map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/[.04] text-white/55 transition hover:border-cyan-300/40 hover:text-cyan-300 hover:scale-105"
                aria-label={label}
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>

          <div className="border-t border-white/8 pt-4">
            <ActionButton href="mailto:mohanavelan@example.com">
              <Mail className="size-4" /> Say Hello
            </ActionButton>
          </div>
        </ContactCard>
      </div>

      {/* Planet Curve Signature */}
      <div className="relative mt-24 h-24 w-full overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-full text-cyan-500/20">
          <path d="M0 100 C 300 30, 700 30, 1000 100 Z" fill="currentColor" className="opacity-10" />
          <motion.path 
            d="M0 100 C 350 45, 650 45, 1000 100 Z" 
            fill="none" 
            stroke="url(#line-glow)" 
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0.2 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="line-glow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(34,211,238,0.2)" />
              <stop offset="50%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="rgba(147,51,234,0.2)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_4px_rgba(34,211,238,0.5)]" />
        <motion.div
          animate={{ x: ["-10%", "110%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 3 }}
          className="absolute bottom-0 left-0 w-48 h-[3px] bg-gradient-to-r from-transparent via-cyan-300 via-white to-transparent blur-[1px]"
        />
      </div>
    </footer>
  );
}


// ── Active-section tracker for nav indicator ───────────────────
const NAV_IDS = ["about", "projects", "achievements", "journey", "skills", "contact"];
function useActiveSection() {
  const [active, setActive] = useState("about");
  useEffect(() => {
    const observers = NAV_IDS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-45% 0px -45% 0px" },
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);
  return active;
}

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const dur = 1000;
    const start = performance.now();
    const raf = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      setPercent(Math.floor(t * 100));
      if (t < 1) requestAnimationFrame(raf);
      else onComplete();
    };
    requestAnimationFrame(raf);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050816]"
      exit={{ opacity: 0, y: -20, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
    >
      <div className="relative flex flex-col items-center gap-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-5xl font-black bg-gradient-to-br from-cyan-300 via-purple-400 to-amber-300 bg-clip-text text-transparent"
        >
          M
        </motion.div>
        
        <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_8px_2px_rgba(34,211,238,0.3)]"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="text-[10px] uppercase tracking-[0.25em] text-white/40">
          Loading {percent}%
        </div>
      </div>
    </motion.div>
  );
}

function MagneticHeaderButton() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 15 });
  const springY = useSpring(y, { stiffness: 120, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.2);
    y.set((clientY - centerY) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      onClick={() => navigateTo("contact")}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      className="group rounded-full border border-white/12 bg-white/[.05] px-5 py-2.5 text-sm text-white shadow-lg backdrop-blur-xl transition-all hover:border-cyan-300/45 hover:bg-white/[.09] cursor-pointer"
    >
      Let's Connect <ArrowRight className="ml-1.5 inline size-4 transition group-hover:translate-x-1" />
    </motion.button>
  );
}

const PROJECT_DETAILS_MAP: Record<string, {
  metrics: { label: string; value: string; desc: string }[];
  challenges: { title: string; problem: string; solution: string }[];
  features: string[];
  learnings: string;
  impact: string;
}> = {
  "PlacePrep": {
    metrics: [
      { label: "Active Profiles", value: "10k+", desc: "Students preparing daily" },
      { label: "API Latency", value: "<100ms", desc: "For core evaluations" },
      { label: "Readiness Improvement", value: "+92%", desc: "Average test scoring growth" },
    ],
    challenges: [
      { title: "Razorpay Webhook Synchronization", problem: "Payment gateway callbacks arriving out-of-order or duplicate notifications triggering double profile creation.", solution: "Implemented transaction logs in PostgreSQL with lock checks on payment ids to verify states synchronously." },
      { title: "High-Latency AI Evaluations", problem: "Prompt chaining on resume uploads and mock interview parsing taking 8-12 seconds on average, leading to connection timeouts.", solution: "Offloaded evaluations to async workers via queues, streaming evaluation states to clients using Server-Sent Events (SSE)." }
    ],
    features: [
      "Nocturne AI Mentor chat interface",
      "Prep Architect automated study scheduler",
      "Command Chamber system metrics dashboard",
      "Power Pocket micro-coding challenges evaluator",
    ],
    learnings: "Optimizing background workers for asynchronous parsing, designing webhook-safe transactions, and implementing server-sent events for real-time progress updates.",
    impact: "Boosted readiness scores by 92% across a pool of 10,000+ registered candidate profiles."
  },
  "OpportunityOS": {
    metrics: [
      { label: "Scraped Feeds", value: "5k+", desc: "Distributed opportunity items" },
      { label: "Matching Accuracy", value: "90%+", desc: "Recruiter-profile alignment" },
      { label: "Match Query Speed", value: "80ms", desc: "Vector similarity matching" },
    ],
    challenges: [
      { title: "Distributed Job Scrapers Rate Limits", problem: "Frequent IP bans and rate blocks from major boards when crawling active opportunities.", solution: "Built rotating user-agent client queues and staggered query delays mimicking human navigation speeds." },
      { title: "Heavy Semantic Matching Latency", problem: "Running large sentence embeddings on raw database columns for matches created 4-second bottlenecks on queries.", solution: "Migrated semantic weights calculations to specialized vector similarity indexes on the MongoDB Atlas database layer." }
    ],
    features: [
      "AI semantic opportunity parser",
      "Active opportunities signal aggregator",
      "Profile vectors similarity search dashboard",
      "Automatic custom alerts email notifier",
    ],
    learnings: "Configuring rate-limit evasion mechanisms, rotating user-agents, and optimizing vector database indexing for fast semantic scoring of crawled text.",
    impact: "Decreased search query latencies to 80ms while maintaining 90%+ match relevance accuracy."
  },
  "BERT Emotion Analysis": {
    metrics: [
      { label: "Model F1 Score", value: "94.2%", desc: "Nuanced class accuracy" },
      { label: "Inference Latency", value: "12ms", desc: "Optimized model runtime" },
      { label: "Test Datasets", value: "20k+", desc: "Pre-labeled classification samples" },
    ],
    challenges: [
      { title: "Transformer Weight Memory footprint", problem: "Raw PyTorch model weights requiring 400MB of RAM, causing memory errors on low-tier container instances.", solution: "Quantized weights from float32 to float16 (FP16) reducing memory footprint by over 60% without losing class accuracy." },
      { title: "Low Latency Predictions", problem: "Standard model forward-passes taking ~110ms, unacceptable for real-time streaming classification inputs.", solution: "Compiled the trained PyTorch pipeline into the ONNX Runtime engine, decreasing runtime latency to 12ms." }
    ],
    features: [
      "Interactive text analyzer classifier",
      "Emotion distribution metrics visualizer",
      "Batch CSV file data processor",
      "Confusion matrix model training analytics",
    ],
    learnings: "Quantizing neural network weights to target FP16 precision, compiling pipelines to ONNX runtime, and evaluating models using confusion matrices.",
    impact: "Achieved 94.2% F1 score at a runtime latency of just 12ms per classification request."
  },
  "Breast Cancer Prediction": {
    metrics: [
      { label: "Malignant Recall", value: "98.4%", desc: "Critical health classification accuracy" },
      { label: "Model Precision", value: "96.8%", desc: "Overall prediction score" },
      { label: "Cross-Validation", value: "5-Fold", desc: "Verified data splits" },
    ],
    challenges: [
      { title: "High Cost of False Negatives", problem: "Standard models predicting false negatives (malignant cases predicted benign) which leads to high clinical risk.", solution: "Tuned probability boundaries to optimize recall (minimizing false negatives) and integrated Random Forest + XGBoost ensembles." },
      { title: "Biopsy Feature Collinearity", problem: "Multiple correlated columns (e.g. radius, area, perimeter) causing model over-weighting on redundant dimensions.", solution: "Utilized principal component analysis (PCA) and feature importance analysis to select the most uncorrelated dimensions." }
    ],
    features: [
      "Interactive cell nuclei slider inputs",
      "Ensemble probability risk level output",
      "Feature importance weights bar graph",
      "Printable medical diagnostics report output",
    ],
    learnings: "Balancing high-recall thresholds for clinical sensitivity, handling collinear features via principal component analysis, and comparative benchmarking of random forests vs. gradient boosted models.",
    impact: "Optimized recall to 98.4% on validation datasets, minimizing false negatives to safe clinical levels."
  }
};

const SKILL_PROFILES: Record<string, {
  proficiency: number;
  experience: string;
  concepts: string[];
  projects: string[];
  codeSnippet: string;
  language: string;
  description: string;
}> = {
  "Java": {
    proficiency: 0.82,
    experience: "Intermediate / Advanced",
    concepts: ["OOP Foundations", "Spring Boot MVC", "Hibernate & JPA Entity design", "REST API Development", "Transactional Database Locks", "Security & JWT Auth"],
    projects: ["PlacePrep (Placement Preparation Hub)"],
    language: "java",
    description: "Used primarily for building scalable backend endpoints, API controllers, and transactional database schemas that manage candidate preparation profiles.",
    codeSnippet: `@RestController
@RequestMapping("/api/v1/prep")
public class PrepController {
    @Autowired
    private PrepService prepService;

    @PostMapping("/evaluate")
    public ResponseEntity<PrepResult> evaluateCandidate(@RequestBody CandidateDto dto) {
        PrepResult result = prepService.runASTAnalysis(dto.getCode());
        return ResponseEntity.ok(result);
    }
}`
  },
  "Spring Boot": {
    proficiency: 0.80,
    experience: "Intermediate",
    concepts: ["Dependency Injection", "Spring Data JPA", "Auto-configuration pipelines", "Spring Security with JWT", "WebMVC routing rules", "Endpoint monitoring & metrics"],
    projects: ["PlacePrep (Backend Services)"],
    language: "java",
    description: "Powers the microservice API framework for PlacePrep, facilitating secure endpoints, automatic dependency injection, and data persistence models.",
    codeSnippet: `@SpringBootApplication
public class PlacePrepApplication {
    public static void main(String[] args) {
        SpringApplication.run(PlacePrepApplication.class, args);
        System.out.println("PlacePrep Core Services: ONLINE");
    }
}`
  },
  "SQL": {
    proficiency: 0.85,
    experience: "Advanced",
    concepts: ["Relational Database Schemas", "Index optimization techniques", "Complex inner/outer joins", "Trigger execution & procedures", "ACID compliance properties", "Foreign key mappings & constraints"],
    projects: ["PlacePrep (PostgreSQL database)", "BERT Classifier metadata tracking", "Breast Cancer prediction inputs SQLite cache"],
    language: "sql",
    description: "Designing optimized table layout indexes, transaction controls, and query aggregation metrics for active candidates.",
    codeSnippet: `-- Optimize active candidate query times
CREATE INDEX idx_candidate_readiness ON candidates (user_id, readiness_score DESC);

SELECT u.username, c.readiness_score, COUNT(a.id) as completed_tasks
FROM users u
JOIN candidates c ON u.id = c.user_id
LEFT JOIN assessments a ON c.id = a.candidate_id
WHERE c.readiness_score > 0.85
GROUP BY u.id
ORDER BY c.readiness_score DESC;`
  },
  "PostgreSQL": {
    proficiency: 0.84,
    experience: "Advanced",
    concepts: ["JSONB unstructured queries", "Connection pool configuration", "Database locks & race condition safety", "Stored procedures & trigger functions", "Supabase authentication mirroring"],
    projects: ["PlacePrep (Primary Relational Engine)"],
    language: "sql",
    description: "Configuring the primary persistence engine of PlacePrep, handling structured interview scoring and JSON resume logs with parallel indexing.",
    codeSnippet: `-- Transaction block handling candidate completion
BEGIN;
UPDATE candidates 
SET readiness_score = 0.94, updated_at = NOW() 
WHERE id = 'cand_f88e';
INSERT INTO logs (action, timestamp) 
VALUES ('READINESS_SCORE_BOOSTED', NOW());
COMMIT;`
  },
  "AI/ML": {
    proficiency: 0.88,
    experience: "Advanced",
    concepts: ["Supervised ML Classification", "Model tuning (Random Forest, XGBoost)", "Evaluation metrics (Recall, F1, ROC-AUC)", "Data normalization & pipeline sanitizing", "Focal Loss & SMOTE", "SHAP Feature Interpretability"],
    projects: ["Breast Cancer Diagnostic Model", "BERT Emotion Analysis Engine"],
    language: "python",
    description: "Designing structured predictive modeling workflows, comparative model training algorithms, and highly sensitive clinical evaluation indicators.",
    codeSnippet: `from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

# Train ensemble classifier with custom parameters
X_train, X_test, y_train, y_test = train_test_split(features, labels, test_size=0.2)
clf = RandomForestClassifier(n_estimators=100, max_depth=8, random_state=42)
clf.fit(X_train, y_train)
print(f"Validation accuracy: {clf.score(X_test, y_test):.4f}")`
  },
  "NLP": {
    proficiency: 0.86,
    experience: "Intermediate / Advanced",
    concepts: ["Tokenization & word embeddings", "Attention Mechanisms", "Transformer models fine-tuning", "Sentiment & multi-class emotion outputs", "ONNX Runtime compilation", "Embedding representation visual maps"],
    projects: ["BERT Emotion Analysis Engine", "OpportunityOS opportunity descriptions parser"],
    language: "python",
    description: "Building natural language pipelines using transformer weights, tokenizers, and custom head classifiers to extract semantic metrics from user text input.",
    codeSnippet: `from transformers import AutoTokenizer, AutoModelForSequenceClassification

# Load huggingface pipeline
model_name = "google-bert/bert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSequenceClassification.from_pretrained(model_name, num_labels=6)
print("Transformer loaded successfully.")`
  },
  "LLMs": {
    proficiency: 0.85,
    experience: "Advanced",
    concepts: ["API prompt engineering", "Structured JSON model response enforcement", "Vector databases similarity search", "Context window optimizations", "Streaming tokens evaluation", "LangChain & semantic chaining"],
    projects: ["PlacePrep resume feedback pipeline", "OpportunityOS AI parsing assistant"],
    language: "python",
    description: "Integrating commercial LLM APIs with custom safety gates, parser validations, and zero-shot task planning agents.",
    codeSnippet: `import google.generativeai as genai

# Setup Gemini model with structured output config
genai.configure(api_key="GEMINI_API_KEY")
model = genai.GenerativeModel('gemini-1.5-flash')
response = model.generate_content("Analyze candidate resume for React skills.")
print(response.text)`
  },
  "BERT": {
    proficiency: 0.84,
    experience: "Advanced",
    concepts: ["Encoder Transformer layers", "Contextual word embeddings", "Sequence classification heads", "Quantization strategies (FP16)", "Inference latency optimization", "Loss curves tracking"],
    projects: ["BERT Emotion Analysis Engine"],
    language: "python",
    description: "Fine-tuning encoder architectures to detect fine emotional states from short micro-blog texts with high accuracy.",
    codeSnippet: `import torch
from transformers import BertTokenizer, BertForSequenceClassification

# Initialize BERT pipeline for sentiment
tokenizer = BertTokenizer.from_pretrained('bert-base-uncased')
model = BertForSequenceClassification.from_pretrained('emotion-finetuned')

def predict(text):
    inputs = tokenizer(text, return_tensors="pt", padding=True, truncation=True)
    outputs = model(**inputs)
    return torch.softmax(outputs.logits, dim=1)`
  },
  "Azure": {
    proficiency: 0.78,
    experience: "Intermediate",
    concepts: ["Azure App Services", "Azure SQL Database", "Resource group configuration", "Key Vault secret variables", "CI/CD Deployment pipelines", "System logs monitoring"],
    projects: ["OpportunityOS (Deployment infrastructure)"],
    language: "bash",
    description: "Hosting and managing scalable web deployments, credentials store mechanisms, and database instances under monitored cloud resource budgets.",
    codeSnippet: `# Deploy Next.js build to Azure App Service
az webapp up --name OpportunityOS --resource-group DevGroup --runtime "NODE:18-lts"`
  }
};

function ProjectArchitectureDiagram({ name }: { name: string }) {
  if (name === "PlacePrep") {
    return (
      <div className="relative border border-white/5 bg-slate-950/40 rounded-xl p-6 flex flex-col items-center justify-center min-h-[200px] overflow-hidden font-mono text-[9px]">
        <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
          <div className="rounded-lg border border-cyan-400/30 bg-cyan-950/40 p-2.5 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.15)] flex flex-col items-center">
            <span className="font-bold">Client React App</span>
            <span className="text-[7.5px] text-white/40">Framer Motion, Lenis</span>
          </div>
          <div className="text-white/30 text-xs font-bold">➜ API Request ➜</div>
          <div className="rounded-lg border border-purple-400/30 bg-purple-950/40 p-2.5 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.15)] flex flex-col items-center">
            <span className="font-bold">Express.js API</span>
            <span className="text-[7.5px] text-white/40">Auth / Controllers</span>
          </div>
          <div className="text-white/30 text-xs font-bold">➜ Trigger ➜</div>
          <div className="flex flex-col gap-3">
            <div className="rounded-lg border border-amber-400/30 bg-amber-950/40 p-2 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.1)] flex flex-col items-center">
              <span className="font-bold">Gemini AI Model</span>
              <span className="text-[7px] text-white/30">Resume & Chat</span>
            </div>
            <div className="rounded-lg border border-emerald-400/30 bg-emerald-950/40 p-2 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.1)] flex flex-col items-center">
              <span className="font-bold">PostgreSQL DB</span>
              <span className="text-[7px] text-white/30">Supabase Storage</span>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
      </div>
    );
  }
  if (name === "OpportunityOS") {
    return (
      <div className="relative border border-white/5 bg-slate-950/40 rounded-xl p-6 flex flex-col items-center justify-center min-h-[200px] overflow-hidden font-mono text-[9px]">
        <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
          <div className="flex flex-col gap-2">
            <div className="rounded-lg border border-white/10 bg-slate-900/60 p-2 text-white/60 text-center">LinkedIn Jobs</div>
            <div className="rounded-lg border border-white/10 bg-slate-900/60 p-2 text-white/60 text-center">Stripe API Feed</div>
          </div>
          <div className="text-white/30 text-xs font-bold">➜ Scraped ➜</div>
          <div className="rounded-lg border border-cyan-400/30 bg-cyan-950/40 p-2.5 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)] flex flex-col items-center">
            <span className="font-bold">Embedding Model (BERT)</span>
            <span className="text-[7.5px] text-white/40">Vector Representation</span>
          </div>
          <div className="text-white/30 text-xs font-bold">➜ Rank ➜</div>
          <div className="rounded-lg border border-purple-400/30 bg-purple-950/40 p-2.5 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.15)] flex flex-col items-center">
            <span className="font-bold">Next.js Personal OS</span>
            <span className="text-[7.5px] text-white/40">Tailored Alerts</span>
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
      </div>
    );
  }
  if (name === "BERT Emotion Analysis") {
    return (
      <div className="relative border border-white/5 bg-slate-950/40 rounded-xl p-6 flex flex-col items-center justify-center min-h-[200px] overflow-hidden font-mono text-[9px]">
        <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
          <div className="rounded-lg border border-white/10 bg-slate-900/60 p-2.5 text-white/70">
            <span className="font-bold">Raw Text Query</span>
            <span className="text-[7.5px] text-white/40 block">"I feel thrilled about this!"</span>
          </div>
          <div className="text-white/30 text-xs font-bold">➜ Tokenize ➜</div>
          <div className="rounded-lg border border-purple-400/30 bg-purple-950/40 p-2.5 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.15)] flex flex-col items-center">
            <span className="font-bold">BERT-Base-Uncased</span>
            <span className="text-[7.5px] text-white/40">Transformer Layers (12)</span>
          </div>
          <div className="text-white/30 text-xs font-bold">➜ Output ➜</div>
          <div className="rounded-lg border border-emerald-400/30 bg-emerald-950/40 p-2.5 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)] flex flex-col items-center">
            <span className="font-bold">Softmax Classifier</span>
            <span className="text-[7.5px] text-white/40">Joy: 94.8%, Surprise: 4%</span>
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
      </div>
    );
  }
  return (
    <div className="relative border border-white/5 bg-slate-950/40 rounded-xl p-6 flex flex-col items-center justify-center min-h-[200px] overflow-hidden font-mono text-[9px]">
      <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
        <div className="rounded-lg border border-white/10 bg-slate-900/60 p-2 text-white/70">
          <span className="font-bold">Patient Cell Biopsy</span>
          <span className="text-[7.5px] text-white/40 block">30 Nuclei Features</span>
        </div>
        <div className="text-white/30 text-xs font-bold">➜ Standardize ➜</div>
        <div className="rounded-lg border border-emerald-400/30 bg-emerald-950/40 p-2.5 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)] flex flex-col items-center">
          <span className="font-bold">Random Forest / XGBoost</span>
          <span className="text-[7.5px] text-white/40">Custom High-Recall Threshold</span>
        </div>
        <div className="text-white/30 text-xs font-bold">➜ Risk ➜</div>
        <div className="rounded-lg border border-red-400/30 bg-red-950/40 p-2.5 text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.15)] flex flex-col items-center">
          <span className="font-bold">Malignant Risk (High)</span>
          <span className="text-[7.5px] text-white/40">Confidence level: 98%</span>
        </div>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
    </div>
  );
}

function RiskSimulator() {
  const [radius, setRadius] = useState(14);
  const [texture, setTexture] = useState(18);
  const [area, setArea] = useState(750);
  
  const risk = useMemo(() => {
    const score = Math.min(Math.max((radius * 2.5 + texture * 1.2 + area * 0.05) / 100, 0.05), 0.99);
    return score;
  }, [radius, texture, area]);

  return (
    <div className="w-full h-full bg-slate-950 p-6 flex flex-col justify-between font-mono text-xs text-white/80">
      <div className="space-y-4">
        <div className="text-[10px] text-white/40 uppercase tracking-widest">// Cell Nuclei Risk Calculator</div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-[10px]">
            <span>Mean Radius: {radius}µm</span>
          </div>
          <input 
            type="range" min="6" max="28" value={radius} 
            onChange={(e) => setRadius(Number(e.target.value))} 
            className="w-full accent-emerald-400 bg-white/10 h-1 rounded cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[10px]">
            <span>Mean Texture: {texture}</span>
          </div>
          <input 
            type="range" min="9" max="38" value={texture} 
            onChange={(e) => setTexture(Number(e.target.value))} 
            className="w-full accent-emerald-400 bg-white/10 h-1 rounded cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[10px]">
            <span>Mean Area: {area}px</span>
          </div>
          <input 
            type="range" min="150" max="2500" value={area} 
            onChange={(e) => setArea(Number(e.target.value))} 
            className="w-full accent-emerald-400 bg-white/10 h-1 rounded cursor-pointer"
          />
        </div>
      </div>

      <div className="border-t border-white/10 pt-4 flex items-center justify-between">
        <div>
          <span className="text-[9px] uppercase text-white/40 block">Classification Risk</span>
          <span className={`text-xl font-bold ${risk > 0.7 ? "text-red-400" : "text-emerald-400"}`}>
            {risk > 0.7 ? "MALIGNANT" : "BENIGN"} ({Math.round(risk * 100)}%)
          </span>
        </div>
        <span className={`text-[9px] px-2 py-0.5 rounded ${risk > 0.7 ? "bg-red-400/10 text-red-400 border border-red-400/20 animate-pulse" : "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20"}`}>
          {risk > 0.7 ? "CRITICAL ALERT" : "STABLE STATE"}
        </span>
      </div>
    </div>
  );
}

function EmotionTextClassifier() {
  const [text, setText] = useState("I am absolutely thrilled and amazed by this product!");
  
  const scores = useMemo(() => {
    const t = text.toLowerCase();
    let joy = 0.1, sadness = 0.1, anger = 0.1, surprise = 0.1, fear = 0.1, love = 0.1;
    
    if (t.includes("thrilled") || t.includes("amazed") || t.includes("great") || t.includes("awesome") || t.includes("happy")) joy = 0.85;
    else if (t.includes("sad") || t.includes("cry") || t.includes("hurt") || t.includes("bad")) sadness = 0.8;
    else if (t.includes("angry") || t.includes("hate") || t.includes("mad")) anger = 0.75;
    else if (t.includes("scared") || t.includes("fear") || t.includes("worry")) fear = 0.7;
    else if (t.includes("love") || t.includes("like") || t.includes("fond")) love = 0.8;
    else if (t.includes("wow") || t.includes("surprise") || t.includes("shock")) surprise = 0.85;
    else joy = 0.4; // default baseline

    const total = joy + sadness + anger + surprise + fear + love;
    return {
      joy: joy / total,
      sadness: sadness / total,
      anger: anger / total,
      surprise: surprise / total,
      fear: fear / total,
      love: love / total
    };
  }, [text]);

  return (
    <div className="w-full h-full bg-slate-950 p-5 flex flex-col justify-between font-mono text-xs text-white/80">
      <div className="space-y-3">
        <div className="text-[10px] text-white/40 uppercase tracking-widest">// Fine-tuned BERT Classifier</div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-16 bg-white/[0.03] border border-white/10 rounded-lg p-2 text-[10px] focus:outline-none focus:border-purple-400 text-white/90 resize-none"
          placeholder="Type something to analyze..."
        />
      </div>

      <div className="space-y-2 mt-2">
        <div className="text-[9px] uppercase tracking-wider text-purple-300 font-bold">Class Probabilities:</div>
        {Object.entries(scores).map(([emotion, val]) => (
          <div key={emotion} className="flex items-center gap-2 text-[9px]">
            <span className="w-12 capitalize">{emotion}</span>
            <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500 transition-all duration-300" style={{ width: `${val * 100}%` }} />
            </div>
            <span className="w-8 text-right font-bold text-white">{Math.round(val * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function OpportunityLogStream() {
  const [logs, setLogs] = useState<string[]>([
    "Initializing scrapers on job boards...",
    "Querying Stripe opportunities endpoints...",
    "Match criteria verified: Node:18, React, AI integrations.",
    "Opportunity ranked: Stripe Frontend Engineer (95% Match similarity)",
  ]);

  useEffect(() => {
    const messages = [
      "Fetched feed from LinkedIn API...",
      "Extracted opportunity signals from Y-Combinator board.",
      "Calculating vector embeddings via sentence transformers...",
      "Opportunity ranked: Cohere AI Fellow (91% Match similarity)",
      "Checking rate limits for Github job feeds... OK",
      "Staggered queries queue populated with 12 new targets.",
      "Email notification triggered: 2 high-priority alerts matched."
    ];
    const interval = setInterval(() => {
      setLogs((prev) => {
        const next = [...prev, messages[Math.floor(Math.random() * messages.length)]];
        if (next.length > 8) next.shift();
        return next;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-slate-950 p-5 flex flex-col font-mono text-[9px] text-cyan-300 leading-normal overflow-y-auto">
      <div className="text-[10px] text-white/40 uppercase tracking-widest mb-3 border-b border-white/5 pb-1">// System Aggregator Log Stream</div>
      <div className="space-y-1.5 flex-1">
        {logs.map((log, idx) => (
          <div key={idx} className="flex gap-2 items-start">
            <span className="text-white/30 shrink-0">[{new Date().toLocaleTimeString()}]</span>
            <span className={log.includes("ranked") ? "text-emerald-400 font-bold" : "text-cyan-300/80"}>
              {log}
            </span>
          </div>
        ))}
        <span className="animate-pulse bg-cyan-400 h-2.5 w-1.5 inline-block align-middle ml-1" />
      </div>
    </div>
  );
}

function FullscreenProjectView({ project, onClose }: { project: any; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const details = PROJECT_DETAILS_MAP[project.name] || { 
    metrics: [], 
    challenges: [], 
    features: [],
    learnings: "Optimized features and designed reliable models.",
    impact: "Created active improvements."
  };

  const [activeMedia, setActiveMedia] = useState<"video" | "interactive" | number>("video");
  const dragConstraintsRef = useRef(null);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[120] bg-slate-950/95 backdrop-blur-2xl overflow-hidden flex flex-col font-sans"
    >
      {/* Blurred Animated Project Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
        {project.backgroundImage ? (
          <motion.img
            src={project.backgroundImage}
            alt="Project Blur"
            className="w-full h-full object-cover opacity-15 filter blur-3xl scale-125"
            animate={{ scale: [1.2, 1.25, 1.2], opacity: [0.12, 0.18, 0.12] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        ) : (
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_50%,rgba(6,182,212,0.2),transparent)]"
          />
        )}
      </div>

      <div className="relative border-b border-white/10 bg-slate-950/60 px-6 py-4 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-3">
          <span className="flex size-7 items-center justify-center rounded-lg text-xs font-bold bg-cyan-400 text-slate-950">
            {project.icon}
          </span>
          <div>
            <h4 className="text-sm font-extrabold text-white tracking-tight">{project.name} Workspace</h4>
            <p className="text-[9px] uppercase tracking-wider text-white/40 font-mono">system_environment // workspace_portal</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline font-mono text-[9px] text-white/30">HASH: 0x{project.name.length}f5ae88a</span>
          <button 
            onClick={onClose}
            className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs text-white/80 transition hover:border-red-400/40 hover:bg-red-400/10 hover:text-red-400 cursor-pointer"
          >
            <X className="size-3.5" />
            <span>Close Workspace</span>
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] overflow-hidden relative z-10">
        {/* Left Column: Case Study Editorial */}
        <div className="overflow-y-auto px-6 py-10 md:px-12 md:py-16 space-y-12 scrollbar-thin">
          
          {/* Header Metadata */}
          <div className="space-y-4">
            <span className="rounded-full bg-cyan-400/10 border border-cyan-400/20 px-3.5 py-1 text-xs font-mono text-cyan-300 uppercase tracking-widest">
              {project.tag}
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-none uppercase">
              {project.name}
            </h1>
            <p className="text-sm uppercase tracking-wider text-white/30 font-mono">
              Role: Lead Systems Developer &nbsp;//&nbsp; Timeline: Q1-Q2 2026 &nbsp;//&nbsp; Environment: Live
            </p>
          </div>

          {/* 01. Overview */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-white/40 font-mono border-b border-white/10 pb-3">01 // Executive Overview</h2>
            <p className="text-base leading-relaxed text-white/70">
              {project.description}
            </p>
          </div>

          {/* 02 & 03. Problem & Solution */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-white/40 font-mono border-b border-white/10 pb-3">02 // Problem & Solution</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-red-500/20 bg-red-950/10 p-5 border-l-4 border-l-red-500/50">
                <span className="text-[10px] font-bold uppercase tracking-widest text-red-400 font-mono">Problem Statement</span>
                <p className="mt-2 text-xs md:text-sm leading-relaxed text-white/60">{project.problem}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/10 p-5 border-l-4 border-l-emerald-500/50">
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 font-mono">Engineered Solution</span>
                <p className="mt-2 text-xs md:text-sm leading-relaxed text-white/60">{project.solution}</p>
              </div>
            </div>
          </div>

          {/* 04. System Architecture Diagram */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-white/40 font-mono border-b border-white/10 pb-3">03 // System Architecture</h2>
            <ProjectArchitectureDiagram name={project.name} />
          </div>

          {/* 05. Technology Stack Blueprint */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-white/40 font-mono border-b border-white/10 pb-3">04 // Technology Blueprint</h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((item: string) => (
                <span 
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-cyan-300 font-mono"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* 06. Product Scale & Metrics */}
          {details.metrics.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-white/40 font-mono border-b border-white/10 pb-3">05 // Product Scale & Metrics</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {details.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-white/8 bg-slate-900/40 p-4 relative overflow-hidden">
                    <span className="text-[9px] font-mono text-white/30 uppercase block">{m.label}</span>
                    <span className="text-2xl font-black text-white mt-1 block">{m.value}</span>
                    <span className="text-[9px] text-white/52 mt-1 block leading-normal">{m.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 07. Implemented Capabilities */}
          {details.features.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-white/40 font-mono border-b border-white/10 pb-3">06 // Implemented Capabilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {details.features.map((f, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-white/70 bg-white/[0.01] border border-white/5 p-3 rounded-lg">
                    <CheckCircle2 className="size-4 text-cyan-400 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 08. Challenges Faced & Resolutions */}
          {details.challenges.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-white/40 font-mono border-b border-white/10 pb-3">07 // Engineering Challenges & Resolutions</h2>
              <div className="space-y-4">
                {details.challenges.map((c, idx) => (
                  <div key={idx} className="rounded-xl border border-white/5 bg-slate-950 p-5 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <span className="size-2 rounded-full bg-red-400 mt-1.5 shrink-0" />
                      <div>
                        <h3 className="text-sm font-bold text-white tracking-tight">{c.title}</h3>
                        <p className="text-xs text-white/40 mt-1 leading-normal">
                          <span className="text-red-400/90 font-bold uppercase text-[9px] tracking-wider font-mono mr-1">Challenge //</span> 
                          {c.problem}
                        </p>
                      </div>
                    </div>
                    <div className="border-t border-white/5 pt-2.5 flex items-start gap-2.5">
                      <span className="size-2 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <div>
                        <p className="text-xs text-white/60 leading-normal">
                          <span className="text-emerald-400/90 font-bold uppercase text-[9px] tracking-wider font-mono mr-1">Resolution //</span> 
                          {c.solution}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 09. Key Learnings */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-white/40 font-mono border-b border-white/10 pb-3">08 // Takeaways & Learnings</h2>
            <p className="text-sm leading-relaxed text-white/60 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
              {details.learnings}
            </p>
          </div>

          {/* 10. Impact & Outcomes */}
          <div className="space-y-4 pb-12">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-white/40 font-mono border-b border-white/10 pb-3">09 // Impact & Outcomes</h2>
            <p className="text-sm leading-relaxed text-emerald-400 bg-emerald-950/10 border border-emerald-500/20 p-4 rounded-xl font-bold font-mono">
              ✦ {details.impact}
            </p>
          </div>

        </div>

        {/* Right Column: Simulated OS Workspace Desktop Area */}
        <div className="hidden lg:flex flex-col bg-black/45 border-l border-white/10 relative p-8 justify-between overflow-hidden" ref={dragConstraintsRef}>
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
            <div className="w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-[100px]" />
          </div>
          
          {/* Main Media Browser Window */}
          <div className="w-full max-w-lg aspect-video rounded-xl border border-white/15 bg-slate-900 shadow-2xl relative overflow-hidden flex flex-col z-10">
            <div className="h-7 border-b border-white/8 bg-slate-950 px-3 flex items-center justify-between shrink-0 select-none">
              <div className="flex gap-1.5">
                <span className="size-2 rounded-full bg-red-400" />
                <span className="size-2 rounded-full bg-amber-400" />
                <span className="size-2 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[8px] font-mono text-white/30 uppercase tracking-widest">
                {activeMedia === "video" 
                  ? "interactive_environment.mp4" 
                  : activeMedia === "interactive" 
                  ? "live_simulated_dashboard.py" 
                  : `interface_snapshot_${activeMedia}.png`}
              </span>
              <div className="w-8 h-1" />
            </div>
            
            <div className="flex-1 bg-black relative min-h-[220px]">
              {activeMedia === "video" ? (
                <video 
                  src={
                    project.name === "PlacePrep" 
                      ? "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0227e3dc1643d54d2496ad847ca45a6&profile_id=139&oauth2_token_id=57447761"
                      : project.name === "OpportunityOS"
                      ? "https://player.vimeo.com/external/538571007.hd.mp4?s=d85202868ff1c9b68e5399580a15e6a9ee82b6e5&profile_id=174&oauth2_token_id=57447761"
                      : "https://player.vimeo.com/external/435674703.hd.mp4?s=6f481e355c3c0abf19bb4459f1ad5d2886f4ef64&profile_id=174&oauth2_token_id=57447761"
                  }
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : activeMedia === "interactive" ? (
                project.name === "Breast Cancer Prediction" ? (
                  <RiskSimulator />
                ) : project.name === "BERT Emotion Analysis" ? (
                  <EmotionTextClassifier />
                ) : (
                  <OpportunityLogStream />
                )
              ) : (
                <img
                  src={project.previewImages[activeMedia]}
                  alt="Project Screenshot"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>

          {/* Media Tab Selector */}
          <div className="mt-4 flex flex-wrap gap-2 justify-center z-10 select-none">
            <button
              onClick={() => setActiveMedia("video")}
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[10px] font-mono transition cursor-pointer ${
                activeMedia === "video"
                  ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
                  : "border-white/10 bg-white/[0.02] text-white/55 hover:text-white"
              }`}
            >
              <MonitorPlay className="size-3" />
              <span>HD Video</span>
            </button>
            
            {project.name === "PlacePrep" && project.previewImages.map((img: string, imgIdx: number) => (
              <button
                key={imgIdx}
                onClick={() => setActiveMedia(imgIdx)}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[10px] font-mono transition cursor-pointer ${
                  activeMedia === imgIdx
                    ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
                    : "border-white/10 bg-white/[0.02] text-white/55 hover:text-white"
                }`}
              >
                <Layers className="size-3" />
                <span>Snapshot {imgIdx + 1}</span>
              </button>
            ))}

            {project.name !== "PlacePrep" && (
              <button
                onClick={() => setActiveMedia("interactive")}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[10px] font-mono transition cursor-pointer ${
                  activeMedia === "interactive"
                    ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
                    : "border-white/10 bg-white/[0.02] text-white/55 hover:text-white"
                }`}
              >
                <Sparkles className="size-3 animate-pulse" />
                <span>
                  {project.name === "Breast Cancer Prediction"
                    ? "Risk Simulator"
                    : project.name === "BERT Emotion Analysis"
                    ? "Emotion Sandbox"
                    : "Live signal OS"}
                </span>
              </button>
            )}
          </div>

          {/* Draggable Workspace Widgets Overlay */}
          <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
            {project.windows.map((win: string, idx: number) => {
              const floatY = idx % 2 === 0 ? [-3, 3, -3] : [3, -3, 3];
              const floatDuration = idx % 2 === 0 ? 5 + idx : 4 + idx;
              
              const positions = [
                "top-6 left-6",
                "bottom-[120px] right-6",
                "top-[280px] left-6",
                "bottom-[220px] left-[200px]"
              ];
              const posClass = positions[idx % positions.length];

              return (
                <motion.div
                  key={win}
                  drag
                  dragConstraints={dragConstraintsRef}
                  dragElastic={0.1}
                  whileDrag={{ scale: 1.05, cursor: "grabbing" }}
                  className={`absolute pointer-events-auto cursor-grab active:cursor-grabbing z-30 w-44 ${posClass}`}
                  animate={{ y: floatY }}
                  transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut" }}
                >
                  <FloatingWidget name={win} activeProject={project.name} />
                </motion.div>
              );
            })}
          </div>

          <div className="flex gap-4 text-[9px] font-mono text-white/30 z-10 mt-6 select-none justify-center">
            <span>WORKSPACE: ACTIVE</span>
            <span>SIMULATOR: ONLINE</span>
            <span>DRAG_WIDGETS: ENABLED</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function TypingCodeVisualizer({ code }: { code: string }) {
  const [displayedText, setDisplayedText] = useState("");
  
  useEffect(() => {
    let currentIdx = 0;
    const interval = setInterval(() => {
      setDisplayedText(code.slice(0, currentIdx + 1));
      currentIdx++;
      if (currentIdx >= code.length) {
        clearInterval(interval);
      }
    }, 12);
    return () => clearInterval(interval);
  }, [code]);

  return (
    <pre className="font-mono text-[10px] text-cyan-300 leading-normal select-none overflow-x-auto whitespace-pre max-h-[340px] scrollbar-thin">
      <code>{displayedText}</code>
      <span className="animate-pulse bg-cyan-400 h-3.5 w-2 inline-block align-middle ml-0.5" />
    </pre>
  );
}

function FullscreenSkillView({ skillName, onClose }: { skillName: string; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const profile = SKILL_PROFILES[skillName];
  if (!profile) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[120] bg-slate-950/95 backdrop-blur-2xl overflow-hidden flex flex-col font-sans"
    >
      <div className="border-b border-white/10 bg-slate-950/60 px-6 py-4 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-3">
          <span className="flex size-7 items-center justify-center rounded-lg text-xs font-bold bg-purple-500/20 border border-purple-500/30 text-purple-300">
            ✦
          </span>
          <div>
            <h4 className="text-sm font-extrabold text-white tracking-tight">{skillName} Profile</h4>
            <p className="text-[9px] uppercase tracking-wider text-white/40 font-mono">compilation_level // skill_analytics</p>
          </div>
        </div>
        
        <button 
          onClick={onClose}
          className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[.05] px-3.5 py-1.5 text-xs text-white/80 transition hover:border-red-400/40 hover:bg-red-400/10 hover:text-red-400 cursor-pointer"
        >
          <X className="size-3.5" />
          <span>Exit Inspector</span>
        </button>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] overflow-hidden">
        <div className="overflow-y-auto px-6 py-10 md:px-12 md:py-16 space-y-10 scrollbar-thin">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="rounded-full bg-purple-500/10 border border-purple-500/20 px-3 py-0.5 text-[9px] font-mono text-purple-300 uppercase tracking-widest">
                {profile.experience}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-mono text-white/40 uppercase">Index score:</span>
                <span className="text-xs font-bold text-cyan-300">{Math.round(profile.proficiency * 100)}%</span>
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-none">
              {skillName}
            </h1>
            <p className="text-sm leading-relaxed text-white/60 max-w-2xl">
              {profile.description}
            </p>
          </div>

          <div className="space-y-4 border-t border-white/5 pt-8">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 font-mono">Core Abstractions & Concepts</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {profile.concepts.map((concept, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs text-white/70">
                  <CheckCircle2 className="size-4 text-cyan-400 shrink-0" />
                  <span>{concept}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 border-t border-white/5 pt-8">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 font-mono">Active Production Deployments</h2>
            <div className="space-y-2">
              {profile.projects.map((proj, idx) => (
                <div key={idx} className="rounded-xl border border-white/8 bg-slate-900/40 p-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{proj}</span>
                  <span className="rounded bg-cyan-400/10 border border-cyan-400/25 px-2 py-0.5 text-[8px] font-mono text-cyan-300 uppercase tracking-wider">verified</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden lg:flex flex-col bg-black/45 border-l border-white/10 relative items-center justify-center p-8 overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
            <div className="w-[500px] h-[500px] rounded-full bg-purple-500/5 blur-[100px]" />
          </div>
          
          <div className="w-full max-w-lg rounded-xl border border-white/15 bg-slate-950 shadow-2xl relative overflow-hidden flex flex-col z-10 p-5 font-mono">
            <div className="flex items-center gap-1.5 border-b border-white/8 pb-3 mb-4 shrink-0 justify-between">
              <div className="flex gap-1.5">
                <span className="size-1.5 rounded-full bg-red-400" />
                <span className="size-1.5 rounded-full bg-amber-400" />
                <span className="size-1.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[7.5px] text-white/30 uppercase tracking-widest">code_interpreter_simulation.{profile.language}</span>
              <span className="rounded bg-purple-400/10 px-1.5 py-0.5 text-[7px] text-purple-400 font-bold uppercase">LIVE</span>
            </div>
            
            <div className="flex-1 min-h-[300px]">
              <TypingCodeVisualizer code={profile.codeSnippet} />
            </div>
          </div>

          <div className="absolute bottom-6 flex gap-4 text-[9px] font-mono text-white/30">
            <span>ENGINE: INTERPRETER_SIM_V1</span>
            <span>COMPILER: V8 / JIT</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [fullscreenProject, setFullscreenProject] = useState<any | null>(null);
  const [fullscreenSkill, setFullscreenSkill] = useState<string | null>(null);
  const activeSection = useActiveSection();
  const spotlightRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  const headerBg = useTransform(
    scrollY,
    [0, 50],
    ["rgba(5, 8, 22, 0)", "rgba(5, 8, 22, 0.75)"]
  );
  const headerBorder = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.08)"]
  );
  const headerBlur = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(16px)"]
  );

  useEffect(() => {
    if (loading) return;
    const handleMove = (e: MouseEvent) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty("--mouse-x", `${e.clientX}px`);
        spotlightRef.current.style.setProperty("--mouse-y", `${e.clientY}px`);
      }
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [loading]);

  useEffect(() => {
    if (loading) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.85,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [loading]);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
      ) : (
        <main key="content" className="min-h-screen overflow-hidden bg-background font-[Inter] text-foreground selection:bg-cyan-400/30">
          <style>{`
            html { scroll-behavior: smooth; }
            @media (prefers-reduced-motion: reduce) {
              *, *::before, *::after {
                animation-duration: 0.001ms !important;
                animation-iteration-count: 1 !important;
                scroll-behavior: auto !important;
                transition-duration: 0.001ms !important;
              }
            }
          `}</style>
          
          {/* Custom Ambient Spotlight tracking mouse */}
          <div
            ref={spotlightRef}
            className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_800px_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(6,182,212,0.045),rgba(124,58,237,0.035),transparent)]"
          />

          <motion.header 
            style={{ backgroundColor: headerBg, borderColor: headerBorder, backdropFilter: headerBlur }}
            className="fixed left-0 right-0 top-0 z-50 border-b"
          >
            <div className="mx-auto flex max-w-[1800px] items-center justify-between px-6 py-4 lg:px-12">
              <button onClick={() => navigateTo("about")} className="text-3xl font-black tracking-[-0.04em] cursor-pointer">
                <span className="bg-gradient-to-br from-cyan-300 via-purple-400 to-amber-300 bg-clip-text text-transparent">M</span>
              </button>
              <nav className="hidden items-center gap-7 text-sm text-white/60 lg:flex">
                {([
                  ["Home", "about"],
                  ["Projects", "projects"],
                  ["Achievements", "achievements"],
                  ["Journey", "journey"],
                  ["Skills", "skills"],
                  ["Contact", "contact"],
                ] as [string, string][]).map(([label, id]) => (
                  <button
                    key={id}
                    onClick={() => navigateTo(id)}
                    className={`relative py-1 transition-colors cursor-pointer ${
                      activeSection === id ? "text-white" : "hover:text-white/80"
                    }`}
                  >
                    {label}
                    {activeSection === id && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute -bottom-0.5 left-0 right-0 h-px rounded-full bg-gradient-to-r from-cyan-400 to-purple-500"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </button>
                ))}
              </nav>
              <MagneticHeaderButton />
            </div>
          </motion.header>
 
          <div className="pt-20">
            <Hero />
            <ConnectedDivider label="Explore Projects" />
            <ProjectExplorer onOpenProject={setFullscreenProject} />
            <ConnectedDivider label="Proof Through Achievements" />
            <Achievements />
            <ConnectedDivider label="Journey Through Growth" />
            <Journey />
            <ConnectedDivider label="How I Build" />
            <Skills onOpenSkill={setFullscreenSkill} />
            <Contact />
          </div>

          <AnimatePresence>
            {fullscreenProject && (
              <FullscreenProjectView 
                project={fullscreenProject} 
                onClose={() => setFullscreenProject(null)} 
              />
            )}
            {fullscreenSkill && (
              <FullscreenSkillView 
                skillName={fullscreenSkill} 
                onClose={() => setFullscreenSkill(null)} 
              />
            )}
          </AnimatePresence>
        </main>
      )}
    </AnimatePresence>
  );
}
