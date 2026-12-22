import { useEffect, useState, type MouseEvent } from "react";
import { Col, Container, Row, Image, Button } from "react-bootstrap";
import photo from "./assets/image/profile.jpg";
import Resume from "./assets/document/Kuralarasi.pdf";
import "./index.css";
import Typewriter from "typewriter-effect";
import { useNavigate } from "react-router-dom";
import { MdWavingHand } from "react-icons/md";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import {
  buttonTapHover,
  fadeUpItem,
  scaleReveal,
  staggerContainer,
} from "./animations";
import {
  ArchitectureFlowContent,
  FloatingGlassPanel,
  TerminalContent,
} from "./HeroPanels";

const roles = [
  "Turning ideas into responsive web experiences.",
  "Building full-stack applications with React & .NET.",
  "Solving real-world problems through code.",
];

const HomeSection = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const isInteractive = !isMobile && !shouldReduceMotion;

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 100, damping: 20 });
  const mouseY = useSpring(rawMouseY, { stiffness: 100, damping: 20 });

  const handleHeroMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isInteractive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawMouseX.set(nx);
    rawMouseY.set(ny);
  };

  const handleHeroMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <div
      className="glass-photo d-flex align-items-center overflow-hidden"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
    >
      <Container className="py-5">
        <Row className="d-flex align-items-center text-center text-md-start g-4 py-4">
          <Col xs={12} md={5} lg={5}>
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
                Full-Stack Developer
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
                  <Button
                    onClick={() => navigate("/project")}
                    className="contact-btn-gradient"
                  >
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
                  <Button
                    onClick={() => navigate("/contact")}
                    className="contact-btn-gradient"
                  >
                    Contact Me
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          </Col>

          <Col xs={12} md={7} lg={7} className="px-2 text-center">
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

              {/* Panel 1: Frontend (React + TypeScript) */}
              <FloatingGlassPanel
                title="Hero.tsx"
                className="hero-panel-editor"
                parallaxX={[-18, 18]}
                parallaxY={[-14, 14]}
                floatX={6}
                floatY={-9}
                rotateX={2}
                rotateY={4}
                rotateZ={-1.2}
                duration={5.1}
                delay={0.1}
                isInteractive={isInteractive}
                mouseX={mouseX}
                mouseY={mouseY}
                reduceMotion={shouldReduceMotion}
              >
                <pre className="hero-code-block">
                  <span className="tok-kw">const</span>{" "}
                  <span className="tok-fn">App</span>:{" "}
                  <span className="tok-type">FC</span> = () =&gt; ({"\n"}
                  {"  "}&lt;<span className="tok-type">Portfolio</span>{" "}
                  <span className="tok-fn">ui</span>=
                  <span className="tok-str">&quot;3D&quot;</span> /&gt;
                  <span className="hero-cursor" aria-hidden="true" />
                  {"\n"});
                </pre>
              </FloatingGlassPanel>

              {/* Panel 2: Backend Architecture Flow */}
              <FloatingGlassPanel
                title="Architecture"
                className="hero-panel-arch"
                parallaxX={[14, -14]}
                parallaxY={[-10, 10]}
                floatX={-6}
                floatY={-8}
                rotateX={-2}
                rotateY={-4}
                rotateZ={1}
                duration={6.0}
                delay={0.25}
                hideOnMobile
                isInteractive={isInteractive}
                mouseX={mouseX}
                mouseY={mouseY}
                reduceMotion={shouldReduceMotion}
              >
                <ArchitectureFlowContent reduceMotion={shouldReduceMotion} />
              </FloatingGlassPanel>

              {/* Panel 3: API Response */}
              <FloatingGlassPanel
                title="GET /api/projects"
                badge="200 OK"
                className="hero-panel-api"
                parallaxX={[20, -20]}
                parallaxY={[12, -12]}
                floatX={5}
                floatY={9}
                rotateX={2}
                rotateY={-5}
                rotateZ={1.4}
                duration={5.6}
                delay={0.4}
                hideOnTablet
                isInteractive={isInteractive}
                mouseX={mouseX}
                mouseY={mouseY}
                reduceMotion={shouldReduceMotion}
              >
                <pre className="hero-code-block">
                  {"{\n"}
                  {"  "}
                  <span className="tok-fn">&quot;project&quot;</span>:{" "}
                  <span className="tok-str">&quot;Nest Mind&quot;</span>,{"\n"}
                  {"  "}
                  <span className="tok-fn">&quot;status&quot;</span>:{" "}
                  <span className="tok-str">&quot;live&quot;</span>
                  {"\n}"}
                </pre>
              </FloatingGlassPanel>

              {/* Panel 4: Terminal */}
              <FloatingGlassPanel
                title="terminal"
                className="hero-panel-terminal"
                parallaxX={[-15, 15]}
                parallaxY={[15, -15]}
                floatX={-7}
                floatY={8}
                rotateX={-2}
                rotateY={4}
                rotateZ={1.1}
                duration={6.4}
                delay={0.55}
                isInteractive={isInteractive}
                mouseX={mouseX}
                mouseY={mouseY}
                reduceMotion={shouldReduceMotion}
              >
                <TerminalContent reduceMotion={shouldReduceMotion} />
              </FloatingGlassPanel>

              {/* Panel 5: Database */}
              <FloatingGlassPanel
                title="SQL Server"
                className="hero-panel-db"
                parallaxX={[12, -12]}
                parallaxY={[-14, 14]}
                floatX={6}
                floatY={7}
                rotateX={2}
                rotateY={-4}
                rotateZ={-1}
                duration={5.4}
                delay={0.7}
                isInteractive={isInteractive}
                mouseX={mouseX}
                mouseY={mouseY}
                reduceMotion={shouldReduceMotion}
              >
                <div className="hero-code-block">
                  <span className="tok-kw">SELECT</span> Name, Role{" "}
                  <span className="tok-kw">FROM</span> Devs;
                </div>
                <table className="hero-sql-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Kuralarasi</td>
                      <td>Full-Stack</td>
                    </tr>
                    <tr>
                      <td>Nest Mind</td>
                      <td>.NET 8</td>
                    </tr>
                  </tbody>
                </table>
              </FloatingGlassPanel>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HomeSection;
