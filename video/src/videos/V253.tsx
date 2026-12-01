// V253: "Water in her palm. Dog got none." Short format (15.0 s, 41 words), cinematic C01 style, winter woods break with a dog.
// Product: Collapsible Dog Bowl — Silicone Travel Bowl with Carabiner, 350 ml, $12.99 (live Shopify). End card: real studio cover, cut out.
// Advice (plain, conservative): water poured into a cupped hand mostly runs through the fingers; give the dog a real bowl and offer
// water at every stop. No numbers, no medical claims. Dog, leash and winter trail as in V232.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Bottle, Subject } from "../fall";
import { FrostTrail, STORM, WINTER, WGOLD, WinterBackdrop } from "../winter";
import { Dog, dogCollar, DogLook } from "../dog";
import vo from "../vo/v253.json";

const words = vo.words as unknown as Word[];

const AVA: Outfit = {
  ...GUIDE,
  skin: "#E8B48E",
  skinShade: "#C9946E",
  hair: "#3b2416",
  ponytail: "#3b2416",
  beard: null,
  cap: "#2F6B4F",
  capShade: "#22513b",
  jacket: "#7A3E4E",
  jacketShade: "#5d2f3b",
  pants: "#3d4148",
  pantsShade: "#2c2f34",
  pack: "#C2662E",
  packShade: "#9B4E20",
  glove: null,
};
const PEPPER: DogLook = { coat: "#2b2622", shade: "#1c1916", belly: "#d9c7ae", ear: "#1c1916", collar: "#C2662E", nose: "#111" };
const LEASH = "#2F7F86";
const BLUE = { c: "#1f6fd1", s: "#1857a8", d: "#134687" };

const toScreen = (p: HikerProps, q: readonly number[]): [number, number] => {
  const s = p.scale ?? 1;
  return [p.x + q[0] * s, p.y + (q[1] - 182) * s];
};
const handOf = (p: HikerProps, i: number) => toScreen(p, hikerGeometry(p).arms[i].hand);

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);

const Leash: React.FC<{ a: [number, number]; b: [number, number]; sag?: number }> = ({ a, b, sag = 60 }) => (
  <path d={`M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${Math.max(a[1], b[1]) + sag} ${b[0]},${b[1]}`} stroke={LEASH} strokeWidth={6} fill="none" strokeLinecap="round" />
);

const SNOUT_DOWN: [number, number] = [108, -34];

