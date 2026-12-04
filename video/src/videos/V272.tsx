// V272: "Collar light died halfway back." Short format (15.1 s, 42 words), cinematic C01 style, winter evening loop at dusk.
// Product: Night Walk Set — LED Dog Collar + Clip-On LED Dog Light, $25.99 (live Shopify). End card: real Shopify cover, cut out.
// Advice (plain, safe): one light on a dog is one flat battery from a dark dog; use two lights and check them before every walk.
// Dog, collar glow, clip light, headlamp and beam reused from V271.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, freeHand, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { Dog, DogLook } from "../dog";
import { WinterBackdrop, FrostTrail } from "../winter";
import vo from "../vo/v272.json";

const words = vo.words as unknown as Word[];

const GLOW = "#ffb25e";
const BAND = "#E8742A";
const BALL = "#e0281e";
const BALLGLOW = "#ff5a3c";
const LAB: DogLook = { coat: "#1f1f23", shade: "#141417", belly: "#2c2c31", ear: "#16161a", collar: BAND, nose: "#0a0a0a" };

const BEN: Outfit = {
  ...GUIDE,
  skin: "#E2B08A",
  skinShade: "#C08E6A",
  hair: "#2a1a12",
  ponytail: null,
  beard: "#3a2a1c",
  cap: "none",
  capShade: "none",
  jacket: "#5B7F3A",
  jacketShade: "#46632c",
  pants: "#2f343b",
  pantsShade: "#23272c",
  boot: "#4a3a2c",
  sole: "#1d1916",
  glove: "#2a2a2a",
};
const HAT = "#2E5E86";
const HAT2 = "#22496a";

const DUSKY: Sky = { top: "#101a36", mid: "#2c3a62", low: "#6a5a78", sun: [800, 520], sunR: 20, sunCol: "#f4ecff", glow: "#7d6d92" };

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


// Dead collar band: no glow, a grey LED strip (dog local units, same frame as CollarGlow).
const DeadCollar: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M68,-121 Q84,-129 100,-126" stroke={BAND} strokeWidth={14} strokeLinecap="round" fill="none" />
    <path d="M70,-122 Q84,-128 98,-126" stroke="#6b6f75" strokeWidth={4} strokeLinecap="round" fill="none" />
  </g>
);

// ============ S1 HOOK MEDIUM-WIDE: Ben and his black dog on the evening loop, the collar light flickers out (0 - 3.3) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 12, y: hh.y, zoom: mix(1.04, 1.11, t / 3.3), rot: hh.rot };
  const g = 1480;
  const ph = t * 3.0;
  const p: HikerProps = { x: 250 + t * 34, y: g + 20, scale: 2.2, phase: ph, walk: 0.55, lean: 0.05, poles: false, handOverride: freeHand(ph, 0.5), breathe: 0 };
  const lp = lampPos(p);
  const dx = 560 + t * 34;
  const flick = t < 2.2 ? 1 : t < 2.8 ? (Math.sin(t * 60) > 0 ? 0.9 : 0.15) * (1 - (t - 2.2) / 0.8) : 0;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={DUSKY} uid="a" treeY={g - 260} t={t} snow={0.2} />
      <Dark k={0.38} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g + 40} snow={0.3} />
        <Svg>
          <Beam from={lp} to={[lp[0] + 320, g + 50]} w={90} k={0.8} />
        </Svg>
        <Subject rimX={5} col="rgba(200,215,255,0.55)">
          <Person {...p} outfit={BEN} expression="neutral" noPack />
          <Beanie p={p} />
          <HeadLamp p={p} on={1} />
          <Dog x={dx} y={g + 22} s={1.15} phase={t * 5} walk={0.8} look={LAB} mood="happy" tailWag={t * 10} />
          <CollarGlow x={dx} y={g + 22} s={1.15} phase={t * 5} walk={0.8} on={flick} t={t} uid="a" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#070d16" side="right" />
      </Plane>
      <Particles seed={2721} n={14} col="#e6ecff" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={520} warm="230,215,210" cool="15,25,60" vignette={0.6} />
      <Title text={"Collar light died\nhalfway back."} t={t} t0={0} top={110} size={120} />
    </AbsoluteFill>
  );
};

