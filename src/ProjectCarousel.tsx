import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import ProjectCard from "./ProjectCard";
import type { ProjectItem } from "./projectsData";

interface ProjectCarouselProps {
  projects: ProjectItem[];
  onLearnMore: (project: ProjectItem) => void;
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function ProjectCarousel({
  projects,
  onLearnMore,
}: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportMode, setViewportMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const updateMode = () => {
      const w = window.innerWidth;
      if (w < 768) setViewportMode("mobile");
      else if (w < 992) setViewportMode("tablet");
      else setViewportMode("desktop");
    };
    updateMode();
    window.addEventListener("resize", updateMode);
    return () => window.removeEventListener("resize", updateMode);
  }, []);

  const total = projects.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const handleSwipeEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const sideOffsetX =
    viewportMode === "desktop" ? 270 : viewportMode === "tablet" ? 185 : 0;

  return (
    <div
      className="project-carousel-root"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="Projects 3D Showcase"
    >
      <div className="project-carousel-controls">
        <button
          type="button"
          onClick={goPrev}
          className="project-nav-btn project-nav-prev"
          aria-label="Previous project"
        >
          <FaChevronLeft size={16} />
        </button>

        <div className="project-carousel-stage">
          {projects.map((project, index) => {
            const offset = getCircularOffset(index, activeIndex, total);
            const isCenter = offset === 0;
            const isAdjacent = Math.abs(offset) === 1;
            const isVisibleOnMobile = isCenter;

            if (viewportMode === "mobile" && !isVisibleOnMobile) {
              return null;
            }

            const targetX =
              viewportMode === "mobile" ? 0 : offset * sideOffsetX;
            const targetScale = isCenter ? 1 : isAdjacent ? 0.84 : 0.7;
            const targetRotateY =
              viewportMode === "mobile" || shouldReduceMotion
                ? 0
                : offset === -1
                  ? 18
                  : offset === 1
                    ? -18
                    : 0;
            const targetOpacity = isCenter ? 1 : isAdjacent ? 0.62 : 0.25;
            const targetZIndex = isCenter ? 20 : isAdjacent ? 10 : 1;

            return (
              <motion.div
                key={project.id}
                className="project-carousel-slot"
                style={{ zIndex: targetZIndex }}
                initial={false}
                animate={{
                  x: targetX,
                  scale: targetScale,
                  rotateY: targetRotateY,
                  opacity: targetOpacity,
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.2 }
                    : {
                        type: "spring",
                        stiffness: 230,
                        damping: 26,
                      }
                }
                whileHover={
                  isCenter && !shouldReduceMotion
                    ? { y: -6, scale: 1.02 }
                    : !isCenter && !shouldReduceMotion
                      ? { opacity: 0.82 }
                      : undefined
                }
                drag={viewportMode === "mobile" || isCenter ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={handleSwipeEnd}
                onClick={() => {
                  if (!isCenter) setActiveIndex(index);
                }}
              >
                <ProjectCard
                  project={project}
                  isActive={isCenter}
                  onLearnMore={onLearnMore}
                />
              </motion.div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          className="project-nav-btn project-nav-next"
          aria-label="Next project"
        >
          <FaChevronRight size={16} />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="project-pagination" role="tablist" aria-label="Project slides">
        {projects.map((project, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Show ${project.title}`}
              onClick={() => setActiveIndex(index)}
              className={`project-dot ${active ? "is-active" : ""}`}
            />
          );
        })}
      </div>
    </div>
  );
}
