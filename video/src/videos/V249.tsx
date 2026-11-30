// V249: "She came for the stamp. Closed." Short format (17.0 s, 39 words), cinematic C01 style, a park visitor center in winter.
// Product: Parks Passport Pair — State Parks Passport & US National Parks Tracker, $8.99 (live Shopify). End card = cover cutout (as V175).
// Advice (plain, true): in winter many visitor centers keep shorter hours and close early; check the hours before you drive.
// No real park, no official logo, no invented opening times (4:15 is only when Erin arrived).
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { WinterBackdrop, FrostTrail } from "../winter";
import { PlanPage, Room, WindowView } from "../home";
import vo from "../vo/v249.json";

const words = vo.words as unknown as Word[];

const LATE: Sky = { top: "#3e5a86", mid: "#c7a9a6", low: "#f3c99a", sun: [820, 900], sunR: 44, sunCol: "#fff0d2", glow: "#ffb878" };
const DUSK: Sky = { top: "#26345a", mid: "#6e6688", low: "#d99a7a", sun: [880, 1000], sunR: 36, sunCol: "#ffd9b0", glow: "#e88a64" };
const EVE: Sky = { top: "#1a2440", mid: "#3c4a70", low: "#8a7a8e", sun: [800, 900], sunR: 20, sunCol: "#ffe2c0", glow: "#7a6a80" };

const ERIN: Outfit = {
  ...GUIDE,
  skin: "#F0C4A4",
  skinShade: "#D2A483",
  hair: "#c99a4a",
  ponytail: "#c99a4a",
  beard: null,
  cap: "#2F5D6E",
  capShade: "#234755",
  jacket: "#7A3E5C",
  jacketShade: "#5e2e46",
  pants: "#2f343b",
  pantsShade: "#23272c",
  boot: "#5a3e2c",
  sole: "#231d19",
  glove: null,
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.42) 45%, rgba(12,22,28,0.42) 70%, rgba(12,22,28,0) 100%)" }} />
);

const toScreen = (p: HikerProps, q: readonly number[]): [number, number] => {
  const s = p.scale ?? 1;
  return [p.x + q[0] * s, p.y + (q[1] - 182) * s];
};

// Small green passport booklet (screen units, centre x,y).
const Passport: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-40} y={-56} width={80} height={112} rx={8} fill="#2f6b4f" />
    <rect x={-40} y={-56} width={12} height={112} rx={4} fill="#245540" />
    <path d="M-18,10 L0,-20 L10,-4 L18,-14 L30,10 Z" fill="#e8d9b0" />
    <rect x={-20} y={22} width={44} height={6} rx={3} fill="#e8d9b0" />
  </g>
);

// Log-built park visitor center with a snowy roof (screen units, base centre x,y). lit 0..1 = window light, closed = sign on door.
const VisitorCenter: React.FC<{ x: number; y: number; s?: number; lit?: number; closed?: number }> = ({ x, y, s = 1, lit = 0, closed = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-330} y={-300} width={660} height={300} fill="#7a5236" />
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x={-336} y={-296 + i * 37} width={672} height={30} rx={15} fill={i % 2 ? "#865c3e" : "#6e4a30"} />
    ))}
    <path d="M-400,-290 L0,-470 L400,-290 Z" fill="#4a3224" />
    <path d="M-410,-286 L0,-476 L410,-286 L392,-270 L0,-450 L-392,-270 Z" fill="#f3f6f8" />
    <path d="M-300,-330 L0,-460 L300,-330 L300,-310 L0,-440 L-300,-310 Z" fill="#e6ecef" />
    {/* sign board */}
    <rect x={-200} y={-372} width={400} height={64} rx={8} fill="#2f4a3a" />
    <text x={0} y={-326} textAnchor="middle" fontFamily="Barlow Condensed" fontWeight={800} fontSize={42} letterSpacing={2} fill="#f3ead6">
      VISITOR CENTER
    </text>
    {/* windows */}
    {[-230, 150].map((wx) => (
      <g key={wx}>
        <rect x={wx} y={-220} width={110} height={110} rx={6} fill="#1d2430" />
        <rect x={wx} y={-220} width={110} height={110} rx={6} fill="#ffd79a" opacity={lit} />
        <line x1={wx + 55} y1={-220} x2={wx + 55} y2={-110} stroke="#4a3224" strokeWidth={8} />
        <line x1={wx} y1={-165} x2={wx + 110} y2={-165} stroke="#4a3224" strokeWidth={8} />
      </g>
    ))}
    {/* door */}
    <rect x={-70} y={-230} width={140} height={230} fill="#3a2a1e" />
    <circle cx={46} cy={-110} r={7} fill="#c9a24a" />
    {closed > 0 && (
      <g opacity={closed} transform={`translate(0,${-160 + (1 - closed) * -20}) rotate(${-4 + Math.sin(closed * 6) * 2})`}>
        <line x1={-30} y1={-36} x2={0} y2={-64} stroke="#c9ced2" strokeWidth={3} />
        <line x1={30} y1={-36} x2={0} y2={-64} stroke="#c9ced2" strokeWidth={3} />
        <rect x={-56} y={-36} width={112} height={48} rx={6} fill="#f7f2e8" />
        <text x={0} y={-2} textAnchor="middle" fontFamily="Barlow Condensed" fontWeight={800} fontSize={34} fill="#B8453A">
          CLOSED
        </text>
      </g>
    )}
    {/* snow drift at the base */}
    <path d="M-360,0 Q-200,-30 0,-10 Q200,-34 360,0 Z" fill="#f3f6f8" />
  </g>
);

