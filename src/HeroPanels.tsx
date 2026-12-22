import {
  useEffect,
  useState,
  type MouseEvent,
  type ReactNode,
  type RefObject,
} from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { EASE_SMOOTH } from "./animations";

export interface FloatingPanelProps {
  title: string;
  badge?: string;
  className: string;
  parallaxX: [number, number];
  parallaxY: [number, number];
  floatX: number;
  floatY: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  duration: number;
  delay: number;
  hideOnMobile?: boolean;
  hideOnTablet?: boolean;
  isInteractive: boolean;
  constraintsRef?: RefObject<HTMLDivElement | null>;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  reduceMotion: boolean;
  children: ReactNode;
}

export function FloatingGlassPanel({
  title,
  badge,
  className,
  parallaxX,
  parallaxY,
  floatX,
  floatY,
  rotateX,
  rotateY,
  rotateZ,
  duration,
  delay,
  hideOnMobile,
  hideOnTablet,
  isInteractive,
  mouseX,
  mouseY,
  reduceMotion,
  children,
}: FloatingPanelProps) {
  const [isDragging, setIsDragging] = useState(false);

  const px = useTransform(mouseX, [-1, 1], parallaxX);
  const py = useTransform(mouseY, [-1, 1], parallaxY);

  // Local pointer-driven 3D tilt & specular spotlight
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 220, damping: 20 });
  const tiltY = useSpring(rawTiltY, { stiffness: 220, damping: 20 });
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isInteractive || reduceMotion || isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    rawTiltY.set((nx - 0.5) * 14);
    rawTiltX.set((0.5 - ny) * 14);
    setSpot({ x: nx * 100, y: ny * 100, active: true });
  };

  const handlePointerLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
    setSpot((prev) => ({ ...prev, active: false }));
  };

  const visibilityClasses = [
    hideOnMobile ? "hero-panel-hide-mobile" : "",
    hideOnTablet ? "hero-panel-hide-tablet" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <motion.div
      className={`hero-glass-panel ${className} ${visibilityClasses}`}
      style={
        reduceMotion || !isInteractive
          ? undefined
          : {
              x: px,
              y: py,
            }
      }
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: EASE_SMOOTH }}
    >
      <motion.div
        className={`hero-glass-panel-inner ${isDragging ? "is-dragging" : ""}`}
        drag={isInteractive && !reduceMotion}
        dragSnapToOrigin
        dragElastic={0.35}
        dragTransition={{ bounceStiffness: 240, bounceDamping: 20 }}
        onDragStart={() => {
          setIsDragging(true);
          rawTiltX.set(0);
          rawTiltY.set(0);
        }}
        onDragEnd={() => setIsDragging(false)}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        style={
          reduceMotion || !isInteractive
            ? undefined
            : {
                rotateX: tiltX,
                rotateY: tiltY,
              }
        }
        animate={
          reduceMotion || isDragging
            ? undefined
            : {
                x: [0, floatX, 0],
                y: [0, floatY, 0],
                rotateZ: [0, rotateZ, 0],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                x: {
                  duration,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                  delay,
                },
                y: {
                  duration: duration * 0.9,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                  delay,
                },
                rotateZ: {
                  duration: duration * 1.2,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                  delay,
                },
              }
        }
        whileHover={
          reduceMotion || !isInteractive
            ? undefined
            : {
                scale: 1.04,
                rotateX,
                rotateY,
              }
        }
        whileDrag={
          reduceMotion || !isInteractive
            ? undefined
            : {
                scale: 1.08,
                zIndex: 30,
              }
        }
      >
        <div
          className="hero-panel-spotlight"
          aria-hidden="true"
          style={{
            opacity: spot.active && !isDragging ? 1 : 0,
            background: `radial-gradient(140px circle at ${spot.x}% ${spot.y}%, rgba(245, 158, 11, 0.22), transparent 70%)`,
          }}
        />
        <div className="hero-panel-header">
          <div className="hero-panel-dots" aria-hidden="true">
            <span className="dot-red" />
            <span className="dot-amber" />
            <span className="dot-green" />
          </div>
          <span className="hero-panel-title">{title}</span>
          {badge && <span className="hero-panel-badge">{badge}</span>}
        </div>
        <div className="hero-panel-body">{children}</div>
      </motion.div>
    </motion.div>
  );
}

const ARCH_NODES = ["React", "ASP.NET Core", "MediatR", "EF Core", "Database"];

export function ArchitectureFlowContent({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="hero-arch-flow">
      {ARCH_NODES.map((node, idx) => (
        <div key={node} className="hero-arch-step">
          <span className="hero-arch-node">{node}</span>
          {idx < ARCH_NODES.length - 1 && (
            <span className="hero-arch-connector" aria-hidden="true">
              <motion.span
                className="hero-arch-pulse"
                animate={reduceMotion ? undefined : { x: ["-100%", "140%"] }}
                transition={
                  reduceMotion
                    ? undefined
                    : {
                        duration: 1.6,
                        repeat: Infinity,
                        ease: "linear",
                        delay: idx * 0.25,
                      }
                }
              />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

const TERMINAL_LINES = [
  "$ npm run dev",
  "Vite ready in 310 ms",
  "Application running successfully.",
];

export function TerminalContent({ reduceMotion }: { reduceMotion: boolean }) {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setVisibleCount((prev) => (prev >= TERMINAL_LINES.length ? 1 : prev + 1));
    }, 1500);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const shownCount = reduceMotion ? TERMINAL_LINES.length : visibleCount;

  return (
    <div className="hero-code-block">
      {TERMINAL_LINES.slice(0, shownCount).map((line, idx) => (
        <div
          key={line}
          className={
            idx === 0
              ? "tok-cmd"
              : idx === TERMINAL_LINES.length - 1
                ? "tok-success"
                : "tok-muted"
          }
        >
          {line}
        </div>
      ))}
    </div>
  );
}
