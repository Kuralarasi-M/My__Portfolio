import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { IoCall, IoDocumentText } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";
import { BsLinkedin, BsGithub } from "react-icons/bs";
import Resume from "./assets/document/Kuralarasi.pdf";

interface ContactItem {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
  download?: string;
}

const CONTACT_ITEMS: ContactItem[] = [
  {
    id: "email",
    label: "Email",
    href: "mailto:kuralarasi21@gmail.com",
    icon: <IoMdMail />,
  },
  {
    id: "phone",
    label: "Phone",
    href: "tel:+916382867955",
    icon: <IoCall />,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kuralarasi-m",
    icon: <BsLinkedin />,
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Kuralarasi-M",
    icon: <BsGithub />,
    external: true,
  },
  {
    id: "resume",
    label: "Resume",
    href: Resume,
    icon: <IoDocumentText />,
    download: "Kuralarasi.pdf",
  },
];

// Repeat 4x so the conveyor fills wide desktop screens seamlessly
const LOOP_ITEMS = [
  ...CONTACT_ITEMS,
  ...CONTACT_ITEMS,
  ...CONTACT_ITEMS,
  ...CONTACT_ITEMS,
];

export default function ContactConveyor() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackX = useMotionValue(0);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [itemWidth, setItemWidth] = useState(112);
  const [viewportWidth, setViewportWidth] = useState(700);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateSizes = () => {
      const w = window.innerWidth;
      if (w < 768) setItemWidth(76);
      else if (w < 992) setItemWidth(92);
      else setItemWidth(112);

      if (viewportRef.current) {
        setViewportWidth(viewportRef.current.clientWidth);
      }
    };

    updateSizes();
    window.addEventListener("resize", updateSizes);
    return () => window.removeEventListener("resize", updateSizes);
  }, []);

  const totalSetWidth = CONTACT_ITEMS.length * itemWidth;

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || totalSetWidth <= 0 || viewportWidth <= 0) return;

    const speed = 0.044;
    let nextX = trackX.get() - speed * delta;
    if (nextX <= -totalSetWidth) {
      nextX += totalSetWidth;
    }
    trackX.set(nextX);

    const centerX = viewportWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    for (let i = 0; i < LOOP_ITEMS.length; i++) {
      const itemCenter = nextX + i * itemWidth + itemWidth / 2;
      const dist = Math.abs(itemCenter - centerX);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    }

    setActiveIndex((prev) => (prev === closest ? prev : closest));
  });

  const activeItem = CONTACT_ITEMS[activeIndex % CONTACT_ITEMS.length];

  return (
    <div className="tech-conveyor-section mt-5">
      <div
        ref={viewportRef}
        className="tech-conveyor-viewport"
        aria-label="Contact links showcase"
      >
        <div className="tech-conveyor-spotlight" aria-hidden="true" />

        <motion.div
          className="tech-conveyor-track"
          style={shouldReduceMotion ? undefined : { x: trackX }}
        >
          {(shouldReduceMotion ? CONTACT_ITEMS : LOOP_ITEMS).map((item, idx) => {
            const isCentered = !shouldReduceMotion && idx === activeIndex;
            return (
              <div
                key={`${item.id}-${idx}`}
                className="tech-conveyor-slot"
                style={{ width: `${itemWidth}px` }}
              >
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  download={item.download}
                  aria-label={item.label}
                  title={item.label}
                  className={`tech-conveyor-tile text-decoration-none ${
                    isCentered ? "is-centered" : ""
                  }`}
                >
                  <span className="tech-conveyor-icon">{item.icon}</span>
                </a>
              </div>
            );
          })}
        </motion.div>
      </div>

      {!shouldReduceMotion && (
        <div className="text-center mt-1">
          <span className="contact-conveyor-active-name">{activeItem.label}</span>
        </div>
      )}
    </div>
  );
}
