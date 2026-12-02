// V262: "Bear Lake trail. Knee-deep snow." Short format (15.9 s, 41 words), cinematic C01 style, Rocky Mountain NP in January.
// Product: Rocky Mountain National Park — Trip Planning Guide, $9.99 (live Shopify). End card: store cover photo (boxed, as V94).
// Advice (plain, conservative): in winter the trails from Bear Lake are deep snow off the packed path; bring snowshoes or
// traction and stay on the packed route. Scenery is generic (frozen lake, peaks), no maps, no numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { WinterBackdrop, FrostTrail, SNOW, SNOW2 } from "../winter";
import { BootClose } from "../icy";
import vo from "../vo/v262.json";

const words = vo.words as unknown as Word[];

const COLD: Sky = { top: "#2d5c8a", mid: "#a1bdd4", low: "#eef1ee", sun: [300, 640], sunR: 46, sunCol: "#fffdf2", glow: "#eef0e6" };
const GOLD: Sky = { top: "#4f6f93", mid: "#e8b98a", low: "#ffe0ae", sun: [760, 640], sunR: 60, sunCol: "#fff6dc", glow: "#ffc77a" };

const TOM: Outfit = {
  ...GUIDE,
  skin: "#D9A57E",
  skinShade: "#B98660",
  hair: "#2b2018",
  ponytail: null,
  beard: null,
  cap: "#1f4e79",
  capShade: "#173d60",
  jacket: "#4F7A3A",
  jacketShade: "#3d602d",
  pants: "#454a52",
  pantsShade: "#33373d",
  boot: "#e6e8ea",
  sole: "#9aa0a6",
  pack: "#8a3b2e",
  packShade: "#6c2d23",
  glove: "#2f343a",
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.55) 40%, rgba(12,22,28,0.55) 72%, rgba(12,22,28,0) 100%)" }} />
);

