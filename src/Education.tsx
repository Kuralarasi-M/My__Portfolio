import { useCallback, useEffect, useRef, useState } from "react";
import { Container, Button } from "react-bootstrap";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FaRedo } from "react-icons/fa";
import JourneyCharacter, { type CharacterStage } from "./JourneyCharacter";
import { buttonTapHover, EASE_SMOOTH, fadeUpItem } from "./animations";
import "./index.css";

interface Milestone {
  step: string;
  title: string;
  stage: CharacterStage;
  stageLabel: string;
  organization: string;
  duration: string;
  details: string[];
}

const MILESTONES: Milestone[] = [
  {
    step: "01",
    title: "Schooling",
    stage: "school",
    stageLabel: "School Student",
    organization: "Government Higher Secondary School",
    duration: "2018 – 2021",
    details: ["HSC / 12th (2020–2021): 88%", "SSLC / 10th (2018–2019): 87%"],
  },
  {
    step: "02",
    title: "Engineering",
    stage: "student",
    stageLabel: "Engineering Student",
    organization: "Adhi College of Engineering and Technology",
    duration: "2021 – 2025",
    details: ["B.E. Electronics & Communication Engineering", "CGPA: 8.22 / 10"],
  },
  {
    step: "03",
    title: ".NET Training",
    stage: "graduate",
    stageLabel: "Engineering Graduate",
    organization: "Gislen Software",
    duration: "April 2025 – October 2025",
    details: [".NET and full-stack development training"],
  },
  {
    step: "04",
    title: "Truckrr Internship",
    stage: "intern",
    stageLabel: "Developer Intern",
    organization: "Truckrr Information Services Pvt. Ltd.",
    duration: "January 2026 – June 2026",
    details: [
      "First 3 months: .NET backend & MVC",
      "Next 3 months: React & .NET projects",
    ],
  },
  {
    step: "05",
    title: "Junior Software Engineer",
    stage: "professional",
    stageLabel: "Working Professional",
    organization: "Truckrr Information Services Pvt. Ltd.",
    duration: "Started July 2026",
    details: [
      "Role: Junior Software Engineer",
      "React, TypeScript, ASP.NET Core & real-world apps",
    ],
  },
];

