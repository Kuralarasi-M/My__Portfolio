import { FaArrowUpRightFromSquare, FaBookOpenReader } from "react-icons/fa6";
import type { ProjectItem } from "./projectsData";

interface ProjectCardProps {
  project: ProjectItem;
  isActive: boolean;
  onLearnMore: (project: ProjectItem) => void;
}

export default function ProjectCard({
  project,
  isActive,
  onLearnMore,
}: ProjectCardProps) {
  return (
    <div
      className={`project-carousel-card card-custom ${
        isActive ? "project-carousel-active" : ""
      }`}
    >
      {/* Top Section: Actual screenshot or styled app preview + category + gradient overlay */}
      <div className="project-card-media">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="project-card-img"
          />
        ) : (
          <div className="project-card-preview">
            <FaBookOpenReader size={40} className="accent-icon mb-2" />
            <span className="project-preview-title">{project.title}</span>
            {project.previewDomain && (
              <span className="project-preview-domain">{project.previewDomain}</span>
            )}
          </div>
        )}
        <div className="project-media-overlay" aria-hidden="true" />
        <span className="project-category-pill">{project.category}</span>
      </div>

      {/* Bottom Section: Name, description, tech badges, Learn More */}
      <div className="project-card-body">
        <h5 className="fw-bold mb-2">{project.title}</h5>
        <p className="small text-secondary-theme mb-3 flex-grow-1">
          {project.shortDescription}
        </p>

        <div className="d-flex flex-wrap gap-1 mb-3">
          {project.tech.slice(0, 5).map((item) => (
            <span key={item} className="project-tech-chip">
              {item}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="project-tech-chip">+{project.tech.length - 5}</span>
          )}
        </div>

        <div className="d-flex align-items-center justify-content-between gap-2 mt-auto">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onLearnMore(project);
            }}
            className="contact-btn-gradient py-1 px-3 fs-6"
          >
            Learn More
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="project-live-link"
              aria-label={`Open ${project.title} live demo`}
            >
              Live <FaArrowUpRightFromSquare size={12} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
