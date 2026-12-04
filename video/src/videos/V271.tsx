// V271: "Driver saw her. Not her dog." Short format (15.4 s, 42 words), cinematic C01 style, dark road to the trailhead.
// Product: Night Walk Set — LED Dog Collar + Clip-On LED Dog Light, $25.99 (live Shopify). End card: real Shopify cover, cut out.
// Advice (plain, safe): at night a driver sees your headlamp but can miss a dark dog; give the dog its own light. No brightness numbers.
// Dog, beanie, collar glow and clip light from V217 / V241, headlamp and beam from V251.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Car, Chip, EndCard, freeHand, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { Dog, DogLook } from "../dog";
import { WinterBackdrop } from "../winter";
import vo from "../vo/v271.json";

const words = vo.words as unknown as Word[];

const GLOW = "#ffb25e";
const BAND = "#E8742A";
const BALL = "#e0281e";
const BALLGLOW = "#ff5a3c";
const LAB: DogLook = { coat: "#1f1f23", shade: "#141417", belly: "#2c2c31", ear: "#16161a", collar: BAND, nose: "#0a0a0a" };

const MIA: Outfit = {
  ...GUIDE,
  skin: "#D9A37E",
  skinShade: "#B8835F",
  hair: "#2a1a12",
  ponytail: "#2a1a12",
  beard: null,
  cap: "none",
  capShade: "none",
  jacket: "#3F6E8C",
  jacketShade: "#2f566e",
  pants: "#2f343b",
  pantsShade: "#23272c",
  boot: "#4a3a2c",
  sole: "#1d1916",
  glove: "#2a2a2a",
};
const HAT = "#C2662E";
const HAT2 = "#9B4E20";

const NIGHT: Sky = { top: "#0b1226", mid: "#1c2a48", low: "#3b4a68", sun: [780, 380], sunR: 24, sunCol: "#eef2ff", glow: "#5b6d92" };

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);
const Dark: React.FC<{ k?: number }> = ({ k = 0.4 }) => <AbsoluteFill style={{ background: `rgba(6,12,30,${k})` }} />;

const Beanie: React.FC<{ p: HikerProps }> = ({ p }) => {
  const [hx, hy] = hikerGeometry(p).head;
  return (
    <g transform={hikerTransform(p)}>
      <path d={`M${hx - 27},${hy - 3} Q${hx - 29},${hy - 41} ${hx},${hy - 43} Q${hx + 28},${hy - 41} ${hx + 26},${hy - 7} Z`} fill={HAT} />
      <path d={`M${hx - 27},${hy - 3} Q${hx - 29},${hy - 41} ${hx},${hy - 43} Q${hx - 14},${hy - 30} ${hx - 15},${hy - 5} Z`} fill={HAT2} />
      <rect x={hx - 29} y={hy - 14} width={57} height={12} rx={4} fill={HAT2} />
      <circle cx={hx - 2} cy={hy - 46} r={9} fill={HAT} />
    </g>
  );
};

// Headlamp strap and lamp over the beanie (hiker coords).
const HeadLamp: React.FC<{ p: HikerProps; on: number }> = ({ p, on }) => {
  const [hx, hy] = hikerGeometry(p).head;
  return (
    <g transform={hikerTransform(p)}>
      <path d={`M${hx - 26},${hy - 12} Q${hx},${hy - 6} ${hx + 24},${hy - 14}`} stroke="#1d2024" strokeWidth={6} fill="none" />
      <rect x={hx + 12} y={hy - 24} width={22} height={15} rx={4} fill="#1d2024" />
      <circle cx={hx + 34} cy={hy - 16} r={10} fill="#fff6c8" opacity={0.9 * on} />
    </g>
  );
};
const lampPos = (p: HikerProps): [number, number] => {
  const [hx, hy] = hikerGeometry(p).head;
  const s = p.scale ?? 1;
  return [p.x + (hx + 34) * s, p.y + (hy - 16 - 182) * s];
};

// Soft light cone (screen units).
const Beam: React.FC<{ from: [number, number]; to: [number, number]; w: number; k?: number }> = ({ from, to, w, k = 1 }) => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const L = Math.hypot(dx, dy);
  const nx = -dy / L;
  const ny = dx / L;
  return (
    <g>
      <path d={`M${from[0]},${from[1]} L${to[0] + nx * w},${to[1] + ny * w} L${to[0] - nx * w},${to[1] - ny * w} Z`} fill={`rgba(255,250,225,${0.2 * k})`} />
      <ellipse cx={to[0]} cy={to[1]} rx={w * 1.1} ry={w * 0.45} fill={`rgba(255,250,225,${0.22 * k})`} />
    </g>
  );
};

