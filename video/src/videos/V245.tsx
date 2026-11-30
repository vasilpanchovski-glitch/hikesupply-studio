// V245: "Her dog backed out of his collar." Short format (17.0 s, 41 words), cinematic C01 style, snowy winter trail with a dog.
// Product: Padded Dog Harness — Reflective, Adjustable, with Handle and Quick-Release Buckles, S to XL, from $29.99 (live Shopify,
// $29.99-$32.99 by size). End card: real store cover (black), cut out.
// Advice (plain, common): a spooked dog that pulls backward can slip a collar; on trails use a harness that fits snug,
// two fingers under the straps, and check the fit before every hike. No medical claims. Dog, harness and leash from V226.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, freeHand, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject } from "../fall";
import { FrostTrail, WINTER, WGOLD, WinterBackdrop } from "../winter";
import { Dog, dogCollar, DogLook } from "../dog";
import vo from "../vo/v245.json";

const words = vo.words as unknown as Word[];

const LISA: Outfit = {
  ...GUIDE,
  skin: "#E2B08E",
  skinShade: "#C48F6C",
  hair: "#7a4a26",
  beard: null,
  ponytail: "#7a4a26",
  cap: "#2F6E5A",
  capShade: "#235546",
  jacket: "#C0503A",
  jacketShade: "#99402e",
  pants: "#34393f",
  pantsShade: "#262a2f",
  pack: "#4A5C70",
  packShade: "#374656",
  glove: null,
};
const MILO: DogLook = { coat: "#d9a35e", shade: "#b47f3e", belly: "#f1d3a3", ear: "#9c6a32", collar: "#2f9a8e", nose: "#2a1d14" };
const LEASH = "#2f9a8e";
const HARN = "#1d1f22";
const TRIM = "#b9bfc4";

const toScreen = (p: HikerProps, q: readonly number[]): [number, number] => {
  const s = p.scale ?? 1;
  return [p.x + q[0] * s, p.y + (q[1] - 182) * s];
};
const handOf = (p: HikerProps, i: number) => toScreen(p, hikerGeometry(p).arms[i].hand);
// Harness back ring in screen units (dog facing right, or left when flipped).
const dogRing = (x: number, y: number, s: number, flip = false): [number, number] => [x + (flip ? -1 : 1) * 54 * s, y - 150 * s];

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);

const Leash: React.FC<{ a: [number, number]; b: [number, number]; w?: number; sag?: number }> = ({ a, b, w = 6, sag = 60 }) => (
  <path d={`M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${Math.max(a[1], b[1]) + sag} ${b[0]},${b[1]}`} stroke={LEASH} strokeWidth={w} fill="none" strokeLinecap="round" />
);

