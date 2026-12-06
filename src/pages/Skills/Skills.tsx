import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import IconCloudDemo from "@/components/globe";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  Code2, Database, Layout, Cpu, Cloud, LucideIcon,
  Workflow, Brain, Server, Lock, Settings, Layers, Sparkles,
} from "lucide-react";
import {
  FaReact, FaNodeJs, FaPython, FaDocker, FaGitAlt, FaAws, FaStripe,
} from "react-icons/fa";
import {
  SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiShadcnui, SiFramer,
  SiPostgresql, SiSupabase, SiMongodb, SiRedis, SiVercel, SiPrisma,
  SiExpress, SiFastapi, SiGithub, SiGithubactions, SiRailway, SiNginx,
} from "react-icons/si";
import { TbBrandOpenai } from "react-icons/tb";

interface Skill {
  name: string;
  icon: React.ReactNode;
}

interface SkillCardProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  skills: Skill[];
  index: number;
}

const EASE_CURVE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const badgeVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.03, duration: 0.28, ease: EASE_CURVE },
  }),
};

const cardVariants = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: i * 0.08, duration: 0.55, ease: EASE_CURVE },
  }),
};

const SkillCard = ({
  icon: Icon, title, subtitle, skills, index,
}: SkillCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-40px" });
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      ref={cardRef}
      className="group relative h-full"
      custom={index}
      initial={prefersReducedMotion ? false : "hidden"}
      animate={prefersReducedMotion || isInView ? "visible" : "hidden"}
      variants={prefersReducedMotion ? undefined : cardVariants}
    >
      {/* Card body with tactile elevation */}
      <div
        className="relative h-full rounded-2xl overflow-hidden border border-[#C5CDD9] dark:border-[#22242D] bg-[#F3F5F9] dark:bg-[#13141A] shadow-[0_12px_32px_-8px_rgba(15,23,42,0.09),0_2px_8px_-1px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_42px_-10px_rgba(15,23,42,0.14),0_4px_12px_-2px_rgba(15,23,42,0.06)] dark:shadow-xl transition-all duration-200 group-hover:-translate-y-1.5 group-hover:border-slate-400 dark:group-hover:border-slate-600"
      >
        {/* Content */}
        <div className="relative z-10 p-6 sm:p-7 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-[#C5CDD9]/70 dark:border-[#22242D] pb-4 mb-5">
            <div className="flex items-center gap-3.5 min-w-0">
              <motion.div
                className="relative p-2.5 sm:p-3 rounded-xl border border-[#C5CDD9] dark:border-[#22242D] bg-[#E7ECF3] dark:bg-[#1A1B22] transition-colors duration-200 shrink-0"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
                transition={{ type: "spring", stiffness: 280, damping: 16 }}
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 relative z-10 text-slate-800 dark:text-slate-200" />
              </motion.div>

              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight transition-colors duration-200">
                  {title}
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {subtitle}
                </p>
              </div>
            </div>

            <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-[#E7ECF3] dark:bg-[#1A1B22] border border-[#C5CDD9] dark:border-[#22242D] text-slate-600 dark:text-slate-400 shrink-0 tabular-nums">
              {String(skills.length).padStart(2, "0")}
            </span>
          </div>

          {/* Skill Badges */}
          <div className="flex flex-wrap gap-2">
            {skills.map((skill: Skill, idx: number) => (
              <motion.div
                key={skill.name}
                custom={idx}
                initial={prefersReducedMotion ? false : "hidden"}
                animate={prefersReducedMotion || isInView ? "visible" : "hidden"}
                variants={prefersReducedMotion ? undefined : badgeVariants}
              >
                <motion.span
                  className="relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-[13px] font-medium rounded-lg bg-[#E7ECF3] dark:bg-[#1A1B22] text-slate-800 dark:text-slate-200 border border-[#C5CDD9] dark:border-[#22242D] hover:border-slate-400 dark:hover:border-slate-500 transition-colors"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -1 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 380, damping: 20 }}
                >
                  <span className="text-[14px] opacity-90 flex-shrink-0">{skill.icon}</span>
                  {skill.name}
                </motion.span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const AnimatedCounter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20px" });

  useEffect(() => {
    if (!isInView) return;
    const duration = 1600;
    const startTime = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, target]);

  return <span ref={ref} className="tabular-nums">{count}{suffix}</span>;
};

const OrbitalRing = ({
  size, duration, reverse, color, dotColor, dotSize = 5,
}: {
  size: number; duration: number; reverse?: boolean; color: string; dotColor: string; dotSize?: number;
}) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      width: size, height: size,
      top: "50%", left: "50%",
      marginTop: -size / 2, marginLeft: -size / 2,
      border: `1px solid ${color}`,
    }}
    animate={{ rotate: reverse ? -360 : 360 }}
    transition={{ duration, repeat: Infinity, ease: "linear" }}
  >
    <div
      className="absolute rounded-full"
      style={{
        width: dotSize, height: dotSize,
        background: dotColor,
        boxShadow: `0 0 ${dotSize * 3}px ${dotColor}, 0 0 ${dotSize * 6}px ${dotColor}`,
        top: -dotSize / 2, left: "50%", marginLeft: -dotSize / 2,
      }}
    />
  </motion.div>
);

