"use client"

import { motion, useReducedMotion, type MotionValue } from "motion/react"

import { cn } from "@/lib/utils"

export function AgriculturalSolarSvg({
  className,
  skyY = 0,
  hillsY = 0,
  birdsX = 0,
  cloudsX = 0,
}: {
  className?: string
  skyY?: MotionValue<number> | number
  hillsY?: MotionValue<number> | number
  birdsX?: MotionValue<number> | number
  cloudsX?: MotionValue<number> | number
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <svg
      viewBox="0 -14 300 130"
      preserveAspectRatio="xMidYMax meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Ground-mounted solar panels powering an agricultural tube-well irrigation pump"
      className={cn("block h-auto w-full overflow-visible", className)}
    >
      <defs>
        <linearGradient id="ssp-agri-panel-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b2f75" />
          <stop offset="52%" stopColor="#1753c8" />
          <stop offset="100%" stopColor="#2b7fff" />
        </linearGradient>
        <linearGradient id="ssp-agri-glint-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff6cc" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff6cc" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#fff6cc" stopOpacity="0" />
        </linearGradient>
        <clipPath id="ssp-agri-panels-clip">
          <path d="M24 96 L48 76 H66 L42 96 Z M66 96 L90 76 H108 L84 96 Z M108 96 L132 76 H150 L126 96 Z" />
        </clipPath>
      </defs>

      {/* Parallax Layer 1: Sky */}
      <motion.g style={{ y: skyY }}>
        {/* Scroll-driven drifting cloud */}
        <motion.g style={{ x: cloudsX }}>
          <g opacity="0.9">
            <rect x="22" y="18" width="28" height="6" rx="3" fill="var(--solar-cloud)" />
            <circle cx="32" cy="18" r="5" fill="var(--solar-cloud)" />
            <circle cx="41" cy="19" r="3.8" fill="var(--solar-cloud)" />
          </g>
        </motion.g>

        {/* Minimal clean sun rising from behind the farm hills into view */}
        <g transform="translate(242 22)">
          <motion.circle
            cx="0"
            cy="0"
            r="13.5"
            fill="var(--solar-svg-accent)"
            initial={prefersReducedMotion ? false : { y: 112, scale: 0.92 }}
            whileInView={{ y: 0, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 1.4, ease: [0.16, 1, 0.3, 1] }
            }
          />
        </g>

        {/* Scroll-driven flying birds */}
        <motion.g style={{ x: birdsX }}>
          <path
            d="M112 22 Q114 19.5 116 22 Q118 19.5 120 22"
            fill="none"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M124 16 Q125.6 14 127.2 16 Q128.8 14 130.4 16"
            fill="none"
            stroke="var(--solar-svg-ink)"
            strokeWidth="0.85"
            strokeLinecap="round"
            opacity="0.75"
          />
        </motion.g>
      </motion.g>

      {/* Parallax Layer 2: Rolling fields tapered cleanly to floor */}
      <motion.g style={{ y: hillsY }}>
        <path
          d="M4 116 Q56 92 120 104 Q182 116 238 92 Q272 78 298 116 Z"
          fill="var(--solar-hill)"
        />
      </motion.g>

      {/* Grounded Foreground (y = 0) */}
      <g>
        {/* Ground-mounted solar array (left) */}
        <g>
          <path
            d="M34 116 V96 M58 116 V86 M76 116 V96 M100 116 V86 M118 116 V96 M142 116 V86"
            stroke="var(--solar-svg-ink)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {[29, 53, 71, 95, 113, 137].map((x) => (
            <rect key={x} x={x} y="113" width="10" height="3" fill="var(--solar-svg-ink)" />
          ))}

          {/* Vibrant Sapphire Photovoltaic Panels + Cell Grids + Animated Sheen */}
          {[
            "M24 96 L48 76 H66 L42 96 Z",
            "M66 96 L90 76 H108 L84 96 Z",
            "M108 96 L132 76 H150 L126 96 Z",
          ].map((d) => (
            <path
              key={d}
              d={d}
              fill="url(#ssp-agri-panel-grad)"
              stroke="#071d4a"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
          ))}
          <path
            d="M36 86 H138 M45 76 L33 96 M57 76 L45 96 M87 76 L75 96 M99 76 L87 96 M129 76 L117 96 M141 76 L129 96"
            stroke="var(--solar-panel-grid)"
            strokeOpacity="0.65"
            strokeWidth="0.8"
          />
          <g clipPath="url(#ssp-agri-panels-clip)">
            <rect
              x="20"
              y="74"
              width="28"
              height="24"
              fill="url(#ssp-agri-glint-grad)"
              transform="skewX(-24)"
              className="ssp-panel-shimmer"
            />
          </g>
        </g>

        {/* Animated DC Energy Cable to VFD Cabinet */}
        <path
          d="M142 104 H162"
          stroke="var(--solar-svg-accent)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.35"
        />
        <path
          d="M142 104 H162"
          stroke="var(--solar-pulse)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="3 5"
          className="ssp-energy-flow"
        />

        {/* Solar VFD Pump Controller */}
        <g>
          <rect
            x="162"
            y="86"
            width="18"
            height="30"
            rx="1.5"
            fill="var(--solar-svg-fill)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.8"
          />
          <rect x="166" y="91" width="10" height="5" rx="0.8" fill="var(--solar-panel-deep)" />
          <rect x="167" y="101" width="8" height="6" rx="0.8" fill="var(--solar-pulse)">
            <animate attributeName="opacity" values="1;0.4;1" dur="4.5s" repeatCount="indefinite" />
          </rect>
        </g>

        {/* Tube-well outlet & flowing irrigation water stream */}
        <g>
          <path
            d="M180 108 H196 V94 H210"
            fill="none"
            stroke="var(--solar-svg-ink)"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M211 94 Q224 94 226 114"
            fill="none"
            stroke="var(--solar-panel-bright)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="6 6"
            className="ssp-water-flow"
          />
          <rect
            x="216"
            y="110"
            width="22"
            height="6"
            rx="1.5"
            fill="var(--solar-svg-accent)"
            stroke="var(--solar-svg-ink)"
            strokeWidth="1.25"
          />
        </g>

        {/* Crop rows (right) */}
        <g>
          {[246, 258, 270, 282].map((x, idx) => (
            <g key={x}>
              <path
                d={`M${x} 116 V${96 - (idx % 2) * 4}`}
                stroke="var(--solar-svg-ink)"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <path
                d={`M${x} ${104 - (idx % 2) * 3} Q${x - 5} ${99 - (idx % 2) * 3} ${x - 6} ${96 - (idx % 2) * 3}`}
                fill="none"
                stroke="var(--solar-svg-accent)"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d={`M${x} ${100 - (idx % 2) * 3} Q${x + 5} ${95 - (idx % 2) * 3} ${x + 6} ${92 - (idx % 2) * 3}`}
                fill="none"
                stroke="var(--solar-svg-accent)"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <circle
                cx={x}
                cy={93 - (idx % 2) * 4}
                r="2.4"
                fill="var(--solar-svg-accent)"
                stroke="var(--solar-svg-ink)"
                strokeWidth="1.25"
              />
            </g>
          ))}
        </g>
      </g>
    </svg>
  )
}