// Padded harness drawn over the Dog (same transform as Dog: dog local units).
const Harness: React.FC<{ x: number; y: number; s: number; flip?: boolean; glow?: number }> = ({ x, y, s, flip, glow = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    <rect x={2} y={-136} width={20} height={76} rx={8} fill={HARN} />
    <path d="M12,-132 L12,-64" stroke={TRIM} strokeWidth={2.4} strokeDasharray="5 4" />
    <path d="M36,-134 Q96,-134 100,-100 Q100,-70 66,-64" stroke={HARN} strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d="M36,-134 Q96,-134 100,-100 Q100,-70 66,-64" stroke={TRIM} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.9} />
    <rect x={-10} y={-146} width={74} height={20} rx={9} fill={HARN} stroke={TRIM} strokeWidth={2.4} />
    <path d="M8,-146 Q28,-172 48,-146" stroke={HARN} strokeWidth={7} fill="none" strokeLinecap="round" />
    <rect x={4} y={-96} width={16} height={12} rx={2} fill="#3a3d40" />
    <circle cx={54} cy={-150} r={5.5} fill="none" stroke="#2a2d30" strokeWidth={3} />
    {glow > 0 && <path d="M36,-134 Q96,-134 100,-100 Q100,-70 66,-64" stroke="#ffffff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={glow * 0.5} />}
  </g>
);

// Side-view deer, facing left, bounding (leap 0..1 bends the legs).
const Deer: React.FC<{ x: number; y: number; s?: number; leap?: number }> = ({ x, y, s = 1, leap = 0 }) => {
  const fl = mix(0, -38, leap);
  const bl = mix(0, 34, leap);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* legs */}
      <path d={`M-40,-88 L${-48 + fl},-40 L${-44 + fl * 1.6},0`} stroke="#6e4a2e" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M-28,-88 L${-30 + fl * 0.7},-42 L${-24 + fl * 1.3},2`} stroke="#8a5e3a" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M48,-88 L${58 + bl},-44 L${50 + bl * 1.5},0`} stroke="#6e4a2e" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M60,-88 L${68 + bl * 0.7},-46 L${64 + bl * 1.3},2`} stroke="#8a5e3a" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* body */}
      <ellipse cx={10} cy={-100} rx={70} ry={30} fill="#8a5e3a" />
      <ellipse cx={14} cy={-82} rx={50} ry={10} fill="#e6d2b4" opacity={0.7} />
      {/* white tail up */}
      <path d="M78,-112 Q96,-130 92,-146" stroke="#f4efe6" strokeWidth={12} fill="none" strokeLinecap="round" />
      {/* neck + head */}
      <path d="M-40,-112 Q-60,-150 -70,-176 L-52,-182 Q-40,-150 -18,-118 Z" fill="#8a5e3a" />
      <ellipse cx={-74} cy={-182} rx={20} ry={14} fill="#8a5e3a" />
      <ellipse cx={-94} cy={-176} rx={14} ry={9} fill="#7a5232" />
      <circle cx={-104} cy={-178} r={4} fill="#1a120c" />
      <circle cx={-76} cy={-186} r={3} fill="#1a120c" />
      <ellipse cx={-62} cy={-200} rx={6} ry={14} fill="#7a5232" transform="rotate(25,-62,-200)" />
    </g>
  );
};

// ============ S1 HOOK WIDE: a deer bounds across, the dog spins and pulls back (0 - 1.62) ============
const S1: React.FC = () => {
  const t = useT();
  const spook = at(t, [0.85, 1.15], [0, 1], outExpo);
  const hh = handheld(t, 0.45, at(t, [0.9, 1.0, 1.4], [0, 0.6, 0]));
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.04, 1.1, t / 1.62), rot: hh.rot };
  const g = 1500;
  const ph = t * 3.3;
  const p: HikerProps = { x: 260 + Math.min(t, 0.9) * 50, y: g + 20, scale: 2.2, phase: ph, walk: mix(0.6, 0, spook), lean: mix(0.06, -0.1, spook), poles: false, handOverride: spook > 0.2 ? [60, 0] : freeHand(ph, 0.6), breathe: 0 };
  const flip = spook > 0.5;
  const dx = 640 + Math.min(t, 0.9) * 50 + spook * 60;
  const dy = g + 26;
  const deerX = mix(1240, 700, at(t, [0.2, 1.6], [0, 1]));
  const leap = Math.abs(Math.sin(t * 7));
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={g - 200} t={t} snow={0.5} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.2} />
      <Plane cam={cam} depth={1.15} blur={3}>
        <Svg>
          <Deer x={deerX} y={g - 150 - leap * 40} s={1.2} leap={leap} />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={0.5} />
        <Subject rimX={5} col="rgba(255,240,220,0.85)">
          <Dog x={dx} y={dy} s={1.25} phase={t * 8} walk={spook > 0.2 ? 0.3 : 1} look={MILO} mood={flip ? "sad" : "alert"} tailWag={t * 10} headUp={flip ? -0.4 : 0.3} flip={flip} />
          <Person {...p} outfit={LISA} expression={spook > 0.2 ? "tired" : "happy"} />
          <Leash a={handOf(p, 1)} b={dogCollar(dx, dy, 1.25, flip)} sag={mix(40, 0, spook)} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2f3a3a" side="right" />
      </Plane>
      <Particles seed={2451} n={14} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="245,236,224" cool="30,45,80" vignette={0.5} />
      <Title text={"Her dog\nbacked out\nof his collar."} t={t} t0={0} top={110} size={128} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: he pulls back, the collar slides over his head (1.62 - 3.75) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const pull = at(t, [1.9, 2.4], [0, 1], outExpo);
  const slide = at(t, [2.95, 3.55], [0, 1]);
  const jerk = Math.max(0, Math.sin((t - 1.9) * 5)) ** 4 * (1 - slide);
  const hh = handheld(t, 0.4, jerk * 1.1 + at(t, [3.4, 3.5, 3.7], [0, 1, 0]));
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.02], outExpo), rot: hh.rot };
  const s = 4.4;
  const x = 980 + pull * 90 + slide * 140;
  const y = 1560;
  const c = dogCollar(x, y, s, true);
  // collar loop: at the neck, then over the head and off past the nose
  const cx = mix(c[0], c[0] - 720, slide);
  const cy = mix(c[1], c[1] + 60, slide);
  const ry = mix(118, 150, at(slide, [0, 0.5], [0, 1])) * mix(1, 0.85, at(slide, [0.6, 1], [0, 1]));
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="b" treeY={1300} blur={12} t={t} snow={0.5} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-6} col="rgba(255,240,220,0.85)">
          <Dog x={x} y={y} s={s} phase={0} walk={0} look={MILO} mood="sad" headUp={-0.5 + slide * 0.3} flip noCollar />
          <Svg>
            {/* leash in from the left, taut */}
            <path d={`M-200,${cy - 200 + jerk * 40} L${cx - 20},${cy - 10}`} stroke={LEASH} strokeWidth={26} strokeLinecap="round" />
            {/* the collar loop */}
            <ellipse cx={cx} cy={cy} rx={mix(26, 40, slide)} ry={ry} fill="none" stroke={MILO.collar} strokeWidth={34} />
            <circle cx={cx - 20} cy={cy - 10} r={20} fill="none" stroke="#c9ced2" strokeWidth={8} />
            <circle cx={cx + 6} cy={cy + ry - 6} r={14} fill="#e7c25a" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${x + 120 + i * 30},${y - 520 + i * 70} l60,0`} stroke="#ffffff" strokeWidth={9} strokeLinecap="round" opacity={pull * (1 - slide) * 0.9} />
            ))}
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2452} n={10} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="240,236,230" cool="30,45,80" vignette={0.55} />
      <Chip text="He pulls back hard" t={t} t0={2.1} x={60} y={170} icon="none" big />
      <Chip text="The collar slips off" t={t} t0={3.2} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 WIDE: the dog runs off, Lisa holds a leash with an empty collar (3.75 - 4.96) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.5);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.07, lt / 1.2), rot: hh.rot };
  const g = 1500;
  const p: HikerProps = { x: 300, y: g + 20, scale: 2.1, walk: 0, lean: 0.12, poles: false, handOverride: [90, 10], breathe: Math.sin(t * 4) * 2 };
  const dx = 700 + lt * 420;
  const hand = handOf(p, 1);
  const end: [number, number] = [hand[0] + 120, g + 4];
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="c" treeY={g - 200} t={t} snow={0.5} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={0.5} />
        <Subject rimX={5} col="rgba(255,236,200,0.85)">
          <Person {...p} outfit={LISA} expression="tired" />
          <path d={`M${hand[0]},${hand[1]} Q${hand[0] + 40},${hand[1] + 160} ${end[0]},${end[1]}`} stroke={LEASH} strokeWidth={6} fill="none" strokeLinecap="round" />
          <ellipse cx={end[0] + 30} cy={end[1] + 8} rx={34} ry={12} fill="none" stroke={MILO.collar} strokeWidth={8} />
          <Dog x={dx} y={g + 26} s={1.1} phase={t * 12} walk={1.2} look={MILO} mood="alert" tailWag={t * 14} noCollar />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2c3f2a" side="left" />
      </Plane>
      <Particles seed={2453} n={12} col="#ffffff" fall={5} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="245,238,226" cool="30,45,80" vignette={0.5} />
      <Chip text="Loose on the trail" t={t} t0={3.85} x={60} y={170} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the fix: leash clips to a snug padded harness (4.96 - 7.95) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 3.0), rot: hh.rot };
  const s = 4.0;
  const x = 304;
  const y = 1596;
  const [rx, ry] = dogRing(x, y, s);
  const clip = at(t, [5.6, 6.5], [0, 1], outExpo);
  const hx = mix(-60, rx, clip);
  const hy = mix(500, ry - 30, clip);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={1300} blur={12} t={t} snow={0.5} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={6} col="rgba(255,214,150,0.9)">
          <Dog x={x} y={y} s={s} phase={0} walk={0} look={MILO} mood="happy" tailWag={t * 8} />
          <Harness x={x} y={y} s={s} glow={at(t, [6.6, 7.0, 7.6], [0, 1, 0])} />
          <Svg>
            <path d={`M-200,${hy - 400} Q${hx - 200},${hy - 120} ${hx - 20},${hy - 40}`} stroke={LEASH} strokeWidth={24} fill="none" strokeLinecap="round" />
            <g transform={`translate(${hx},${hy}) rotate(-30)`}>
              <rect x={-12} y={-50} width={24} height={70} rx={10} fill="#c9ced2" />
              <path d="M0,20 Q-26,40 0,56 Q22,40 10,24" stroke="#c9ced2" strokeWidth={10} fill="none" />
            </g>
            <g opacity={at(t, [5.1, 5.3, 6.9, 7.3], [0, 1, 1, 0])}>
              <ellipse cx={hx - 70} cy={hy - 60} rx={80} ry={58} fill={LISA.skin} />
              <path d={`M${hx - 110},${hy - 90} L-300,${hy - 500}`} stroke={LISA.jacket} strokeWidth={140} strokeLinecap="round" />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1] - 200} strength={0.28} col="255,214,150" />
      <Particles seed={2454} n={12} col="#fff3d6" fall={5} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={600} warm="255,214,170" vignette={0.5} />
      <Chip text="The fix" t={t} t0={5.1} x={60} y={170} icon="none" big />
      <Chip text="A harness that fits snug" t={t} t0={6.7} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 CLOSE-UP: two fingers slide under the back strap (7.95 - 10.85) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 2.9), rot: hh.rot };
  const s = 4.4;
  const x = 420;
  const y = 1500;
  // back pad in screen units
  const px0 = x - 10 * s;
  const px1 = x + 64 * s;
  const py0 = y - 146 * s;
  const py1 = y - 126 * s;
  const slide = at(t, [8.4, 9.2], [0, 1], outExpo);
  const tip = mix(px0 - 260, px0 + 120, slide);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="e" treeY={1300} blur={14} t={t} snow={0.5} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={6} col="rgba(255,214,150,0.9)">
          <Dog x={x} y={y} s={s} phase={0} walk={0} look={MILO} mood="happy" tailWag={t * 8} />
          <Harness x={x} y={y} s={s} />
          <Svg>
            {/* two fingers under the strap */}
            <rect x={tip - 300} y={py0 + 8} width={300} height={34} rx={17} fill={LISA.skin} stroke={LISA.skinShade} strokeWidth={3} />
            <rect x={tip - 310} y={py0 + 46} width={300} height={34} rx={17} fill={LISA.skin} stroke={LISA.skinShade} strokeWidth={3} />
            <path d={`M${tip - 20},${py0 + 24} l0,0`} stroke={LISA.skinShade} strokeWidth={6} />
            {/* the back pad over the fingers */}
            <rect x={px0} y={py0} width={px1 - px0} height={py1 - py0} rx={9 * s} fill={HARN} stroke={TRIM} strokeWidth={2.4 * s} />
            {/* hand and arm from the left */}
            <ellipse cx={tip - 330} cy={py0 + 60} rx={90} ry={70} fill={LISA.skin} />
            <path d={`M${tip - 370},${py0 + 60} L${tip - 770},${py0 - 260}`} stroke={LISA.jacket} strokeWidth={150} strokeLinecap="round" />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2455} n={10} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,214,170" vignette={0.5} />
      <Chip text="Snug, not tight" t={t} t0={8.0} x={60} y={170} icon="none" big />
      <Chip text="Two fingers under the straps" t={t} t0={9.0} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S6 MEDIUM: another deer, he pulls back, the harness holds (10.85 - 12.62) ============