// ============ S2 MEDIUM: Ben stops; the dog is only a shape in the dark (3.3 - 5.3) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x - lt * 10, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.04], outExpo) + lt * 0.012, rot: hh.rot };
  const g = 1480;
  const p: HikerProps = { x: 300, y: g + 20, scale: 2.45, walk: 0, lean: -0.04, poles: false, handOverride: [34, 18], breathe: Math.sin(t * 3) * 2 };
  const lp = lampPos(p);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={DUSKY} uid="b" treeY={g - 240} blur={3} t={t} snow={0.2} />
      <Dark k={0.44} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g + 40} snow={0.3} />
        <Svg>
          <Beam from={lp} to={[880, g + 70]} w={70} k={0.6} />
        </Svg>
        <Subject rimX={5} col="rgba(200,215,255,0.5)">
          <Person {...p} outfit={BEN} expression="tired" noPack />
          <Beanie p={p} />
          <HeadLamp p={p} on={1} />
          <Dog x={640} y={g + 30} s={1.35} phase={0} walk={0} look={LAB} mood="alert" tailWag={t * 3} />
          <DeadCollar x={640} y={g + 30} s={1.35} />
        </Subject>
      </Plane>
      <Particles seed={2722} n={10} col="#e6ecff" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={520} warm="230,220,210" cool="15,25,60" vignette={0.62} />
      <Chip text="Collar light dead" t={t} t0={3.45} x={60} y={170} icon="x" big />
      <Chip text="For a week" t={t} t0={4.45} x={60} y={300} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the dead collar on the black dog, never charged (5.3 - 7.0) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.03, 1.1, lt / 1.7), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={DUSKY} uid="c" treeY={1250} blur={12} t={t} snow={0.2} />
      <Dark k={0.48} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-6} col="rgba(200,215,255,0.4)">
          <Svg>
            <Dog x={150} y={1560} s={3.6} phase={0} walk={0} look={LAB} mood="sad" tailWag={0} headUp={0.15} />
            <DeadCollar x={150} y={1560} s={3.6} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2723} n={10} col="#e6ecff" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={520} warm="220,215,210" cool="15,25,60" vignette={0.66} />
      <Chip text="Forgot to charge it" t={t} t0={5.8} x={60} y={170} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the rule, two lights on the dog, both checked (7.0 - 10.6) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.07, lt / 3.6), rot: hh.rot };
  const blink = t > 9.3 && t < 9.7 ? 0.35 : 1; // quick check press
  const on1 = at(t, [7.5, 7.7], [0, 1], outExpo) * blink;
  const on2 = at(t, [7.65, 7.85], [0, 1], outExpo) * blink;
  const s = 3.6;
  const x = 150;
  const y = 1560;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={DUSKY} uid="d" treeY={1250} blur={12} t={t} snow={0.2} />
      <Dark k={0.44 - on1 * 0.08} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-6} col="rgba(200,215,255,0.5)">
          <Svg>
            <Dog x={x} y={y} s={s} phase={0} walk={0} look={LAB} mood={on1 > 0.5 ? "happy" : "alert"} tailWag={t * 8} headUp={0.3} />
            {on1 <= 0 && <DeadCollar x={x} y={y} s={s} />}
            <CollarGlow x={x} y={y} s={s} on={on1} t={t} uid="d" />
            <ClipLight x={x} y={y} s={s} on={on2} t={t} uid="d" />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2724} n={12} col="#ffe2b8" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={600} sunY={900} warm="255,220,170" cool="15,25,60" vignette={0.55} />
      <Chip text="Two lights on the dog" t={t} t0={7.5} x={60} y={170} icon="check" big />
      <Chip text="Check before every walk" t={t} t0={8.8} x={60} y={300} icon="check" big />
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
      name={<>Night Walk Set</>}
      nameSize={104}
      price="$25.99"
      save="Save this for dark evenings"
    />
  );
};

export const V272: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.38} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.3} to={5.38} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.3} />
    </Scene>
    <Scene from={5.3} to={7.08} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.3} />
    </Scene>
    <Scene from={7.0} to={10.7} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={7.0} />
    </Scene>
    <Scene from={10.6} to={15.1} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.3, 1600],
        [3.3, 5.3, 1600],
        [5.3, 7.0, 1600],
        [7.0, 10.6, 1600],
      ]}
    />
  </AbsoluteFill>
);
