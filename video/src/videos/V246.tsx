// V246: "Ice on the ledge. One cable." Short format (16.8 s, 39 words), cinematic C01 style, Alum Cave Trail in the Smokies in January.
// Product: Great Smoky Mountains Trip Pack — Planning Guide + 10 GPX Day Hikes, $19.99 (live Shopify). End card: store photo (boxed, as V181).
// Advice (conservative): above Alum Cave the trail runs along narrow rock ledges with cable handholds; in winter they can be iced.
// Check trail conditions, carry traction, and turn around where ice covers the ledge. No numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry } from "../Hiker";
import { Person, JAKE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, freeHand, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { FrostTrail, WinterBackdrop } from "../winter";
import { BootClose } from "../icy";
import { PlanPage } from "../home";
import vo from "../vo/v246.json";

const words = vo.words as unknown as Word[];

const SMOKY: Sky = { top: "#3d5f86", mid: "#a9bfd2", low: "#e6ecef", sun: [800, 380], sunR: 42, sunCol: "#fffcef", glow: "#ece6d6" };

const CHRIS: Outfit = {
  ...JAKE,
  skin: "#D9A77F",
  skinShade: "#BB8962",
  hair: "#3a2516",
  beard: "#3a2516",
  cap: "#B8453A",
  capShade: "#93362d",
  jacket: "#2F6E8E",
  jacketShade: "#245670",
  pants: "#3a3530",
  pantsShade: "#2a2622",
  pack: "#C98B3A",
  packShade: "#a06d2a",
  glove: "#2a2a2a",
  boot: "#5a3e2c",
  sole: "#231d19",
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);

const toScreen = (p: HikerProps, q: readonly number[]): [number, number] => {
  const s = p.scale ?? 1;
  return [p.x + q[0] * s, p.y + (q[1] - 182) * s];
};
const handOf = (p: HikerProps, i: number) => toScreen(p, hikerGeometry(p).arms[i].hand);

// The big concave bluff of Alum Cave (screen coords), with icicles along its lip.
const Bluff: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-520,0 L-520,-760 Q-120,-900 420,-780 L520,-700 L520,0 Z" fill="#6c625a" />
    <path d="M-420,0 Q-440,-380 -300,-560 Q0,-660 300,-560 Q440,-380 420,0 Z" fill="#3f3833" />
    <path d="M-420,0 Q-440,-380 -300,-560 Q0,-660 300,-560" stroke="#7d7268" strokeWidth={14} fill="none" />
    {[-700, -650, -600].map((yy, i) => (
      <path key={i} d={`M-500,${yy + i * 20} Q0,${yy - 60} 500,${yy + 10}`} stroke="#7a6f66" strokeWidth={8} fill="none" opacity={0.7} />
    ))}
    {Array.from({ length: 12 }, (_, i) => {
      const xx = -300 + i * 54;
      const yy = -560 - Math.sin((i / 11) * Math.PI) * 90 + 6;
      return <path key={`i${i}`} d={`M${xx - 7},${yy} L${xx},${yy + 40 + (i % 3) * 22} L${xx + 7},${yy} Z`} fill="#e6f2f8" opacity={0.9} />;
    })}
    <path d="M-520,-760 Q-120,-900 420,-780 L520,-700" stroke="#f4f8fa" strokeWidth={22} fill="none" strokeLinecap="round" />
  </g>
);