// Dark asphalt road with a gravel shoulder and a white edge line.
const NightRoad: React.FC<{ y: number }> = ({ y }) => (
  <Svg>
    <rect x={-400} y={y - 60} width={1880} height={1400} fill="#1a1f26" />
    <rect x={-400} y={y - 60} width={1880} height={50} fill="#2a2f35" />
    <path d={`M-400,${y - 10} L1480,${y - 10}`} stroke="#c9ccd0" strokeWidth={6} opacity={0.55} />
    <path d={`M-400,${y + 120} L1480,${y + 120}`} stroke="#d8b23a" strokeWidth={8} strokeDasharray="70 60" opacity={0.45} />
  </Svg>
);

const CollarGlow: React.FC<{ x: number; y: number; s: number; phase?: number; walk?: number; on: number; t: number; uid: string }> = ({ x, y, s, phase = 0, walk = 0, on, t, uid }) => {
  if (on <= 0) return null;
  const bob = Math.abs(Math.sin(phase)) * 4 * walk;
  const pulse = 0.85 + 0.15 * Math.sin(t * 7);
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s})`} opacity={on}>
      <defs>
        <filter id={`cg${uid}`} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation={10} />
        </filter>
      </defs>
      <ellipse cx={84} cy={-124} rx={70 * pulse} ry={52 * pulse} fill={GLOW} opacity={0.45} filter={`url(#cg${uid})`} />
      <path d="M68,-121 Q84,-129 100,-126" stroke={BAND} strokeWidth={14} strokeLinecap="round" fill="none" />
      <path d="M70,-122 Q84,-128 98,-126" stroke="#fff1d6" strokeWidth={4} strokeLinecap="round" fill="none" />
    </g>
  );
};

const ClipLight: React.FC<{ x: number; y: number; s: number; phase?: number; walk?: number; on: number; t: number; uid: string }> = ({ x, y, s, phase = 0, walk = 0, on, t, uid }) => {
  const bob = Math.abs(Math.sin(phase)) * 4 * walk;
  const sway = Math.sin(phase * 0.5) * 8 * walk;
  const pulse = 0.88 + 0.12 * Math.sin(t * 6);
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s})`}>
      <defs>
        <filter id={`bl${uid}`} x="-300%" y="-300%" width="700%" height="700%">
          <feGaussianBlur stdDeviation={12} />
        </filter>
      </defs>
      <g transform={`rotate(${sway},86,-122)`}>
        {on > 0 && <circle cx={86} cy={-96} r={58 * pulse} fill={BALLGLOW} opacity={0.55 * on} filter={`url(#bl${uid})`} />}
        <path d="M80,-124 Q78,-140 86,-142 Q96,-140 93,-126 L90,-112 L82,-112 Z" fill="none" stroke="#151515" strokeWidth={4} />
        <path d="M78,-112 L94,-112 L98,-104 L74,-104 Z" fill="#151515" />
        <circle cx={86} cy={-92} r={15} fill={BALL} />
        <circle cx={86} cy={-92} r={15} fill="#ffd2b8" opacity={0.75 * on} />
        <circle cx={82} cy={-98} r={3.5} fill="#ffffff" opacity={0.7} />
      </g>
    </g>
  );
};

// ============ S1 HOOK WIDE: Mia with her headlamp on the dark road, the black dog barely there, car lights far ahead (0 - 3.66) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.04, 1.1, t / 3.66), rot: hh.rot };
  const g = 1480;
  const ph = t * 3.0;
  const p: HikerProps = { x: 260 + t * 30, y: g + 20, scale: 2.2, phase: ph, walk: 0.55, lean: 0.05, poles: false, handOverride: freeHand(ph, 0.5), breathe: 0 };
  const lp = lampPos(p);
  const dx = 560 + t * 30;
  const car = mix(1240, 1010, t / 3.66);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NIGHT} uid="a" treeY={g - 260} t={t} snow={0} />
      <Dark k={0.45} />
      <Plane cam={cam} depth={1}>
        <NightRoad y={g} />
        <Svg>
          <Beam from={[car - 160, g + 30]} to={[car - 700, g + 110]} w={110} k={0.9} />
          <Beam from={lp} to={[lp[0] + 300, g + 40]} w={90} k={0.9} />
        </Svg>
        <Subject rimX={5} col="rgba(200,215,255,0.55)">
          <Car x={car} y={g + 110} s={1.3} body="#4a4f58" shade="#383c44" flip lights />
          <Person {...p} outfit={MIA} expression="neutral" noPack />
          <Beanie p={p} />
          <HeadLamp p={p} on={1} />
          <Dog x={dx} y={g + 22} s={1.15} phase={t * 5} walk={0.8} look={LAB} mood="happy" tailWag={t * 10} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#070d16" side="left" />
      </Plane>
      <Particles seed={2711} n={12} col="#dfe8ff" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={780} sunY={380} warm="230,215,200" cool="15,25,60" vignette={0.62} />
      <Title text={"Driver saw her.\nNot her dog."} t={t} t0={0} top={110} size={124} />
    </AbsoluteFill>
  );
};

