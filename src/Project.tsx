import { useState } from "react";
import { Container, Modal } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaArrowUpRightFromSquare, FaCircleDot, FaXmark } from "react-icons/fa6";
import ProjectCarousel from "./ProjectCarousel";
import { PROJECTS, type ProjectItem } from "./projectsData";
import { fadeUpItem, VIEWPORT_CONFIG } from "./animations";
import "./index.css";

const Project = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="glass-photo project-showcase-bg py-5 overflow-hidden">
      <Container>
        <motion.div
          variants={fadeUpItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="text-center mx-auto mb-4"
        >
          <div className="d-flex justify-content-center mb-2">
            <h3 className="page-title">My Projects</h3>
          </div>
          <p className="text-secondary-theme mb-0">
            Explore featured applications — use arrows, side cards, keyboard, or swipe.
          </p>
        </motion.div>

        <ProjectCarousel
          projects={PROJECTS}
          onLearnMore={(project) => setSelectedProject(project)}
        />
      </Container>

      <Modal
        show={selectedProject !== null}
        onHide={() => setSelectedProject(null)}
        centered
        dialogClassName="project-modal-dialog"
        contentClassName="project-modal-content"
      >
        {selectedProject && (
          <>
            <Modal.Header className="project-modal-header">
              <div>
                <span className="project-category-inline mb-1 d-inline-block">
                  {selectedProject.category}
                </span>
                <Modal.Title className="fw-bold mb-0">
                  {selectedProject.title}
                </Modal.Title>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="project-modal-close"
                aria-label="Close project details"
              >
                <FaXmark size={18} />
              </button>
            </Modal.Header>

            <Modal.Body className="project-modal-body py-3 px-3 small">
              {selectedProject.image && (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="project-modal-img mb-2"
                />
              )}

              <div className="mb-2">
                <h6 className="fw-bold accent-icon mb-1 small">Overview</h6>
                <p className="text-secondary-theme mb-0">{selectedProject.overview}</p>
              </div>

              <div className="mb-2">
                <h6 className="fw-bold accent-icon mb-1 small">Problem It Solves</h6>
                <p className="text-secondary-theme mb-0">{selectedProject.problemSolved}</p>
              </div>

              <div className="mb-2">
                <h6 className="fw-bold accent-icon mb-1 small">Key Features</h6>
                <ul className="list-unstyled mb-0">
                  {selectedProject.keyFeatures.map((feat) => (
                    <li key={feat} className="text-secondary-theme mb-1">
                      <FaCircleDot className="me-2 accent-icon" size={10} />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-2">
                <h6 className="fw-bold accent-icon mb-1 small">Technologies Used</h6>
                <div className="d-flex flex-wrap gap-1">
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="project-tech-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-2">
                <h6 className="fw-bold accent-icon mb-1 small">My Contribution</h6>
                <p className="text-secondary-theme mb-0">{selectedProject.contribution}</p>
              </div>

              <div>
                <h6 className="fw-bold accent-icon mb-1 small">Implementation Details</h6>
                <p className="text-secondary-theme mb-0">
                  {selectedProject.implementationDetails}
                </p>
              </div>
            </Modal.Body>

            <Modal.Footer className="project-modal-footer">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-btn-gradient py-1 px-3 fs-6 text-decoration-none d-inline-flex align-items-center gap-2"
                >
                  Live Demo <FaArrowUpRightFromSquare size={12} />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="project-modal-dismiss"
              >
                Close
              </button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </div>
  );
};

export default Project;