// Cliff wall above a narrow ledge, a steel cable bolted along the wall at hand height, ice glaze on the ledge (screen coords).
const Ledge: React.FC<{ y: number; cableY: number; ice: number; t: number; iceFrom?: number }> = ({ y, cableY, ice, t, iceFrom = -300 }) => (
  <Svg>
    {/* far valley ridges below the ledge */}
    <path d={`M-300,${y + 260} Q100,${y + 180} 400,${y + 240} Q800,${y + 160} 1400,${y + 230} L1400,2400 L-300,2400 Z`} fill="#7f97ad" opacity={0.85} />
    <path d={`M-300,${y + 380} Q200,${y + 300} 600,${y + 360} Q1000,${y + 300} 1400,${y + 350} L1400,2400 L-300,2400 Z`} fill="#5f7a91" opacity={0.9} />
    {/* the wall */}
    <path d={`M-300,-300 L1400,-300 L1400,${y} L-300,${y} Z`} fill="#665c54" />
    {[0.12, 0.3, 0.5, 0.72].map((k, i) => (
      <path key={i} d={`M-300,${y * k + 40} Q300,${y * k - 10} 700,${y * k + 30} T1400,${y * k + 10}`} stroke="#786c62" strokeWidth={12} fill="none" />
    ))}
    {[120, 480, 860].map((xx, i) => (
      <path key={`c${i}`} d={`M${xx},${y * 0.2} L${xx + 30},${y * 0.55} L${xx - 10},${y * 0.9}`} stroke="#4e463f" strokeWidth={8} fill="none" />
    ))}
    {/* ice streaks running down the wall */}
    {[220, 640, 1000].map((xx, i) => (
      <path key={`s${i}`} d={`M${xx},${y * 0.55} Q${xx - 40},${y * 0.75} ${xx + 20},${y * 0.88} T${xx - 10},${y - 4}`} stroke="#dbeef6" strokeWidth={44} fill="none" opacity={0.3 * ice} strokeLinecap="round" />
    ))}
    {/* cable + bolts */}
    {[-100, 260, 620, 980, 1340].map((xx, i) => (
      <g key={`b${i}`}>
        <rect x={xx - 10} y={cableY - 40} width={20} height={44} rx={6} fill="#3a3f44" />
        <circle cx={xx} cy={cableY - 40} r={12} fill="#8d949a" />
      </g>
    ))}
    <path d={`M-300,${cableY - 30} Q-100,${cableY - 10} 260,${cableY - 36} Q440,${cableY - 12} 620,${cableY - 36} Q800,${cableY - 12} 980,${cableY - 36} Q1160,${cableY - 12} 1400,${cableY - 34}`} stroke="#9aa2a8" strokeWidth={9} fill="none" />
    {/* ledge */}
    <path d={`M-300,${y} L1400,${y} L1400,${y + 70} Q900,${y + 110} 500,${y + 80} Q100,${y + 120} -300,${y + 90} Z`} fill="#4f4842" />
    <rect x={Math.max(-300, iceFrom)} y={y - 6} width={1700} height={26} rx={8} fill="#cfe6f0" opacity={ice} />
    {[0, 1, 2, 3].map((i) => (
      <path key={`g${i}`} d={`M${Math.max(-200, iceFrom + 60) + i * 320},${y + 4} l180,0`} stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={ice * (0.5 + 0.4 * Math.sin(t * 5 + i))} />
    ))}
    {Array.from({ length: 10 }, (_, i) => (
      <path key={`ic${i}`} d={`M${-240 + i * 170},${y + 80} l9,${44 + (i % 3) * 20} l9,${-44 - (i % 3) * 20} Z`} fill="#e6f2f8" opacity={0.85} />
    ))}
  </Svg>
);

// ============ S1 HOOK WIDE: Chris climbs toward the Alum Cave bluff in January (0 - 3.2) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 12, y: hh.y, zoom: mix(1.03, 1.1, t / 3.2), rot: hh.rot };
  const g = 1500;
  const ph = t * 3.0;
  const p: HikerProps = { x: 330 + t * 34, y: g + 30, scale: 2.0, phase: ph, walk: 0.7, lean: 0.08, poles: false, handOverride: freeHand(ph, 0.5) };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={SMOKY} uid="a" treeY={1080} t={t} snow={0.8} />
      <Plane cam={cam} depth={0.85} blur={2.5}>
        <Svg>
          <Bluff x={640} y={1360} s={0.95} />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={0.8} />
        <Subject rimX={5} col="rgba(240,248,252,0.85)">
          <Person {...p} outfit={CHRIS} expression="happy" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24403a" side="right" />
      </Plane>
      <Rays x={SMOKY.sun[0]} y={SMOKY.sun[1]} strength={0.2} col="245,250,255" />
      <Particles seed={2461} n={16} col="#ffffff" fall={8} />
      <LowScrim />
      <Grade sunX={800} sunY={380} warm="236,240,246" cool="30,45,80" />
      <Title text={"Ice on\nthe ledge.\nOne cable."} t={t} t0={0} top={110} size={130} />
    </AbsoluteFill>
  );
};

