import { useEffect, useState, type ReactNode } from "react";
import { Col, Container, Row, Image, Button } from "react-bootstrap";
import photo from "./assets/image/profile.jpg";
import Resume from "./assets/document/Kuralarasi.pdf";
import "./index.css";
import Typewriter from "typewriter-effect";
import { useNavigate } from "react-router-dom";
import { MdWavingHand } from "react-icons/md";
import { FaReact, FaJs, FaDatabase } from "react-icons/fa";
import { SiTypescript, SiDotnet } from "react-icons/si";
import { motion, useReducedMotion } from "framer-motion";
import {
  buttonTapHover,
  EASE_SMOOTH,
  fadeUpItem,
  scaleReveal,
  staggerContainer,
} from "./animations";

const roles = [
  "Turning ideas into responsive web experiences.",
  "Building full-stack applications with React & .NET.",
  "Solving real-world problems through code.",
];

interface TechLogo {
  id: string;
  label: string;
  icon: ReactNode;
  hideOnMobile?: boolean;
}

const TECH_LOGOS: TechLogo[] = [
  { id: "react", label: "React", icon: <FaReact size={34} color="#61DAFB" /> },
  { id: "ts", label: "TypeScript", icon: <SiTypescript size={30} color="#3178C6" /> },
  {
    id: "js",
    label: "JavaScript",
    icon: <FaJs size={32} color="#F7DF1E" />,
    hideOnMobile: true,
  },
  {
    id: "csharp",
    label: "C#",
    icon: (
      <span style={{ fontSize: "1.35rem", fontWeight: 800, color: "#8B5CF6" }}>
        C#
      </span>
    ),
    hideOnMobile: true,
  },
  { id: "dotnet", label: ".NET", icon: <SiDotnet size={32} color="#512BD4" /> },
  { id: "sql", label: "SQL", icon: <FaDatabase size={30} color="#CC2927" /> },
];

// Six slots arranged in a Kumo-style arc/orbit around the central profile photo
const ORBIT_SLOTS = [
  { x: -195, y: 36, rotate: -12, scale: 0.96, zIndex: 4, opacity: 1 },
  { x: -165, y: -118, rotate: -7, scale: 0.88, zIndex: 2, opacity: 0.92 },
  { x: 0, y: -182, rotate: 0, scale: 0.84, zIndex: 1, opacity: 0.86 },
  { x: 165, y: -118, rotate: 7, scale: 0.88, zIndex: 2, opacity: 0.92 },
  { x: 195, y: 36, rotate: 12, scale: 0.96, zIndex: 4, opacity: 1 },
  { x: 0, y: 178, rotate: 0, scale: 1.0, zIndex: 4, opacity: 1 },
];

const ORBIT_SLOTS_COMPACT = [
  { x: -136, y: 26, rotate: -10, scale: 0.95, zIndex: 4, opacity: 1 },
  { x: -114, y: -96, rotate: -6, scale: 0.88, zIndex: 2, opacity: 0.92 },
  { x: 0, y: -140, rotate: 0, scale: 0.84, zIndex: 1, opacity: 0.86 },
  { x: 114, y: -96, rotate: 6, scale: 0.88, zIndex: 2, opacity: 0.92 },
  { x: 136, y: 26, rotate: 10, scale: 0.95, zIndex: 4, opacity: 1 },
  { x: 0, y: 136, rotate: 0, scale: 1.0, zIndex: 4, opacity: 1 },
];

const HomeSection = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [slotOffset, setSlotOffset] = useState(0);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const updateSize = () => setIsCompact(window.innerWidth < 992);
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setSlotOffset((prev) => (prev + 1) % TECH_LOGOS.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  const slots = isCompact ? ORBIT_SLOTS_COMPACT : ORBIT_SLOTS;

  const goToProjects = () => {
    navigate("/project");
  };

  const goToContact = () => {
    navigate("/contact");
  };

  return (
    <div className="glass-photo d-flex align-items-center overflow-hidden">
      <Container className="py-5">
        <Row className="d-flex align-items-center text-center text-md-start g-4 py-4">
          <Col xs={12} md={6}>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.h2 variants={fadeUpItem} className="hero-heading mb-2">
                Hi! <MdWavingHand className="mx-2 hiHand" />
                I&apos;m Kuralarasi M
              </motion.h2>

              <motion.h5 variants={fadeUpItem} className="hero-subheading mb-3">
                Full-Stack Developer | React, TypeScript, C#, ASP.NET Core
              </motion.h5>

              <motion.div variants={fadeUpItem} className="text-secondary-theme mb-3 fs-6">
                <Typewriter
                  options={{
                    strings: roles,
                    delay: 55,
                    deleteSpeed: 30,
                    autoStart: true,
                    loop: true,
                  }}
                />
              </motion.div>

              <motion.p variants={fadeUpItem} className="fw-medium text-secondary-theme mb-4">
                Full-Stack Developer experienced in building responsive user interfaces,
                scalable backend REST APIs, and reliable relational database solutions
                using React, TypeScript, C#, ASP.NET Core, SQL Server, and PostgreSQL.
              </motion.p>

              <motion.div
                variants={fadeUpItem}
                className="d-flex flex-wrap gap-3 justify-content-center justify-content-md-start"
              >
                <motion.div {...buttonTapHover}>
                  <Button onClick={goToProjects} className="contact-btn-gradient">
                    View Projects
                  </Button>
                </motion.div>
                <motion.div {...buttonTapHover}>
                  <a
                    href={Resume}
                    download="Kuralarasi.pdf"
                    className="btn contact-btn-gradient text-decoration-none d-inline-flex align-items-center"
                  >
                    Download Resume
                  </a>
                </motion.div>
                <motion.div {...buttonTapHover}>
                  <Button onClick={goToContact} className="contact-btn-gradient">
                    Contact Me
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          </Col>

          <Col xs={12} md={6} className="px-2 text-center">
            <div className="hero-visual-stage">
              <div className="hero-amber-glow" aria-hidden="true" />

              <motion.div
                variants={scaleReveal}
                initial="hidden"
                animate="visible"
                className="hero-photo-frame"
              >
                <Image
                  src={photo}
                  alt="Kuralarasi M"
                  fluid
                  decoding="async"
                  className="photo cardColor"
                />
              </motion.div>

              {TECH_LOGOS.map((tech, index) => {
                const slot = slots[(index + slotOffset) % slots.length];
                return (
                  <motion.div
                    key={tech.id}
                    title={tech.label}
                    aria-label={tech.label}
                    className={`hero-float-card ${
                      tech.hideOnMobile ? "hero-float-hide-mobile" : ""
                    }`}
                    style={{ zIndex: slot.zIndex }}
                    initial={{
                      opacity: 0,
                      scale: 0.7,
                      x: slot.x,
                      y: slot.y,
                      rotate: slot.rotate,
                    }}
                    animate={{
                      opacity: slot.opacity,
                      scale: slot.scale,
                      x: slot.x,
                      y: slot.y,
                      rotate: slot.rotate,
                    }}
                    transition={{
                      duration: 0.85,
                      ease: EASE_SMOOTH,
                    }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { scale: slot.scale * 1.1, zIndex: 10 }
                    }
                  >
                    {tech.icon}
                  </motion.div>
                );
              })}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HomeSection;
