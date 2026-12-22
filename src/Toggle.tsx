import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IoMoon, IoSunny } from "react-icons/io5";
import "./theme-toggle.css";

const THEME_STORAGE_KEY = "portfolio-theme";

function getInitialTheme(): boolean {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark";
  } catch {
    return false;
  }
}

export default function ThemeToggle() {
  const [isNeon, setIsNeon] = useState<boolean>(getInitialTheme);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (isNeon) {
      document.body.classList.add("neon-theme");
    } else {
      document.body.classList.remove("neon-theme");
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isNeon ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [isNeon]);

  const handleToggle = () => {
    setHasInteracted(true);
    setIsNeon((prev) => !prev);
  };

  return (
    <div className="toggle-container">
      {/* Subtle one-time attention ring */}
      {!hasInteracted && !shouldReduceMotion && (
        <motion.span
          className="toggle-attention-ring"
          aria-hidden="true"
          initial={{ scale: 0.95, opacity: 0.6 }}
          animate={{ scale: [1, 1.45], opacity: [0.6, 0] }}
          transition={{ duration: 1.5, repeat: 1, repeatDelay: 0.6, ease: "easeOut" }}
        />
      )}

      <motion.button
        type="button"
        onClick={handleToggle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={isNeon ? "Switch to Light Mode" : "Switch to Dark Mode"}
        aria-pressed={isNeon}
        title={isNeon ? "Switch to Light Mode" : "Switch to Dark Mode"}
        className={`toggle-button ${isNeon ? "active" : ""}`}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.07 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
        transition={{ duration: 0.2 }}
      >
        <span className="toggle-track-glow" aria-hidden="true" />
        <span className="toggle-knob">
          <AnimatePresence mode="wait" initial={false}>
            {isNeon ? (
              <motion.span
                key="moon"
                className="toggle-icon toggle-icon-moon"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, rotate: -90, scale: 0.5 }
                }
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        rotate: isHovered ? -14 : 0,
                        scale: isHovered ? 1.12 : 1,
                      }
                }
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, rotate: 90, scale: 0.5 }
                }
                transition={{ duration: 0.26, ease: "easeOut" }}
              >
                <IoMoon size={16} />
              </motion.span>
            ) : (
              <motion.span
                key="sun"
                className="toggle-icon toggle-icon-sun"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, rotate: 90, scale: 0.5 }
                }
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        rotate: isHovered ? 45 : 0,
                        scale: isHovered ? 1.12 : 1,
                      }
                }
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, rotate: -90, scale: 0.5 }
                }
                transition={{ duration: 0.26, ease: "easeOut" }}
              >
                <IoSunny size={16} />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </motion.button>
    </div>
  );
}