// ============ S2 MEDIUM: above the cave, the narrow ledge, his hand on the cable (3.2 - 4.9) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x - lt * 10, y: hh.y, zoom: mix(1.06, 1.12, lt / 1.7), rot: hh.rot };
  const g = 1380;
  const ph = t * 1.6;
  const p: HikerProps = { x: 470 + lt * 24, y: g + 10, scale: 2.4, phase: ph, walk: 0.3, lean: -0.02, poles: false, handOverride: [-4, -70], breathe: Math.sin(t * 3) * 1.6 };
  const hand = handOf(p, 1);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={SMOKY} uid="b" treeY={1700} t={t} snow={0.6} blur={4} />
      <Plane cam={cam} depth={1}>
        <Ledge y={g} cableY={hand[1] + 34} ice={1} t={t} />
        <Subject rimX={5} col="rgba(240,248,252,0.85)">
          <Person {...p} outfit={CHRIS} expression="tired" />
        </Subject>
      </Plane>
      <Particles seed={2462} n={12} col="#ffffff" fall={8} />
      <LowScrim />
      <Grade sunX={800} sunY={380} warm="228,236,246" cool="30,45,80" vignette={0.55} />
      <Chip text="Above the cave" t={t} t0={3.3} x={60} y={170} icon="none" big />
      <Chip text="Narrow ledges" t={t} t0={4.25} x={60} y={300} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: his boot on the glazed rock, it slides (4.9 - 6.64) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const slip = at(t, [5.55, 5.8, 6.2], [0, 1, 0.85], outExpo);
  const hh = handheld(t, 0.3, at(t, [5.55, 5.65, 6.0], [0, 1, 0]) * 1.4);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.04, 1.1, lt / 1.74), rot: hh.rot };
  return (
    <AbsoluteFill style={{ background: "#4a443f" }}>
      <Plane cam={cam} depth={0.5} blur={10}>
        <Svg>
          <rect x={-300} y={-300} width={1700} height={1700} fill="#5d554e" />
          {[200, 520, 840].map((yy, i) => (
            <path key={i} d={`M-300,${yy} Q400,${yy - 40} 1400,${yy + 20}`} stroke="#6f655d" strokeWidth={30} fill="none" />
          ))}
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-300} y={1370} width={1700} height={1000} fill="#4f4842" />
          <rect x={-300} y={1360} width={1700} height={70} rx={14} fill="#cfe6f0" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${-150 + i * 330},${1380 + (i % 2) * 18} l240,-6`} stroke="#ffffff" strokeWidth={12} strokeLinecap="round" opacity={0.6 + 0.3 * Math.sin(t * 5 + i)} />
          ))}
          <BootClose toe={0} heel={0} y={60} slipX={slip * 150} pants={CHRIS.pants} pantsShade={CHRIS.pantsShade} boot={CHRIS.boot} sole={CHRIS.sole} />
          {slip > 0 &&
            [0, 1, 2].map((i) => (
              <line key={`m${i}`} x1={200 - i * 30} y1={1350 + i * 16} x2={200 - i * 30 - 220 * slip} y2={1350 + i * 16} stroke="#ffffff" strokeWidth={9} strokeLinecap="round" opacity={0.9} />
            ))}
        </Svg>
      </Plane>
      <Particles seed={2463} n={10} col="#ffffff" fall={8} bokeh />
      <LowScrim />
      <Grade sunX={700} sunY={400} warm="222,232,242" cool="30,45,80" vignette={0.55} />
      <Chip text="Glazed with ice" t={t} t0={5.5} x={60} y={170} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the rule, written down before the trip (6.64 - 8.45) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.05, lt / 1.8), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={SMOKY} uid="d" treeY={1250} blur={14} t={t} snow={0.8} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={4} col="rgba(240,248,252,0.7)">
          <Svg>
            <g transform="translate(130,470) rotate(-2) scale(1.3)">
              <PlanPage title="WINTER LEDGES" x={0} y={0} w={600} rows={[["Trail conditions", "Check first"], ["Traction", "Carry it"], ["Ice on the ledge", "Turn around"]]} t={t} t0={7.15} gap={0.4} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2464} n={10} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={380} warm="236,240,246" cool="30,45,80" vignette={0.55} />
      <Chip text="The rule" t={t} t0={6.7} x={60} y={170} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S5 CLOSE-UP: traction goes on the boot (8.45 - 9.6) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 1.15), rot: hh.rot };
  const toe = at(t, [8.5, 8.85], [0, 1], outExpo);
  const heel = at(t, [8.9, 9.35], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={SMOKY} uid="e" treeY={900} t={t} blur={12} snow={0.8} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-400} y={1200} width={1880} height={900} fill="#e8f0f4" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${-60 + i * 420},${1420 + i * 50} l240,-10`} stroke="#ffffff" strokeWidth={12} strokeLinecap="round" opacity={0.6 + 0.3 * Math.sin(t * 6 + i)} />
          ))}
          <BootClose toe={toe} heel={heel} hand={at(t, [8.85, 8.95, 9.4, 9.6], [0, 1, 1, 0])} pants={CHRIS.pants} pantsShade={CHRIS.pantsShade} boot={CHRIS.boot} sole={CHRIS.sole} />
        </Svg>
      </Plane>
      <Particles seed={2465} n={12} col="#ffffff" fall={12} />
      <LowScrim />
      <Grade sunX={800} sunY={500} warm="236,236,240" cool="30,45,80" vignette={0.5} />
      <Chip text="Carry traction" t={t} t0={8.55} x={60} y={170} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S6 MEDIUM: ice covers the ledge ahead, he turns around (9.6 - 12.3) ============