const SkillsSection = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });

  const skillCategories = [
    {
      icon: Code2,
      title: "Languages",
      subtitle: "Core Programming",
      skills: [
        { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
        { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
        { name: "Python", icon: <FaPython className="text-[#3776AB]" /> },
      ],
    },
    {
      icon: Layout,
      title: "Frontend",
      subtitle: "UI & Web Apps",
      skills: [
        { name: "React", icon: <FaReact className="text-[#61DAFB]" /> },
        { name: "Next.js", icon: <SiNextdotjs className="text-slate-900 dark:text-white" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#38B2AC]" /> },
        { name: "shadcn/ui", icon: <SiShadcnui className="text-slate-900 dark:text-white" /> },
        { name: "Framer Motion", icon: <SiFramer className="text-slate-900 dark:text-white" /> },
      ],
    },
    {
      icon: Server,
      title: "Backend & APIs",
      subtitle: "Services, Auth & Payments",
      skills: [
        { name: "Node.js", icon: <FaNodeJs className="text-[#339933]" /> },
        { name: "Express.js", icon: <SiExpress className="text-slate-900 dark:text-white" /> },
        { name: "FastAPI", icon: <SiFastapi className="text-[#009688]" /> },
        { name: "REST APIs", icon: <Workflow className="text-cyan-400" /> },
        { name: "Clerk", icon: <Lock className="text-purple-400" /> },
        { name: "Auth.js", icon: <Lock className="text-blue-400" /> },
        { name: "Stripe", icon: <FaStripe className="text-[#635BFF]" /> },
      ],
    },
    {
      icon: Database,
      title: "Databases & BaaS",
      subtitle: "Storage & Caching",
      skills: [
        { name: "PostgreSQL", icon: <SiPostgresql className="text-[#336791]" /> },
        { name: "Supabase", icon: <SiSupabase className="text-[#3ECF8E]" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
        { name: "Redis", icon: <SiRedis className="text-[#DC382D]" /> },
        { name: "Prisma ORM", icon: <SiPrisma className="text-slate-900 dark:text-white" /> },
        { name: "Vector Databases", icon: <Database className="text-purple-400" /> },
      ],
    },
    {
      icon: Brain,
      title: "AI & LLM Engineering",
      subtitle: "Agents, RAG & Models",
      skills: [
        { name: "OpenAI API", icon: <TbBrandOpenai className="text-slate-900 dark:text-white" /> },
        { name: "Claude API", icon: <Brain className="text-[#CC9B7A]" /> },
        { name: "Gemini API", icon: <Sparkles className="text-blue-400" /> },
        { name: "AI Agents", icon: <Cpu className="text-emerald-500" /> },
        { name: "RAG", icon: <Layers className="text-purple-500" /> },
        { name: "LangChain", icon: <Workflow className="text-[#3776AB]" /> },
        { name: "LangGraph", icon: <Workflow className="text-emerald-400" /> },
        { name: "MCP", icon: <Settings className="text-cyan-500" /> },
      ],
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      subtitle: "Deployment & Infrastructure",
      skills: [
        { name: "Vercel", icon: <SiVercel className="text-slate-900 dark:text-white" /> },
        { name: "GitHub", icon: <SiGithub className="text-slate-900 dark:text-white" /> },
        { name: "GitHub Actions", icon: <SiGithubactions className="text-[#2088FF]" /> },
        { name: "Git", icon: <FaGitAlt className="text-[#F05032]" /> },
        { name: "Docker", icon: <FaDocker className="text-[#2496ED]" /> },
        { name: "AWS", icon: <FaAws className="text-[#FF9900]" /> },
        { name: "Railway", icon: <SiRailway className="text-slate-900 dark:text-white" /> },
        { name: "Nginx", icon: <SiNginx className="text-[#009639]" /> },
      ],
    },
  ];


  const totalSkills = skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0);

  return (
    <section id="skills" className="relative py-20 sm:py-32 bg-[#DFE4EC] dark:bg-[#050507] overflow-hidden noise-overlay transition-colors duration-150">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(59,130,246,0.04)_0%,transparent_70%)]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
          initial={{ opacity: 0, y: 32, filter: "blur(12px)" }}
          animate={isHeaderInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13141A] dark:bg-[#DFE4EC] border border-[#22242D] dark:border-[#C5CDD9] text-[#F3F5F9] dark:text-[#090A0C] text-xs font-semibold font-mono uppercase tracking-wider mb-6 shadow-sm transition-all duration-200"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={isHeaderInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Cpu className="w-3.5 h-3.5 text-blue-400 dark:text-blue-600 shrink-0" />
            <span>Technical Expertise</span>
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 dark:text-white mb-6 tracking-tight"
            initial={{ opacity: 0, y: 22 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.3 }}
          >
            Skills &amp; Technologies
          </motion.h2>

          <motion.p
            className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.42 }}
          >
            A focused engineering toolkit of{" "}
            <span className="text-slate-950 dark:text-white font-semibold font-mono">
              <AnimatedCounter target={totalSkills} />
            </span>{" "}
            core technologies I use to architect, ship, and scale production systems.
          </motion.p>
        </motion.div>

        {/* Icon Cloud with orbital rings */}
        <motion.div
          className="flex justify-center items-center mb-12 sm:mb-20 md:mb-24 overflow-visible"
          initial={{ opacity: 0, scale: 0.75 }}
          animate={isHeaderInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div
            className="relative flex items-center justify-center w-[280px] h-[280px] xs:w-[320px] xs:h-[320px] sm:w-[380px] sm:h-[380px] scale-[0.72] xs:scale-[0.82] sm:scale-90 md:scale-100 origin-center"
          >
            {/* Ambient pulsing glow */}
            <motion.div
              className="absolute inset-[-30px] rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(6,182,212,0.06) 50%, transparent 70%)",
                filter: "blur(20px)",
              }}
              animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.9, 0.45] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Ring 1 — close, fast, blue dot */}
            <OrbitalRing size={300} duration={10} color="rgba(59,130,246,0.22)" dotColor="#60a5fa" dotSize={7} />

            {/* Ring 2 — medium, reverse, cyan dot */}
            <OrbitalRing size={340} duration={18} reverse color="rgba(6,182,212,0.14)" dotColor="#22d3ee" dotSize={5} />

            {/* Ring 3 — outer, slow, purple dot */}
            <OrbitalRing size={380} duration={28} color="rgba(139,92,246,0.11)" dotColor="#a78bfa" dotSize={4} />

            {/* Ring 4 — dashed, very slow, blueprint accent dot */}
            <motion.div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: 420, height: 420,
                top: "50%", left: "50%",
                marginTop: -210, marginLeft: -210,
                border: "1px dashed rgba(59,130,246,0.18)",
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            >
              <div
                className="absolute rounded-full"
                style={{
                  width: 4, height: 4,
                  background: "#38bdf8",
                  boxShadow: "0 0 8px #38bdf8, 0 0 16px #38bdf8",
                  top: -2, left: "50%", marginLeft: -2,
                }}
              />
            </motion.div>

            {/* Second dot on ring 1, offset 180° */}
            <motion.div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: 300, height: 300,
                top: "50%", left: "50%",
                marginTop: -150, marginLeft: -150,
              }}
              animate={{ rotate: [180, 540] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <div
                className="absolute rounded-full"
                style={{
                  width: 5, height: 5,
                  background: "#38bdf8",
                  boxShadow: "0 0 8px #38bdf8, 0 0 18px #38bdf8",
                  top: -2.5, left: "50%", marginLeft: -2.5,
                }}
              />
            </motion.div>

            {/* Tick marks on Ring 1 */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <div
                key={deg}
                className="absolute pointer-events-none"
                style={{
                  width: 300, height: 300,
                  top: "50%", left: "50%",
                  marginTop: -150, marginLeft: -150,
                  transform: `rotate(${deg}deg)`,
                }}
              >
                <div
                  className="absolute"
                  style={{
                    width: 2, height: 8,
                    background: "rgba(59,130,246,0.5)",
                    top: -4, left: "50%", marginLeft: -1,
                    borderRadius: 1,
                  }}
                />
              </div>
            ))}

            {/* Icon Cloud */}
            <div className="relative z-10">
              <IconCloudDemo />
            </div>
          </div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={category.title}
              index={index}
              icon={category.icon}
              title={category.title}
              subtitle={category.subtitle}
              skills={category.skills}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
