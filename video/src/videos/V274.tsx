// V274: "Lid frozen shut. Again." Short format (16.6 s, 43 words), cinematic C01 style, snowy summit.
// Product: Insulated Neoprene Bottle Sleeve — Shoulder Strap, Fits 550 ml to 1 L, from $12.99 (live Shopify). End card: real photo cut out.
// Advice (common cold-weather practice, plain): water freezes from the top first, so in freezing weather carry the bottle upside
// down with the lid tight, in an insulated sleeve (the sleeve slows freezing, never "stops" it). Bottle, sleeve and hand from V150.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, JAKE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Breath, Subject } from "../fall";
import { FrostTrail, Summit, WINTER, WinterBackdrop } from "../winter";
import vo from "../vo/v274.json";

const words = vo.words as unknown as Word[];

const LowScrim: React.FC<{ k?: number }> = ({ k = 0.4 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: `linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,${k}) 45%, rgba(12,22,28,${k}) 70%, rgba(12,22,28,0) 100%)` }} />
);

const LEO: Outfit = {
  ...JAKE,
  skin: "#E0AE8A",
  skinShade: "#C28E6A",
  hair: "#6a4a2a",
  beard: null,
  cap: "#B8452F",
  capShade: "#933624",
  jacket: "#2F6F86",
  jacketShade: "#22566A",
  pants: "#3d4148",
  pantsShade: "#2c2f34",
  pack: "#3E5A4A",
  packShade: "#2E4538",
  glove: null,
};

const NEO = "#1d1f22";
const NEO2 = "#33373c";
const STEEL = "#c9ced2";

// Bare steel bottle, local coords: base centre at 0,0, height ~ 230.
const SteelBottle: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-34} y={-196} width={68} height={196} rx={18} fill={STEEL} />
    <rect x={-34} y={-196} width={18} height={196} rx={9} fill="#f2f4f6" opacity={0.8} />
    <rect x={-24} y={-230} width={48} height={38} rx={6} fill="#4a5058" />
  </g>
);

// Bottle in the black neoprene sleeve (same local frame as SteelBottle). k = how far the sleeve is on (0..1).
const Sleeve: React.FC<{ x: number; y: number; s: number; rot?: number; k?: number; strap?: boolean }> = ({ x, y, s, rot = 0, k = 1, strap = true }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-34} y={-196} width={68} height={196} rx={18} fill={STEEL} />
    <rect x={-24} y={-230} width={48} height={38} rx={6} fill="#4a5058" />
    <rect x={-37} y={-170 * k} width={74} height={170 * k + 4} rx={16} fill={NEO} />
    <rect x={-37} y={-170 * k} width={18} height={170 * k + 4} rx={9} fill={NEO2} opacity={0.7} />
    {strap && k > 0.95 && <path d="M-34,-150 Q-60,-210 -10,-260" stroke={NEO} strokeWidth={10} fill="none" strokeLinecap="round" />}
  </g>
);

// Upside-down version: lid at the bottom. Strap from the near shoulder across the body to the far hip, sleeve at the hip (hiker coords).
const HipSleeveUp: React.FC<{ p: HikerProps; o?: number; lift?: number }> = ({ p, o = 1, lift = 0 }) => {
  const g = hikerGeometry(p);
  return (
    <g transform={hikerTransform(p)} opacity={o}>
      <path d={`M${g.sh[0] - 10},${g.sh[1] - 4} Q${g.sh[0] + 22},${g.sh[1] + 60} ${g.hip[0] + 28},${g.hip[1] - 8}`} stroke={NEO} strokeWidth={8} fill="none" strokeLinecap="round" />
      <Sleeve x={g.hip[0] + 34} y={g.hip[1] - 22 - lift} s={0.3} rot={176} strap={false} />
    </g>
  );
};

// Illustrated hand, local: wrist at 0,0, fingers toward -y. grip 0 = open/flat, 1 = curled. cuff = sleeve colour.
const Hand: React.FC<{ x: number; y: number; s?: number; rot?: number; grip?: number; skin: string; shade: string; cuff: string; flip?: boolean }> = ({ x, y, s = 1, rot = 0, grip = 0, skin, shade, cuff, flip }) => {
  const fl = mix(150, 90, grip);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
      <rect x={-90} y={40} width={180} height={260} rx={40} fill={cuff} />
      <rect x={-80} y={-150} width={160} height={200} rx={60} fill={skin} />
      {[-58, -20, 18, 54].map((fx, i) => (
        <rect key={i} x={fx - 18} y={-150 - fl + (i === 0 || i === 3 ? 30 : 0)} width={36} height={fl + 40} rx={18} fill={skin} />
      ))}
      <rect x={-112} y={-120} width={46} height={140} rx={23} transform="rotate(-28 -90 -10)" fill={skin} />
      <rect x={-80} y={-40} width={160} height={36} rx={18} fill={shade} opacity={0.5} />
    </g>
  );
};


// Ice crystals in the lid threads (local to a SteelBottle at scale s, so it moves with it).
const ThreadIce: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    {[-26, -14, -2, 10, 22].map((x, i) => (
      <g key={i}>
        <path d={`M${x},-196 l4,-8 l4,8 Z`} fill="#eaf6ff" />
        <circle cx={x + 4} cy={-191} r={3} fill="#ffffff" />
      </g>
    ))}
    <rect x={-27} y={-198} width={54} height={6} rx={3} fill="#dff1fb" opacity={0.9} />
  </g>
);

