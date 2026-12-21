import { Container, Row, Col, Card } from "react-bootstrap";
import { IoCall } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";
import { BsLinkedin, BsGithub } from "react-icons/bs";
import { motion } from "framer-motion";
import { buttonTapHover, fadeUpItem, VIEWPORT_CONFIG } from "./animations";
import Resume from "./assets/document/Kuralarasi.pdf";

const Contact = () => {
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
          <h3 className="page-title">Contact</h3>
        </motion.div>

        <Row className="justify-content-center">
          <Col xs={11} md={8} lg={6}>
            <motion.div
              variants={fadeUpItem}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
            >
              <Card className="p-4 text-center shadow-lg card-custom cardColor">
                <h2 className="mb-3 fw-bold">Get in Touch</h2>

                <p className="text-secondary-theme mb-4 fw-medium">
                  Full-Stack Developer open to software engineering opportunities,
                  collaborations, and connecting with fellow developers.
                </p>

                <p className="fw-bold fs-5 mb-3">Kuralarasi M</p>

                <motion.p whileHover={{ x: 2 }} transition={{ duration: 0.15 }}>
                  <IoCall className="me-2 accent-icon" />
                  <a href="tel:+916382867955" className="text-decoration-none">
                    +91 6382867955
                  </a>
                </motion.p>

                <motion.p whileHover={{ x: 2 }} transition={{ duration: 0.15 }}>
                  <IoMdMail className="me-2 accent-icon" />
                  <a href="mailto:kuralarasi21@gmail.com" className="text-decoration-none">
                    kuralarasi21@gmail.com
                  </a>
                </motion.p>

                <motion.p whileHover={{ x: 2 }} transition={{ duration: 0.15 }}>
                  <BsLinkedin className="me-2 accent-icon" />
                  <a
                    href="https://www.linkedin.com/in/kuralarasi-m"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin.com/in/kuralarasi-m
                  </a>
                </motion.p>

                <motion.p whileHover={{ x: 2 }} transition={{ duration: 0.15 }}>
                  <BsGithub className="me-2 accent-icon" />
                  <a
                    href="https://github.com/Kuralarasi-M"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/Kuralarasi-M
                  </a>
                </motion.p>

                <motion.a
                  {...buttonTapHover}
                  href={Resume}
                  download="Kuralarasi.pdf"
                  className="mt-3 d-inline-flex align-items-center justify-content-center gap-2 text-decoration-none contact-btn-gradient"
                >
                  Download Resume
                </motion.a>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;
