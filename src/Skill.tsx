import { Card, Col, Container, Row } from "react-bootstrap";
import "./index.css";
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
import { MdSecurity, MdLayers } from "react-icons/md";
import { motion } from "framer-motion";
import { fadeUpItem, staggerContainer, VIEWPORT_CONFIG } from "./animations";
import TechConveyor from "./TechConveyor";

const SKILL_GROUPS = [
  {
    title: "Frontend",
    items: [
      { label: "React.js", icon: <FaReact color="#61DAFB" /> },
      { label: "TypeScript", icon: <SiTypescript color="#3178C6" /> },
      { label: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
      { label: "HTML5", icon: <FaHtml5 color="#E34F26" /> },
      { label: "CSS3", icon: <FaCss3Alt color="#33A9DC" /> },
      { label: "Tailwind CSS", icon: <SiTailwindcss color="#06B6D4" /> },
    ],
  },
  {
    title: "Backend",
    items: [
      { label: "C#", icon: <SiDotnet color="#512BD4" /> },
      { label: "ASP.NET Core", icon: <SiDotnet color="#512BD4" /> },
      { label: ".NET 8", icon: <SiDotnet color="#512BD4" /> },
      { label: "MVC" },
      { label: "REST APIs" },
      { label: "MediatR" },
      { label: "EF Core" },
    ],
  },
  {
    title: "Real-time & Authentication",
    items: [
      { label: "SignalR", icon: <MdSecurity className="accent-icon" /> },
      { label: "JWT", icon: <MdSecurity className="accent-icon" /> },
      { label: "FCM", icon: <MdSecurity className="accent-icon" /> },
    ],
  },
  {
    title: "Databases",
    items: [
      { label: "SQL Server", icon: <FaDatabase color="#CC2927" /> },
      { label: "PostgreSQL", icon: <SiPostgresql color="#4169E1" /> },
    ],
  },
  {
    title: "Core Concepts",
    items: [
      { label: "OOP", icon: <MdLayers className="accent-icon" /> },
      { label: "Interfaces" },
      { label: "Dependency Injection" },
      { label: "LINQ" },
    ],
  },
  {
    title: "Tools & Academic",
    items: [
      { label: "Git", icon: <FaGitAlt color="#F05032" /> },
      { label: "GitHub", icon: <FaGithub /> },
      { label: "Postman", icon: <SiPostman color="#FF6C37" /> },
      { label: "Swagger", icon: <SiSwagger color="#85EA2D" /> },
      { label: "Visual Studio" },
      { label: "Java (Academic knowledge)", icon: <FaJava color="#EA2D2E" /> },
    ],
  },
];

const Skill = () => {
  return (
    <div className="glass-photo py-5">
      <Container>
        <motion.div
          variants={fadeUpItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="d-flex justify-content-center align-items-center w-100 mx-auto p-2 mb-4"
        >
          <h3 className="page-title">Technical Skills</h3>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <Row className="d-flex justify-content-center align-items-stretch g-4">
            {SKILL_GROUPS.map((group) => (
              <Col key={group.title} xs={11} md={6} lg={4}>
                <motion.div variants={fadeUpItem} className="h-100">
                  <Card className="p-4 card-custom cardColor h-100 d-flex flex-column">
                    <h5 className="text-center mb-3 fw-bold accent-icon">{group.title}</h5>
                    <div className="d-flex flex-wrap justify-content-center gap-2 blur-skills">
                      {group.items.map((item) => (
                        <motion.span
                          key={item.label}
                          whileHover={{ y: -2 }}
                          transition={{ duration: 0.15 }}
                          className="skill-badge"
                        >
                          {item.icon}
                          <span>{item.label}</span>
                        </motion.span>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        <TechConveyor />
      </Container>
    </div>
  );
};

export default Skill;
