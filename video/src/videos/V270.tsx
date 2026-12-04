// V270: "Short coat. Shivering dog." Short format (15.6 s, 39 words), cinematic C01 style, snowy winter forest trail.
// Product: Hiking With Your Dog — Trail Guide & Checklists (Printable), $5.99 (live Shopify, 20 pages). End card = real cover (boxed photo card, like V250).
// Advice (plain, conservative, no numbers): small and short-coated dogs may need a dog coat in the cold; if a dog shivers or keeps
// lifting its paws off the snow, turn around and head back. No medical claims. Dog, leash and snow trail from V250 / V217.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject } from "../fall";
import { Dog, dogCollar, DogLook } from "../dog";
import { STORM, WGOLD, WINTER, FrostTrail, WinterBackdrop } from "../winter";
import vo from "../vo/v270.json";

const words = vo.words as unknown as Word[];

const LEASH = "#2F7F86";
const COAT = "#B8453A";
const COAT2 = "#8f342b";
// Small short-haired dog (fawn and white).
const PIXIE: DogLook = { coat: "#c9a27a", shade: "#a8845e", belly: "#efe2cf", ear: "#9a7552", collar: "#2F7F86", nose: "#1d140e" };

const JAKE: Outfit = {
  ...GUIDE,
  skin: "#E2AE88",
  skinShade: "#C28F6A",
  hair: "#4a2e1c",
  ponytail: null,
  beard: "#4a2e1c",
  cap: "#3d4a5a",
  capShade: "#2e3946",
  jacket: "#4F7A3A",
  jacketShade: "#3d602d",
  pants: "#3a3f46",
  pantsShade: "#2b2f35",
  boot: "#5a3e2c",
  sole: "#231d19",
  glove: "#2a2a2a",
};

const toScreen = (p: HikerProps, q: readonly number[]): [number, number] => {
  const s = p.scale ?? 1;
  return [p.x + q[0] * s, p.y + (q[1] - 182) * s];
};
const handOf = (p: HikerProps, flip = false): [number, number] => {
  const h = toScreen(p, hikerGeometry(p).arms[1].hand);
  return flip ? [2 * p.x - h[0], h[1]] : h;
};

