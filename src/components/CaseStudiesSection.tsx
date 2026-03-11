import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
const caseStudy1 = "/lovable-uploads/3a36a1fe-35f2-4bbd-9f0d-d687fc14a13d.png";
const caseStudy2 = "/lovable-uploads/5b3d76d3-704c-4ed9-ad5d-14e8ba9a52f8.png";
const caseStudy3 = "/lovable-uploads/967f0e63-a3fa-4b3a-adfc-1009afa748c9.png";

const projects = [
  {
    id: "01",
    title: "WEBSITE DESIGN 55+ PAGE",
    category: "Brand Identity System  IOT B2B Website",
    tags: ["STRATEGY", "IDENTITY", "UI/UX Design"],
    image: caseStudy1,
    description: "Led the UX and UI design as a solo designer, creating 55+ responsive screens with strong user understanding and animation-driven interactions to enhance the overall experience.",
    color: "bg-brutal-green",
    rotation: "-rotate-1",
  },
  {
    id: "02",
    title: "ECOMMERCE \nWEBSITE",
    category: "Eco-Friendly Ecommerce Website",
    tags: ["eCommerce", "UI/UX Design", "CX"],
    image: caseStudy2,
    description: "Designed a clean shopping experience highlighting eco-friendly home-care products with clear product discovery and user-friendly purchase flow.",
    color: "bg-brutal-blue",
    rotation: "rotate-1",
  },
  {
    id: "03",
    title: "REAL ESTATE PLATFORM",
    category: "Digital Experience Design",
    tags: ["UI", "Branding", "Poster & Website"],
    image: caseStudy3,
    description: "Created a digital experience for a real estate brand, improving property discovery, listing clarity, and user engagement through a clean and structured UI.",
    color: "bg-brutal-red",
    rotation: "-rotate-2",
  },
  {
    id: "04",
    title: "FUEL DELIVERY MOBILE APP",
    category: "Product Design System",
    tags: ["UX Design", "Mobile App", "Product Design"],
    image: "/lovable-uploads/4449e292-32cc-4426-b052-f10eade27bf8.png",
    description: "Designed a mobile app that allows users to order fuel directly to their location with real-time tracking, secure payments, and scheduled deliveries for a seamless refueling experience.",
    color: "bg-brutal-green",
    rotation: "rotate-1",
  },
  {
    id: "05",
    title: "IOT WEB & APP\nDESIGN",
    category: "Web & Mobile",
    tags: ["UX/UI Design", "Web & Mobile", "Data Viz"],
    image: "/lovable-uploads/9cba1d20-7a89-42e7-82d4-b7b744fba765.png",
    description: "Designed web and mobile interfaces for an IoT monitoring platform that enables real-time tracking of industrial devices such as water tanks, pumps, and sensors. Focused on data visualization, alert systems, and simplified monitoring dashboards for better operational control.",
    color: "bg-brutal-blue",
    rotation: "-rotate-1",
  },
  {
    id: "06",
    title: "AI AUTOMATION ASSISTANT (HUMAN + AI WORKFLOW)",
    category: "Coming Soon",
    tags: ["Task automation", "AI suggestions", "Human approval system"],
    image: "/lovable-uploads/11957229-12c9-46d9-bda1-4d77c51fef3a.webp",
    description: "An AI assistant that helps professionals automate repetitive tasks while humans make the final decisions.",
    color: "bg-brutal-red",
    rotation: "rotate-1",
  },
];

const CaseStudiesSection = () => {
  return (
    <section id="case-studies" className="section-padding border-t-3 border-foreground grid-lines">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex items-end justify-between"
        >
          <div>
            <div className="sticker sticker-blue -rotate-2 mb-4">SELECTED WORK</div>
            <h2 className="font-display text-5xl md:text-7xl font-extrabold text-foreground uppercase tracking-tighter">
              CASE STUDY<br />
              <span className="text-brutal-red">LAB</span>
            </h2>
          </div>
          <span className="hidden md:block font-mono text-xs tracking-wider text-muted-foreground brutal-border px-3 py-2">
            06 PROJECTS
          </span>
        </motion.div>

        <div className="space-y-16">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotate: index % 2 === 0 ? -1 : 1 }}
      animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 lg:grid-cols-5 gap-0 brutal-border hover-brutalize cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className={`lg:col-span-3 relative overflow-hidden ${index % 2 !== 0 ? "lg:order-2" : ""}`}>
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full aspect-[16/10] object-cover"
          animate={{ scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.4 }}
          loading="lazy"
        />
        {/* Floating sticker on image */}
        <div className={`absolute top-4 right-4 sticker ${project.color === "bg-brutal-green" ? "sticker-green" : project.color === "bg-brutal-blue" ? "sticker-blue" : "sticker-red"} ${project.rotation}`}>
          {project.category.toUpperCase()}
        </div>
      </div>

      {/* Content */}
      <div className={`lg:col-span-2 p-6 md:p-8 flex flex-col justify-between border-t-3 lg:border-t-0 ${index % 2 !== 0 ? "lg:order-1 lg:border-r-3" : "lg:border-l-3"} border-foreground`}>
        <div>
          <span className="font-mono text-xs tracking-widest text-muted-foreground block mb-4">
            [{project.id}]
          </span>
          <h3 className="font-display text-3xl md:text-4xl font-extrabold text-foreground uppercase tracking-tighter mb-2 whitespace-pre-line">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            {project.description}
          </p>
        </div>
        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] tracking-wider border-2 border-foreground px-3 py-1 text-foreground font-bold"
              >
                {tag}
              </span>
            ))}
          </div>
          <motion.span
            className="inline-flex items-center gap-2 text-sm font-bold text-foreground uppercase tracking-wider"
            animate={{ x: hovered ? 6 : 0 }}
          >
            EXPLORE PROJECT →
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
};

export default CaseStudiesSection;