// ============ S1 HOOK MEDIUM: Leo at the summit, the lid will not turn (0 - 3.85) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.03, 1.1, t / 3.85), rot: hh.rot };
  const g = 1520;
  const twist = t > 2.6 ? Math.sin(t * 22) * 4 : 0;
  const p: HikerProps = { x: 430, y: g + 40, scale: 2.4, walk: 0, lean: 0.02, poles: false, handOverride: [52, -30], breathe: Math.sin(t * 3) * 2 };
  const gg = hikerGeometry(p);
  const h = gg.arms[1].hand;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={1350} t={t} woods={false} />
      <Plane cam={cam} depth={1}>
        <Summit y={g} />
        <Subject rimX={6} col="rgba(255,246,225,0.85)">
          <Person {...p} outfit={LEO} expression={t > 2.6 ? "tired" : "neutral"} />
          <g transform={hikerTransform(p)}>
            <g transform={`rotate(${twist} ${h[0]} ${h[1]})`}>
              <SteelBottle x={h[0] + 2} y={h[1] + 34} s={0.3} rot={4} />
            </g>
          </g>
          <Breath p={p} t={t} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24403a" side="right" />
      </Plane>
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.25} col="255,246,226" />
      <Particles seed={2741} n={16} col="#ffffff" fall={12} />
      <LowScrim k={0.62} />
      <Grade sunX={800} sunY={560} warm="248,240,228" cool="40,60,90" />
      <Title text={"Lid frozen shut.\nAgain."} t={t} t0={0} top={110} size={128} />
      <Chip text="Lid won't turn" t={t} t0={2.75} x={60} y={520} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: two hands on the bottle, ice right in the threads (3.85 - 5.95) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const strain = Math.sin(t * 24) * 3;
  const hh = handheld(t, 0.3, 0.25);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.12, lt / 2.1), rot: hh.rot };
  const ice = at(t, [3.95, 4.5], [0, 1]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="b" treeY={1150} blur={16} t={t} woods={false} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(255,246,225,0.8)">
          <Svg>
            <g transform="translate(540,1470) scale(3.0)">
              <SteelBottle x={0} y={0} s={1} />
              <ThreadIce k={ice} />
            </g>
            <Hand x={740} y={1210} s={0.9} rot={-90} grip={1} skin={LEO.skin} shade={LEO.skinShade} cuff={LEO.jacket} />
            <g transform={`rotate(${strain} 540 730)`}>
              <Hand x={545} y={630} s={0.8} rot={180} grip={0.9} skin={LEO.skin} shade={LEO.skinShade} cuff={LEO.jacketShade} flip />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2742} n={14} col="#ffffff" fall={10} />
      <LowScrim k={0.62} />
      <Grade sunX={820} sunY={520} warm="236,244,255" cool="40,60,90" vignette={0.6} />
      <Chip text="Ice in the threads" t={t} t0={4.2} x={60} y={200} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the rule, the bottle goes upside down, lid tight, into the sleeve (5.95 - 9.6) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 3.65), rot: hh.rot };
  const flip = at(t, [8.6, 9.2], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="c" treeY={1150} blur={16} t={t} woods={false} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(255,246,225,0.8)">
          <Svg>
            <g transform={`rotate(${flip * 180} 540 1100)`}>
              <Sleeve x={540} y={1480} s={3.2} rot={0} k={1} strap={false} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2743} n={14} col="#ffffff" fall={10} />
      <LowScrim k={0.62} />
      <Grade sunX={820} sunY={520} warm="250,240,226" vignette={0.55} />
      <Chip text="The rule" t={t} t0={6.05} x={60} y={200} icon="none" big />
      <Chip text="Freezing weather" t={t} t0={6.65} x={60} y={330} icon="none" big />
      <Chip text="Upside down, lid tight" t={t} t0={8.8} x={60} y={460} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 MEDIUM: Leo walks on, the sleeve upside down at his hip (9.6 - 12.05) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + lt * 14, y: hh.y, zoom: mix(1.04, 1.11, lt / 2.45), rot: hh.rot };
  const g = 1560;
  const ph = t * 3.6;
  const p: HikerProps = { x: mix(380, 520, lt / 2.45), y: g + 40, scale: 2.5, phase: ph, walk: 0.7, lean: 0.06, poles: false, handOverride: [30, 30], breathe: Math.sin(t * 2.4) * 1.2 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="d" treeY={g - 260} t={t} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Subject rimX={6} col="rgba(255,246,225,0.85)">
          <Person {...p} outfit={LEO} expression="happy" />
          <HipSleeveUp p={p} />
          <Breath p={p} t={t} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24403a" side="left" />
      </Plane>
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.3} col="255,246,226" />
      <Particles seed={2744} n={16} col="#ffffff" fall={14} />
      <LowScrim k={0.6} />
      <Grade sunX={800} sunY={560} warm="250,240,226" cool="40,60,90" />
      <Chip text="In an insulated sleeve" t={t} t0={10.3} x={60} y={200} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/insulated-neoprene-bottle-sleeve-cut.png"
      cutoutH={640}
      spec="NEOPRENE · STRAP · 550 ML TO 1 L"
      name={
        <>
          Insulated
          <br />
          Bottle Sleeve
        </>
      }
      nameSize={96}
      price="From $12.99"
      save="Save this before a cold climb"
    />
  );
};

export const V274: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.93} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.85} to={6.05} fadeIn={0.06} fadeOut={0.1}>
      <S2 off={3.85} />
    </Scene>
    <Scene from={5.95} to={9.7} fadeIn={0.06} fadeOut={0.1}>
      <S3 off={5.95} />
    </Scene>
    <Scene from={9.6} to={12.1} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={9.6} />
    </Scene>
    <Scene from={12.0} to={16.6} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.85, 1600],
        [3.85, 5.95, 1600],
        [5.95, 9.6, 1600],
        [9.6, 12.0, 1600],
      ]}
    />
  </AbsoluteFill>
);
