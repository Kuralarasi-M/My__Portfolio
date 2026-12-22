import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaDatabase,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiTypescript,
  SiTailwindcss,
  SiDotnet,
  SiPostgresql,
  SiPostman,
  SiSwagger,
} from "react-icons/si";

interface ConveyorTech {
  id: string;
  label: string;
  icon: ReactNode;
}

const CONVEYOR_TECHS: ConveyorTech[] = [
  { id: "react", label: "React", icon: <FaReact color="#61DAFB" /> },
  { id: "ts", label: "TypeScript", icon: <SiTypescript color="#3178C6" /> },
  { id: "js", label: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
  { id: "html", label: "HTML5", icon: <FaHtml5 color="#E34F26" /> },
  { id: "css", label: "CSS3", icon: <FaCss3Alt color="#33A9DC" /> },
  { id: "tailwind", label: "Tailwind", icon: <SiTailwindcss color="#06B6D4" /> },
  { id: "dotnet", label: ".NET / C#", icon: <SiDotnet color="#512BD4" /> },
  { id: "sqlserver", label: "SQL Server", icon: <FaDatabase color="#CC2927" /> },
  { id: "postgres", label: "PostgreSQL", icon: <SiPostgresql color="#4169E1" /> },
  { id: "git", label: "Git", icon: <FaGitAlt color="#F05032" /> },
  { id: "github", label: "GitHub", icon: <FaGithub /> },
  { id: "postman", label: "Postman", icon: <SiPostman color="#FF6C37" /> },
  { id: "swagger", label: "Swagger", icon: <SiSwagger color="#85EA2D" /> },
  { id: "java", label: "Java", icon: <FaJava color="#EA2D2E" /> },
];

const DOUBLED_TECHS = [...CONVEYOR_TECHS, ...CONVEYOR_TECHS];

export default function TechConveyor() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackX = useMotionValue(0);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [itemWidth, setItemWidth] = useState(96);
  const [viewportWidth, setViewportWidth] = useState(800);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateSizes = () => {
      const w = window.innerWidth;
      if (w < 768) setItemWidth(70);
      else if (w < 992) setItemWidth(82);
      else setItemWidth(96);

      if (viewportRef.current) {
        setViewportWidth(viewportRef.current.clientWidth);
      }
    };

    updateSizes();
    window.addEventListener("resize", updateSizes);
    return () => window.removeEventListener("resize", updateSizes);
  }, []);

  const totalSetWidth = CONVEYOR_TECHS.length * itemWidth;

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || totalSetWidth <= 0 || viewportWidth <= 0) return;

    // Smooth continuous speed (~48px/sec)
    const speed = 0.048;
    let nextX = trackX.get() - speed * delta;
    if (nextX <= -totalSetWidth) {
      nextX += totalSetWidth;
    }
    trackX.set(nextX);

    // Determine which item is closest to horizontal center
    const centerX = viewportWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    for (let i = 0; i < DOUBLED_TECHS.length; i++) {
      const itemCenter = nextX + i * itemWidth + itemWidth / 2;
      const dist = Math.abs(itemCenter - centerX);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    }

    setActiveIndex((prev) => (prev === closest ? prev : closest));
  });

  return (
    <div className="tech-conveyor-section mt-5">
      <div
        ref={viewportRef}
        className="tech-conveyor-viewport"
        aria-label="Technology stack conveyor"
      >
        <div className="tech-conveyor-spotlight" aria-hidden="true" />

        <motion.div
          className="tech-conveyor-track"
          style={shouldReduceMotion ? undefined : { x: trackX }}
        >
          {DOUBLED_TECHS.map((tech, idx) => {
            const isCentered = !shouldReduceMotion && idx === activeIndex;
            return (
              <div
                key={`${tech.id}-${idx}`}
                className="tech-conveyor-slot"
                style={{ width: `${itemWidth}px` }}
              >
                <div
                  className={`tech-conveyor-tile ${isCentered ? "is-centered" : ""}`}
                >
                  <span className="tech-conveyor-icon">{tech.icon}</span>
                </div>
                <span
                  className={`tech-conveyor-label ${isCentered ? "is-centered" : ""}`}
                >
                  {tech.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
