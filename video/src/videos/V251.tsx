// V251: "Her headlamp woke the whole tent." Short format (15.4 s, 41 words), cinematic C01 style, winter camp night.
// Product: Mini Camping Lantern — Squeeze Silicone, USB Rechargeable, $22.99 (live Shopify). End card: the real studio cover, cut out (isnet).
// Advice (plain camp courtesy, no numbers): a headlamp beam inside a small tent lands in people's eyes; hang a soft, low light from
// the tent roof loop and keep the headlamp for outside. Tent interior, sleeping bag and tent parts from V213, face close-up from cold.tsx.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { FrostTrail, WinterBackdrop } from "../winter";
import { Subject } from "../fall";
import { FaceCU } from "../cold";
import vo from "../vo/v251.json";

const words = vo.words as unknown as Word[];

// Maya = the friend in the sleeping bag; Grace = the one with the headlamp.
const MAYA: Outfit = {
  ...GUIDE,
  skin: "#C68E6A",
  skinShade: "#A8724F",
  hair: "#2a1d16",
  ponytail: "#2a1d16",
  beard: null,
  cap: "#2F6B4F",
  capShade: "#22513b",
  jacket: "#C8476A",
  jacketShade: "#A23552",
  pants: "#3a3f47",
  pantsShade: "#2a2e34",
  pack: "#C2662E",
  packShade: "#9B4E20",
  glove: null,
};
const GRACE: Outfit = {
  ...GUIDE,
  skin: "#F0C7A6",
  skinShade: "#D2A584",
  hair: "#d9b26a",
  ponytail: "#d9b26a",
  beard: null,
  cap: "#3b5c8a",
  capShade: "#2d4870",
  jacket: "#2F7F86",
  jacketShade: "#256870",
  pants: "#3a3f47",
  pantsShade: "#2a2e34",
  glove: "#3a3f47",
};
const BAG = { c: "#C2662E", s: "#9B4E20" };
const TENT = { wall: "#2b3d58", wall2: "#22324a", floor: "#1c2433" };

const Frost: React.FC<{ n: number; y0: number; y1: number; seed: number; op?: number }> = ({ n, y0, y1, seed, op = 0.8 }) => (
  <g opacity={op}>
    {Array.from({ length: n }, (_, i) => {
      const x = (i * 157 + seed * 31) % 1180 - 50;
      const y = y0 + ((i * 97 + seed * 13) % Math.max(1, y1 - y0));
      const r = 6 + (i % 4) * 4;
      return (
        <g key={i} transform={`translate(${x},${y}) rotate(${i * 23})`} stroke="#e8f3ff" strokeWidth={2.4}>
          <line x1={-r} y1={0} x2={r} y2={0} />
          <line x1={-r * 0.5} y1={-r * 0.87} x2={r * 0.5} y2={r * 0.87} />
          <line x1={-r * 0.5} y1={r * 0.87} x2={r * 0.5} y2={-r * 0.87} />
        </g>
      );
    })}
  </g>
);

// Tent interior at night (screen units), floor at y.
const TentInside: React.FC<{ y: number; frost?: number; glow?: string }> = ({ y, frost = 1, glow = "#9fb2cc" }) => (
  <Svg>
    <rect x={-200} y={-200} width={1500} height={2400} fill={TENT.wall} />
    <path d={`M-200,${y} L540,-200 L1300,${y} Z`} fill={TENT.wall2} />
    <path d={`M540,-200 L540,${y}`} stroke="#1a2638" strokeWidth={10} />
    <path d={`M-200,${y - 600} Q540,${y - 760} 1300,${y - 600}`} stroke="#1a2638" strokeWidth={8} fill="none" />
    <circle cx={800} cy={300} r={500} fill={glow} opacity={0.08} />
    <Frost n={46} y0={-100} y1={y - 300} seed={3} op={frost} />
    <rect x={-200} y={y} width={1500} height={1200} fill={TENT.floor} />
  </Svg>
);