// ============ S2 MEDIUM: the car slows for her, then brakes hard right at the dog (3.66 - 6.12) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const brake = at(t, [5.0, 5.4], [0, 1], outExpo);
  const shake = brake > 0 && brake < 1 ? Math.sin(t * 90) * 8 * (1 - brake) : 0;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + shake, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.03], outExpo) + lt * 0.01, rot: hh.rot };
  const g = 1480;
  const p: HikerProps = { x: 230, y: g + 20, scale: 2.4, walk: 0, lean: -0.03, poles: false, handOverride: [30, 20], breathe: Math.sin(t * 3) * 2 };
  const car = mix(1350, 960, at(t, [3.7, 5.0], [0, 1])) - brake * 40;
  const dx = 500;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NIGHT} uid="b" treeY={g - 260} blur={3} t={t} snow={0} />
      <Dark k={0.42} />
      <Plane cam={cam} depth={1}>
        <NightRoad y={g} />
        <Svg>
          <Beam from={[car - 170, g + 40]} to={[car - 700, g + 100]} w={110} k={0.9} />
        </Svg>
        <Subject rimX={5} col="rgba(200,215,255,0.55)">
          <Person {...p} outfit={MIA} expression={brake > 0.5 ? "tired" : "neutral"} noPack />
          <Beanie p={p} />
          <HeadLamp p={p} on={1} />
          <Dog x={dx} y={g + 22} s={1.3} phase={0} walk={0} look={LAB} mood="alert" tailWag={0} />
          <Car x={car} y={g + 120} s={2.0} body="#4a4f58" shade="#383c44" flip lights />
        </Subject>
      </Plane>
      <Particles seed={2712} n={10} col="#dfe8ff" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={780} sunY={380} warm="235,225,205" cool="15,25,60" vignette={0.6} />
      <Chip text="Slowed for her" t={t} t0={3.75} x={60} y={170} icon="none" big />
      <Chip text="Then braked hard" t={t} t0={5.0} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the black dog in the dark, barely a shape (6.12 - 7.4) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 1.3), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NIGHT} uid="c" treeY={1250} blur={12} t={t} snow={0} />
      <Dark k={0.5} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-6} col="rgba(200,215,255,0.35)">
          <Svg>
            <Dog x={150} y={1560} s={3.6} phase={0} walk={0} look={LAB} mood="alert" tailWag={0} headUp={0.2} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2713} n={10} col="#dfe8ff" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={780} sunY={380} warm="220,215,210" cool="15,25,60" vignette={0.66} />
      <Chip text="Black dog, dark road" t={t} t0={6.2} x={60} y={170} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the rule, the collar and the clip light switch on (7.4 - 10.4) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.07, lt / 3.0), rot: hh.rot };
  const on1 = at(t, [8.6, 8.8], [0, 1], outExpo);
  const on2 = at(t, [9.1, 9.3], [0, 1], outExpo);
  const s = 3.6;
  const x = 150;
  const y = 1560;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NIGHT} uid="d" treeY={1250} blur={12} t={t} snow={0} />
      <Dark k={0.45 - on1 * 0.08} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-6} col="rgba(200,215,255,0.5)">
          <Svg>
            <Dog x={x} y={y} s={s} phase={0} walk={0} look={LAB} mood={on1 > 0.5 ? "happy" : "alert"} tailWag={t * 8} headUp={0.3} />
            <CollarGlow x={x} y={y} s={s} on={on1} t={t} uid="d" />
            <ClipLight x={x} y={y} s={s} on={on2} t={t} uid="d" />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2714} n={12} col="#ffe2b8" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={600} sunY={900} warm="255,220,170" cool="15,25,60" vignette={0.55} />
      <Chip text="The rule" t={t} t0={7.5} x={60} y={170} icon="none" big />
      <Chip text="Your dog's own light" t={t} t0={8.7} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/night-walk-set-cut.png"
      cutoutH={520}
      spec="LED DOG COLLAR + CLIP-ON LED DOG LIGHT"
      name={
        <>
          Night Walk Set
        </>
      }
      nameSize={104}
      price="$25.99"
      save="Save this for your next night walk"
    />
  );
};

export const V271: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.74} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.66} to={6.2} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.66} />
    </Scene>
    <Scene from={6.12} to={7.48} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={6.12} />
    </Scene>
    <Scene from={7.4} to={10.5} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={7.4} />
    </Scene>
    <Scene from={10.4} to={15.4} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.66, 1600],
        [3.66, 6.12, 1600],
        [6.12, 7.4, 1600],
        [7.4, 10.4, 1600],
      ]}
    />
  </AbsoluteFill>
);
