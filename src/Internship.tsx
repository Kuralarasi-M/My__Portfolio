import "./App.css";
import { Card, Container } from "react-bootstrap";
import { ImOffice } from "react-icons/im";
import { RxLapTimer } from "react-icons/rx";
import { BsPersonWorkspace } from "react-icons/bs";
import { motion } from "framer-motion";
import { fadeUpItem, staggerContainer, VIEWPORT_CONFIG } from "./animations";

interface RoleEntry {
  type: "Employment" | "Internship" | "Training";
  role: string;
  duration: string;
  description: string;
  isCurrent?: boolean;
}

interface CompanyTimelineGroup {
  company: string;
  span: string;
  roles: RoleEntry[];
}

const CAREER_TIMELINE: CompanyTimelineGroup[] = [
  {
    company: "Truckrr Information Services Pvt. Ltd.",
    span: "January 2026 – Present",
    roles: [
      {
        type: "Employment",
        role: "Junior Software Engineer",
        duration: "July 2026 – Present",
        isCurrent: true,
        description:
          "Developing and maintaining full-stack web applications using React, TypeScript, C#, and ASP.NET Core. Building REST APIs, integrating SQL Server and PostgreSQL databases, and delivering responsive user interfaces.",
      },
      {
        type: "Internship",
        role: "Software Developer Intern",
        duration: "January 2026 – June 2026",
        description:
          "Contributed to frontend and backend feature development, API integration, and database operations while collaborating with the engineering team on real-world software workflows.",
      },
    ],
  },
  {
    company: "Gislen Software",
    span: "April 2025 – October 2025",
    roles: [
      {
        type: "Training",
        role: ".NET Full-Stack Training",
        duration: "April 2025 – October 2025",
        description:
          "Completed intensive training focused on C#, ASP.NET, Entity Framework Core, SQL Server, HTML, CSS, JavaScript, Bootstrap, jQuery, and ReactJS. Gained hands-on experience in full-stack web development, database connectivity, and responsive UI development.",
      },
    ],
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
          className="text-center mx-auto mb-5"
        >
          <div className="d-flex justify-content-center mb-2">
            <h3 className="page-title">Experience</h3>
          </div>
          <p className="text-secondary-theme mb-0">
            Career progression from full-stack training to internship and software engineering.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="career-timeline mx-auto"
        >
          <div className="career-timeline-line" aria-hidden="true" />

          {CAREER_TIMELINE.map((group) => (
            <motion.div
              key={group.company}
              variants={fadeUpItem}
              className="career-company-block"
            >
              <span className="career-company-node" aria-hidden="true" />

              <Card className="p-3 p-md-4 card-custom cardColor">
                {/* Company Heading */}
                <div className="career-company-header d-flex flex-wrap justify-content-between align-items-center gap-2 pb-3 mb-3">
                  <h5 className="fw-bold mb-0 d-flex align-items-center gap-2">
                    <ImOffice className="accent-icon" />
                    <span>{group.company}</span>
                  </h5>
                  <span className="text-secondary-theme small fw-semibold">
                    <RxLapTimer className="me-1 accent-icon" />
                    {group.span}
                  </span>
                </div>

                {/* Roles inside this organization */}
                <div className="career-roles-list">
                  {group.roles.length > 1 && (
                    <div className="career-roles-connector" aria-hidden="true" />
                  )}

                  {group.roles.map((item) => (
                    <motion.div
                      key={`${item.role}-${item.duration}`}
                      variants={fadeUpItem}
                      className="career-role-item"
                    >
                      <span
                        className={`career-role-dot ${
                          item.isCurrent ? "is-current" : ""
                        }`}
                        aria-hidden="true"
                      />

                      <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-1">
                        <div>
                          <span className="role-badge mb-2">{item.type}</span>
                          <h6 className="fw-bold mb-0 d-flex align-items-center gap-2">
                            <BsPersonWorkspace className="accent-icon" />
                            <span>{item.role}</span>
                          </h6>
                        </div>
                        <span className="text-secondary-theme small fw-semibold">
                          {item.duration}
                        </span>
                      </div>

                      <p className="text-secondary-theme small mb-0 mt-2">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </div>
  );
};

export default Internship;
