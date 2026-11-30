"use client";

import { useState } from "react";

const C = {
  bezel: "#1b1d19",
  edge: "#3a3d35",
  screen: "#121311",
  panel: "#1c1e1a",
  line: "#2b2e27",
  paper: "#f2f2eb",
  muted: "#abada3",
  dim: "#6f735f",
  soft: "#b4bd91",
  accent: "#dcfb58",
};

type Segment = [width: number, color: string];

const code: { indent: number; parts: Segment[] }[] = [
  {
    indent: 0,
    parts: [
      [34, C.soft],
      [52, C.paper],
      [24, C.dim],
    ],
  },
  {
    indent: 0,
    parts: [
      [34, C.soft],
      [40, C.paper],
      [70, C.dim],
    ],
  },
  { indent: 0, parts: [] },
  {
    indent: 0,
    parts: [
      [46, C.soft],
      [58, C.accent],
      [18, C.dim],
    ],
  },
  {
    indent: 1,
    parts: [
      [30, C.soft],
      [44, C.paper],
      [36, C.muted],
    ],
  },
  {
    indent: 1,
    parts: [
      [24, C.soft],
      [62, C.accent],
      [30, C.paper],
    ],
  },
  {
    indent: 2,
    parts: [
      [54, C.paper],
      [40, C.muted],
    ],
  },
  {
    indent: 2,
    parts: [
      [38, C.paper],
      [72, C.soft],
    ],
  },
  { indent: 1, parts: [[20, C.dim]] },
  {
    indent: 1,
    parts: [
      [42, C.soft],
      [28, C.paper],
      [56, C.accent],
    ],
  },
  { indent: 0, parts: [[14, C.dim]] },
  { indent: 0, parts: [] },
  {
    indent: 0,
    parts: [
      [58, C.soft],
      [40, C.accent],
      [26, C.paper],
    ],
  },
];

const files = [60, 44, 52, 38, 56, 46, 40];
const bars = [42, 64, 50, 78, 58, 90, 72];

