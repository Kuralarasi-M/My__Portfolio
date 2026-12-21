import "./App.css";
import { Card, Col, Container, Row } from "react-bootstrap";
import { ImOffice } from "react-icons/im";
import { RxLapTimer } from "react-icons/rx";
import { BsPersonWorkspace } from "react-icons/bs";
import { motion } from "framer-motion";
import { fadeUpItem, staggerContainer, VIEWPORT_CONFIG } from "./animations";

const EXPERIENCES = [
  {
    type: "Employment",
    role: "Junior Software Engineer",
    company: "Truckrr Information Services Pvt. Ltd.",
    duration: "July 2026 – Present",
    summary:
      "Developing and maintaining full-stack web applications using React, TypeScript, C#, and ASP.NET Core. Building REST APIs, integrating SQL Server and PostgreSQL databases, and delivering responsive user interfaces.",
  },
  {
    type: "Internship",
    role: "Software Developer Intern",
    company: "Truckrr Information Services Pvt. Ltd.",
    duration: "January 2026 – June 2026",
    summary:
      "Contributed to frontend and backend feature development, API integration, and database operations while collaborating with the engineering team on real-world software workflows.",
  },
  {
    type: "Training",
    role: ".NET Full-Stack Training",
    company: "Gislen Software",
    duration: "April 2025 – October 2025",
    summary:
      "Completed intensive training focused on C#, ASP.NET, Entity Framework Core, SQL Server, HTML, CSS, JavaScript, Bootstrap, jQuery, and ReactJS. Gained hands-on experience in full-stack web development, database connectivity, and responsive UI design.",
  },
];

const Internship = () => {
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
          <h3 className="page-title">Experience</h3>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <Row className="d-flex justify-content-center g-4">
            {EXPERIENCES.map((exp) => (
              <Col key={`${exp.role}-${exp.duration}`} xs={11} lg={9}>
                <motion.div variants={fadeUpItem}>
                  <Card className="p-4 card-custom cardColor">
                    <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                      <div>
                        <span className="role-badge mb-2">{exp.type}</span>
                        <h5 className="fw-bold mb-1">
                          <BsPersonWorkspace className="me-2 accent-icon" />
                          {exp.role}
                        </h5>
                        <p className="mb-0 fw-semibold">
                          <ImOffice className="me-2 accent-icon" />
                          {exp.company}
                        </p>
                      </div>
                      <span className="text-secondary-theme fw-semibold">
                        <RxLapTimer className="me-1 accent-icon" />
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-secondary-theme mb-0 mt-2">{exp.summary}</p>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>
      </Container>
    </div>
  );
};

export default Internship;