const S6: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.04, 1.1, lt / 2.7), rot: hh.rot };
  const g = 1380;
  const turned = t > 10.9;
  const back = at(t, [11.0, 12.3], [0, 1]);
  const ph = t * 2.6;
  const p: HikerProps = {
    x: mix(470, 400, at(t, [9.6, 10.5], [0, 1])) - back * 200 + (turned ? 0 : 0),
    y: g + 10,
    scale: 2.4,
    phase: ph,
    walk: turned ? 0.5 : at(t, [9.6, 10.4], [0.4, 0]),
    lean: 0.02,
    poles: false,
    handOverride: turned ? freeHand(ph, 0.5) : [-4, -70],
    breathe: Math.sin(t * 2) * 1.5,
  };
  const hand = handOf({ ...p, handOverride: [-4, -70] }, 1);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={SMOKY} uid="f" treeY={1700} t={t} snow={0.6} blur={4} />
      <Rays x={SMOKY.sun[0]} y={SMOKY.sun[1]} strength={0.24} col="245,250,255" />
      <Plane cam={cam} depth={1}>
        <Ledge y={g} cableY={hand[1] + 34} ice={1} iceFrom={640} t={t} />
        <Svg>
          {/* thick ice sheet across the ledge ahead */}
          <path d={`M640,${g - 30} Q900,${g - 70} 1400,${g - 60} L1400,${g + 24} L640,${g + 24} Z`} fill="#d6ecf5" opacity={0.95} />
          <path d={`M680,${g - 34} Q900,${g - 64} 1380,${g - 56}`} stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.8} />
        </Svg>
        <Subject rimX={5} col="rgba(240,248,252,0.85)">
          <Person {...p} outfit={CHRIS} expression={turned ? "happy" : "neutral"} flip={turned} />
        </Subject>
      </Plane>
      <Particles seed={2466} n={14} col="#ffffff" fall={8} />
      <LowScrim />
      <Grade sunX={800} sunY={380} warm="240,240,244" cool="30,45,80" vignette={0.5} />
      <Chip text="Ice covers the ledge?" t={t} t0={10.5} x={60} y={170} icon="x" big />
      <Chip text="Turn around" t={t} t0={11.1} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S7: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/great-smoky-mountains-trip-pack.jpg"
      photoH={720}
      spec="PLANNING GUIDE + 10 GPX DAY HIKES"
      name={
        <>
          Great Smoky
          <br />
          Mountains
          <br />
          Trip Pack
        </>
      }
      nameSize={82}
      price="$19.99"
      save="Save this before your winter trip"
    />
  );
};

export const V246: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.28} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.2} to={4.98} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.2} />
    </Scene>
    <Scene from={4.9} to={6.72} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={4.9} />
    </Scene>
    <Scene from={6.64} to={8.53} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={6.64} />
    </Scene>
    <Scene from={8.45} to={9.68} fadeIn={0.06} fadeOut={0.08}>
      <S5 off={8.45} />
    </Scene>
    <Scene from={9.6} to={12.4} fadeIn={0.06} fadeOut={0.1}>
      <S6 off={9.6} />
    </Scene>
    <Scene from={12.3} to={16.8} fadeOut={0}>
      <S7 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.2, 1600],
        [3.2, 4.9, 1600],
        [4.9, 6.64, 1660],
        [6.64, 8.45, 1600],
        [8.45, 9.6, 1660],
        [9.6, 12.3, 1600],
      ]}
    />
  </AbsoluteFill>
);