const S6: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const pull = at(t, [11.2, 11.45, 12.2, 12.6], [0, 1, 1, 0.6], outExpo);
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 1.8), rot: hh.rot };
  const g = 1520;
  const p: HikerProps = { x: 300, y: g + 20, scale: 2.4, walk: 0, lean: mix(0.04, -0.06, pull), poles: false, handOverride: [56, 6], breathe: Math.sin(t * 2) * 1.5 };
  const ds = 1.35;
  const dx = 700 + pull * 30;
  const dy = g + 26;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="f" treeY={g - 200} t={t} snow={0.5} />
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.26} col="255,214,150" />
      <Plane cam={cam} depth={1.15} blur={4}>
        <Svg>
          <Deer x={mix(1000, 1240, lt / 1.8)} y={g - 160} s={1.0} leap={0} />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={0.5} />
        <Subject rimX={5} col="rgba(255,214,150,0.9)">
          <Dog x={dx} y={dy} s={ds} phase={0} walk={0} look={MILO} mood="alert" tailWag={t * 6} headUp={-0.2} flip />
          <Harness x={dx} y={dy} s={ds} flip glow={pull} />
          <Person {...p} outfit={LISA} expression="happy" />
          <Leash a={handOf(p, 1)} b={dogRing(dx, dy, ds, true)} sag={mix(30, 0, pull)} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2f3a3a" side="right" />
      </Plane>
      <Particles seed={2456} n={14} col="#ffe7b8" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,214,170" vignette={0.5} />
      <Chip text="Check the fit" t={t} t0={10.95} x={60} y={170} icon="check" big />
      <Chip text="Before every hike" t={t} t0={11.6} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S7: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/padded-reflective-dog-harness-cut.png"
      cutoutH={700}
      spec="REFLECTIVE · HANDLE · S TO XL"
      name={
        <>
          Padded
          <br />
          Dog Harness
        </>
      }
      nameSize={104}
      price="From $29.99"
      save="Save this before your next dog hike"
    />
  );
};

export const V245: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={1.7} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={1.62} to={3.83} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={1.62} />
    </Scene>
    <Scene from={3.75} to={5.04} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={3.75} />
    </Scene>
    <Scene from={4.96} to={8.03} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={4.96} />
    </Scene>
    <Scene from={7.95} to={10.93} fadeIn={0.06} fadeOut={0.08}>
      <S5 off={7.95} />
    </Scene>
    <Scene from={10.85} to={12.7} fadeIn={0.06} fadeOut={0.1}>
      <S6 off={10.85} />
    </Scene>
    <Scene from={12.62} to={17.0} fadeOut={0}>
      <S7 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 1.62, 1600],
        [1.62, 3.75, 1600],
        [3.75, 4.96, 1600],
        [4.96, 7.95, 1600],
        [7.95, 10.85, 1600],
        [10.85, 12.62, 1600],
      ]}
    />
  </AbsoluteFill>
);
