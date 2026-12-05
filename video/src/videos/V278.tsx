// V278: "No gas for 230 kilometres." Short format (17.0 s, 39 words), cinematic C01 style, Icefields Parkway in winter.
// Product: Banff & Jasper — Trip Planning Guide (Canadian Rockies), $9.99 (live Shopify). End card = the store cover (boxed photo, as V119/V186).
// Facts (Parks Canada / Alberta 511): Lake Louise to Jasper on the Icefields Parkway is about 230 km; in winter there are no open
// services (no fuel) along the way; winter tires are required on the parkway in the winter season; check road conditions first.
// Signs are generic distance signs, no official logos. Gauge and pump reused from V123.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Car, Chip, EndCard, HEAD, Pine, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Ridge, Sky, SkyPlane, Svg } from "../cine";
import { Subject } from "../fall";
import { SNOW, SNOW2, WinterBackdrop } from "../winter";
import vo from "../vo/v278.json";

const words = vo.words as unknown as Word[];

const ROCKIES: Sky = { top: "#33608f", mid: "#a4bfd6", low: "#edf0ee", sun: [800, 560], sunR: 46, sunCol: "#fffdf2", glow: "#f1efe2" };
const GOLD: Sky = { top: "#4f6f93", mid: "#e8b98a", low: "#ffe0ae", sun: [760, 640], sunR: 60, sunCol: "#fff6dc", glow: "#ffc77a" };
const RED = "#d9443a";
const GREEN = "#3e7d4f";
const BODY = "#2F5D7C";
const BODY2 = "#244a63";

const LIAM: Outfit = {
  ...GUIDE,
  skin: "#E8B892",
  skinShade: "#C99872",
  hair: "#3a2618",
  ponytail: null,
  beard: "#3a2618",
  cap: "#B8452E",
  capShade: "#943624",
  jacket: "#2E4A3A",
  jacketShade: "#22382c",
  pants: "#3a3f47",
  pantsShade: "#2a2e34",
  boot: "#5a3e2a",
  sole: "#231d19",
  pack: "#2F5D7C",
  packShade: "#244a63",
  glove: "#2a2a2a",
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.52) 42%, rgba(12,22,28,0.52) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Round fuel gauge, k = 0 empty .. 1 full.
const Gauge: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) => {
  const a = (-150 + 120 * k) * (Math.PI / 180);
  const low = k < 0.3;
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r + 24} fill="#14171b" />
      <circle r={r} fill="#1f2328" stroke="#3a4048" strokeWidth={6} />
      {Array.from({ length: 5 }, (_, i) => {
        const b = (-150 + 30 * i) * (Math.PI / 180);
        return <line key={i} x1={Math.cos(b) * r * 0.78} y1={Math.sin(b) * r * 0.78} x2={Math.cos(b) * r * 0.94} y2={Math.sin(b) * r * 0.94} stroke={i === 0 ? RED : "#e9eef2"} strokeWidth={10} strokeLinecap="round" />;
      })}
      <text x={Math.cos((-150 * Math.PI) / 180) * r * 0.58} y={Math.sin((-150 * Math.PI) / 180) * r * 0.58 + 16} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={r * 0.22} fill={RED}>
        E
      </text>
      <text x={Math.cos((-30 * Math.PI) / 180) * r * 0.58} y={Math.sin((-30 * Math.PI) / 180) * r * 0.58 + 16} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={r * 0.22} fill="#e9eef2">
        F
      </text>
      <text x={0} y={r * 0.5} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={r * 0.2} fill={low ? "#ffb04a" : "#9fd0a8"} letterSpacing={3}>
        FUEL
      </text>
      <line x1={0} y1={0} x2={Math.cos(a) * r * 0.82} y2={Math.sin(a) * r * 0.82} stroke="#ff7a3a" strokeWidth={12} strokeLinecap="round" />
      <circle r={22} fill="#3a4048" />
    </g>
  );
};

// Generic fuel pump (no brand), snow on top.
const Pump: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-80} y={-360} width={160} height={360} rx={16} fill="#e9e6dc" />
    <rect x={-80} y={-360} width={160} height={60} rx={16} fill={GREEN} />
    <path d="M-84,-356 Q0,-384 84,-356 L80,-346 L-80,-346 Z" fill={SNOW} />
    <text x={0} y={-318} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={40} fill="#fff" letterSpacing={4}>
      FUEL
    </text>
    <rect x={-56} y={-270} width={112} height={70} rx={8} fill="#1f2328" />
    <rect x={-100} y={-6} width={200} height={20} rx={6} fill="#9a9a94" />
  </g>
);