const Education = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [activeStep, setActiveStep] = useState(0);
  const [visualStep, setVisualStep] = useState(0);
  const [isWalking, setIsWalking] = useState(false);
  const [runId, setRunId] = useState(0);
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const startJourney = useCallback(() => {
    clearTimers();
    if (shouldReduceMotion) {
      setActiveStep(MILESTONES.length - 1);
      setVisualStep(MILESTONES.length - 1);
      setIsWalking(false);
      return;
    }

    setActiveStep(0);
    setVisualStep(0);
    setIsWalking(false);

    // Pause at 01, then walk slowly; transform appearance mid-walk before arriving
    let elapsed = 1500;
    for (let next = 1; next < MILESTONES.length; next++) {
      const walkStart = elapsed;
      const midWalk = elapsed + 850;
      const arriveTime = elapsed + 1850;

      timersRef.current.push(
        window.setTimeout(() => {
          setIsWalking(true);
          setActiveStep(next);
        }, walkStart)
      );

      timersRef.current.push(
        window.setTimeout(() => {
          setVisualStep(next);
        }, midWalk)
      );

      timersRef.current.push(
        window.setTimeout(() => {
          setIsWalking(false);
        }, arriveTime)
      );

      elapsed = arriveTime + 1900;
    }
  }, [clearTimers, shouldReduceMotion]);

  useEffect(() => {
    if (isInView && !hasPlayedOnce) {
      setHasPlayedOnce(true);
      startJourney();
    }
  }, [isInView, hasPlayedOnce, startJourney]);

  useEffect(() => {
    if (runId > 0) {
      startJourney();
    }
  }, [runId, startJourney]);

  useEffect(() => clearTimers, [clearTimers]);

  const handleReplay = () => {
    setRunId((prev) => prev + 1);
  };

  const handleSelectMilestone = (index: number) => {
    clearTimers();
    setIsWalking(false);
    setActiveStep(index);
    setVisualStep(index);
  };

  const displayedStep = shouldReduceMotion ? MILESTONES.length - 1 : activeStep;
  const displayedVisualStep = shouldReduceMotion ? MILESTONES.length - 1 : visualStep;
  const visualMilestone = MILESTONES[displayedVisualStep];
  const isFinal = displayedStep === MILESTONES.length - 1 && !isWalking;

  // Horizontal character center % across 5 equal 20% columns (10%, 30%, 50%, 70%, 90%)
  const characterLeftPct = 10 + displayedStep * 20;
  const progressPct = (displayedStep / (MILESTONES.length - 1)) * 100;

  return (
    <div ref={sectionRef} className="glass-photo py-5 overflow-hidden">
      <Container>
        <motion.div
          variants={fadeUpItem}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mx-auto mb-4"
        >
          <div className="d-flex justify-content-center mb-2">
            <h3 className="page-title">My Journey</h3>
          </div>
          <h5 className="hero-subheading mb-2">
            From Classroom Dreams to Building Software.
          </h5>
          <p className="text-secondary-theme mx-auto mb-3" style={{ maxWidth: "620px" }}>
            Every stage taught me something new. Here&apos;s my journey from a student to a
            software developer.
          </p>
          <motion.div {...buttonTapHover} className="d-inline-block">
            <Button
              type="button"
              onClick={handleReplay}
              className="contact-btn-gradient py-1 px-3 fs-6 d-inline-flex align-items-center gap-2"
            >
              <FaRedo size={13} /> Replay Journey
            </Button>
          </motion.div>
        </motion.div>

        {/* Desktop & Tablet Horizontal Journey */}
        <div className="d-none d-md-block mt-4">
          <div className="journey-track-desktop">
            {/* Animated Character above the timeline track */}
            <motion.div
              className="journey-character-slot"
              animate={{ left: `${characterLeftPct}%` }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            >
              <JourneyCharacter
                stage={visualMilestone.stage}
                stepIndex={displayedVisualStep}
                isWalking={isWalking}
                isCelebrating={isFinal || visualMilestone.stage === "graduate"}
                reduceMotion={shouldReduceMotion}
              />
            </motion.div>

            {/* Connecting horizontal progress rail */}
            <div className="journey-rail-bg">
              <motion.div
                className="journey-rail-fill"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
              />
            </div>

            {/* Milestone nodes */}
            <div className="journey-nodes-row">
              {MILESTONES.map((m, idx) => {
                const reached = idx <= displayedStep;
                const active = idx === displayedStep;
                return (
                  <button
                    key={m.step}
                    type="button"
                    onClick={() => handleSelectMilestone(idx)}
                    className={`journey-node-dot ${reached ? "is-reached" : ""} ${
                      active ? "is-active" : ""
                    }`}
                    aria-label={`Jump to ${m.step} ${m.title}`}
                  >
                    {m.step}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5 Milestone Cards below the track */}
          <div className="journey-grid-desktop mt-3">
            {MILESTONES.map((m, idx) => {
              const reached = idx <= displayedStep;
              const active = idx === displayedStep;
              return (
                <motion.div
                  key={m.step}
                  onClick={() => handleSelectMilestone(idx)}
                  initial={{ opacity: 0.55, y: 10 }}
                  animate={{
                    opacity: reached ? 1 : 0.65,
                    y: active ? -4 : 0,
                  }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                  className={`journey-card card-custom p-3 ${
                    active ? "journey-card-active" : ""
                  }`}
                >
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="journey-step-tag">{m.step}</span>
                    <span className="journey-stage-pill">{m.stageLabel}</span>
                  </div>
                  <h6 className="fw-bold mb-1">{m.title}</h6>
                  <p className="small fw-semibold mb-1">{m.organization}</p>
                  <p className="small text-secondary-theme mb-2">{m.duration}</p>
                  <ul className="journey-details-list mb-0">
                    {m.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Journey */}
        <div className="d-md-none journey-vertical-mobile mt-4">
          <div className="journey-vertical-rail" aria-hidden="true">
            <motion.div
              className="journey-vertical-fill"
              animate={{ height: `${progressPct}%` }}
              transition={{ duration: 0.85, ease: EASE_SMOOTH }}
            />
          </div>

          {MILESTONES.map((m, idx) => {
            const reached = idx <= displayedStep;
            const active = idx === displayedStep;
            return (
              <div key={m.step} className="journey-mobile-item">
                <div className="journey-mobile-left">
                  <button
                    type="button"
                    onClick={() => handleSelectMilestone(idx)}
                    className={`journey-node-dot ${reached ? "is-reached" : ""} ${
                      active ? "is-active" : ""
                    }`}
                    aria-label={`Select ${m.step} ${m.title}`}
                  >
                    {m.step}
                  </button>
                  {active && (
                    <motion.div
                      layoutId="mobile-journey-character"
                      className="journey-mobile-char"
                      transition={{ duration: 1.3, ease: "easeInOut" }}
                    >
                      <JourneyCharacter
                        stage={m.stage}
                        stepIndex={idx}
                        isWalking={isWalking}
                        isCelebrating={isFinal || m.stage === "graduate"}
                        reduceMotion={shouldReduceMotion}
                      />
                    </motion.div>
                  )}
                </div>

                <motion.div
                  onClick={() => handleSelectMilestone(idx)}
                  animate={{ opacity: reached ? 1 : 0.7 }}
                  transition={{ duration: 0.3 }}
                  className={`journey-card card-custom p-3 flex-grow-1 ${
                    active ? "journey-card-active" : ""
                  }`}
                >
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="journey-step-tag">{m.step}</span>
                    <span className="journey-stage-pill">{m.stageLabel}</span>
                  </div>
                  <h6 className="fw-bold mb-1">{m.title}</h6>
                  <p className="small fw-semibold mb-1">{m.organization}</p>
                  <p className="small text-secondary-theme mb-2">{m.duration}</p>
                  <ul className="journey-details-list mb-0">
                    {m.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
};

export default Education;