export function TechStack({
  pauseLabel,
  playLabel,
}: {
  pauseLabel: string;
  playLabel: string;
}) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="tech-stack" data-paused={paused}>
      <svg
        className="tech-stack-art"
        viewBox="0 0 600 600"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="ts-glow" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor={C.accent} stopOpacity="0.13" />
            <stop offset="100%" stopColor={C.accent} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ts-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={C.accent} stopOpacity="0.35" />
            <stop offset="100%" stopColor={C.accent} stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="600" height="600" fill="url(#ts-glow)" />

        {/* grid de fundo */}
        <g stroke={C.line} strokeWidth="1" opacity="0.55">
          {Array.from({ length: 11 }, (_, i) => (
            <line
              key={`v${i}`}
              x1={50 + i * 50}
              y1="40"
              x2={50 + i * 50}
              y2="560"
            />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <line
              key={`h${i}`}
              x1="40"
              y1={50 + i * 50}
              x2="560"
              y2={50 + i * 50}
            />
          ))}
        </g>

        {/* ===== Notebook ===== */}
        <g className="ts-float ts-float--laptop">
          <rect
            x="70"
            y="92"
            width="460"
            height="292"
            rx="14"
            fill={C.bezel}
            stroke={C.edge}
          />
          <rect
            x="82"
            y="104"
            width="436"
            height="268"
            rx="4"
            fill={C.screen}
          />
          {/* barra da janela */}
          <rect x="82" y="104" width="436" height="20" rx="4" fill={C.panel} />
          <circle cx="94" cy="114" r="3.2" fill="#ff6b5b" opacity="0.8" />
          <circle cx="105" cy="114" r="3.2" fill="#f5c04a" opacity="0.8" />
          <circle cx="116" cy="114" r="3.2" fill={C.accent} opacity="0.8" />
          <rect x="250" y="109" width="100" height="10" rx="3" fill={C.line} />
          {/* árvore de arquivos */}
          <rect x="82" y="124" width="92" height="248" fill="#161714" />
          {files.map((w, i) => (
            <g key={i}>
              <rect
                x={94 + (i % 3 === 1 ? 8 : 0)}
                y={138 + i * 16}
                width="6"
                height="6"
                rx="1"
                fill={i === 2 ? C.accent : C.dim}
              />
              <rect
                x={104 + (i % 3 === 1 ? 8 : 0)}
                y={139 + i * 16}
                width={w}
                height="4"
                rx="2"
                fill={i === 2 ? C.paper : C.muted}
                opacity={i === 2 ? 1 : 0.45}
              />
            </g>
          ))}
          <rect
            x="82"
            y="168"
            width="92"
            height="16"
            fill={C.accent}
            opacity="0.07"
          />
          {/* abas */}
          <rect x="174" y="124" width="82" height="18" fill={C.screen} />
          <rect x="184" y="131" width="56" height="4" rx="2" fill={C.paper} />
          <rect x="256" y="124" width="82" height="18" fill="#161714" />
          <rect x="266" y="131" width="50" height="4" rx="2" fill={C.dim} />
          <line x1="174" y1="142" x2="518" y2="142" stroke={C.line} />
          {/* código */}
          {code.map((row, i) => {
            const y = 154 + i * 15;
            let x = 210 + row.indent * 16;
            return (
              <g
                key={i}
                className="ts-code"
                style={{ animationDelay: `${i * 0.28}s` }}
              >
                <rect
                  x="184"
                  y={y}
                  width="10"
                  height="4"
                  rx="2"
                  fill={C.dim}
                  opacity="0.5"
                />
                {row.parts.map(([w, color], j) => {
                  const rect = (
                    <rect
                      key={j}
                      x={x}
                      y={y}
                      width={w}
                      height="5"
                      rx="2.5"
                      fill={color}
                    />
                  );
                  x += w + 6;
                  return rect;
                })}
              </g>
            );
          })}
          <rect
            className="ts-cursor"
            x="336"
            y="334"
            width="2"
            height="11"
            fill={C.accent}
          />
          {/* barra de status */}
          <rect x="174" y="358" width="344" height="14" fill="#161714" />
          <circle cx="186" cy="365" r="3" fill={C.accent} />
          <rect
            x="194"
            y="363"
            width="40"
            height="4"
            rx="2"
            fill={C.muted}
            opacity="0.6"
          />
          <rect
            x="456"
            y="363"
            width="50"
            height="4"
            rx="2"
            fill={C.muted}
            opacity="0.4"
          />
          {/* base */}
          <path
            d="M40 384 H560 L548 400 Q546 404 540 404 H60 Q54 404 52 400 Z"
            fill="#262823"
            stroke={C.edge}
          />
          <rect x="262" y="384" width="76" height="6" rx="3" fill="#171815" />
        </g>

        {/* ===== Tablet: dashboard ===== */}
        <g className="ts-float ts-float--tablet">
          <rect
            x="338"
            y="268"
            width="226"
            height="200"
            rx="16"
            fill={C.bezel}
            stroke={C.edge}
          />
          <rect
            x="348"
            y="278"
            width="206"
            height="180"
            rx="8"
            fill={C.screen}
          />
          <text x="360" y="298" className="ts-label">
            DEPLOYS / 7D
          </text>
          <circle
            cx="538"
            cy="295"
            r="4"
            fill={C.accent}
            className="ts-pulse"
          />
          <text x="360" y="326" className="ts-kpi">
            99.9%
          </text>
          <text x="448" y="326" className="ts-label">
            UPTIME
          </text>
          {/* gráfico de linha */}
          <path
            d="M360 382 L388 370 L414 376 L440 352 L466 360 L494 338 L542 344 L542 392 L360 392 Z"
            fill="url(#ts-area)"
          />
          <polyline
            className="ts-line"
            points="360,382 388,370 414,376 440,352 466,360 494,338 542,344"
            fill="none"
            stroke={C.accent}
            strokeWidth="2"
            strokeLinejoin="round"
            pathLength={1}
          />
          {/* barras */}
          {bars.map((h, i) => (
            <rect
              key={i}
              className="ts-bar"
              style={{ animationDelay: `${i * 0.18}s` }}
              x={362 + i * 26}
              y={446 - h * 0.42}
              width="16"
              height={h * 0.42}
              rx="2"
              fill={i === 5 ? C.accent : C.soft}
              opacity={i === 5 ? 1 : 0.35}
            />
          ))}
        </g>

        {/* ===== Celular: app ===== */}
        <g className="ts-float ts-float--phone">
          <rect
            x="36"
            y="250"
            width="128"
            height="250"
            rx="22"
            fill={C.bezel}
            stroke={C.edge}
          />
          <rect
            x="44"
            y="258"
            width="112"
            height="234"
            rx="15"
            fill={C.screen}
          />
          <rect x="82" y="263" width="36" height="9" rx="4.5" fill="#000" />
          <rect x="54" y="284" width="52" height="7" rx="3.5" fill={C.paper} />
          <circle cx="142" cy="287" r="6" fill={C.line} />
          {/* card destaque */}
          <rect x="54" y="300" width="92" height="56" rx="8" fill={C.accent} />
          <rect
            x="62"
            y="310"
            width="40"
            height="5"
            rx="2.5"
            fill="#101110"
            opacity="0.7"
          />
          <rect x="62" y="324" width="58" height="10" rx="3" fill="#101110" />
          <rect
            x="62"
            y="342"
            width="30"
            height="4"
            rx="2"
            fill="#101110"
            opacity="0.5"
          />
          {/* lista */}
          {[0, 1, 2].map((i) => (
            <g
              key={i}
              className="ts-item"
              style={{ animationDelay: `${0.4 + i * 0.25}s` }}
            >
              <rect
                x="54"
                y={366 + i * 30}
                width="92"
                height="24"
                rx="6"
                fill={C.panel}
              />
              <circle
                cx="66"
                cy={378 + i * 30}
                r="6"
                fill={i === 0 ? C.accent : C.dim}
                opacity={i === 0 ? 0.9 : 0.6}
              />
              <rect
                x="77"
                y={373 + i * 30}
                width={44 - i * 6}
                height="4"
                rx="2"
                fill={C.paper}
                opacity="0.85"
              />
              <rect
                x="77"
                y={381 + i * 30}
                width="30"
                height="3"
                rx="1.5"
                fill={C.muted}
                opacity="0.45"
              />
            </g>
          ))}
          <rect x="54" y="460" width="92" height="20" rx="10" fill={C.paper} />
          <rect x="80" y="468" width="40" height="4" rx="2" fill="#101110" />
        </g>

        {/* ===== Terminal ===== */}
        <g className="ts-float ts-float--term">
          <rect
            x="176"
            y="436"
            width="196"
            height="88"
            rx="10"
            fill="#0c0d0b"
            stroke={C.edge}
          />
          <circle cx="190" cy="449" r="2.6" fill={C.dim} />
          <circle cx="199" cy="449" r="2.6" fill={C.dim} />
          <circle cx="208" cy="449" r="2.6" fill={C.dim} />
          <text x="188" y="472" className="ts-term">
            <tspan fill={C.accent}>$</tspan> npm run deploy
          </text>
          <text
            x="188"
            y="490"
            className="ts-term ts-term--step"
            style={{ animationDelay: "0.6s" }}
          >
            <tspan fill={C.soft}>›</tspan> build · test · ship
          </text>
          <text
            x="188"
            y="508"
            className="ts-term ts-term--step"
            style={{ animationDelay: "1.4s" }}
          >
            <tspan fill={C.accent}>{"\u2713"}</tspan> live in 1.2s
          </text>
        </g>

        {/* chips flutuantes */}
        <g className="ts-float ts-float--chip">
          <rect
            x="430"
            y="196"
            width="132"
            height="34"
            rx="17"
            fill={C.panel}
            stroke={C.edge}
          />
          <circle
            cx="450"
            cy="213"
            r="5"
            fill={C.accent}
            className="ts-pulse"
          />
          <text x="462" y="217" className="ts-term">
            API 200 OK
          </text>
        </g>
        <g className="ts-float ts-float--chip2">
          <rect
            x="26"
            y="150"
            width="122"
            height="34"
            rx="17"
            fill={C.panel}
            stroke={C.edge}
          />
          <text x="44" y="171" className="ts-term">
            <tspan fill={C.accent}>{"</>"}</tspan> TS · React
          </text>
        </g>
      </svg>
      <button
        type="button"
        className="ascii-ribbon-control"
        aria-label={paused ? playLabel : pauseLabel}
        title={paused ? playLabel : pauseLabel}
        data-paused={paused}
        onClick={() => setPaused((previous) => !previous)}
      >
        <span aria-hidden="true" />
      </button>
    </div>
  );
}