// Snowy winter road seen from the side (screen coords).
const WinterRoad: React.FC<{ y: number }> = ({ y }) => (
  <Svg>
    <rect x={-400} y={y - 40} width={1880} height={1400} fill={SNOW} />
    <rect x={-400} y={y + 60} width={1880} height={170} fill="#646a70" />
    <rect x={-400} y={y + 60} width={1880} height={14} fill={SNOW2} />
    {Array.from({ length: 10 }, (_, i) => (
      <rect key={i} x={-300 + i * 200} y={y + 140} width={100} height={10} fill="#e9d36a" opacity={0.8} />
    ))}
    <rect x={-400} y={y + 226} width={1880} height={30} fill={SNOW2} />
  </Svg>
);

// Generic green distance sign.
const DistSign: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-330} width={18} height={330} fill="#7d8389" />
    <rect x={132} y={-330} width={18} height={330} fill="#7d8389" />
    <rect x={-210} y={-470} width={420} height={170} rx={14} fill="#1f6b45" />
    <rect x={-198} y={-458} width={396} height={146} rx={10} fill="none" stroke="#ffffff" strokeWidth={4} />
    <text x={-170} y={-366} fontFamily={HEAD} fontWeight={800} fontSize={70} fill="#fff" letterSpacing={2}>
      JASPER
    </text>
    <text x={176} y={-366} textAnchor="end" fontFamily={HEAD} fontWeight={800} fontSize={70} fill="#fff">
      230
    </text>
    <text x={176} y={-326} textAnchor="end" fontFamily={HEAD} fontWeight={700} fontSize={30} fill="#fff" letterSpacing={2}>
      KM
    </text>
    <path d="M-214,-474 Q0,-496 214,-474 L210,-464 L-210,-464 Z" fill={SNOW} />
  </g>
);

// ============ S1 HOOK CLOSE-UP: quarter tank on the dash, white peaks through the windshield (0 - 3.43) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.04, 1.12, t / 3.43), rot: hh.rot };
  const blink = Math.sin(t * 8) > 0 ? 1 : 0.35;
  return (
    <AbsoluteFill>
      <Plane cam={cam} depth={0.1} blur={8}>
        <SkyPlane sky={ROCKIES} uid="a" />
        <Ridge seed={91} base={1000} amp={600} scale={170} col="#b9c7d3" lit="#ffffff" peak={220} />
        <Svg>
          <rect x={-400} y={980} width={1880} height={600} fill="#e6ecef" />
          {Array.from({ length: 14 }, (_, i) => (
            <Pine key={i} x={-300 + i * 120} y={1000 + (i % 2) * 10} h={200 + (i % 3) * 50} c="#2f4a44" c2="#24403a" />
          ))}
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1}>
        <Subject rimX={-5} col="rgba(255,236,200,0.6)">
          <Svg>
            <path d="M-200,1100 Q540,1000 1280,1100 L1280,2400 L-200,2400 Z" fill="#2a2e34" />
            <path d="M-200,1100 Q540,1000 1280,1100" stroke="#3a4048" strokeWidth={20} fill="none" />
            <rect x={170} y={1060} width={740} height={480} rx={80} fill="#181b1f" />
            <Gauge x={540} y={1310} r={210} k={0.25} />
            <g opacity={blink} transform="translate(800,1150)">
              <rect x={-30} y={-40} width={50} height={70} rx={8} fill="#ffb04a" />
              <rect x={20} y={-26} width={22} height={12} fill="#ffb04a" />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2781} n={12} col="#ffffff" fall={5} />
      <Grade sunX={800} sunY={560} warm="248,242,232" cool="40,60,90" vignette={0.6} />
      <Title text={"No gas for\n230 kilometres."} t={t} t0={0} top={110} size={124} />
      <Chip text="Lake Louise to Jasper" t={t} t0={1.6} x={60} y={470} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S2 WIDE: the car on the empty winter parkway, Jasper 230 km (3.43 - 8.73) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + lt * 14, y: hh.y, zoom: mix(1.0, 1.08, lt / 5.3), rot: hh.rot };
  const g = 1360;
  const car = at(t, [3.5, 8.7], [0, 1]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={ROCKIES} uid="b" treeY={g - 60} t={t} snow={1} />
      <Rays x={ROCKIES.sun[0]} y={ROCKIES.sun[1]} strength={0.24} col="255,246,226" />
      <Plane cam={cam} depth={1}>
        <WinterRoad y={g} />
        <Subject rimX={5} col="rgba(255,246,225,0.8)">
          <Svg>
            <DistSign x={820} y={g + 50} s={1.1} />
            <Car x={mix(-120, 760, car)} y={g + 200} s={1.7} body={BODY} shade={BODY2} lights />
          </Svg>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="left" />
      </Plane>
      <Particles seed={2782} n={16} col="#ffffff" fall={6} />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="246,242,236" cool="40,60,90" />
      <Chip text="Winter on the parkway" t={t} t0={3.6} x={60} y={170} icon="none" big />
      <Readout label="OPEN GAS STATIONS" value="NONE ON THE WAY" ok={false} t={t} t0={5.4} x={60} y={300} />
    </AbsoluteFill>
  );
};

