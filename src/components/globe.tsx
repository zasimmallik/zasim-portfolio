import IconCloud from "./ui/icon-cloud";

const slugs = [
  // Languages
  "typescript",
  "javascript",
  "python",
  // Frontend
  "react",
  "nextdotjs",
  "tailwindcss",
  "framer",
  // Backend & APIs
  "nodedotjs",
  "express",
  "fastapi",
  "stripe",
  "clerk",
  // Databases
  "postgresql",
  "supabase",
  "mongodb",
  "redis",
  "prisma",
  // AI & LLM
  "openai",
  "langchain",
  // Cloud & DevOps
  "vercel",
  "github",
  "githubactions",
  "git",
  "docker",
  "amazonaws",
  "railway",
  "nginx",
];

function IconCloudDemo() {
  return (
    <div className="relative flex size-full max-w-lg items-center justify-center overflow-hidden rounded-lg px-4 sm:px-10 lg:px-20 pb-10 sm:pb-20 pt-4 sm:pt-8 bg-transparent pointer-events-none md:pointer-events-auto">
      <IconCloud iconSlugs={slugs} />
    </div>
  );
}

export default IconCloudDemo;