const Tent: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={230} ry={20} fill="rgba(0,0,0,0.35)" />
    <path d="M-220,0 Q-200,-230 0,-250 Q200,-230 220,0 Z" fill="#5f7a4a" />
    <path d="M0,-250 Q200,-230 220,0 L80,0 Q90,-150 0,-250 Z" fill="#4c6339" />
    {glow > 0 && <path d="M-220,0 Q-200,-230 0,-250 Q200,-230 220,0 Z" fill={`rgba(255,200,120,${0.3 * glow})`} />}
    <path d="M-90,0 Q-80,-160 0,-180 Q80,-160 90,0 Z" fill={glow > 0 ? `rgba(255,214,150,${0.55 + glow * 0.35})` : "#2a3322"} />
    <path d="M-200,-60 Q0,-120 200,-60" stroke="#2f3f26" strokeWidth={5} fill="none" />
  </g>
);


const HeadLamp: React.FC<{ p: HikerProps; on: number }> = ({ p, on }) => {
  const [hx, hy] = hikerGeometry(p).head;
  return (
    <g transform={hikerTransform(p)}>
      <path d={`M${hx - 26},${hy - 12} Q${hx},${hy - 6} ${hx + 24},${hy - 14}`} stroke="#1d2024" strokeWidth={6} fill="none" />
      <rect x={hx + 12} y={hy - 24} width={22} height={15} rx={4} fill="#1d2024" />
      <circle cx={hx + 34} cy={hy - 16} r={10} fill="#fff6c8" opacity={0.85 * on} />
    </g>
  );
};
const lampPos = (p: HikerProps): [number, number] => {
  const [hx, hy] = hikerGeometry(p).head;
  const s = p.scale ?? 1;
  return [p.x + (hx + 34) * s, p.y + (hy - 16 - 182) * s];
};

// Hard white beam (screen units).
const Beam: React.FC<{ from: [number, number]; to: [number, number]; w: number; k?: number }> = ({ from, to, w, k = 1 }) => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const L = Math.hypot(dx, dy);
  const nx = -dy / L;
  const ny = dx / L;
  return (
    <g>
      <path d={`M${from[0]},${from[1]} L${to[0] + nx * w},${to[1] + ny * w} L${to[0] - nx * w},${to[1] - ny * w} Z`} fill={`rgba(255,250,225,${0.22 * k})`} />
      <ellipse cx={to[0]} cy={to[1]} rx={w * 1.1} ry={w * 0.5} fill={`rgba(255,250,225,${0.3 * k})`} />
    </g>
  );
};

// The real product: soft white squeeze-silicone lantern, grey top loop, cord, black ring clip. Hung at (x,y) = ring top.
const Lantern: React.FC<{ x: number; y: number; s?: number; on?: number; sway?: number }> = ({ x, y, s = 1, on = 1, sway = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${sway}) scale(${s})`}>
    <circle cx={0} cy={26} r={24} fill="none" stroke="#1d1f22" strokeWidth={8} />
    <rect x={-5} y={48} width={10} height={26} rx={3} fill="#1d1f22" />
    <path d="M0,74 L0,190" stroke="#3a352c" strokeWidth={5} strokeDasharray="7 4" />
    <path d="M-22,214 Q-22,188 0,188 Q22,188 22,214" stroke="#9a9a96" strokeWidth={9} fill="none" />
    <path d="M-58,232 Q-62,210 -30,206 L30,206 Q62,210 58,232 Q74,300 54,340 Q30,370 0,370 Q-30,370 -54,340 Q-74,300 -58,232 Z" fill={on > 0.5 ? "#fff3d6" : "#ece8df"} />
    <path d="M-40,240 Q-50,290 -36,330" stroke="#ffffff" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
    <ellipse cx={0} cy={366} rx={40} ry={7} fill="#c9c4b8" />
  </g>
);

const WarmGlow: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) =>
  k <= 0 ? null : (
    <AbsoluteFill style={{ mixBlendMode: "screen", pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle, rgba(255,214,150,${0.75 * k}) 0%, rgba(255,190,120,${0.28 * k}) 38%, rgba(255,190,120,0) 70%)` }} />
    </AbsoluteFill>
  );