// ============ S3 MEDIUM: the rule, Liam fills up before he leaves (8.73 - 10.7) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x - lt * 10, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.04], outExpo) + lt * 0.01, rot: hh.rot };
  const g = 1500;
  const p: HikerProps = { x: 330, y: g + 30, scale: 2.3, walk: 0, lean: 0.05, poles: false, handOverride: [96, -20], breathe: Math.sin(t * 2.4) * 1.5 };
  const hx = p.x + 96 * 2.3;
  const hy = p.y + (-20 - 182) * 2.3;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={ROCKIES} uid="c" treeY={g - 260} t={t} snow={1} />
      <Plane cam={cam} depth={0.5} blur={1.4}>
        <Svg>
          <rect x={-200} y={g - 720} width={1500} height={60} fill="#e9e6dc" />
          <rect x={-200} y={g - 670} width={1500} height={16} fill={GREEN} />
          <path d={`M-210,${g - 724} Q540,${g - 760} 1310,${g - 724} L1300,${g - 712} L-200,${g - 712} Z`} fill={SNOW} />
          {[40, 1000].map((x) => (
            <rect key={x} x={x} y={g - 660} width={30} height={620} fill="#c8c4b8" />
          ))}
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-400} y={g - 20} width={1880} height={1400} fill="#8f9396" />
          <ellipse cx={100} cy={g + 140} rx={260} ry={30} fill={SNOW} opacity={0.9} />
          <ellipse cx={1000} cy={g + 220} rx={300} ry={34} fill={SNOW} opacity={0.9} />
          <Pump x={120} y={g + 60} s={1.35} />
          <Car x={820} y={g + 110} s={2.3} body={BODY} shade={BODY2} flip />
        </Svg>
        <Subject rimX={5} col="rgba(255,246,225,0.85)">
          <Svg>
            <path d={`M${120 + 108},${g - 230} Q${hx - 60},${g - 120} ${hx},${hy}`} stroke="#22262a" strokeWidth={12} fill="none" />
          </Svg>
          <Person {...p} outfit={LIAM} expression="neutral" noPack />
          <Svg>
            <g transform={`translate(${hx},${hy}) rotate(10)`}>
              <rect x={-14} y={-20} width={70} height={34} rx={8} fill="#2a2e34" />
              <rect x={50} y={-10} width={60} height={14} rx={6} fill="#9aa3a6" />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="right" />
      </Plane>
      <Particles seed={2783} n={14} col="#ffffff" fall={5} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="248,242,232" cool="40,60,90" />
      <Chip text="The rule" t={t} t0={8.85} x={60} y={170} icon="none" big />
      <Readout label="BEFORE YOU LEAVE" value="FILL THE TANK" ok={true} t={t} t0={9.3} x={60} y={300} />
    </AbsoluteFill>
  );
};

