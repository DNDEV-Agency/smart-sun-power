"use client"

import { motion, useReducedMotion, type MotionValue } from "motion/react"

import { cn } from "@/lib/utils"

interface SceneParallaxProps {
  skyY?: MotionValue<number> | number
  hillsY?: MotionValue<number> | number
  birdsX?: MotionValue<number> | number
  cloudsX?: MotionValue<number> | number
}

// Palette-aware, floor-aligned solar scene SVGs with:
// - Vibrant sapphire-cobalt photovoltaic panels + cell gridlines + gentle sunlight shimmer
// - Calm DC energy flow pulses into battery cabinets
// - Minimal solid sun (no halo, no ring, no rays) & scroll-driven birds/clouds parallax

export function HeroSolarSceneMobileSvg({
  className,
  skyY = 0,
  hillsY = 0,
  birdsX = 0,
  cloudsX = 0,
}: { className?: string } & SceneParallaxProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <svg
      viewBox="0 -14 220 174"
      preserveAspectRatio="xMidYMax meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Animated solar-powered Pakistani home, battery storage, commercial building, and electric van"
      className={cn("block h-auto w-full overflow-visible", className)}
    >
      <defs>
        <linearGradient id="ssp-hero-m-panel-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b2f75" />
          <stop offset="52%" stopColor="#1753c8" />
          <stop offset="100%" stopColor="#2b7fff" />
        </linearGradient>
        <linearGradient id="ssp-hero-m-glint-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff6cc" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff6cc" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#fff6cc" stopOpacity="0" />
        </linearGradient>
        <clipPath id="ssp-hero-m-home-panels-clip">
          <path d="M39 104 L49 92 H60 L50 104 Z M55 104 L65 92 H76 L66 104 Z M71 104 L81 92 H92 L82 104 Z M87 104 L97 92 H105 L95 104 Z" />
        </clipPath>
        <clipPath id="ssp-hero-m-comm-panels-clip">
          <path d="M132 76 L141 65 H155 L146 76 Z M150 76 L159 65 H173 L164 76 Z M168 76 L177 65 H191 L182 76 Z M186 76 L195 65 H204 L195 76 Z" />
        </clipPath>
      </defs>

      {/* Parallax Layer 1: Sky (minimal sun / moon + stars + scroll-driven clouds & birds) */}
      <motion.g style={{ y: skyY }}>
        <g className="ssp-sky-day">
          <g transform="translate(174 22)">
            <motion.circle
              cx="0"
              cy="0"
              r="16"
              fill="var(--solar-svg-accent)"
              initial={prefersReducedMotion ? false : { y: 145, scale: 0.92 }}
              animate={{ y: 0, scale: 1 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }
              }
            />
          </g>
        </g>

        <g className="ssp-sky-night">
          <circle cx="28" cy="14" r="1.4" fill="var(--solar-hero-svg-line)" className="ssp-twinkle-1" />
          <circle cx="64" cy="30" r="1.1" fill="#ffffff" className="ssp-twinkle-2" />
          <circle cx="96" cy="8" r="1.3" fill="var(--solar-hero-svg-line)" className="ssp-twinkle-3" />
          <circle cx="132" cy="24" r="1" fill="#ffffff" className="ssp-twinkle-1" />
          <circle cx="202" cy="16" r="1.3" fill="var(--solar-hero-svg-line)" className="ssp-twinkle-3" />
          <g transform="translate(174 22)">
            <circle cx="0" cy="0" r="28" fill="var(--solar-hero-svg-line)" fillOpacity="0.1" />
            <g className="ssp-moon-float">
              <path
                d="M6.5 -11 A12 12 0 1 0 12 7.5 A9.4 9.4 0 1 1 6.5 -11 Z"
                fill="var(--solar-hero-svg-line)"
              />
            </g>
          </g>
        </g>

        {/* Scroll-driven drifting clouds */}
        <motion.g style={{ x: cloudsX }}>
          <g opacity="0.9">
            <rect x="18" y="28" width="32" height="6.2" rx="3.1" fill="var(--solar-cloud)" />
            <circle cx="29" cy="28" r="5.5" fill="var(--solar-cloud)" />
            <circle cx="40" cy="29" r="4.2" fill="var(--solar-cloud)" />
          </g>
          <g opacity="0.82">
            <rect x="104" y="16" width="32" height="6" rx="3" fill="var(--solar-cloud)" />
            <circle cx="116" cy="16" r="5.4" fill="var(--solar-cloud)" />
            <circle cx="127" cy="17" r="4.1" fill="var(--solar-cloud)" />
          </g>
        </motion.g>

        {/* Scroll-driven flying birds */}
        <motion.g style={{ x: birdsX }}>
          <path
            d="M82 46 Q85 42.5 88 46 Q91 42.5 94 46"
            fill="none"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />
          <path
            d="M96 38 Q98.5 35 101 38 Q103.5 35 106 38"
            fill="none"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.75"
          />
        </motion.g>
      </motion.g>

      {/* Parallax Layer 2: Layered rolling hills tapered cleanly to horizon y = 160 */}
      <motion.g style={{ y: hillsY }}>
        <path
          d="M0 160 Q28 112 62 126 Q98 140 132 104 Q166 78 198 110 Q212 126 220 160 Z"
          fill="var(--solar-hill)"
        />
        <path
          d="M36 160 Q78 122 126 134 Q172 146 206 116 Q216 108 220 160 Z"
          fill="var(--solar-hill-mid)"
        />
      </motion.g>

      {/* Grounded horizon line */}
      <line
        x1="-10"
        y1="160"
        x2="230"
        y2="160"
        stroke="var(--solar-floor)"
        strokeWidth="1.5"
      />

      {/* Grounded Foreground Layer pinned flush at y = 160 */}
      <g>
        {/* Wind turbine on left ridge */}
        <g>
          <path d="M18 160 L19.2 78 H20.8 L22 160 Z" fill="var(--solar-svg-ink)" />
          <g transform="translate(20 78)">
            <g>
              <path d="M0 0 L-1.4 -19 L0 -21.5 L1.4 -19 Z" fill="var(--solar-svg-ink)" />
              <path d="M0 0 L16.5 9.5 L18.5 11 L15 11.7 Z" fill="var(--solar-svg-ink)" />
              <path d="M0 0 L-16.5 9.5 L-18.5 11 L-15 11.7 Z" fill="var(--solar-svg-ink)" />
              <circle cx="0" cy="0" r="2.5" fill="var(--solar-svg-accent)" />
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 0 0"
                to="360 0 0"
                dur="24s"
                repeatCount="indefinite"
              />
            </g>
          </g>
        </g>

        {/* Commercial solar building (back-right) */}
        <g>
          <path
            d="M126 160 V76 H206 V160 Z"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect
            x="126"
            y="88"
            width="80"
            height="6.5"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.35"
          />
          <rect x="135" y="102" width="62" height="13" fill="var(--solar-svg-ink)" opacity="0.9" />
          <path d="M151 102 V115 M166 102 V115 M181 102 V115" stroke="var(--solar-svg-fill)" strokeOpacity="0.45" strokeWidth="1" />
          <rect x="135" y="122" width="62" height="13" fill="var(--solar-svg-ink)" opacity="0.9" />
          <path d="M151 122 V135 M166 122 V135 M181 122 V135" stroke="var(--solar-svg-fill)" strokeOpacity="0.45" strokeWidth="1" />
          <rect
            x="148"
            y="142"
            width="16"
            height="18"
            fill="var(--solar-hill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.35"
          />

          {/* Commercial Sapphire Photovoltaic Array */}
          <g>
            {[132, 150, 168, 186].map((x, i) => (
              <path
                key={x}
                d={`M${x} 76 L${x + 9} 65 H${i === 3 ? x + 18 : x + 23} L${i === 3 ? x + 9 : x + 14} 76 Z`}
                fill="url(#ssp-hero-m-panel-grad)"
                stroke="#071d4a"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />
            ))}
            <path
              d="M137 70.5 H199 M143 65 L134 76 M161 65 L152 76 M179 65 L170 76 M197 65 L188 76"
              stroke="var(--solar-panel-grid)"
              strokeOpacity="0.65"
              strokeWidth="0.75"
            />
            <g clipPath="url(#ssp-hero-m-comm-panels-clip)">
              <rect
                x="126"
                y="64"
                width="24"
                height="14"
                fill="url(#ssp-hero-m-glint-grad)"
                transform="skewX(-24)"
                className="ssp-panel-shimmer"
                style={{ animationDelay: "1.1s" }}
              />
            </g>
          </g>
        </g>

        {/* Framing tree on far right */}
        <g>
          <rect x="210.8" y="128" width="2.4" height="32" fill="var(--solar-hill-mid)" />
          <circle cx="212" cy="124" r="10.5" fill="var(--solar-hill-mid)" />
        </g>

        {/* Residential solar home (front-left) */}
        <g>
          <path
            d="M34 160 V104 H108 V160 Z"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M30 104 H112 V110 H30 Z"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <rect x="42" y="119" width="22" height="16" fill="var(--solar-svg-ink)" opacity="0.9" />
          <path d="M53 119 V135" stroke="var(--solar-svg-fill)" strokeWidth="1" />
          <rect
            x="70"
            y="120"
            width="14"
            height="40"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.35"
          />
          <rect x="89" y="119" width="13" height="16" fill="var(--solar-svg-ink)" opacity="0.9" />

          {/* Residential Sapphire Photovoltaic Panels */}
          <g>
            {[39, 55, 71, 87].map((x, i) => (
              <path
                key={x}
                d={`M${x} 104 L${x + 10} 92 H${i === 3 ? x + 18 : x + 21} L${i === 3 ? x + 8 : x + 11} 104 Z`}
                fill="url(#ssp-hero-m-panel-grad)"
                stroke="#071d4a"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />
            ))}
            <path
              d="M44 98 H100 M50 92 L40 104 M66 92 L56 104 M82 92 L72 104 M98 92 L88 104"
              stroke="var(--solar-panel-grid)"
              strokeOpacity="0.65"
              strokeWidth="0.75"
            />
            <g clipPath="url(#ssp-hero-m-home-panels-clip)">
              <rect
                x="34"
                y="90"
                width="20"
                height="16"
                fill="url(#ssp-hero-m-glint-grad)"
                transform="skewX(-24)"
                className="ssp-panel-shimmer"
              />
            </g>
          </g>
        </g>

        {/* Animated DC Energy Flow Conduit: Home -> Battery */}
        <path
          d="M108 149 H114"
          stroke="var(--solar-svg-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.35"
        />
        <path
          d="M108 149 H114"
          stroke="var(--solar-pulse)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="3 4"
          className="ssp-energy-flow"
        />

        {/* Lithium battery storage cabinet */}
        <g>
          <rect
            x="114"
            y="132"
            width="18"
            height="28"
            rx="1.8"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.6"
          />
          <rect x="117.5" y="137" width="11" height="5" rx="1" fill="var(--solar-panel-deep)" />
          <rect x="119" y="147" width="8" height="6" rx="1" fill="var(--solar-pulse)">
            <animate
              attributeName="opacity"
              values="1;0.4;1"
              dur="4.5s"
              repeatCount="indefinite"
            />
          </rect>
        </g>

        {/* Compact electric service van */}
        <g>
          <path
            d="M168 156 V146 Q168 142 172 142 H192 Q196 142 199 147 L204 149 V156 Z"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M174 144.5 H191 L195 149 H174 Z" fill="var(--solar-panel-deep)" />
          <rect x="171" y="150" width="11" height="3.2" fill="var(--solar-svg-fill)" />
          <g transform="translate(177 156.5)">
            <circle cx="0" cy="0" r="3.8" fill="var(--solar-svg-ink)" />
            <circle cx="0" cy="0" r="1.5" fill="var(--solar-svg-fill)" />
          </g>
          <g transform="translate(196 156.5)">
            <circle cx="0" cy="0" r="3.8" fill="var(--solar-svg-ink)" />
            <circle cx="0" cy="0" r="1.5" fill="var(--solar-svg-fill)" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export function HeroSolarSceneSvg({
  className,
  skyY = 0,
  hillsY = 0,
  birdsX = 0,
  cloudsX = 0,
}: { className?: string } & SceneParallaxProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <svg
      viewBox="0 -26 300 126"
      preserveAspectRatio="xMidYMax meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Animated solar-powered Pakistani home, battery storage, commercial building, and electric van"
      className={cn("block h-auto w-full overflow-visible", className)}
    >
      <defs>
        <linearGradient id="ssp-hero-panel-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b2f75" />
          <stop offset="52%" stopColor="#1753c8" />
          <stop offset="100%" stopColor="#2b7fff" />
        </linearGradient>
        <linearGradient id="ssp-panel-glint-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff6cc" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff6cc" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#fff6cc" stopOpacity="0" />
        </linearGradient>
        <clipPath id="ssp-hero-home-panels-clip">
          <path d="M45 64 L54 55 H63 L54 64 Z M58 64 L67 55 H76 L67 64 Z M71 64 L80 55 H89 L80 64 Z M84 64 L93 55 H100 L91 64 Z" />
        </clipPath>
        <clipPath id="ssp-hero-comm-panels-clip">
          <path d="M156 46 L163 39 H176 L169 46 Z M173 46 L180 39 H193 L186 46 Z M190 46 L197 39 H210 L203 46 Z M207 46 L214 39 H222 L215 46 Z" />
        </clipPath>
      </defs>

      {/* Parallax Layer 1: Sky (minimal sun / moon + stars + scroll-driven clouds & birds) */}
      <motion.g style={{ y: skyY }}>
        {/* Minimal clean daytime sun rising gracefully from below the horizon on page load */}
        <g className="ssp-sky-day">
          <g transform="translate(242 2)">
            <motion.circle
              cx="0"
              cy="0"
              r="13.5"
              fill="var(--solar-svg-accent)"
              initial={prefersReducedMotion ? false : { y: 120, scale: 0.92 }}
              animate={{ y: 0, scale: 1 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }
              }
            />
          </g>
        </g>

        {/* Nighttime crescent moon & twinkling stars */}
        <g className="ssp-sky-night">
          <circle cx="38" cy="2" r="1.25" fill="var(--solar-hero-svg-line)" className="ssp-twinkle-1" />
          <circle cx="76" cy="18" r="0.95" fill="#ffffff" className="ssp-twinkle-2" />
          <circle cx="118" cy="-4" r="1.15" fill="var(--solar-hero-svg-line)" className="ssp-twinkle-3" />
          <circle cx="164" cy="12" r="0.9" fill="#ffffff" className="ssp-twinkle-1" />
          <circle cx="204" cy="-2" r="1.1" fill="#ffffff" className="ssp-twinkle-2" />
          <circle cx="274" cy="8" r="1.25" fill="var(--solar-hero-svg-line)" className="ssp-twinkle-3" />
          <g transform="translate(242 2)">
            <circle cx="0" cy="0" r="24" fill="var(--solar-hero-svg-line)" fillOpacity="0.1" />
            <g className="ssp-moon-float">
              <path
                d="M5.5 -9.5 A10 10 0 1 0 10 6.5 A7.8 7.8 0 1 1 5.5 -9.5 Z"
                fill="var(--solar-hero-svg-line)"
              />
            </g>
          </g>
        </g>

        {/* Scroll-driven drifting clouds */}
        <motion.g style={{ x: cloudsX }}>
          <g opacity="0.9">
            <rect x="24" y="16" width="26" height="5.2" rx="2.6" fill="var(--solar-cloud)" />
            <circle cx="33" cy="16" r="4.6" fill="var(--solar-cloud)" />
            <circle cx="42" cy="17" r="3.6" fill="var(--solar-cloud)" />
          </g>
          <g opacity="0.82">
            <rect x="172" y="12" width="28" height="5.5" rx="2.75" fill="var(--solar-cloud)" />
            <circle cx="182" cy="12" r="5" fill="var(--solar-cloud)" />
            <circle cx="192" cy="13" r="3.8" fill="var(--solar-cloud)" />
          </g>
        </motion.g>

        {/* Scroll-driven flying birds */}
        <motion.g style={{ x: birdsX }}>
          <path
            d="M128 24 Q130 21 132 24 Q134 21 136 24"
            fill="none"
            stroke="var(--solar-svg-ink)"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />
          <path
            d="M140 17 Q141.6 14.8 143.2 17 Q144.8 14.8 146.4 17"
            fill="none"
            stroke="var(--solar-svg-ink)"
            strokeWidth="0.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.75"
          />
        </motion.g>
      </motion.g>

      {/* Parallax Layer 2: Rolling hills tapered cleanly to horizon */}
      <motion.g style={{ y: hillsY }}>
        <path
          d="M0 100 Q36 74 74 82 Q112 90 148 68 Q182 50 220 72 Q260 92 300 100 Z"
          fill="var(--solar-hill)"
        />
        <path
          d="M78 100 Q124 78 174 86 Q226 94 268 78 Q286 72 300 100 Z"
          fill="var(--solar-hill-mid)"
        />
      </motion.g>

      {/* Grounded horizon line (buildings stand directly on this) */}
      <line
        x1="-20"
        y1="100"
        x2="320"
        y2="100"
        stroke="var(--solar-floor)"
        strokeWidth="1.25"
      />

      {/* Grounded Foreground Layer (y = 0, pinned flush on horizon floor) */}
      <g>
        {/* Wind turbine */}
        <g>
          <path d="M19 100 L20.2 52 H21.8 L23 100 Z" fill="var(--solar-svg-ink)" />
          <g transform="translate(21 52)">
            <g>
              <path d="M0 0 L-1.2 -16 L0 -18 L1.2 -16 Z" fill="var(--solar-svg-ink)" />
              <path d="M0 0 L13.8 8 L15.5 9.2 L12.6 9.8 Z" fill="var(--solar-svg-ink)" />
              <path d="M0 0 L-13.8 8 L-15.5 9.2 L-12.6 9.8 Z" fill="var(--solar-svg-ink)" />
              <circle cx="0" cy="0" r="2.1" fill="var(--solar-svg-accent)" />
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 0 0"
                to="360 0 0"
                dur="24s"
                repeatCount="indefinite"
              />
            </g>
          </g>
        </g>

        {/* Trees */}
        <g>
          <rect x="115" y="79" width="2" height="21" fill="var(--solar-hill-mid)" />
          <circle cx="116" cy="76" r="9.5" fill="var(--solar-hill-mid)" />
        </g>
        <g>
          <rect x="279" y="74" width="2.2" height="26" fill="var(--solar-hill-mid)" />
          <circle cx="280" cy="72" r="10" fill="var(--solar-hill-mid)" />
        </g>

        {/* Residential home (solid architectural fill) */}
        <g>
          <path
            d="M40 100 V64 H102 V100 Z"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M36 64 H106 V68 H36 Z"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <rect x="46" y="74" width="18" height="12" fill="var(--solar-svg-ink)" opacity="0.9" />
          <path d="M55 74 V86" stroke="var(--solar-svg-fill)" strokeWidth="0.9" />
          <rect
            x="70"
            y="74"
            width="12"
            height="26"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.15"
          />
          <rect x="86" y="74" width="11" height="12" fill="var(--solar-svg-ink)" opacity="0.9" />

          {/* Hero Sapphire Photovoltaic Solar Panels + Gridlines + Animated Glint */}
          <g>
            {[45, 58, 71, 84].map((x, i) => (
              <path
                key={x}
                d={`M${x} 64 L${x + 9} 55 H${i === 3 ? x + 16 : x + 18} L${i === 3 ? x + 7 : x + 9} 64 Z`}
                fill="url(#ssp-hero-panel-grad)"
                stroke="#071d4a"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
            ))}
            <path
              d="M50 59.5 H96 M54 55 L54 64 M67 55 L67 64 M80 55 L80 64 M91 55 L91 64"
              stroke="var(--solar-panel-grid)"
              strokeOpacity="0.6"
              strokeWidth="0.65"
            />
            <g clipPath="url(#ssp-hero-home-panels-clip)">
              <rect
                x="40"
                y="54"
                width="16"
                height="12"
                fill="url(#ssp-panel-glint-grad)"
                transform="skewX(-24)"
                className="ssp-panel-shimmer"
              />
            </g>
          </g>
        </g>

        {/* Animated DC Energy Flow Conduit: Home -> Battery */}
        <path
          d="M102 95 H118"
          stroke="var(--solar-svg-accent)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.35"
        />
        <path
          d="M102 95 H118"
          stroke="var(--solar-pulse)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="3 5"
          className="ssp-energy-flow"
        />

        {/* Battery storage cabinet */}
        <g>
          <rect
            x="118"
            y="80"
            width="16"
            height="20"
            rx="1.5"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.4"
          />
          <rect x="121" y="84" width="10" height="4" rx="0.8" fill="var(--solar-panel-deep)" />
          <rect x="123" y="92" width="6" height="4" rx="0.8" fill="var(--solar-pulse)">
            <animate
              attributeName="opacity"
              values="1;0.4;1"
              dur="4.5s"
              repeatCount="indefinite"
            />
          </rect>
        </g>

        {/* Commercial building (solid architectural fill) */}
        <g>
          <path
            d="M150 100 V46 H224 V100 Z"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect
            x="150"
            y="54"
            width="74"
            height="5"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.1"
          />
          <rect x="158" y="64" width="58" height="10" fill="var(--solar-svg-ink)" opacity="0.9" />
          <path d="M172 64 V74 M187 64 V74 M202 64 V74" stroke="var(--solar-svg-fill)" strokeOpacity="0.45" strokeWidth="0.9" />
          <rect x="158" y="80" width="58" height="10" fill="var(--solar-svg-ink)" opacity="0.9" />
          <path d="M172 80 V90 M187 80 V90 M202 80 V90" stroke="var(--solar-svg-fill)" strokeOpacity="0.45" strokeWidth="0.9" />
          <rect
            x="180"
            y="92"
            width="14"
            height="8"
            fill="var(--solar-hill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.1"
          />

          {/* Commercial Sapphire Photovoltaic Solar Array + Cell Grid + Animated Glint */}
          <g>
            {[156, 173, 190, 207].map((x, i) => (
              <path
                key={x}
                d={`M${x} 46 L${x + 7} 39 H${i === 3 ? x + 15 : x + 20} L${i === 3 ? x + 8 : x + 13} 46 Z`}
                fill="url(#ssp-hero-panel-grad)"
                stroke="#071d4a"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
            ))}
            <path
              d="M160 42.5 H218 M166 39 L160 46 M183 39 L177 46 M200 39 L194 46 M215 39 L209 46"
              stroke="var(--solar-panel-grid)"
              strokeOpacity="0.6"
              strokeWidth="0.65"
            />
            <g clipPath="url(#ssp-hero-comm-panels-clip)">
              <rect
                x="150"
                y="38"
                width="20"
                height="10"
                fill="url(#ssp-panel-glint-grad)"
                transform="skewX(-24)"
                className="ssp-panel-shimmer"
                style={{ animationDelay: "1.1s" }}
              />
            </g>
          </g>
        </g>

        {/* Electric service van */}
        <g>
          <path
            d="M236 96 V86 Q236 82 240 82 H258 Q262 82 264 87 L268 89 V96 Z"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M242 84.5 H257 L260 89 H242 Z" fill="var(--solar-panel-deep)" />
          <rect x="239" y="90" width="10" height="3" fill="var(--solar-svg-fill)" />
          <g transform="translate(244 96.5)">
            <circle cx="0" cy="0" r="3.5" fill="var(--solar-svg-ink)" />
            <circle cx="0" cy="0" r="1.4" fill="var(--solar-svg-fill)" />
          </g>
          <g transform="translate(261 96.5)">
            <circle cx="0" cy="0" r="3.5" fill="var(--solar-svg-ink)" />
            <circle cx="0" cy="0" r="1.4" fill="var(--solar-svg-fill)" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export function ResidentialSolarSceneSvg({
  className,
  alt,
  skyY = 0,
  hillsY = 0,
  birdsX = 0,
  cloudsX = 0,
}: {
  className?: string
  alt: string
} & SceneParallaxProps) {
  return (
    <svg
      viewBox="0 0 300 132"
      preserveAspectRatio="xMidYMax meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={alt}
      className={cn("block h-auto w-full overflow-visible", className)}
    >
      <defs>
        <linearGradient id="ssp-res-panel-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b2f75" />
          <stop offset="52%" stopColor="#1753c8" />
          <stop offset="100%" stopColor="#2b7fff" />
        </linearGradient>
        <linearGradient id="ssp-res-glint-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff6cc" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff6cc" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#fff6cc" stopOpacity="0" />
        </linearGradient>
        <clipPath id="ssp-res-panels-clip">
          <path d="M96 40 L110 29 H122 L108 40 Z M118 40 L132 29 H144 L130 40 Z M140 40 L154 29 H166 L152 40 Z M162 40 L176 29 H188 L174 40 Z M184 40 L198 29 H208 L194 40 Z" />
        </clipPath>
      </defs>

      {/* Parallax Layer 1: Sky */}
      <motion.g style={{ y: skyY }}>
        <motion.g style={{ x: cloudsX }}>
          <g opacity="0.9">
            <rect x="24" y="18" width="26" height="5.5" rx="2.75" fill="var(--solar-cloud)" />
            <circle cx="33" cy="18" r="4.8" fill="var(--solar-cloud)" />
            <circle cx="42" cy="19" r="3.6" fill="var(--solar-cloud)" />
          </g>
          <g opacity="0.85">
            <rect x="228" y="14" width="28" height="5.5" rx="2.75" fill="var(--solar-cloud)" />
            <circle cx="238" cy="14" r="5" fill="var(--solar-cloud)" />
            <circle cx="247" cy="15" r="3.8" fill="var(--solar-cloud)" />
          </g>
        </motion.g>
        <motion.g style={{ x: birdsX }}>
          <path d="M110 14 Q112 11.5 114 14 Q116 11.5 118 14" fill="none" stroke="var(--solar-svg-ink)" strokeWidth="0.9" strokeLinecap="round" opacity="0.85" />
          <path d="M122 9 Q123.6 7 125.2 9 Q126.8 7 128.4 9" fill="none" stroke="var(--solar-svg-ink)" strokeWidth="0.75" strokeLinecap="round" opacity="0.75" />
        </motion.g>
      </motion.g>

      {/* Parallax Layer 2: Rolling hill tapered cleanly to floor */}
      <motion.g style={{ y: hillsY }}>
        <path
          d="M4 132 Q52 104 108 116 Q164 128 218 100 Q260 84 298 132 Z"
          fill="var(--solar-hill)"
        />
      </motion.g>

      {/* Grounded Foreground (y = 0) */}
      <g>
        <g>
          <rect x="34" y="88" width="2.4" height="44" rx="1" fill="var(--solar-hill-mid)" />
          <circle cx="35" cy="82" r="16" fill="var(--solar-hill-mid)" />
        </g>
        <g>
          <rect x="266" y="102" width="2.4" height="30" rx="1" fill="var(--solar-hill-mid)" />
          <circle cx="267" cy="92" r="12" fill="var(--solar-hill-mid)" />
          <circle cx="275" cy="96" r="8" fill="var(--solar-hill-mid)" />
        </g>

        {/* House */}
        <g>
          <path
            d="M74 132 V80 H224 V132 Z"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M62 80 H236 V86 H62 Z"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M88 80 V46 H206 V80 Z"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M82 42 H212 V48 H82 Z"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <rect x="98" y="54" width="44" height="20" fill="var(--solar-svg-ink)" opacity="0.9" />
          <path d="M120 54 V74" stroke="var(--solar-svg-fill)" strokeOpacity="0.45" strokeWidth="1.1" />
          <rect x="156" y="54" width="38" height="20" fill="var(--solar-svg-ink)" opacity="0.9" />
          <path d="M175 54 V74" stroke="var(--solar-svg-fill)" strokeOpacity="0.45" strokeWidth="1.1" />
          <rect x="86" y="96" width="48" height="28" fill="var(--solar-svg-ink)" opacity="0.9" />
          <path d="M102 96 V124 M118 96 V124" stroke="var(--solar-svg-fill)" strokeOpacity="0.45" strokeWidth="1.1" />
          <rect
            x="148"
            y="98"
            width="18"
            height="34"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.4"
          />
          <rect x="178" y="96" width="32" height="22" fill="var(--solar-svg-ink)" opacity="0.9" />
          <path d="M194 96 V118" stroke="var(--solar-svg-fill)" strokeOpacity="0.45" strokeWidth="1.1" />
        </g>

        {/* Sapphire Photovoltaic Rooftop Array + Cell Gridlines + Animated Sunlight Sheen */}
        <g>
          <rect x="94" y="40" width="108" height="2" fill="var(--solar-hill-mid)" />
          {[96, 118, 140, 162, 184].map((x, idx) => (
            <path
              key={x}
              d={`M${x} 40 L${x + 14} 29 H${x + (idx === 4 ? 24 : 26)} L${x + (idx === 4 ? 10 : 12)} 40 Z`}
              fill="url(#ssp-res-panel-grad)"
              stroke="#071d4a"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
          ))}
          <path
            d="M103 34.5 H201 M116 29 L102 40 M138 29 L124 40 M160 29 L146 40 M182 29 L168 40 M201 29 L187 40"
            stroke="var(--solar-panel-grid)"
            strokeOpacity="0.65"
            strokeWidth="0.75"
          />
          <g clipPath="url(#ssp-res-panels-clip)">
            <rect
              x="92"
              y="28"
              width="24"
              height="14"
              fill="url(#ssp-res-glint-grad)"
              transform="skewX(-24)"
              className="ssp-panel-shimmer"
            />
          </g>
        </g>

        {/* Animated DC Energy Conduit -> Battery cabinet */}
        <path d="M224 126 H234" stroke="var(--solar-svg-accent)" strokeWidth="1.8" strokeOpacity="0.35" />
        <path
          d="M224 126 H234"
          stroke="var(--solar-pulse)"
          strokeWidth="2.1"
          strokeDasharray="3 4"
          className="ssp-energy-flow"
        />
        <g>
          <rect
            x="234"
            y="106"
            width="16"
            height="26"
            rx="1.5"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.5"
          />
          <rect x="238" y="111" width="8" height="4" fill="var(--solar-panel-deep)" />
          <rect x="238" y="120" width="8" height="6" fill="var(--solar-pulse)">
            <animate attributeName="opacity" values="1;0.4;1" dur="4.5s" repeatCount="indefinite" />
          </rect>
        </g>

        {/* Patio bench */}
        <g>
          <path d="M46 120 H66" stroke="var(--solar-svg-ink)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M50 120 V132 M62 120 V132" stroke="var(--solar-svg-ink)" strokeWidth="1.4" />
          <rect x="40" y="125" width="6" height="7" fill="var(--solar-svg-accent)" stroke="var(--solar-svg-ink)" strokeWidth="1.2" />
        </g>
      </g>
    </svg>
  )
}

export function CommercialSolarSceneSvg({
  className,
  alt,
  skyY = 0,
  hillsY = 0,
  birdsX = 0,
  cloudsX = 0,
}: {
  className?: string
  alt: string
} & SceneParallaxProps) {
  return (
    <svg
      viewBox="0 10 300 118"
      preserveAspectRatio="xMidYMax meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={alt}
      className={cn("block h-auto w-full overflow-visible", className)}
    >
      <defs>
        <linearGradient id="ssp-comm-panel-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b2f75" />
          <stop offset="52%" stopColor="#1753c8" />
          <stop offset="100%" stopColor="#2b7fff" />
        </linearGradient>
        <linearGradient id="ssp-comm-glint-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff6cc" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff6cc" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#fff6cc" stopOpacity="0" />
        </linearGradient>
        <clipPath id="ssp-comm-panels-clip">
          <path d="M26 68 L38 56 H53 L41 68 Z M51 68 L63 56 H78 L66 68 Z M76 68 L88 56 H103 L91 68 Z M101 68 L113 56 H128 L116 68 Z M126 68 L138 56 H152 L140 68 Z" />
        </clipPath>
      </defs>

      {/* Parallax Layer 1: Sky */}
      <motion.g style={{ y: skyY }}>
        <motion.g style={{ x: cloudsX }}>
          <g opacity="0.9">
            <rect x="28" y="20" width="26" height="5.5" rx="2.75" fill="var(--solar-cloud)" />
            <circle cx="38" cy="20" r="4.8" fill="var(--solar-cloud)" />
            <circle cx="46" cy="21" r="3.6" fill="var(--solar-cloud)" />
          </g>
        </motion.g>
        <motion.g style={{ x: birdsX }}>
          <path d="M188 26 Q190 23.5 192 26 Q194 23.5 196 26" fill="none" stroke="var(--solar-svg-ink)" strokeWidth="0.9" strokeLinecap="round" opacity="0.85" />
          <path d="M200 20 Q201.6 18 203.2 20 Q204.8 18 206.4 20" fill="none" stroke="var(--solar-svg-ink)" strokeWidth="0.75" strokeLinecap="round" opacity="0.75" />
        </motion.g>
      </motion.g>

      {/* Parallax Layer 2: Rolling hill completing cleanly to the floor */}
      <motion.g style={{ y: hillsY }}>
        <path
          d="M0 128 Q54 102 112 112 Q168 122 224 96 Q262 82 296 128 Z"
          fill="var(--solar-hill)"
        />
      </motion.g>

      {/* Grounded Foreground (y = 0) */}
      <g>
        {/* Wind turbine */}
        <g>
          <path d="M266 128 L267.5 60 H269.5 L271 128 Z" fill="var(--solar-hill-mid)" />
          <g transform="translate(268.5 60)">
            <g>
              <path d="M0 0 L-1.4 -20 L0 -22 L1.4 -20 Z" fill="var(--solar-hill-mid)" />
              <path d="M0 0 L17.3 10 L19.2 11.2 L16 11.8 Z" fill="var(--solar-hill-mid)" />
              <path d="M0 0 L-17.3 10 L-19.2 11.2 L-16 11.8 Z" fill="var(--solar-hill-mid)" />
              <circle cx="0" cy="0" r="2.2" fill="var(--solar-svg-accent)" />
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 0 0"
                to="360 0 0"
                dur="28s"
                repeatCount="indefinite"
              />
            </g>
          </g>
        </g>

        {/* Warehouse + Office tower */}
        <g>
          <path
            d="M20 128 V68 H154 V128 Z"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <rect x="20" y="92" width="134" height="6" fill="var(--solar-svg-accent)" stroke="var(--solar-svg-ink)" strokeWidth="1.3" />
          <rect x="30" y="76" width="114" height="11" fill="var(--solar-svg-ink)" opacity="0.9" />
          <path d="M58 76 V87 M87 76 V87 M116 76 V87" stroke="var(--solar-svg-fill)" strokeOpacity="0.45" strokeWidth="1.1" />
          <rect x="32" y="104" width="30" height="24" fill="var(--solar-svg-ink)" opacity="0.9" />
          <rect x="34" y="106" width="26" height="6" fill="var(--solar-hill)" />
          <rect x="72" y="104" width="30" height="24" fill="var(--solar-svg-ink)" opacity="0.9" />
          <rect x="74" y="106" width="26" height="6" fill="var(--solar-hill)" />
          <rect x="112" y="104" width="30" height="24" fill="var(--solar-svg-ink)" opacity="0.9" />
          <rect x="114" y="106" width="26" height="6" fill="var(--solar-hill)" />

          <path
            d="M154 128 V48 H196 V128 Z"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <rect x="154" y="48" width="42" height="6" fill="var(--solar-svg-accent)" stroke="var(--solar-svg-ink)" strokeWidth="1.3" />
          <rect x="162" y="62" width="26" height="44" fill="var(--solar-svg-ink)" opacity="0.9" />
          <path d="M162 76 H188 M162 91 H188" stroke="var(--solar-svg-fill)" strokeOpacity="0.45" strokeWidth="1.1" />
          <rect x="166" y="112" width="18" height="16" fill="var(--solar-hill)" stroke="var(--solar-svg-ink)" strokeWidth="1.25" />
        </g>

        {/* Sapphire Photovoltaic Rooftop Solar Array + Gridlines + Animated Sheen */}
        <g>
          {[26, 51, 76, 101, 126].map((x, idx) => (
            <path
              key={x}
              d={`M${x} 68 L${x + 12} 56 H${x + (idx === 4 ? 26 : 27)} L${x + (idx === 4 ? 14 : 15)} 68 Z`}
              fill="url(#ssp-comm-panel-grad)"
              stroke="#071d4a"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
          ))}
          <path
            d="M32 62 H146 M46 56 L34 68 M71 56 L59 68 M96 56 L84 68 M121 56 L109 68 M145 56 L133 68"
            stroke="var(--solar-panel-grid)"
            strokeOpacity="0.65"
            strokeWidth="0.75"
          />
          <g clipPath="url(#ssp-comm-panels-clip)">
            <rect
              x="22"
              y="55"
              width="28"
              height="14"
              fill="url(#ssp-comm-glint-grad)"
              transform="skewX(-24)"
              className="ssp-panel-shimmer"
            />
          </g>
        </g>

        {/* Freight truck */}
        <g>
          <rect
            x="224"
            y="96"
            width="52"
            height="24"
            rx="1.5"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.7"
          />
          <path d="M225 114 H275" stroke="var(--solar-svg-accent)" strokeWidth="2.4" />
          <path
            d="M210 120 V108 Q210 104 214 102 H224 V120 Z"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M213 105 H222 V112 H211 Z" fill="var(--solar-panel-deep)" />
          <g transform="translate(217 123.5)">
            <circle cx="0" cy="0" r="4.5" fill="var(--solar-svg-ink)" />
            <circle cx="0" cy="0" r="2" fill="var(--solar-svg-fill)" />
          </g>
          <g transform="translate(237 123.5)">
            <circle cx="0" cy="0" r="4.5" fill="var(--solar-svg-ink)" />
            <circle cx="0" cy="0" r="2" fill="var(--solar-svg-fill)" />
          </g>
          <g transform="translate(265 123.5)">
            <circle cx="0" cy="0" r="4.5" fill="var(--solar-svg-ink)" />
            <circle cx="0" cy="0" r="2" fill="var(--solar-svg-fill)" />
          </g>
        </g>

        {/* Beacon */}
        <g>
          <rect x="198" y="114" width="3" height="14" fill="var(--solar-svg-ink)" />
          <circle cx="199.5" cy="112" r="2.2" fill="var(--solar-pulse)">
            <animate attributeName="opacity" values="1;0.35;1" dur="4.5s" repeatCount="indefinite" />
          </circle>
        </g>
      </g>
    </svg>
  )
}
