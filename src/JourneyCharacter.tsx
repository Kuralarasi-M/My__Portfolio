import { motion } from "framer-motion";

export type CharacterStage =
  | "school"
  | "student"
  | "graduate"
  | "intern"
  | "professional";

interface JourneyCharacterProps {
  stage: CharacterStage;
  stepIndex: number;
  isWalking: boolean;
  isCelebrating?: boolean;
  reduceMotion?: boolean;
}

const STAGE_SCALE: Record<CharacterStage, number> = {
  school: 0.82,
  student: 0.91,
  graduate: 1.0,
  intern: 1.0,
  professional: 1.0,
};

export default function JourneyCharacter({
  stage,
  stepIndex,
  isWalking,
  isCelebrating = false,
  reduceMotion = false,
}: JourneyCharacterProps) {
  const scale = STAGE_SCALE[stage];
  const walkActive = isWalking && !reduceMotion;
  const poseActive = !isWalking && !reduceMotion;
  const isSittingAtDesk = stage === "professional" && !isWalking;

  const armColor =
    stage === "school"
      ? "#FAFAF9"
      : stage === "student"
        ? "#D97706"
        : stage === "graduate"
          ? "#18181B"
          : stage === "intern"
            ? "#0284C7"
            : "#3F3F46";

  // Sitting at desk pose for the final Junior Software Engineer milestone
  if (isSittingAtDesk) {
    return (
      <motion.div
        className="journey-character-wrap"
        animate={{ scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "bottom center" }}
        aria-label="Working software developer sitting at desk with laptop"
      >
        <svg viewBox="0 0 140 155" className="journey-character-svg">
          {/* Ground shadow */}
          <ellipse cx="70" cy="148" rx="44" ry="5" fill="rgba(0,0,0,0.22)" />

          {/* Office Chair Back */}
          <rect x="24" y="72" width="10" height="44" rx="5" fill="#27272A" stroke="#52525B" strokeWidth="1.2" />
          <rect x="24" y="110" width="32" height="7" rx="3.5" fill="#3F3F46" />
          <line x1="38" y1="117" x2="38" y2="144" stroke="#52525B" strokeWidth="3.5" />
          <line x1="28" y1="144" width="20" x2="48" y2="144" stroke="#52525B" strokeWidth="3" strokeLinecap="round" />

          {/* Back Hair */}
          <path d="M34 36 C28 52, 29 70, 35 76 L69 76 C75 70, 76 52, 70 36 Z" fill="#27272A" />

          {/* Seated Legs */}
          <path d="M44 102 L72 102 C76 102, 78 106, 78 112 L78 139 L68 139 L68 112 L44 112 Z" fill="#27272A" />
          <ellipse cx="75" cy="141" rx="7" ry="3.8" fill="#18181B" />

          {/* Torso - Ivory top + Amber-trimmed Charcoal Vest */}
          <path d="M38 62 L66 62 L68 104 L36 104 Z" fill="#3F3F46" />
          <path d="M46 62 L58 62 L56 104 L48 104 Z" fill="#FAFAF9" />
          <path d="M45 62 L49 82 L47 104" fill="none" stroke="#F59E0B" strokeWidth="1.6" />
          <path d="M59 62 L55 82 L57 104" fill="none" stroke="#F59E0B" strokeWidth="1.6" />

          {/* Head & Face */}
          <rect x="47" y="53" width="10" height="10" rx="4" fill="#F3C6A5" />
          <circle cx="52" cy="39" r="17" fill="#F3C6A5" />
          <path
            d="M35 36 C35 23, 44 19, 52 19 C61 19, 69 23, 69 36 C65 29, 59 27, 52 28 C45 27, 39 29, 35 36 Z"
            fill="#27272A"
          />
          <circle cx="46" cy="39" r="2" fill="#18181B" />
          <circle cx="58" cy="39" r="2" fill="#18181B" />
          <circle cx="46.6" cy="38.3" r="0.65" fill="#FFFFFF" />
          <circle cx="58.6" cy="38.3" r="0.65" fill="#FFFFFF" />
          <path d="M47 46 Q52 50 57 46" fill="none" stroke="#7C2D12" strokeWidth="1.7" strokeLinecap="round" />

          {/* Typing Arm */}
          <motion.g
            animate={reduceMotion ? undefined : { rotate: [-3, 3, -3] }}
            transition={reduceMotion ? undefined : { duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "58px 68px" }}
          >
            <path d="M56 66 L66 86 L82 90" fill="none" stroke="#3F3F46" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="83" cy="90" r="3.8" fill="#F3C6A5" />
          </motion.g>

          {/* Desk */}
          <rect x="64" y="94" width="60" height="6" rx="2.5" fill="#D97706" />
          <rect x="114" y="100" width="5" height="44" rx="2" fill="#52525B" />
          <rect x="70" y="100" width="5" height="44" rx="2" fill="#52525B" />

          {/* Open Laptop on Desk */}
          <rect x="78" y="91" width="28" height="3.5" rx="1.5" fill="#27272A" />
          <polygon points="103,91 115,70 119,71.5 106,91" fill="#18181B" stroke="#F59E0B" strokeWidth="1" />
          {/* Screen Glow */}
          <line x1="106" y1="86" x2="113" y2="74" stroke="#F59E0B" strokeWidth="1.5" opacity="0.7" />

          {/* Celebration Sparkles */}
          {isCelebrating && !reduceMotion && (
            <motion.g
              initial={{ opacity: 0.4, scale: 0.85 }}
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.12, 0.85] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              <circle cx="24" cy="24" r="3" fill="#F59E0B" />
              <circle cx="120" cy="26" r="2.5" fill="#F59E0B" />
              <circle cx="104" cy="48" r="2" fill="#FBBF24" />
            </motion.g>
          )}
        </svg>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="journey-character-wrap"
      animate={{ scale }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "bottom center" }}
      aria-label={`Illustrated character at ${stage} stage`}
    >
      <motion.svg
        viewBox="0 0 120 155"
        className="journey-character-svg"
        animate={walkActive ? { y: [0, -3.5, 0] } : { y: 0 }}
        transition={
          walkActive
            ? { duration: 0.72, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.3 }
        }
      >
        {/* Ground Shadow */}
        <ellipse cx="60" cy="148" rx="22" ry="4.5" fill="rgba(0,0,0,0.22)" />

        {/* Back Hair / Ponytails */}
        {stage === "school" && (
          <motion.g
            animate={walkActive ? { rotate: [-4, 4, -4] } : { rotate: 0 }}
            transition={walkActive ? { duration: 0.72, repeat: Infinity } : { duration: 0.25 }}
            style={{ transformOrigin: "60px 36px" }}
          >
            <path d="M40 36 C30 40, 27 55, 33 63 C38 58, 41 48, 43 40 Z" fill="#27272A" />
            <path d="M80 36 C90 40, 93 55, 87 63 C82 58, 79 48, 77 40 Z" fill="#27272A" />
            <circle cx="40" cy="37" r="3" fill="#F59E0B" />
            <circle cx="80" cy="37" r="3" fill="#F59E0B" />
          </motion.g>
        )}

        {stage !== "school" && (
          <motion.path
            d="M41 34 C35 50, 36 68, 42 74 L78 74 C84 68, 85 50, 79 34 Z"
            fill="#27272A"
            animate={walkActive ? { rotate: [-2, 2, -2] } : { rotate: 0 }}
            transition={walkActive ? { duration: 0.72, repeat: Infinity } : { duration: 0.25 }}
            style={{ transformOrigin: "60px 36px" }}
          />
        )}

        {/* Backpack (School & Student) */}
        {(stage === "school" || stage === "student") && (
          <rect
            x="33"
            y="62"
            width="13"
            height="27"
            rx="5"
            fill={stage === "school" ? "#D97706" : "#52525B"}
            stroke="#18181B"
            strokeWidth="1.4"
          />
        )}

        {/* Back Arm (opposite phase to front leg) */}
        <motion.g
          animate={walkActive ? { rotate: [-20, 20, -20] } : { rotate: 0 }}
          transition={
            walkActive
              ? { duration: 0.72, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.3 }
          }
          style={{ transformOrigin: "46px 67px" }}
        >
          <path
            d="M46 67 L42 93"
            fill="none"
            stroke={armColor}
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <circle cx="42" cy="95" r="3.8" fill="#F3C6A5" />
        </motion.g>

        {/* Left Leg (pivots cleanly from hip 54,102) */}
        <motion.g
          animate={walkActive ? { rotate: [-22, 22, -22] } : { rotate: 0 }}
          transition={
            walkActive
              ? { duration: 0.72, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.3 }
          }
          style={{ transformOrigin: "54px 102px" }}
        >
          {stage === "school" ? (
            <>
              <rect x="50.5" y="102" width="7" height="33" rx="3.5" fill="#F3C6A5" />
              <rect x="49.5" y="127" width="9" height="9" rx="3" fill="#FAFAF9" />
            </>
          ) : (
            <rect
              x="49.5"
              y="102"
              width="9"
              height="36"
              rx="4"
              fill={stage === "intern" ? "#1E293B" : "#3F3F46"}
            />
          )}
          <ellipse cx="54" cy="141" rx="7" ry="4" fill="#18181B" />
        </motion.g>

        {/* Right Leg (opposite phase) */}
        <motion.g
          animate={walkActive ? { rotate: [22, -22, 22] } : { rotate: 0 }}
          transition={
            walkActive
              ? { duration: 0.72, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.3 }
          }
          style={{ transformOrigin: "66px 102px" }}
        >
          {stage === "school" ? (
            <>
              <rect x="62.5" y="102" width="7" height="33" rx="3.5" fill="#F3C6A5" />
              <rect x="61.5" y="127" width="9" height="9" rx="3" fill="#FAFAF9" />
            </>
          ) : (
            <rect
              x="61.5"
              y="102"
              width="9"
              height="36"
              rx="4"
              fill={stage === "intern" ? "#0F172A" : "#27272A"}
            />
          )}
          <ellipse cx="66" cy="141" rx="7" ry="4" fill="#18181B" />
        </motion.g>

        {/* Torso & Stage-Specific Outfits */}
        {stage === "school" && (
          <g>
            <path d="M46 62 L74 62 L76 88 L44 88 Z" fill="#FAFAF9" stroke="#E4E4E7" strokeWidth="1" />
            <path d="M44 88 L76 88 L81 107 L39 107 Z" fill="#3F3F46" />
            <path d="M55 62 L60 72 L65 62 Z" fill="#F59E0B" />
          </g>
        )}

        {stage === "student" && (
          <g>
            <path d="M45 61 L75 61 L78 104 L42 104 Z" fill="#F59E0B" />
            <path d="M56 61 L64 61 L62 104 L58 104 Z" fill="#FAFAF9" opacity="0.88" />
          </g>
        )}

        {stage === "graduate" && (
          <g>
            <path d="M44 61 L76 61 L83 121 L37 121 Z" fill="#18181B" stroke="#3F3F46" strokeWidth="1.2" />
            <path d="M52 61 L57 61 L55 102 L48 102 Z" fill="#F59E0B" />
            <path d="M63 61 L68 61 L72 102 L65 102 Z" fill="#F59E0B" />
          </g>
        )}

        {/* Distinct Dress 1: Intern (Crisp Sky-Blue Collared Shirt + Amber Tie/Accent) */}
        {stage === "intern" && (
          <g>
            <path d="M45 61 L75 61 L77 104 L43 104 Z" fill="#0284C7" />
            <path d="M53 61 L60 71 L67 61 Z" fill="#FAFAF9" />
            <rect x="43" y="100" width="34" height="4" fill="#F59E0B" />
          </g>
        )}

        {/* Distinct Dress 2: Working Professional (Ivory Top + Amber-Trimmed Charcoal Vest) */}
        {stage === "professional" && (
          <g>
            <path d="M45 61 L75 61 L77 105 L43 105 Z" fill="#3F3F46" />
            <path d="M54 61 L66 61 L63 105 L57 105 Z" fill="#FAFAF9" />
            <path d="M53 61 L56 84 L54 105" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
            <path d="M67 61 L64 84 L66 105" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
          </g>
        )}

        {/* Head & Consistent Face */}
        <g>
          <rect x="55" y="53" width="10" height="10" rx="4" fill="#F3C6A5" />
          <circle cx="60" cy="39" r="18" fill="#F3C6A5" />
          <path
            d="M42 36 C42 23, 52 18, 60 18 C69 18, 78 23, 78 36 C74 29, 68 27, 60 28 C52 27, 46 29, 42 36 Z"
            fill="#27272A"
          />
          <circle cx="53.5" cy="39" r="2.2" fill="#18181B" />
          <circle cx="66.5" cy="39" r="2.2" fill="#18181B" />
          <circle cx="54.2" cy="38.3" r="0.7" fill="#FFFFFF" />
          <circle cx="67.2" cy="38.3" r="0.7" fill="#FFFFFF" />
          <ellipse cx="49" cy="43" rx="3" ry="1.6" fill="#F43F5E" opacity="0.25" />
          <ellipse cx="71" cy="43" rx="3" ry="1.6" fill="#F43F5E" opacity="0.25" />
          <path
            d="M55 46 Q60 50.5 65 46"
            fill="none"
            stroke="#7C2D12"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>

        {/* Graduation Cap */}
        {stage === "graduate" && (
          <g>
            <polygon points="60,8 84,18 60,26 36,18" fill="#18181B" stroke="#F59E0B" strokeWidth="1" />
            <rect x="49" y="19" width="22" height="5" rx="2" fill="#27272A" />
            <line x1="78" y1="19" x2="78" y2="30" stroke="#F59E0B" strokeWidth="2" />
            <circle cx="78" cy="31" r="2.5" fill="#F59E0B" />
          </g>
        )}

        {/* Front Arm + Accurate Shoulder Pivot + Per-Step Hand Signature */}
        {walkActive ? (
          <motion.g
            animate={{ rotate: [20, -20, 20] }}
            transition={{ duration: 0.72, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "74px 67px" }}
          >
            <path d="M74 67 L78 93" fill="none" stroke={armColor} strokeWidth="7.5" strokeLinecap="round" />
            <circle cx="78" cy="95" r="3.8" fill="#F3C6A5" />
            {stage === "professional" && (
              <g transform="translate(70, 93)">
                <rect x="0" y="0" width="20" height="14" rx="2.5" fill="#18181B" stroke="#F59E0B" strokeWidth="1.2" />
                <path d="M5 0 C5 -4, 15 -4, 15 0" fill="none" stroke="#F59E0B" strokeWidth="1.4" />
              </g>
            )}
          </motion.g>
        ) : (
          /* Paused / Hand Signature Pose */
          <g>
            {/* 01 Schooling: Friendly raised wave */}
            {stepIndex === 0 && (
              <motion.g
                animate={poseActive ? { rotate: [-10, 12, -10] } : { rotate: 0 }}
                transition={poseActive ? { duration: 0.85, repeat: 2, ease: "easeInOut" } : undefined}
                style={{ transformOrigin: "74px 67px" }}
              >
                <path d="M74 67 L88 54 L94 40" fill="none" stroke={armColor} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="94" cy="39" r="4" fill="#F3C6A5" />
              </motion.g>
            )}

            {/* 02 Engineering: Confident Thumbs-Up */}
            {stepIndex === 1 && (
              <motion.g
                animate={poseActive ? { y: [0, -2, 0] } : undefined}
                transition={poseActive ? { duration: 0.8, repeat: 2 } : undefined}
              >
                <path d="M74 67 L88 73 L92 58" fill="none" stroke={armColor} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="92" cy="57" r="4" fill="#F3C6A5" />
                <rect x="90.5" y="49" width="3" height="7" rx="1.5" fill="#F59E0B" />
              </motion.g>
            )}

            {/* 03 .NET Training: Holding an unmistakable open Laptop */}
            {stepIndex === 2 && (
              <g>
                <path d="M74 67 L81 83 L92 84" fill="none" stroke={armColor} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="92" cy="84" r="3.6" fill="#F3C6A5" />
                {/* Clear open laptop with screen, code lines & keyboard base */}
                <g transform="translate(78, 56)">
                  {/* Screen */}
                  <rect x="6" y="0" width="28" height="20" rx="2.5" fill="#18181B" stroke="#D4D4D8" strokeWidth="1.5" />
                  <rect x="8.5" y="2.5" width="23" height="15" rx="1" fill="#27272A" />
                  {/* Code lines on laptop screen */}
                  <line x1="11" y1="6" x2="22" y2="6" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="11" y1="10" x2="28" y2="10" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
                  <line x1="11" y1="14" x2="20" y2="14" stroke="#4ADE80" strokeWidth="1.4" strokeLinecap="round" />
                  {/* Keyboard base */}
                  <polygon points="4,20 34,20 38,27 0,27" fill="#52525B" stroke="#D4D4D8" strokeWidth="1.1" />
                  <line x1="14" y1="24" x2="24" y2="24" stroke="#A1A1AA" strokeWidth="1.2" />
                </g>
              </g>
            )}

            {/* 04 Truckrr Internship: Pointing Forward */}
            {stepIndex === 3 && (
              <motion.g
                animate={poseActive ? { x: [0, 3, 0] } : undefined}
                transition={poseActive ? { duration: 0.85, repeat: 2 } : undefined}
              >
                <path d="M74 67 L94 67" fill="none" stroke={armColor} strokeWidth="7" strokeLinecap="round" />
                <circle cx="95" cy="67" r="3.8" fill="#F3C6A5" />
                <line x1="97" y1="67" x2="106" y2="67" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
              </motion.g>
            )}

            {/* Stage 1 & 2 Books tucked under arm */}
            {(stage === "school" || stage === "student") && (
              <g transform="translate(36, 80)">
                <rect x="0" y="0" width="14" height="10" rx="2" fill="#F59E0B" />
                <rect x="1" y="-4" width="12" height="4.5" rx="1.5" fill="#38BDF8" />
              </g>
            )}
          </g>
        )}
      </motion.svg>
    </motion.div>
  );
}