// Frozen, snow-covered lake with a darker ice edge (screen coords).
const FrozenLake: React.FC<{ y: number }> = ({ y }) => (
  <Svg>
    <path d={`M-400,${y} Q540,${y - 40} 1480,${y} L1480,${y + 160} Q540,${y + 200} -400,${y + 160} Z`} fill="#dfe8ee" />
    <path d={`M-400,${y + 20} Q540,${y - 18} 1480,${y + 20}`} stroke="#b7c8d4" strokeWidth={8} fill="none" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${-100 + i * 320},${y + 70 + (i % 2) * 30} l180,-4`} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
    ))}
  </Svg>
);

const Snowshoes: React.FC<{ p: HikerProps }> = ({ p }) => {
  const g = hikerGeometry(p);
  return (
    <g transform={hikerTransform(p)}>
      {g.legs.map((l, i) => (
        <g key={i}>
          <ellipse cx={l.foot[0] + 6} cy={l.foot[1] + 4} rx={58} ry={13} fill="#2c3238" />
          <ellipse cx={l.foot[0] + 6} cy={l.foot[1] + 4} rx={50} ry={8} fill="#5f6b74" />
          <path d={`M${l.foot[0] - 40},${l.foot[1] + 4} L${l.foot[0] + 52},${l.foot[1] + 4}`} stroke="#e0b43c" strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

// ============ S1 HOOK WIDE: Tom at frozen Bear Lake in sneakers (0 - 3.15) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 12, y: hh.y, zoom: mix(1.03, 1.08, t / 3.15), rot: hh.rot };
  const g = 1520;
  const p: HikerProps = { x: 560 + t * 40, y: g + 40, scale: 2.1, phase: t * 3, walk: 0.55, lean: 0.03, poles: false, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={COLD} uid="a" treeY={g - 300} t={t} snow={1} />
      <Rays x={COLD.sun[0]} y={COLD.sun[1]} strength={0.26} col="255,246,225" />
      <Plane cam={cam} depth={0.7} blur={0.6}>
        <FrozenLake y={g - 230} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Svg>
          <rect x={-400} y={g + 10} width={1880} height={1000} fill={SNOW} />
          <path d={`M-400,${g + 30} L1480,${g + 30} L1480,${g + 120} L-400,${g + 120} Z`} fill="#e3e9ed" />
        </Svg>
        <Subject rimX={-5} col="rgba(255,240,215,0.85)">
          <Person {...p} outfit={TOM} expression="happy" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="right" />
      </Plane>
      <Particles seed={2621} n={16} col="#ffffff" fall={8} bokeh />
      <LowScrim />
      <Grade sunX={300} sunY={640} warm="250,240,222" cool="40,60,100" />
      <Title text={"Bear Lake trail.\nKnee-deep\nsnow."} t={t} t0={0} top={110} size={124} />
      <Chip text="Sneakers, January" t={t} t0={1.8} x={60} y={640} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE MEDIUM: one step off the packed path, he sinks to the knee (3.15 - 6.1) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const sink = at(t, [4.4, 5.4], [0, 290], outExpo);
  const hh = handheld(t, 0.3, t > 4.4 && t < 4.8 ? 1 : 0);
  const cam: Cam = { x: hh.x, y: hh.y - 40, zoom: mix(1.0, 1.08, lt / 2.95), rot: hh.rot };
  const puff = at(t, [4.4, 5.4], [0, 1]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={COLD} uid="b" treeY={1050} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1430} width={1480} height={1000} fill={SNOW2} />
        </Svg>
        <Subject rimX={5} col="rgba(255,240,215,0.8)">
          <Person x={660} y={1500 + sink} scale={3.2} phase={0.6} walk={0.35} lean={-0.05 + sink * 0.0004} poles={false} handOverride={sink > 100 ? [70, -30] : null} outfit={TOM} expression={sink > 100 ? "tired" : "neutral"} />
        </Subject>
        <Svg>
          {/* deep snow in front of the leg */}
          <path d="M-200,1500 Q200,1460 420,1490 Q560,1450 760,1480 Q1000,1450 1280,1490 L1280,2300 L-200,2300 Z" fill={SNOW} />
          <path d="M-200,1500 Q200,1460 420,1490 Q560,1450 760,1480 Q1000,1450 1280,1490" stroke="#ffffff" strokeWidth={14} fill="none" />
          <path d="M-200,1460 L1280,1420" stroke={SNOW2} strokeWidth={16} opacity={0.6} />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={560 + i * 70 + puff * (i - 2) * 60} cy={1480 - puff * (60 + (i % 2) * 50) + puff * puff * 80} r={14 + (i % 3) * 6} fill="#ffffff" opacity={puff > 0 ? 0.9 * (1 - puff) : 0} />
          ))}
        </Svg>
      </Plane>
      <Particles seed={2622} n={12} col="#ffffff" fall={10} bokeh />
      <LowScrim />
      <Grade sunX={300} sunY={640} warm="245,240,228" cool="40,60,100" vignette={0.55} />
      <Chip text="Off the packed path" t={t} t0={3.3} x={60} y={170} icon="x" big />
      <Readout label="SNOW" value="KNEE-DEEP" ok={false} t={t} t0={5.0} x={60} y={300} pulseAt={5.3} />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the rule, traction goes on over a boot (6.1 - 8.5) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y - 40, zoom: mix(1.0, 1.06, lt / 2.4), rot: hh.rot };
  const toe = at(t, [6.6, 7.3], [0, 1], outExpo);
  const heel = at(t, [7.4, 8.1], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={GOLD} uid="c" treeY={1150} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1330} width={1480} height={900} fill={SNOW} />
        </Svg>
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <Svg>
            <BootClose toe={toe} heel={heel} hand={at(t, [7.3, 7.45, 8.1, 8.3], [0, 1, 1, 0])} pants={TOM.pants} pantsShade={TOM.pantsShade} boot="#5a4030" sole="#211b17" glove={TOM.glove} />
          </Svg>
        </Subject>
      </Plane>
      <Rays x={760} y={640} strength={0.3} col="255,226,180" />
      <Particles seed={2623} n={12} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.55} />
      <Chip text="The rule" t={t} t0={6.2} x={60} y={170} icon="none" big />
      <Chip text="Snowshoes or traction" t={t} t0={7.4} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 MEDIUM: Tom on snowshoes on the packed route, gold light (8.5 - 11.4) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 20, y: hh.y, zoom: mix(1.0, 1.06, lt / 2.9), rot: hh.rot };
  const g = 1460;
  const p: HikerProps = { x: 400 + lt * 95, y: g + 30, scale: 2.3, phase: t * 3, walk: 0.7, lean: 0.05, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={GOLD} uid="d" treeY={g - 200} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-400} y={g - 30} width={1880} height={1100} fill={SNOW} />
          <path d={`M-400,${g + 10} L1480,${g + 10} L1480,${g + 110} L-400,${g + 110} Z`} fill="#e6dccd" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <ellipse key={i} cx={-200 + i * 160} cy={g + 60} rx={40} ry={10} fill="#d3c6b2" />
          ))}
          <path d={`M-400,${g - 10} Q200,${g - 60} 700,${g - 20} T1480,${g - 30}`} stroke="#ffffff" strokeWidth={40} fill="none" />
        </Svg>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={{ ...TOM, boot: "#5a4030", sole: "#211b17" }} expression="happy" />
          <Snowshoes p={p} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="left" />
      </Plane>
      <Rays x={GOLD.sun[0]} y={GOLD.sun[1]} strength={0.32} col="255,226,180" />
      <Particles seed={2624} n={14} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" />
      <Readout label="IN WINTER, STAY ON THE" value="PACKED ROUTE" ok={true} t={t} t0={8.8} x={60} y={170} />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/rocky-mountain-national-park-trip-planning-guide.jpg"
      photoH={800}
      spec="30 PAGES · PRINTABLE TRIP PLANNER"
      name={
        <>
          Rocky Mountain
          <br />
          Trip Guide
        </>
      }
      nameSize={96}
      price="$9.99"
      save="Save this before your Rocky trip"
    />
  );
};

export const V262: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.23} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.15} to={6.18} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.15} />
    </Scene>
    <Scene from={6.1} to={8.58} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={6.1} />
    </Scene>
    <Scene from={8.5} to={11.5} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={8.5} />
    </Scene>
    <Scene from={11.4} to={15.9} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.15, 1600],
        [3.15, 6.1, 1600],
        [6.1, 11.4, 1600],
      ]}
    />
  </AbsoluteFill>
);
