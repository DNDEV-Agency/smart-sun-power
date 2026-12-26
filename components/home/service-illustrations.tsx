import { cn } from "@/lib/utils"

// Solar-authentic illustrations with vibrant sapphire-cobalt photovoltaic panels,
// crisp silver-blue cell gridlines, and warm solar-orange accents.
// Hover animations target internal SVG parts via .ssp-service-card:hover rules in globals.css.

export function ServiceIllustration({
  slug,
  className,
}: {
  slug: string
  className?: string
}) {
  const baseClass = cn("size-full", className)

  switch (slug) {
    case "installation":
      return (
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={baseClass}
        >
          <defs>
            <linearGradient id="svc-inst-panel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0b2f75" />
              <stop offset="55%" stopColor="#1753c8" />
              <stop offset="100%" stopColor="#2b7fff" />
            </linearGradient>
          </defs>
          {/* Roofline / Ground */}
          <path
            d="M18 158 H182"
            stroke="var(--illust-ink)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Galvanized mounting frame */}
          <path
            d="M44 158 V124 M94 158 V100 M144 158 V124 M36 130 L102 98 L156 124"
            stroke="var(--illust-ink)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Fixed installed sapphire panel (left) */}
          <path
            d="M32 126 L78 104 L92 114 L46 136 Z"
            fill="url(#svc-inst-panel)"
            stroke="#071d4a"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M55 115 L69 125 M39 131 L85 109"
            stroke="#93c5fd"
            strokeOpacity="0.72"
            strokeWidth="1.9"
          />

          {/* Hoist crane line & suspended sapphire solar panel */}
          <g className="ssp-svc-panel-drop">
            <path
              d="M126 30 V72 M126 72 L106 90 M126 72 L148 90"
              stroke="var(--illust-ink)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="126" cy="30" r="4.5" fill="var(--illust-accent)" stroke="var(--illust-ink)" strokeWidth="2.2" />
            <path
              d="M96 86 L142 66 L158 76 L112 96 Z"
              fill="url(#svc-inst-panel)"
              stroke="#071d4a"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M119 76 L135 86 M109 80.5 L125 90.5 M104 91 L150 71"
              stroke="#93c5fd"
              strokeOpacity="0.78"
              strokeWidth="1.8"
            />
          </g>

          {/* Grounded energy bolt glint */}
          <path
            d="M168 92 L160 107 H168 L164 118 L175 102 H167 Z"
            fill="var(--illust-accent)"
            stroke="var(--illust-ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
            className="ssp-svc-sparkle"
          />

          {/* Protection DB box */}
          <rect
            x="148"
            y="130"
            width="22"
            height="28"
            rx="2.5"
            fill="var(--illust-surface)"
            stroke="var(--illust-ink)"
            strokeWidth="2.6"
          />
          <rect x="153" y="136" width="12" height="5" fill="#0b2f75" />
          <circle cx="159" cy="149" r="3" fill="var(--illust-accent)" />
        </svg>
      )

    case "consultation":
      return (
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={baseClass}
        >
          <defs>
            <linearGradient id="svc-cons-panel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0b2f75" />
              <stop offset="55%" stopColor="#1753c8" />
              <stop offset="100%" stopColor="#2b7fff" />
            </linearGradient>
          </defs>
          {/* Baseline */}
          <path
            d="M20 158 H180"
            stroke="var(--illust-ink)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Minimal clean sun (no rays, no border) */}
          <g transform="translate(148 50)">
            <circle cx="0" cy="0" r="13" fill="var(--illust-accent)" />
          </g>

          {/* Solar sizing blueprint board */}
          <rect
            x="28"
            y="58"
            width="104"
            height="72"
            rx="4"
            fill="var(--illust-surface)"
            stroke="var(--illust-ink)"
            strokeWidth="3"
          />
          {/* Mini sapphire rooftop schematic inside blueprint */}
          <path
            d="M42 94 L62 78 H92 L72 94 Z"
            fill="url(#svc-cons-panel)"
            stroke="#071d4a"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M52 86 H82 M67 78 L57 94"
            stroke="#93c5fd"
            strokeOpacity="0.75"
            strokeWidth="1.6"
          />
          <path d="M42 106 H86 M42 114 H74" stroke="var(--illust-ink)" strokeOpacity="0.7" strokeWidth="2.4" strokeLinecap="round" />

          {/* Rising savings / output bars */}
          <rect
            x="96"
            y="108"
            width="8"
            height="14"
            fill="#1753c8"
            className="ssp-svc-bar-1"
          />
          <rect
            x="108"
            y="98"
            width="8"
            height="24"
            fill="var(--illust-accent)"
            stroke="var(--illust-ink)"
            strokeWidth="1.4"
            className="ssp-svc-bar-2"
          />
          <rect
            x="120"
            y="88"
            width="8"
            height="34"
            fill="#0b2f75"
            className="ssp-svc-bar-3"
          />

          {/* Stand legs */}
          <path
            d="M48 130 L40 158 M112 130 L120 158"
            stroke="var(--illust-ink)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Call / chat bubble */}
          <rect
            x="130"
            y="106"
            width="42"
            height="28"
            rx="14"
            fill="var(--illust-accent)"
            stroke="var(--illust-ink)"
            strokeWidth="2.6"
          />
          <path
            d="M142 133 L138 143 L152 134"
            fill="var(--illust-accent)"
            stroke="var(--illust-ink)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M143 120 H159"
            stroke="#ffffff"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      )

    case "maintenance":
      return (
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={baseClass}
        >
          <defs>
            <linearGradient id="svc-maint-panel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0b2f75" />
              <stop offset="55%" stopColor="#1753c8" />
              <stop offset="100%" stopColor="#2b7fff" />
            </linearGradient>
          </defs>
          {/* Baseline */}
          <path
            d="M20 158 H180"
            stroke="var(--illust-ink)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Panel mounting legs */}
          <path
            d="M52 158 V126 M124 158 V94"
            stroke="var(--illust-ink)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Large tilted sapphire solar panel being cleaned */}
          <path
            d="M32 128 L128 84 L164 106 L68 150 Z"
            fill="url(#svc-maint-panel)"
            stroke="#071d4a"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Panel cell grid */}
          <path
            d="M64 113 L100 135 M96 99 L132 121 M50 139 L146 95"
            stroke="#93c5fd"
            strokeOpacity="0.78"
            strokeWidth="2"
          />

          {/* Telescopic soft wash brush */}
          <g className="ssp-svc-brush">
            <path
              d="M52 46 L78 106"
              stroke="var(--illust-ink)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect
              x="64"
              y="102"
              width="34"
              height="10"
              rx="3"
              transform="rotate(-24 81 107)"
              fill="var(--illust-accent)"
              stroke="var(--illust-ink)"
              strokeWidth="2.4"
            />
            {/* Water droplets */}
            <circle cx="88" cy="122" r="3" fill="#93c5fd" stroke="#0b2f75" strokeWidth="1.5" />
            <circle cx="98" cy="117" r="2.2" fill="#93c5fd" />
          </g>

          {/* Clean-glass sparkle glints */}
          <path
            d="M148 56 L151 64 L159 67 L151 70 L148 78 L145 70 L137 67 L145 64 Z"
            fill="var(--illust-accent)"
            stroke="var(--illust-ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
            className="ssp-svc-sparkle"
          />
          <circle
            cx="124"
            cy="52"
            r="3.5"
            fill="#2b7fff"
            className="ssp-svc-sparkle"
          />
        </svg>
      )

    case "upgrading":
      return (
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={baseClass}
        >
          <defs>
            <linearGradient id="svc-upg-panel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0b2f75" />
              <stop offset="55%" stopColor="#1753c8" />
              <stop offset="100%" stopColor="#2b7fff" />
            </linearGradient>
          </defs>
          {/* Baseline */}
          <path
            d="M20 158 H180"
            stroke="var(--illust-ink)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Existing sapphire solar panel (left) */}
          <path
            d="M38 158 V126 M78 158 V106"
            stroke="var(--illust-ink)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M24 128 L76 102 L94 114 L42 140 Z"
            fill="url(#svc-upg-panel)"
            stroke="#071d4a"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M50 115 L68 127 M33 134 L85 108"
            stroke="#93c5fd"
            strokeOpacity="0.75"
            strokeWidth="2"
          />

          {/* Connector cable to Lithium Battery Bank */}
          <path
            d="M84 144 H104"
            stroke="var(--illust-accent)"
            strokeWidth="3.4"
            strokeLinecap="round"
          />

          {/* LiFePO4 Lithium Battery Cabinet */}
          <rect
            x="104"
            y="72"
            width="58"
            height="86"
            rx="5"
            fill="var(--illust-surface)"
            stroke="var(--illust-ink)"
            strokeWidth="3"
          />
          <rect
            x="118"
            y="64"
            width="30"
            height="8"
            rx="1.5"
            fill="var(--illust-ink)"
          />
          {/* Segmented charge bars */}
          <rect
            x="116"
            y="128"
            width="34"
            height="14"
            rx="2"
            fill="var(--illust-accent)"
            stroke="var(--illust-ink)"
            strokeWidth="2"
            className="ssp-svc-bar-1"
          />
          <rect
            x="116"
            y="108"
            width="34"
            height="14"
            rx="2"
            fill="#1753c8"
            stroke="#071d4a"
            strokeWidth="2"
            className="ssp-svc-bar-2"
          />
          <rect
            x="116"
            y="88"
            width="34"
            height="14"
            rx="2"
            fill="#2b7fff"
            stroke="#071d4a"
            strokeWidth="2"
            className="ssp-svc-bar-3"
          />

          {/* Upward capacity upgrade arrow */}
          <g className="ssp-svc-rise">
            <path
              d="M58 84 V44 M44 58 L58 44 L72 58"
              stroke="var(--illust-ink)"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="58" cy="44" r="4" fill="var(--illust-accent)" />
          </g>
        </svg>
      )

    case "dismantling":
      return (
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={baseClass}
        >
          <defs>
            <linearGradient id="svc-dism-panel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0b2f75" />
              <stop offset="55%" stopColor="#1753c8" />
              <stop offset="100%" stopColor="#2b7fff" />
            </linearGradient>
          </defs>
          {/* Baseline */}
          <path
            d="M18 158 H182"
            stroke="var(--illust-ink)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Padded solar relocation trolley */}
          <g className="ssp-svc-roll">
            <path
              d="M42 74 H58 V142 H148"
              stroke="var(--illust-ink)"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Stacked unmounted sapphire solar panels */}
            <rect
              x="66"
              y="112"
              width="76"
              height="24"
              rx="2"
              fill="url(#svc-dism-panel)"
              stroke="#071d4a"
              strokeWidth="2.8"
            />
            <rect
              x="66"
              y="84"
              width="76"
              height="24"
              rx="2"
              fill="var(--illust-accent)"
              stroke="var(--illust-ink)"
              strokeWidth="2.8"
            />
            <path
              d="M92 84 V108 M116 84 V108"
              stroke="var(--illust-ink)"
              strokeWidth="2"
            />
            <path
              d="M92 112 V136 M116 112 V136 M66 124 H142"
              stroke="#93c5fd"
              strokeOpacity="0.72"
              strokeWidth="1.9"
            />
            {/* Protective crate/strap */}
            <rect x="64" y="64" width="60" height="16" rx="2" fill="var(--illust-surface)" stroke="var(--illust-ink)" strokeWidth="2.6" />
            <path d="M84 64 V80 M104 64 V80" stroke="var(--illust-ink)" strokeWidth="2" />

            {/* Wheels */}
            <circle cx="72" cy="150" r="8" fill="var(--illust-ink)" />
            <circle cx="72" cy="150" r="3" fill="var(--illust-surface)" />
            <circle cx="136" cy="150" r="8" fill="var(--illust-ink)" />
            <circle cx="136" cy="150" r="3" fill="var(--illust-surface)" />
          </g>

          {/* Direction chevron */}
          <path
            d="M158 96 L170 106 L158 116"
            stroke="var(--illust-accent)"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ssp-svc-roll"
          />
        </svg>
      )

    case "residential-solar-solutions":
      return (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={baseClass}
        >
          <path d="M10 54 H54" stroke="var(--illust-ink)" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M16 54 V32 L32 22 L48 32 V54 Z" fill="var(--illust-surface)" stroke="var(--illust-ink)" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M18 28 L30 20 L38 24 L26 32 Z" fill="var(--illust-accent)" stroke="var(--illust-ink)" strokeWidth="2" strokeLinejoin="round" />
          <rect x="27" y="40" width="10" height="14" fill="var(--illust-accent)" stroke="var(--illust-ink)" strokeWidth="2" />
          <circle cx="48" cy="14" r="6" fill="var(--illust-accent)" />
        </svg>
      )

    case "commercial-solar-solutions":
      return (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={baseClass}
        >
          <path d="M8 54 H56" stroke="var(--illust-ink)" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="12" y="26" width="28" height="28" fill="var(--illust-surface)" stroke="var(--illust-ink)" strokeWidth="2.6" />
          <rect x="40" y="18" width="14" height="36" fill="var(--illust-accent)" stroke="var(--illust-ink)" strokeWidth="2.6" />
          <path d="M14 26 L20 20 H34 L28 26 Z" fill="var(--illust-accent)" stroke="var(--illust-ink)" strokeWidth="1.8" strokeLinejoin="round" />
          <rect x="18" y="34" width="16" height="6" fill="var(--illust-ink)" />
          <rect x="18" y="44" width="7" height="10" fill="var(--illust-ink)" />
          <rect x="28" y="44" width="7" height="10" fill="var(--illust-ink)" />
        </svg>
      )

    case "agricultural-solar-solutions":
      return (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={baseClass}
        >
          <path d="M8 54 H56" stroke="var(--illust-ink)" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M18 54 V40 M34 54 V34" stroke="var(--illust-ink)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M10 40 L28 28 H40 L22 40 Z" fill="var(--illust-accent)" stroke="var(--illust-ink)" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M44 54 V34 Q44 26 52 24" stroke="var(--illust-ink)" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M44 42 Q39 38 38 35 M44 38 Q49 34 52 33" stroke="var(--illust-accent)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="48" cy="14" r="6" fill="var(--illust-accent)" />
        </svg>
      )

    default:
      return null
  }
}

export function NavServiceIcon({
  slug,
  className,
}: {
  slug: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-none border border-[var(--solar-ink)] bg-[var(--solar-canvas)] p-1.5",
        className
      )}
    >
      <ServiceIllustration slug={slug} className="size-full" />
    </div>
  )
}
