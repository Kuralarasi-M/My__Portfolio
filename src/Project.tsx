import P1 from "./assets/image/P1.png";
import P2 from "./assets/image/P2.png";
import { Card, CardImg, CardText, CardTitle, Col, Container, Row } from "react-bootstrap";
import { GrTechnology } from "react-icons/gr";
import { FaCircleDot, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { FaBookReader } from "react-icons/fa";
import { motion } from "framer-motion";
import {
  buttonTapHover,
  fadeUpItem,
  staggerContainer,
  VIEWPORT_CONFIG,
} from "./animations";
import "./index.css";

const Project = () => {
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
          <h3 className="page-title">My Projects</h3>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <Row className="d-flex justify-content-center align-items-stretch g-3">
            <Col xs={10} sm={6} md={4} lg={3}>
              <motion.div
                variants={fadeUpItem}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="h-100"
              >
                <Card className="p-2 p-md-3 card-custom project-card h-100 d-flex flex-column">
                  <div
                    className="d-flex flex-column justify-content-center align-items-center rounded-3 mb-2 p-3"
                    style={{
                      height: "135px",
                      backgroundColor: "var(--bg)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <FaBookReader size={36} className="accent-icon mb-1" />
                    <span className="fw-semibold small">Nest Mind Learning</span>
                  </div>

                  <CardTitle className="py-1 fs-6 fw-bold mb-1">Nest Mind Learning</CardTitle>
                  <CardText className="small mb-2">
                    <GrTechnology className="me-1 accent-icon" />
                    <b>
                      React, TypeScript, Tailwind CSS, .NET 8, ASP.NET Core, MediatR, EF
                      Core, PostgreSQL, JWT, Firebase
                    </b>
                  </CardText>

                  <CardText className="small text-secondary-theme flex-grow-1 mb-2">
                    <FaCircleDot className="me-1 accent-icon" />
                    Online library, book reader, vocabulary learning, quizzes, word games,
                    badges, and leaderboard.
                  </CardText>

                  <motion.a
                    {...buttonTapHover}
                    href="https://nestmindlearning.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-btn-gradient text-decoration-none text-center d-inline-flex align-items-center justify-content-center gap-2 py-1 px-3 fs-6 mt-auto"
                  >
                    Live Demo <FaArrowUpRightFromSquare size={12} />
                  </motion.a>
                </Card>
              </motion.div>
            </Col>

            <Col xs={10} sm={6} md={4} lg={3}>
              <motion.div
                variants={fadeUpItem}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="h-100"
              >
                <Card className="p-2 p-md-3 card-custom project-card h-100 d-flex flex-column">
                  <CardImg
                    src={P2}
                    alt="Full-Stack To-Do Application"
                    loading="lazy"
                    decoding="async"
                    className="card-img-responsive mb-2"
                    style={{ height: "135px" }}
                  />

                  <CardTitle className="py-1 fs-6 fw-bold mb-1">
                    Full-Stack To-Do Application
                  </CardTitle>
                  <CardText className="small mb-2">
                    <GrTechnology className="me-1 accent-icon" />
                    <b>React, ASP.NET Core Web API, C#, SQL Server</b>
                  </CardText>

                  <CardText className="small text-secondary-theme mb-0">
                    <FaCircleDot className="me-1 accent-icon" />
                    CRUD-based task management where users can add, edit, delete, and track
                    daily tasks.
                  </CardText>
                </Card>
              </motion.div>
            </Col>

            <Col xs={10} sm={6} md={4} lg={3}>
              <motion.div
                variants={fadeUpItem}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="h-100"
              >
                <Card className="p-2 p-md-3 card-custom project-card h-100 d-flex flex-column">
                  <CardImg
                    src={P1}
                    alt="E-Commerce Website"
                    loading="lazy"
                    decoding="async"
                    className="card-img-responsive mb-2"
                    style={{ height: "135px" }}
                  />

                  <CardTitle className="py-1 fs-6 fw-bold mb-1">E-Commerce Website</CardTitle>
                  <CardText className="small mb-2">
                    <GrTechnology className="me-1 accent-icon" />
                    <b>React, JSON Server</b>
                  </CardText>

                  <CardText className="small text-secondary-theme mb-0">
                    <FaCircleDot className="me-1 accent-icon" />
                    Online shopping application with product listing and shopping cart
                    functionality backed by JSON Server.
                  </CardText>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </div>
  );
};

export default Project;