// A hand in a teal sleeve reaching up (screen units).
const Hand: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <path d="M0,0 L-260,700" stroke={GRACE.jacket} strokeWidth={150} strokeLinecap="round" />
    <path d="M-20,40 L-70,180" stroke={GRACE.jacketShade} strokeWidth={156} />
    <ellipse cx={20} cy={-40} rx={70} ry={58} fill={GRACE.skin} />
    <path d="M60,-70 q40,-10 50,20 M50,-30 q40,-6 46,22" stroke={GRACE.skinShade} strokeWidth={14} fill="none" strokeLinecap="round" />
  </g>
);

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);

const NIGHT = { top: "#0f1a2e", mid: "#22385a", low: "#3d5778", sun: [820, 380] as [number, number], sunR: 30, sunCol: "#f2f4ff", glow: "#7f95b8" };

// ============ S1 HOOK WIDE: winter camp at night, a hard white beam sweeps inside the tent (0 - 2.92) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x - t * 16, y: hh.y, zoom: mix(1.03, 1.1, t / 2.92), rot: hh.rot };
  const g = 1520;
  const on = at(t, [1.3, 1.45], [0, 1]);
  const sweep = Math.sin(t * 5) * 90;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NIGHT} uid="a" treeY={g - 240} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Svg>
          <Tent x={560} y={g + 10} s={2.3} />
          {/* the hard beam seen through the tent wall */}
          <g opacity={on}>
            <path d={`M${470},${g - 300} L${700 + sweep},${g - 520} L${760 + sweep},${g - 400} Z`} fill="rgba(255,252,230,0.55)" />
            <circle cx={470} cy={g - 300} r={26} fill="#fffbe6" opacity={0.9} />
            <ellipse cx={730 + sweep} cy={g - 460} rx={70} ry={50} fill="rgba(255,252,235,0.5)" />
          </g>
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#13202a" side="right" />
      </Plane>
      <Particles seed={2511} n={18} col="#ffffff" fall={8} />
      <LowScrim />
      <Grade sunX={560} sunY={1250} warm="235,240,255" cool="20,30,70" vignette={0.55} />
      <Title text={"Her headlamp woke\nthe whole tent."} t={t} t0={0} top={110} size={116} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: the beam hits Maya's face in her sleeping bag, she squints (2.92 - 5.08) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4, 0.3);
  const hit = at(t, [3.3, 3.5], [0, 1]);
  const cam: Cam = { x: hh.x + (t > 3.35 && t < 3.6 ? Math.sin(t * 90) * 5 : 0), y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.02], outExpo) + lt * 0.01, rot: hh.rot };
  return (
    <AbsoluteFill style={{ background: TENT.wall }}>
      <Plane cam={cam} depth={1}>
        <TentInside y={1500} frost={0.5} />
        <Subject rimX={5} col="rgba(255,250,225,0.8)">
          <Svg>
            <FaceCU cx={560} cy={900} s={3.3} o={MAYA} t={t} eyes={hit > 0.5 ? "squint" : "tired"} hat={[MAYA.cap, MAYA.capShade]} collar={BAG.c} collarShade={BAG.s} />
            {/* sleeping bag pulled up to her chin */}
            <path d="M-100,1700 L-100,1300 Q540,1150 1180,1300 L1180,1700 Z" fill={BAG.c} />
            <path d="M-100,1300 Q540,1150 1180,1300" stroke={BAG.s} strokeWidth={30} fill="none" />
          </Svg>
        </Subject>
        <Svg>
          <Beam from={[-120, 380]} to={[560, 880]} w={210} k={hit} />
        </Svg>
      </Plane>
      <WarmGlow x={560} y={860} r={380} k={0} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 52% 45%, rgba(255,252,235,${0.35 * hit}) 0%, rgba(255,252,235,0) 40%)` }} />
      <Particles seed={2512} n={10} col="#ffffff" fall={3} bokeh />
      <Grade sunX={200} sunY={400} warm="240,244,255" cool="20,30,60" vignette={0.6} />
      <Chip text="Beam in her eyes" t={t} t0={3.7} x={60} y={170} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the fix, Grace hangs the soft lantern from the roof loop, the tent turns warm (5.08 - 8.5) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.08, lt / 3.4), rot: hh.rot };
  const up = at(t, [5.2, 6.2], [0, 1], outExpo);
  const on = at(t, [6.7, 7.0], [0, 1]);
  const ly = mix(900, 260, up);
  return (
    <AbsoluteFill style={{ background: TENT.wall }}>
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={2600} fill={TENT.wall} />
          <path d="M-300,1700 L540,-300 L1400,1700 Z" fill={TENT.wall2} />
          <path d="M540,-300 L540,1700" stroke="#1a2638" strokeWidth={12} />
          {/* roof loop at the peak seam */}
          <path d="M520,150 Q540,215 560,150" stroke="#9aa6b8" strokeWidth={10} fill="none" />
          <rect x={516} y={130} width={48} height={26} rx={6} fill="#56637a" />
        </Svg>
        <Subject rimX={5} col="rgba(255,226,180,0.85)">
          <Svg>
            <Lantern x={540} y={ly - 40} s={1.7} on={on} sway={Math.sin(t * 2.4) * 3 * up} />
            <g opacity={at(t, [7.4, 7.9], [1, 0])}>
              <Hand x={590} y={ly + 215} rot={-40} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <WarmGlow x={540} y={720} r={720} k={on} />
      <AbsoluteFill style={{ background: `rgba(255,170,90,${0.12 * on})`, mixBlendMode: "screen" }} />
      <Particles seed={2513} n={12} col="#fff3d6" fall={-3} bokeh />
      <Grade sunX={540} sunY={700} warm="255,220,170" cool="20,30,60" vignette={0.55} />
      <Chip text="The fix" t={t} t0={5.2} x={60} y={170} icon="none" big />
      <Chip text="Soft, low light" t={t} t0={6.8} x={60} y={300} icon="check" big />
      <Chip text="Hung from the roof" t={t} t0={7.7} x={60} y={430} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 MEDIUM: outside, Grace walks with her headlamp, the tent glows softly behind her (8.5 - 10.85) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x + lt * 12, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.04], outExpo), rot: hh.rot };
  const g = 1540;
  const p: HikerProps = { x: 340 + lt * 40, y: g + 20, scale: 2.3, phase: t * 3, walk: 0.5, lean: 0.06, poles: false };
  const lp = lampPos(p);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NIGHT} uid="d" treeY={g - 260} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Svg>
          <Tent x={860} y={g - 20} s={1.4} glow={1} />
          <Beam from={lp} to={[lp[0] + 380, g + 40]} w={120} k={1} />
        </Svg>
        <Subject rimX={5} col="rgba(255,214,160,0.85)">
          <Person {...p} outfit={GRACE} expression="happy" noPack />
          <Svg>
            <HeadLamp p={p} on={1} />
          </Svg>
        </Subject>
      </Plane>
      <WarmGlow x={860} y={g - 160} r={330} k={0.8} />
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#13202a" side="left" />
      </Plane>
      <Rays x={860} y={g - 200} strength={0.18} col="255,214,160" />
      <Particles seed={2514} n={16} col="#ffffff" fall={7} />
      <LowScrim />
      <Grade sunX={860} sunY={1350} warm="255,214,170" cool="20,30,70" vignette={0.55} />
      <Chip text="Headlamp: outside" t={t} t0={9.0} x={60} y={170} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/mini-camping-lantern-cut.png"
      cutoutH={760}
      spec="SQUEEZE SILICONE · USB RECHARGEABLE"
      name={
        <>
          Mini Camping
          <br />
          Lantern
        </>
      }
      nameSize={104}
      price="$22.99"
      save="Save this for your next camp"
    />
  );
};

export const V251: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.0} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.92} to={5.16} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.92} />
    </Scene>
    <Scene from={5.08} to={8.58} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.08} />
    </Scene>
    <Scene from={8.5} to={10.95} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={8.5} />
    </Scene>
    <Scene from={10.85} to={15.4} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.92, 1600],
        [2.92, 5.08, 1600],
        [5.08, 8.5, 1600],
        [8.5, 10.85, 1600],
      ]}
    />
  </AbsoluteFill>
);