// ============ S1 HOOK MEDIUM: Erin walks from the car toward the visitor center, passport in hand (0 - 3.04) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + t * 12, y: hh.y, zoom: mix(1.04, 1.1, t / 3.04), rot: hh.rot };
  const g = 1520;
  const p: HikerProps = { x: 300 + t * 46, y: g + 30, scale: 2.4, phase: t * 3.2, walk: 0.6, lean: 0.06, poles: false, handOverride: [52, -20] };
  const [hx, hy] = toScreen(p, hikerGeometry(p).arms[0].hand);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={LATE} uid="a" treeY={g - 240} t={t} snow={0.8} />
      <Plane cam={cam} depth={0.8} blur={3}>
        <Svg>
          <VisitorCenter x={820} y={g - 60} s={0.9} lit={0} />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Subject rimX={6} col="rgba(255,226,180,0.85)">
          <Person {...p} outfit={ERIN} expression="happy" noPack />
          <Passport x={hx + 30} y={hy - 50} s={1.0} rot={-10} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24403a" side="right" />
      </Plane>
      <Rays x={LATE.sun[0]} y={LATE.sun[1]} strength={0.26} col="255,226,190" />
      <Particles seed={2491} n={14} col="#ffffff" fall={8} />
      <LowScrim />
      <Grade sunX={820} sunY={900} warm="255,222,186" cool="40,50,90" />
      <Title text={"She came\nfor the stamp.\nClosed."} t={t} t0={0} top={110} size={130} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: her watch says 4:15 PM, low sun (3.04 - 5.1) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.6], [1.12, 1.03], outExpo) + lt * 0.01, rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={LATE} uid="b" treeY={1250} blur={14} t={t} snow={0.8} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(255,226,180,0.85)">
          <Svg>
            {/* sleeve and wrist across the frame */}
            <path d="M-200,1240 L520,940" stroke={ERIN.jacket} strokeWidth={300} strokeLinecap="round" />
            <path d="M-200,1240 L520,940" stroke={ERIN.jacketShade} strokeWidth={60} strokeLinecap="round" opacity={0.4} transform="translate(0,90)" />
            <path d="M560,930 L960,780" stroke={ERIN.skin} strokeWidth={200} strokeLinecap="round" />
            <ellipse cx={1010} cy={760} rx={120} ry={95} fill={ERIN.skin} />
            {/* watch */}
            <rect x={620} y={700} width={90} height={360} rx={30} fill="#2a2e34" transform="rotate(-22 665 880)" />
            <g transform="translate(680,860) rotate(-22)">
              <rect x={-120} y={-130} width={240} height={260} rx={46} fill="#1b1e22" />
              <rect x={-100} y={-110} width={200} height={220} rx={34} fill="#0f1215" />
              <text x={0} y={18} textAnchor="middle" fontFamily="Barlow Condensed" fontWeight={800} fontSize={92} fill="#ffffff">
                4:15
              </text>
              <text x={0} y={70} textAnchor="middle" fontFamily="Barlow Condensed" fontWeight={700} fontSize={40} letterSpacing={3} fill="#ffb878">
                PM
              </text>
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Rays x={LATE.sun[0]} y={LATE.sun[1] - 200} strength={0.3} col="255,226,190" />
      <Particles seed={2492} n={10} col="#fff3d6" fall={4} bokeh />
      <Grade sunX={820} sunY={700} warm="255,222,186" vignette={0.55} />
      <Chip text="Arrived 4:15 PM" t={t} t0={3.9} x={60} y={170} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S3 WIDE: the visitor center is dark, CLOSED on the door, Erin stands in the snow (5.1 - 7.37) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x - lt * 8, y: hh.y, zoom: mix(1.02, 1.08, lt / 2.27), rot: hh.rot };
  const g = 1480;
  const p: HikerProps = { x: 300, y: g + 200, scale: 1.9, walk: 0, lean: 0.02, poles: false, handOverride: [30, 30], breathe: Math.sin(t * 2) * 1.5 };
  const [hx, hy] = toScreen(p, hikerGeometry(p).arms[0].hand);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={DUSK} uid="c" treeY={g - 260} t={t} snow={0.9} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Svg>
          <VisitorCenter x={640} y={g + 30} s={1.05} lit={0} closed={at(t, [5.9, 6.3], [0, 1], outExpo)} />
        </Svg>
        <Subject rimX={-5} col="rgba(255,214,180,0.8)">
          <Person {...p} outfit={ERIN} expression="tired" noPack />
          <Passport x={hx + 20} y={hy - 30} s={0.8} rot={20} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#1e3330" side="left" />
      </Plane>
      <Particles seed={2493} n={16} col="#ffffff" fall={8} />
      <LowScrim />
      <Grade sunX={880} sunY={1000} warm="240,190,170" cool="20,30,70" vignette={0.6} />
      <Chip text="Closed for the day" t={t} t0={6.3} x={60} y={170} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the rule, the night before, a plan page by the lamp, hours checked (7.37 - 12.6) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 5.23), rot: hh.rot };
  return (
    <AbsoluteFill>
      <Plane cam={cam} depth={0.6} blur={8}>
        <WindowView x={520} y={220} w={600} h={640} sky={EVE} uid="d" />
        <Room floorY={2000} win={[520, 220, 600, 640]} lamp={[160, 420]} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1300} width={1480} height={800} fill="#7a573c" />
          <rect x={-200} y={1300} width={1480} height={16} fill="#8e6849" />
        </Svg>
        <Subject rimX={4} col="rgba(255,226,180,0.7)">
          <Svg>
            <g transform="translate(150,570) rotate(-2) scale(1.15)">
              <PlanPage
                title="BEFORE YOU DRIVE"
                x={0}
                y={0}
                w={620}
                rows={[
                  ["Visitor center hours", "Checked"],
                  ["Winter hours", "Shorter"],
                  ["Arrive", "Before it closes"],
                ]}
                t={t}
                t0={9.2}
                gap={0.9}
              />
            </g>
            <Passport x={900} y={1400} s={2.0} rot={14} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2494} n={10} col="#ffe2c8" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={300} sunY={600} warm="255,226,190" cool="30,40,70" vignette={0.55} />
      <Chip text="The rule" t={t} t0={7.45} x={60} y={170} icon="none" big />
      <Chip text="Check hours before you drive" t={t} t0={8.5} x={60} y={300} icon="check" big />
      <Chip text="Many close early" t={t} t0={11.4} x={60} y={430} icon="x" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/parks-passport-pair-cover-cut.png"
      cutoutH={800}
      spec="STATE PARKS PASSPORT + NATIONAL PARKS TRACKER"
      name={
        <>
          Parks Passport
          <br />
          Pair
        </>
      }
      nameSize={100}
      price="$8.99"
      save="Save this before your next park trip"
    />
  );
};

export const V249: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.12} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.04} to={5.18} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.04} />
    </Scene>
    <Scene from={5.1} to={7.45} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.1} />
    </Scene>
    <Scene from={7.37} to={12.7} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={7.37} />
    </Scene>
    <Scene from={12.6} to={17.0} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.04, 1600],
        [3.04, 5.1, 1600],
        [5.1, 7.37, 1600],
        [7.37, 12.6, 1600],
      ]}
    />
  </AbsoluteFill>
);
