import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Paintbrush,
  PenTool,
  Layers,
  MessageSquare,
  ClipboardList,
  Users,
  LayoutGrid,
  Bot,
  Image,
  Sparkles,
  Globe,
  Cpu,
  Search,
  Code2,
  Blocks,
  Smartphone,
} from "lucide-react";

interface Tool {
  name: string;
  icon: React.ElementType;
}

interface Category {
  title: string;
  tag: string;
  tagColor: "green" | "blue" | "red";
  tools: Tool[];
  isAI?: boolean;
}

const categories: Category[] = [
  {
    title: "Design Tools",
    tag: "DESIGN",
    tagColor: "green",
    tools: [
      { name: "Figma", icon: Layers },
      { name: "Photoshop", icon: Paintbrush },
      { name: "Illustrator", icon: PenTool },
    ],
  },
  {
    title: "Collaboration & Product",
    tag: "COLLAB",
    tagColor: "blue",
    tools: [
      { name: "Notion", icon: ClipboardList },
      { name: "Jira", icon: LayoutGrid },
      { name: "Slack", icon: MessageSquare },
      { name: "Miro / FigJam", icon: Users },
    ],
  },
  {
    title: "AI Tools",
    tag: "AI",
    tagColor: "red",
    isAI: true,
    tools: [
      { name: "ChatGPT", icon: Bot },
      { name: "Claude AI", icon: Image },
      { name: "Galileo AI", icon: Sparkles },
      { name: "Framer AI", icon: Globe },
      { name: "Gemini", icon: Cpu },
      { name: "Perplexity AI", icon: Search },
    ],
  },
  {
    title: "AI No-Code Dev",
    tag: "NO-CODE",
    tagColor: "green",
    isAI: true,
    tools: [
      { name: "Framer", icon: Globe },
      { name: "Webflow", icon: Code2 },
      { name: "Lovable AI", icon: Cpu },
      { name: "Bubble", icon: Blocks },
      { name: "Glide", icon: Smartphone },
    ],
  },
];

const tagStyles = {
  green: "sticker sticker-green",
  blue: "sticker sticker-blue",
  red: "sticker sticker-red",
};

const ToolCard = ({
  tool,
  index,
  catIndex,
  isAI,
}: {
  tool: Tool;
  index: number;
  catIndex: number;
  isAI?: boolean;
}) => {
  const Icon = tool.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: catIndex * 0.15 + index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, scale: 1.03 }}
      className={`
        relative brutal-border bg-card/80 backdrop-blur-sm p-4 flex flex-col items-center gap-2.5
        hover-brutalize cursor-default
        ${isAI ? "shadow-[0_0_20px_hsl(var(--accent)/0.15)]" : ""}
      `}
    >
      {isAI && (
        <motion.div
          className="absolute inset-0 border-2 border-accent/20 pointer-events-none"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <div className="w-10 h-10 flex items-center justify-center">
        <Icon size={22} strokeWidth={2} className={isAI ? "text-accent" : "text-foreground"} />
      </div>
      <span className="font-mono text-[10px] md:text-[11px] tracking-wider text-muted-foreground text-center uppercase">
        {tool.name}
      </span>
    </motion.div>
  );
};

const ToolsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="tools"
      ref={sectionRef}
      className="section-padding border-t-3 border-foreground"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="sticker sticker-blue -rotate-1 mb-6">STACK</div>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold text-foreground uppercase tracking-tighter leading-[0.85]">
            TOOLS &<br />
            <span className="text-brutal-green">AI WORKFLOW</span>.
          </h2>
          <p className="mt-4 font-mono text-xs tracking-wider text-muted-foreground max-w-md">
            THE ESSENTIAL TOOLKIT POWERING DESIGN, COLLABORATION, AND AI-DRIVEN PRODUCT CREATION.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
          {categories.map((cat, catIndex) => (
            <motion.div
              key={cat.tag}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.12, duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className={`${tagStyles[cat.tagColor]} !rotate-0 text-[9px]`}>
                  {cat.tag}
                </span>
                <span className="font-display text-sm font-bold uppercase tracking-wide text-foreground">
                  {cat.title}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {cat.tools.map((tool, i) => (
                  <ToolCard
                    key={tool.name}
                    tool={tool}
                    index={i}
                    catIndex={catIndex}
                    isAI={cat.isAI}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