// Winter tire close-up: deep tread blocks and the mountain-snowflake symbol on the sidewall.
const Tire: React.FC<{ x: number; y: number; r: number; spin: number }> = ({ x, y, r, spin }) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r} fill="#1b1d1f" />
    <g transform={`rotate(${spin})`}>
      {Array.from({ length: 28 }, (_, i) => (
        <rect key={i} x={-26} y={-r - 2} width={52} height={60} rx={6} fill="#26292c" transform={`rotate(${(i * 360) / 28})`} />
      ))}
      {Array.from({ length: 28 }, (_, i) => (
        <rect key={`s${i}`} x={-3} y={-r + 4} width={6} height={44} fill="#0f1011" transform={`rotate(${(i * 360) / 28 + 6})`} />
      ))}
    </g>
    <circle r={r - 62} fill="#222527" />
    <circle r={r * 0.5} fill="#aeb6bb" />
    <circle r={r * 0.44} fill="#8f989d" />
    {Array.from({ length: 5 }, (_, i) => (
      <rect key={`k${i}`} x={-16} y={-r * 0.42} width={32} height={r * 0.34} rx={10} fill="#c9d0d4" transform={`rotate(${spin + i * 72})`} />
    ))}
    <circle r={r * 0.1} fill="#5d666b" />
    {/* three-peak mountain + snowflake, moulded in the sidewall */}
    <g transform={`translate(0,${-r * 0.74})`} stroke="#5a6064" strokeWidth={6} fill="none" strokeLinejoin="round">
      <path d="M-70,30 L-34,-24 L-14,4 L10,-36 L70,30 Z" />
      <g transform="translate(14,4)">
        <line x1={-12} y1={0} x2={12} y2={0} />
        <line x1={-6} y1={-10} x2={6} y2={10} />
        <line x1={6} y1={-10} x2={-6} y2={10} />
      </g>
    </g>
  </g>
);

// ============ S4 CLOSE-UP: winter tires, then the phone road report before the drive (10.7 - 12.7) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y - 30, zoom: mix(1.0, 1.06, lt / 2.0), rot: hh.rot };
  const ph = at(t, [11.5, 11.9], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={GOLD} uid="d" treeY={1100} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1380} width={1480} height={900} fill={SNOW} />
          <path d="M-200,1380 Q540,1350 1280,1384 L1280,1420 L-200,1420 Z" fill={SNOW2} />
        </Svg>
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <Svg>
            <path d="M-200,700 L1280,700 L1280,820 Q1020,760 920,860 Q830,560 520,560 Q210,560 130,860 Q60,760 -200,820 Z" fill={BODY} />
            <path d="M-200,820 Q60,760 130,860 L130,900 L-200,900 Z M920,860 Q1020,760 1280,820 L1280,900 L920,900 Z" fill={BODY2} />
            <Tire x={520} y={1000} r={400} spin={lt * 6} />
            <path d="M120,1400 Q520,1440 920,1400" stroke={SNOW} strokeWidth={30} strokeLinecap="round" fill="none" />
            {ph > 0 && (
              <g transform={`translate(${mix(1200, 860, ph)},560) rotate(-8)`} opacity={ph}>
                <rect x={-110} y={-200} width={220} height={400} rx={28} fill="#1d2126" />
                <rect x={-96} y={-182} width={192} height={364} rx={18} fill="#eef2f4" />
                <rect x={-96} y={-182} width={192} height={70} rx={18} fill="#2F5D7C" />
                <text x={0} y={-136} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={30} fill="#fff" letterSpacing={2}>
                  ROAD REPORT
                </text>
                {[0, 1, 2].map((i) => (
                  <g key={i}>
                    <circle cx={-64} cy={-62 + i * 80} r={16} fill={i === 1 ? "#e2b93b" : "#3e7d4f"} />
                    <rect x={-36} y={-72 + i * 80} width={110} height={18} rx={9} fill="#b9c2c8" />
                  </g>
                ))}
              </g>
            )}
          </Svg>
        </Subject>
      </Plane>
      <Rays x={GOLD.sun[0]} y={GOLD.sun[1]} strength={0.3} col="255,226,180" />
      <Particles seed={2784} n={12} col="#fff3d6" fall={4} />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.55} />
      <Chip text="Winter tires" t={t} t0={10.8} x={60} y={170} icon="check" big />
      <Chip text="Check the roads first" t={t} t0={11.7} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/banff-jasper-trip-planning-guide.jpg"
      photoH={800}
      spec="30 PAGES · 12 DAY HIKES · MI + KM"
      name={
        <>
          Banff & Jasper
          <br />
          Trip Guide
        </>
      }
      nameSize={100}
      price="$9.99"
      save="Save this for the Rockies"
    />
  );
};

export const V278: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.51} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.43} to={8.81} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.43} />
    </Scene>
    <Scene from={8.73} to={10.78} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={8.73} />
    </Scene>
    <Scene from={10.7} to={12.8} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={10.7} />
    </Scene>
    <Scene from={12.7} to={17.0} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.43, 1600],
        [3.43, 8.73, 1600],
        [8.73, 12.7, 1600],
      ]}
    />
  </AbsoluteFill>
);