// The real product, side view: blue collapsible silicone tiers, black rim, blue carabiner on the right.
// open 0..1: 0 = folded flat, 1 = popped open. water 0..1 shows water at the top.
const Bowl: React.FC<{ x: number; y: number; s?: number; open?: number; water?: number; t?: number }> = ({ x, y, s = 1, open = 1, water = 0, t = 0 }) => {
  const h = mix(26, 110, open);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={170} ry={16} fill="rgba(0,0,0,0.25)" />
      {/* tiers, narrower toward the base */}
      {[0, 1, 2].map((i) => {
        const y0 = -h + (i * h) / 3;
        const w0 = 150 - (2 - i) * 0 - i * 10;
        return <path key={i} d={`M${-w0},${y0} L${w0},${y0} L${w0 - 12},${y0 + h / 3} L${-w0 + 12},${y0 + h / 3} Z`} fill={i % 2 ? BLUE.s : BLUE.c} />;
      })}
      {/* black rim */}
      <ellipse cx={0} cy={-h} rx={160} ry={30} fill="#16181a" />
      <ellipse cx={0} cy={-h + 2} rx={144} ry={22} fill={BLUE.d} />
      {water > 0 && <ellipse cx={0} cy={-h + 4} rx={136 * water} ry={18 * water} fill="#a9dbe6" />}
      {water > 0 && <path d={`M-60,${-h + 2 + Math.sin(t * 6) * 2} Q0,${-h - 6 + Math.sin(t * 6) * 2} 60,${-h + 2 + Math.sin(t * 6) * 2}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.7 * water} />}
      {/* carabiner through the rim tab */}
      <rect x={150} y={-h - 18} width={36} height={22} rx={8} fill="#16181a" />
      <path d={`M180,${-h - 10} q50,-10 54,40 l-6,${mix(40, 90, open)} q-6,30 -36,20 l-14,${-mix(40, 90, open) + 10}`} stroke={BLUE.c} strokeWidth={14} fill="none" strokeLinecap="round" />
    </g>
  );
};

// Big cupped hand close-up (screen units), palm up, water pouring in and leaking between the fingers.
const CuppedHand: React.FC<{ x: number; y: number; pour: number; t: number }> = ({ x, y, pour, t }) => (
  <g transform={`translate(${x},${y})`}>
    {/* sleeve from the left */}
    <path d="M-700,260 Q-400,200 -220,120" stroke={AVA.jacketShade} strokeWidth={230} fill="none" strokeLinecap="round" />
    <path d="M-700,250 Q-400,190 -230,110" stroke={AVA.jacket} strokeWidth={200} fill="none" strokeLinecap="round" />
    {/* palm */}
    <path d="M-220,20 Q-200,170 0,180 Q200,170 230,30 Q120,80 0,80 Q-120,80 -220,20 Z" fill={AVA.skinShade} />
    <ellipse cx={0} cy={40} rx={210} ry={70} fill={AVA.skin} />
    <ellipse cx={0} cy={45} rx={160} ry={42} fill={AVA.skinShade} opacity={0.6} />
    {/* small pool that keeps draining */}
    <ellipse cx={0} cy={50} rx={120 * pour} ry={26 * pour} fill="#a9dbe6" opacity={0.85} />
    {/* fingertips on the rim */}
    {[-150, -60, 40, 130].map((fx, i) => (
      <ellipse key={i} cx={fx} cy={-24} rx={36} ry={56} fill={AVA.skin} stroke={AVA.skinShade} strokeWidth={4} transform={`rotate(${(fx / 150) * 12} ${fx} -24)`} />
    ))}
    {/* thumb */}
    <path d="M200,40 Q260,-30 230,-80" stroke={AVA.skin} strokeWidth={60} fill="none" strokeLinecap="round" />
    {/* water leaking out between the fingers and under the palm */}
    {pour > 0 &&
      [-105, -10, 85, 30].map((dx, i) => {
        const q = (t * 1.4 + i * 0.27) % 1;
        return <path key={i} d="M0,-16 Q11,3 0,13 Q-11,3 0,-16 Z" transform={`translate(${dx + i * 6},${mix(170, 620, q)}) scale(${1.6})`} fill="#cfe6f5" opacity={0.9 * (1 - q * 0.6) * pour} />;
      })}
    {pour > 0 && <path d="M-105,160 L-110,560 M85,160 L92,520" stroke="#cfe6f5" strokeWidth={8} opacity={0.4 * pour} />}
  </g>
);

// ============ S1 HOOK MEDIUM: winter break, Ava stops, her dog pants beside her (0 - 2.6) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 12, y: hh.y, zoom: mix(1.04, 1.1, t / 2.6), rot: hh.rot };
  const g = 1500;
  const p: HikerProps = { x: 330, y: g + 20, scale: 2.3, walk: 0, lean: 0.06, poles: false, handOverride: [56, 40], breathe: Math.sin(t * 3) * 1.5 };
  const dx = 700;
  const dy = g + 26;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={g - 200} t={t} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.22} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Subject rimX={5} col="rgba(255,240,220,0.85)">
          <Dog x={dx} y={dy} s={1.35} phase={0} walk={0} look={PEPPER} mood="happy" headUp={0.5} tailWag={t * 9} flip />
          <Person {...p} outfit={AVA} expression="happy" />
          <Svg>
            <Bottle x={handOf(p, 1)[0] + 10} y={handOf(p, 1)[1] + 10} s={1.1} rot={-60} col="#3f8fb0" />
          </Svg>
          <Leash a={handOf(p, 0)} b={dogCollar(dx, dy, 1.35, true)} sag={60} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2f3a3a" side="right" />
      </Plane>
      <Particles seed={2531} n={16} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="245,236,224" cool="30,45,80" vignette={0.5} />
      <Title text={"Water in her palm.\nDog got none."} t={t} t0={0} top={110} size={120} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: water into her cupped hand, it runs through her fingers, the dog licks air (2.6 - 6.1) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.7], [1.12, 1.03], outExpo) + lt * 0.008, rot: hh.rot };
  const pour = at(t, [2.8, 3.4, 4.3, 5.4], [0, 1, 1, 0.3]);
  const stream = at(t, [2.7, 2.9, 4.2, 4.4], [0, 1, 1, 0]);
  const lick = Math.max(0, Math.sin(t * 9)) ** 2;
  const ds = 3.0;
  const dx = 960;
  const dy = 1760;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="b" treeY={1260} blur={12} t={t} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={1560} snow={1} />
        <Subject rimX={6} col="rgba(255,240,220,0.8)">
          <Dog x={dx} y={dy} s={ds} phase={0} walk={0} look={PEPPER} mood={t > 5.0 ? "sad" : "happy"} headUp={0.4} tailWag={t * 6} flip />
          <Svg>
            {/* wet spots in the snow below */}
            <ellipse cx={420} cy={1600} rx={170 * at(t, [3.2, 5.5], [0.2, 1])} ry={30} fill="#9fb3c2" opacity={0.6} />
            <CuppedHand x={440} y={940} pour={pour} t={t} />
            {/* bottle pouring from above */}
            <g opacity={stream > 0 || t < 4.6 ? 1 : at(t, [4.4, 4.7], [1, 0])}>
              <path d="M-260,60 L250,330" stroke={AVA.jacketShade} strokeWidth={170} strokeLinecap="round" />
              <path d="M-260,50 L240,320" stroke={AVA.jacket} strokeWidth={145} strokeLinecap="round" />
              <Bottle x={300} y={420} s={1.6} rot={-130} col="#3f8fb0" />
              <ellipse cx={270} cy={350} rx={74} ry={60} fill={AVA.skin} />
              <path d={`M420,500 Q440,700 440,${mix(500, 930, stream)}`} stroke="#cfe6f5" strokeWidth={22} fill="none" opacity={0.85 * stream} strokeLinecap="round" />
            </g>
            <ellipse cx={dx - 150 * ds * 0.68} cy={dy - 118 * ds + lick * 10} rx={14} ry={10 + lick * 14} fill="#d9667a" />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2532} n={14} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="235,236,236" cool="30,45,80" vignette={0.55} />
      <Chip text="Cupped hand" t={t} t0={2.8} x={60} y={170} icon="x" big />
      <Chip text="Runs through her fingers" t={t} t0={4.7} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the fix, she unclips a real bowl from her pack strap and pops it open (6.1 - 8.0) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 1.9), rot: hh.rot };
  const off1 = at(t, [6.3, 6.8], [0, 1], outExpo);
  const open = at(t, [6.9, 7.3], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="c" treeY={1300} blur={14} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={6} col="rgba(255,214,150,0.9)">
          <Svg>
            {/* pack shoulder strap */}
            <path d="M120,-200 Q200,700 160,2100" stroke={AVA.packShade} strokeWidth={190} fill="none" />
            <path d="M120,-200 Q200,700 160,2100" stroke={AVA.pack} strokeWidth={160} fill="none" />
            <rect x={110} y={560} width={110} height={40} rx={10} fill="#2a2a2a" />
            <Bowl x={mix(380, 560, off1)} y={mix(760, 1080, off1)} s={1.9} open={open} t={t} />
            {/* her hand holding the bowl's rim */}
            <path d={`M${mix(380, 560, off1) + 520},${mix(760, 1080, off1) + 260} L1400,${mix(760, 1080, off1) + 520}`} stroke={AVA.jacket} strokeWidth={160} strokeLinecap="round" />
            <ellipse cx={mix(380, 560, off1) + 430} cy={mix(760, 1080, off1) + 180 - open * 120} rx={80} ry={64} fill={AVA.skin} />
          </Svg>
        </Subject>
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1] - 200} strength={0.28} col="255,214,150" />
      <Particles seed={2533} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={600} warm="255,214,170" vignette={0.5} />
      <Chip text="The rule" t={t} t0={6.2} x={60} y={170} icon="none" big />
      <Chip text="A real bowl" t={t} t0={7.3} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 MEDIUM: the bowl on the snow, the dog drinks while Ava rests (8.0 - 10.2) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x - lt * 10, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.04], outExpo) + lt * 0.01, rot: hh.rot };
  const g = 1520;
  const p: HikerProps = { x: 300, y: g + 20, scale: 2.4, walk: 0, lean: 0.08, poles: false, handOverride: [60, 40], breathe: Math.sin(t * 2.5) * 1.5 };
  const ds = 1.6;
  const dx = 560;
  const dy = g + 30;
  const bx = dx + SNOUT_DOWN[0] * ds + 20;
  const by = g + 34;
  const lap = Math.max(0, Math.sin(t * 10)) ** 2;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={g - 200} t={t} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={AVA} expression="happy" />
          <Svg>
            <Bowl x={bx} y={by} s={0.7} open={1} water={1} t={t} />
          </Svg>
          <Dog x={dx} y={dy} s={ds} phase={0} walk={0} look={PEPPER} mood="happy" headUp={-3} tailWag={t * 10} />
          <Svg>
            <ellipse cx={dx + SNOUT_DOWN[0] * ds + 10} cy={dy + SNOUT_DOWN[1] * ds + 22 + lap * 8} rx={10} ry={7 + lap * 8} fill="#d9667a" />
          </Svg>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2f3a3a" side="right" />
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.28} col="255,226,180" />
      <Particles seed={2534} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.5} />
      <Chip text="Water at every stop" t={t} t0={8.4} x={60} y={170} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/collapsible-dog-bowl-cut.png"
      cutoutH={460}
      spec="SILICONE · 350 ML · WITH CARABINER"
      name={
        <>
          Collapsible
          <br />
          Dog Bowl
        </>
      }
      nameSize={108}
      price="$12.99"
      save="Save this for your next dog hike"
    />
  );
};

export const V253: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.68} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.6} to={6.18} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.6} />
    </Scene>
    <Scene from={6.1} to={8.08} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={6.1} />
    </Scene>
    <Scene from={8.0} to={10.3} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={8.0} />
    </Scene>
    <Scene from={10.2} to={15.0} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.6, 1600],
        [2.6, 6.1, 1600],
        [6.1, 8.0, 1600],
        [8.0, 10.2, 1600],
      ]}
    />
  </AbsoluteFill>
);