const Leash: React.FC<{ a: [number, number]; b: [number, number]; w?: number; sag?: number }> = ({ a, b, w = 6, sag = 60 }) => (
  <path d={`M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${Math.max(a[1], b[1]) + sag} ${b[0]},${b[1]}`} stroke={LEASH} strokeWidth={w} fill="none" strokeLinecap="round" />
);

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Fleece dog coat over the Dog's back (same local coords as dog.tsx). k 0..1 slides it on from above.
const DogCoat: React.FC<{ x: number; y: number; s: number; k: number; phase?: number; walk?: number; flip?: boolean }> = ({ x, y, s, k, phase = 0, walk = 0, flip = false }) => {
  if (k <= 0) return null;
  const bob = Math.abs(Math.sin(phase)) * 4 * walk;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${flip ? -s : s},${s}) translate(0,${(1 - k) * -120})`} opacity={Math.min(1, k * 2)}>
      <path d="M-74,-112 Q-60,-140 0,-138 Q50,-138 70,-128 L80,-112 Q84,-92 70,-80 L-60,-80 Q-80,-88 -74,-112 Z" fill={COAT} />
      <path d="M-74,-112 Q-60,-140 0,-138 Q-30,-122 -40,-82 L-60,-80 Q-80,-88 -74,-112 Z" fill={COAT2} />
      <path d="M62,-128 Q76,-118 72,-84" stroke="#f1e6d6" strokeWidth={8} fill="none" strokeLinecap="round" />
      {[-40, -10, 20, 50].map((xx) => (
        <path key={xx} d={`M${xx},-134 L${xx - 4},-84`} stroke={COAT2} strokeWidth={4} opacity={0.6} />
      ))}
      <rect x={-6} y={-92} width={40} height={10} rx={4} fill="#2a2a2a" opacity={0.75} />
    </g>
  );
};

// Little shiver lines either side of the dog (screen units).
const ShiverMarks: React.FC<{ x: number; y: number; s: number; t: number; k: number }> = ({ x, y, s, t, k }) => {
  if (k <= 0) return null;
  const q = 0.6 + 0.4 * Math.sin(t * 20);
  return (
    <g opacity={k * q} stroke="#ffffff" strokeWidth={5 * s} strokeLinecap="round" fill="none">
      <path d={`M${x - 120 * s},${y - 150 * s} q-14,${14 * s} 0,${28 * s} q14,${14 * s} 0,${28 * s}`} />
      <path d={`M${x - 150 * s},${y - 120 * s} q-14,${14 * s} 0,${28 * s}`} />
      <path d={`M${x + 210 * s},${y - 210 * s} q14,${14 * s} 0,${28 * s} q-14,${14 * s} 0,${28 * s}`} />
    </g>
  );
};

// ============ S1 HOOK WIDE: Jake and his small dog on the snowy trail, the dog slows and shivers (0 - 2.6) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.04, 1.1, t / 2.6), rot: hh.rot };
  const g = 1500;
  const slow = at(t, [0.9, 1.8], [1, 0.2]);
  const p: HikerProps = { x: 300 + t * 26 * slow, y: g + 20, scale: 2.3, phase: t * 3.0, walk: 0.55 * slow, lean: 0.06, poles: false, handOverride: [40, 22], breathe: Math.sin(t * 2.4) * 1.5 };
  const shiv = at(t, [1.2, 1.6], [0, 1]);
  const dx = 640 + t * 30 * slow + shiv * Math.sin(t * 60) * 3;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="a" treeY={g - 220} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <Person {...p} outfit={JAKE} expression={t > 1.5 ? "tired" : "neutral"} noPack />
          <Dog x={dx} y={g + 26} s={1.0} look={PIXIE} phase={t * 6} walk={0.8 * slow} mood={t > 1.3 ? "sad" : "happy"} tailWag={t * 10 * slow} />
          <Leash a={handOf(p)} b={dogCollar(dx, g + 26, 1.0)} />
          <ShiverMarks x={dx} y={g + 26} s={1.0} t={t} k={shiv} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="right" />
      </Plane>
      <Particles seed={2701} n={20} col="#ffffff" fall={12} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="236,236,232" cool="30,45,80" vignette={0.5} />
      <Title text={"Short coat.\nShivering\ndog."} t={t} t0={0} top={110} size={132} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: the dog trembling, lifting his paws off the snow (2.6 - 5.1) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 2.5], [1.02, 1.1]), rot: hh.rot };
  const s = 3.4;
  const x = 160;
  const y = 1540;
  const tremble = Math.sin(t * 55) * 4;
  // paw lifting rhythm (front then back) after "lifting his paws"
  const lift = at(t, [3.9, 4.2], [0, 1]) * Math.max(0, Math.sin(t * 7));
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="b" treeY={1250} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-300} y={y - 30} width={1700} height={900} fill="#f3f6f8" />
          <path d={`M-300,${y - 30} Q540,${y - 70} 1400,${y - 30}`} fill="#dbe3e8" />
        </Svg>
        <Subject rimX={-6} col="rgba(240,244,250,0.8)">
          <Svg>
            <g transform={`translate(${tremble},${-lift * 26})`}>
              <Dog x={x} y={y} s={s} phase={t * 7} walk={lift * 0.5} look={PIXIE} mood="sad" tailWag={0} headUp={0.1} />
            </g>
            <ShiverMarks x={x + tremble} y={y} s={s * 0.7} t={t} k={1} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2702} n={16} col="#ffffff" fall={10} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="236,236,232" cool="30,45,80" vignette={0.55} />
      <Chip text="Shivering at mile one" t={t} t0={2.7} x={60} y={170} icon="x" big />
      <Chip text="Lifting his paws" t={t} t0={3.9} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the rule, a dog coat slides on, warm light (5.1 - 8.8) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.07, lt / 3.7), rot: hh.rot };
  const k = at(t, [6.6, 7.3], [0, 1], outExpo);
  const s = 3.4;
  const x = 160;
  const y = 1540;
  const tremble = Math.sin(t * 55) * 4 * (1 - k);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="c" treeY={1250} blur={12} t={t} snow={0.9} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-300} y={y - 30} width={1700} height={900} fill="#f3f1ec" />
        </Svg>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Svg>
            <g transform={`translate(${tremble},0)`}>
              <Dog x={x} y={y} s={s} look={PIXIE} mood={k > 0.6 ? "happy" : "sad"} tailWag={t * 8 * k} headUp={0.2} />
              <DogCoat x={x} y={y} s={s} k={k} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Rays x={760} y={600} strength={0.26} col="255,236,200" />
      <Particles seed={2703} n={12} col="#fff3d6" fall={5} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={560} warm="255,226,180" vignette={0.5} />
      <Chip text="The rule" t={t} t0={5.25} x={60} y={170} icon="none" big />
      <Chip text="Small or short coat?" t={t} t0={5.9} x={60} y={300} icon="none" big />
      <Chip text="A dog coat" t={t} t0={7.3} x={60} y={430} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 MEDIUM: when they shiver or lift paws, Jake turns back with the dog (8.8 - 11.0) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x - lt * 16, y: hh.y, zoom: mix(1.0, 1.06, lt / 2.2), rot: hh.rot };
  const g = 1400;
  const p: HikerProps = { x: 720 - lt * 60, y: g + 20, scale: 2.4, phase: t * 3.0, walk: 0.6, lean: 0.06, poles: false, handOverride: [40, 22] };
  const dx = 380 - lt * 64;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="d" treeY={g - 240} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Subject rimX={-5} col="rgba(255,248,232,0.85)">
          <Person {...p} outfit={JAKE} expression="happy" noPack flip />
          <Dog x={dx} y={g + 26} s={1.05} look={PIXIE} phase={t * 6} walk={0.9} mood="happy" tailWag={t * 12} flip />
          <DogCoat x={dx} y={g + 26} s={1.05} k={1} phase={t * 6} walk={0.9} flip />
          <Leash a={handOf(p, true)} b={[2 * dx - dogCollar(dx, g + 26, 1.05)[0], dogCollar(dx, g + 26, 1.05)[1]]} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24403a" side="left" />
      </Plane>
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.22} col="255,248,232" />
      <Particles seed={2704} n={14} col="#ffffff" fall={8} />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="252,240,220" cool="30,45,80" />
      <Readout label="SHIVERS OR LIFTS PAWS?" value="HEAD BACK" ok={true} t={t} t0={8.95} x={60} y={170} />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/hiking-with-your-dog-trail-guide.jpg"
      spec="20 PAGES · PRINTABLE GUIDE & CHECKLISTS"
      name={
        <>
          Hiking With
          <br />
          Your Dog
        </>
      }
      nameSize={96}
      price="$5.99"
      save="Save this for winter"
    />
  );
};

export const V270: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.68} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.6} to={5.18} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.6} />
    </Scene>
    <Scene from={5.1} to={8.88} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.1} />
    </Scene>
    <Scene from={8.8} to={11.1} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={8.8} />
    </Scene>
    <Scene from={11.0} to={15.6} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.6, 1600],
        [2.6, 5.1, 1600],
        [5.1, 8.8, 1600],
        [8.8, 11.0, 1600],
      ]}
    />
  </AbsoluteFill>
);
