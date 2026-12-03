"use client";

import { motion } from "framer-motion";

/**
 * Screen 1 Hero: Meme-inspired detective investigating a suspiciously quiet phone.
 */
export function DetectiveHeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px] select-none">
      {/* Floating Evidence Tag */}
      <motion.div
        initial={{ rotate: -6, y: -4 }}
        animate={{ rotate: [-6, -3, -6], y: [-4, 2, -4] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-3 -left-2 z-10 border-2 border-[#111111] bg-[#FF3B1D] px-2.5 py-1 font-mono-code text-[11px] font-bold tracking-wider text-white shadow-[3px_3px_0px_#111111]"
      >
        LAST SEEN: 3 DAYS AGO
      </motion.div>

      {/* Floating "Typing..." Bubble Joke */}
      <motion.div
        initial={{ rotate: 4, y: 0 }}
        animate={{ rotate: [4, 7, 4], y: [0, -5, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="absolute -bottom-2 -right-2 z-10 border-2 border-[#111111] bg-[#FFFDF9] px-3 py-1.5 font-mono-code text-[11px] font-bold text-[#111111] shadow-[3px_3px_0px_#111111]"
      >
        <span className="text-[#FF3B1D]">●</span> READ AT 9:42 PM
      </motion.div>

      <svg
        viewBox="0 0 360 270"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[5px_5px_0px_#111111]"
        role="img"
        aria-label="Cartoon detective inspecting a phone with no replies"
      >
        {/* Evidence Board Background */}
        <rect
          x="10"
          y="10"
          width="340"
          height="250"
          rx="12"
          fill="#FFFDF9"
          stroke="#111111"
          strokeWidth="3"
        />

        {/* Red String Conspiracy Lines */}
        <path
          d="M38 56 L122 108 L290 66"
          stroke="#FF3B1D"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path
          d="M72 212 L190 165 L312 195"
          stroke="#FF3B1D"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <circle cx="38" cy="56" r="5" fill="#FF3B1D" stroke="#111111" strokeWidth="2" />
        <circle cx="290" cy="66" r="5" fill="#FF3B1D" stroke="#111111" strokeWidth="2" />
        <circle cx="312" cy="195" r="5" fill="#FF3B1D" stroke="#111111" strokeWidth="2" />

        {/* Missing Person Milk Carton Mini-Doodle */}
        <g transform="translate(248, 72) rotate(6)">
          <rect
            x="0"
            y="14"
            width="52"
            height="64"
            fill="#F6F2EA"
            stroke="#111111"
            strokeWidth="2.5"
          />
          <polygon
            points="0,14 26,0 52,14"
            fill="#FFE2DC"
            stroke="#111111"
            strokeWidth="2.5"
          />
          <rect x="6" y="22" width="40" height="12" fill="#FF3B1D" />
          <text
            x="26"
            y="31"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7"
            fontWeight="700"
            fontFamily="monospace"
          >
            MISSING
          </text>
          {/* Stick face inside carton */}
          <circle cx="26" cy="50" r="9" fill="#FFFDF9" stroke="#111111" strokeWidth="2" />
          <circle cx="23" cy="48" r="1.3" fill="#111111" />
          <circle cx="29" cy="48" r="1.3" fill="#111111" />
          <path d="M23 54 Q26 52 29 54" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />
          <text
            x="26"
            y="70"
            textAnchor="middle"
            fill="#111111"
            fontSize="6.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            REPLIES
          </text>
        </g>

        {/* Detective Character (Left/Center) */}
        <g transform="translate(54, 48)">
          {/* Trenchcoat shoulders */}
          <path
            d="M28 190 C28 142 52 126 84 126 C116 126 140 142 140 190 Z"
            fill="#E9DEC9"
            stroke="#111111"
            strokeWidth="3"
          />
          {/* Collar */}
          <polygon
            points="66,126 84,154 54,148"
            fill="#D8C9AD"
            stroke="#111111"
            strokeWidth="2.5"
          />
          <polygon
            points="102,126 84,154 114,148"
            fill="#D8C9AD"
            stroke="#111111"
            strokeWidth="2.5"
          />
          {/* Tie */}
          <polygon
            points="84,142 78,176 84,186 90,176"
            fill="#FF3B1D"
            stroke="#111111"
            strokeWidth="2"
          />

          {/* Head */}
          <circle
            cx="84"
            cy="92"
            r="34"
            fill="#FFFDF9"
            stroke="#111111"
            strokeWidth="3"
          />

          {/* Suspicious squinting eyes */}
          <path d="M65 86 L79 89" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <path d="M90 89 L104 84" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="73" cy="94" rx="4" ry="2.2" fill="#111111" />
          <ellipse cx="97" cy="94" rx="4" ry="2.2" fill="#111111" />
          {/* Unimpressed mouth */}
          <path
            d="M75 108 L93 106"
            stroke="#111111"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Fedora Hat */}
          <ellipse
            cx="84"
            cy="64"
            rx="46"
            ry="10"
            fill="#111111"
            stroke="#111111"
            strokeWidth="2"
          />
          <path
            d="M54 62 L62 28 C64 23 72 22 84 26 C96 22 104 23 106 28 L114 62 Z"
            fill="#242424"
            stroke="#111111"
            strokeWidth="3"
          />
          <path d="M56 54 L112 54" stroke="#FF3B1D" strokeWidth="4" />
        </g>

        {/* Smartphone Being Inspected */}
        <g transform="translate(208, 128) rotate(-5)">
          <rect
            x="0"
            y="0"
            width="64"
            height="102"
            rx="10"
            fill="#111111"
            stroke="#111111"
            strokeWidth="2.5"
          />
          <rect x="6" y="10" width="52" height="78" rx="4" fill="#FFFDF9" />
          {/* Sent bubble */}
          <rect x="20" y="20" width="32" height="12" rx="5" fill="#FF3B1D" />
          <line x1="25" y1="26" x2="46" y2="26" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          {/* Ghost / empty reply zone */}
          <text
            x="32"
            y="54"
            textAnchor="middle"
            fill="#FF3B1D"
            fontSize="16"
            fontWeight="700"
            fontFamily="monospace"
          >
            0
          </text>
          <text
            x="32"
            y="66"
            textAnchor="middle"
            fill="#111111"
            fontSize="7"
            fontWeight="700"
            fontFamily="monospace"
          >
            REPLIES
          </text>
          {/* Cobweb corner */}
          <path d="M6 70 Q16 70 16 88" stroke="#111111" strokeWidth="1" opacity="0.35" />
          <path d="M6 78 Q11 78 11 88" stroke="#111111" strokeWidth="1" opacity="0.35" />
        </g>

        {/* Animated Magnifying Glass hovering over phone */}
        <motion.g
          animate={{ x: [0, 8, -4, 0], y: [0, -6, 4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <line
            x1="170"
            y1="194"
            x2="206"
            y2="176"
            stroke="#111111"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <line
            x1="170"
            y1="194"
            x2="206"
            y2="176"
            stroke="#FF3B1D"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx="228"
            cy="166"
            r="26"
            fill="#FF3B1D"
            fillOpacity="0.14"
            stroke="#111111"
            strokeWidth="4"
          />
          <path
            d="M215 154 A18 18 0 0 1 236 149"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * Screen 3: Dramatic Courtroom Verdict Gavel Illustration
 */
export function CourtroomGavelIllustration() {
  return (
    <motion.div
      initial={{ scale: 0.9, rotate: -4 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className="mx-auto w-28 sm:w-32 select-none"
    >
      <svg
        viewBox="0 0 140 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Courtroom gavel slamming down"
      >
        {/* Impact burst lines */}
        <motion.g
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "70px 86px" }}
        >
          <path d="M22 80 L34 83" stroke="#FF3B1D" strokeWidth="3" strokeLinecap="round" />
          <path d="M118 80 L106 83" stroke="#FF3B1D" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 66 L42 74" stroke="#FF3B1D" strokeWidth="3" strokeLinecap="round" />
          <path d="M108 66 L98 74" stroke="#FF3B1D" strokeWidth="3" strokeLinecap="round" />
        </motion.g>

        {/* Sound Block */}
        <rect
          x="32"
          y="84"
          width="76"
          height="14"
          rx="4"
          fill="#FF3B1D"
          stroke="#111111"
          strokeWidth="3"
        />

        {/* Animated Gavel */}
        <motion.g
          animate={{ rotate: [-14, 0, -4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2, ease: "easeOut" }}
          style={{ transformOrigin: "105px 60px" }}
        >
          {/* Handle */}
          <rect
            x="64"
            y="45"
            width="58"
            height="10"
            rx="5"
            transform="rotate(-20 64 45)"
            fill="#E9DEC9"
            stroke="#111111"
            strokeWidth="3"
          />
          {/* Gavel Head */}
          <g transform="translate(36, 20) rotate(-20)">
            <rect
              x="0"
              y="0"
              width="34"
              height="48"
              rx="6"
              fill="#FFFDF9"
              stroke="#111111"
              strokeWidth="3"
            />
            <rect x="0" y="16" width="34" height="14" fill="#111111" />
          </g>
        </motion.g>
      </svg>
    </motion.div>
  );
}

/**
 * Screen 4A: Celebratory "Suspect Located / Season 2" Front-Page Illustration
 */
export function CelebrationCaseIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[260px] select-none">
      <motion.div
        initial={{ scale: 0.85, rotate: -3 }}
        animate={{ scale: 1, rotate: [-2, 1.5, -2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          viewBox="0 0 260 175"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto drop-shadow-[5px_5px_0px_#111111]"
          role="img"
          aria-label="Breaking news front page celebration"
        >
          {/* Confetti pieces */}
          <rect x="14" y="22" width="10" height="10" rx="2" transform="rotate(20 14 22)" fill="#FF3B1D" stroke="#111111" strokeWidth="2" />
          <circle cx="242" cy="28" r="6" fill="#FFD166" stroke="#111111" strokeWidth="2" />
          <polygon points="236,138 248,144 238,154" fill="#FF3B1D" stroke="#111111" strokeWidth="2" />
          <circle cx="20" cy="142" r="5" fill="#111111" />

          {/* Editorial Newspaper Card */}
          <rect
            x="30"
            y="18"
            width="200"
            height="142"
            rx="8"
            fill="#FFFDF9"
            stroke="#111111"
            strokeWidth="3"
          />
          <rect x="30" y="18" width="200" height="30" rx="6" fill="#111111" />
          <text
            x="130"
            y="37"
            textAnchor="middle"
            fill="#FFFDF9"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
            letterSpacing="2"
          >
            EXTRA! EXTRA!
          </text>

          {/* Headline badge */}
          <rect
            x="44"
            y="60"
            width="172"
            height="28"
            fill="#FF3B1D"
            stroke="#111111"
            strokeWidth="2.5"
          />
          <text
            x="130"
            y="78"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="700"
            fontFamily="monospace"
          >
            SHE REPLIED IN REAL TIME
          </text>

          {/* Happy Detective Thumbs Up Doodle */}
          <circle cx="76" cy="122" r="20" fill="#FFE2DC" stroke="#111111" strokeWidth="2.5" />
          <path d="M67 118 Q71 113 75 118" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M79 118 Q83 113 87 118" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M68 127 Q76 134 84 127" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />

          {/* Fake newspaper columns */}
          <rect x="108" y="102" width="104" height="8" rx="2" fill="#111111" />
          <rect x="108" y="116" width="88" height="6" rx="2" fill="#111111" opacity="0.35" />
          <rect x="108" y="128" width="96" height="6" rx="2" fill="#111111" opacity="0.35" />
          <rect x="108" y="140" width="70" height="6" rx="2" fill="#FF3B1D" />
        </svg>
      </motion.div>
    </div>
  );
}

/**
 * Screen 4B: Funny Dramatic Meme Sad Cat Illustration (no guilt-tripping, pure meme)
 */
export function SadMemeCatIllustration() {
  return (
    <motion.div
      initial={{ y: 8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="relative mx-auto w-full max-w-[240px] select-none"
    >
      <svg
        viewBox="0 0 240 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[5px_5px_0px_#111111]"
        role="img"
        aria-label="Dramatic meme sad cat wearing a tiny detective hat"
      >
        {/* Background Panel */}
        <rect
          x="14"
          y="14"
          width="212"
          height="172"
          rx="12"
          fill="#FFFDF9"
          stroke="#111111"
          strokeWidth="3"
        />

        {/* Subtle rain lines */}
        <motion.g
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
          opacity="0.35"
        >
          <line x1="42" y1="30" x2="38" y2="48" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <line x1="198" y1="36" x2="194" y2="54" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <line x1="180" y1="24" x2="176" y2="40" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <line x1="60" y1="42" x2="56" y2="58" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
        </motion.g>

        {/* Cat Ears */}
        <polygon
          points="72,72 82,36 104,58"
          fill="#E9DEC9"
          stroke="#111111"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polygon
          points="168,72 158,36 136,58"
          fill="#E9DEC9"
          stroke="#111111"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Inner ears */}
        <polygon points="80,66 85,46 98,59" fill="#FF3B1D" opacity="0.35" />
        <polygon points="160,66 155,46 142,59" fill="#FF3B1D" opacity="0.35" />

        {/* Cat Body / Trenchcoat */}
        <path
          d="M72 184 C74 146 92 134 120 134 C148 134 166 146 168 184 Z"
          fill="#D8C9AD"
          stroke="#111111"
          strokeWidth="3"
        />

        {/* Cat Head */}
        <ellipse
          cx="120"
          cy="98"
          rx="52"
          ry="44"
          fill="#F6F2EA"
          stroke="#111111"
          strokeWidth="3"
        />

        {/* Tiny Detective Hat tilted slightly */}
        <g transform="translate(94, 24) rotate(-8)">
          <ellipse cx="26" cy="24" rx="28" ry="6" fill="#111111" />
          <path
            d="M8 23 L14 4 L38 4 L44 23 Z"
            fill="#2A2A2A"
            stroke="#111111"
            strokeWidth="2.5"
          />
          <line x1="10" y1="18" x2="42" y2="18" stroke="#FF3B1D" strokeWidth="3" />
        </g>

        {/* Classic Huge Meme Sad Eyes */}
        <circle cx="98" cy="94" r="11" fill="#111111" />
        <circle cx="142" cy="94" r="11" fill="#111111" />
        {/* Glossy meme highlights */}
        <circle cx="94" cy="90" r="4" fill="#FFFFFF" />
        <circle cx="102" cy="98" r="2" fill="#FFFFFF" />
        <circle cx="138" cy="90" r="4" fill="#FFFFFF" />
        <circle cx="146" cy="98" r="2" fill="#FFFFFF" />
        {/* Concerned meme eyebrows */}
        <path d="M84 80 Q95 74 106 80" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M134 80 Q145 74 156 80" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />

        {/* Nose + wobbly cat mouth */}
        <polygon points="116,105 124,105 120,110" fill="#FF3B1D" />
        <path
          d="M110 116 Q115 112 120 115 Q125 112 130 116"
          stroke="#111111"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Whiskers */}
        <line x1="56" y1="98" x2="78" y2="101" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
        <line x1="56" y1="108" x2="78" y2="108" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
        <line x1="184" y1="98" x2="162" y2="101" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
        <line x1="184" y1="108" x2="162" y2="108" stroke="#111111" strokeWidth="2" strokeLinecap="round" />

        {/* Tiny Sign: "UNDERSTOOD 🫡" */}
        <g transform="translate(78, 148)">
          <rect
            x="0"
            y="0"
            width="84"
            height="24"
            rx="4"
            fill="#FFFDF9"
            stroke="#111111"
            strokeWidth="2"
          />
          <text
            x="42"
            y="15"
            textAnchor="middle"
            fill="#111111"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            FAIR ENOUGH.
          </text>
        </g>
      </svg>
    </motion.div>
  );
}
