// V266: "Fell in deep snow. Phone soaked." Short format (16.6 s, 40 words), cinematic C01 style, deep snow in a winter forest.
// Product: Waterproof Dry Bag, from $16.99 (live Shopify). End card: real product cut-out (as V115).
// Advice (plain): snow that gets into pockets melts on body heat; keep the phone, map and spare gloves sealed in a dry bag. No numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject } from "../fall";
import { SNOW, SNOW2, STORM, WGOLD, WINTER, WinterBackdrop } from "../winter";
import { LockPhone } from "../trip";
import vo from "../vo/v266.json";

const words = vo.words as unknown as Word[];

const ETHAN: Outfit = {
  ...GUIDE,
  skin: "#D9A07C",
  skinShade: "#BB8360",
  hair: "#3a2618",
  ponytail: null,
  beard: "#3a2618",
  cap: "#C23A32",
  capShade: "#962a24",
  jacket: "#2F5D7C",
  jacketShade: "#244a63",
  pants: "#3a3f47",
  pantsShade: "#2a2e34",
  boot: "#5a3e2a",
  sole: "#2a2421",
  pack: "#7a3a2e",
  packShade: "#5e2c23",
  glove: "#2a2a2a",
};

const BAG = "#F2C531";
const BAG2 = "#D9AC1E";

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.5) 42%, rgba(12,22,28,0.5) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Deep snow field with soft drifts (screen coords).
const DeepSnow: React.FC<{ y: number }> = ({ y }) => (
  <Svg>
    <path d={`M-300,${y} Q200,${y - 60} 560,${y - 10} Q900,${y + 40} 1380,${y - 30} L1380,2400 L-300,2400 Z`} fill={SNOW} />
    <path d={`M-300,${y + 120} Q300,${y + 60} 700,${y + 130} Q1000,${y + 180} 1380,${y + 120}`} stroke={SNOW2} strokeWidth={30} fill="none" opacity={0.7} />
    <path d={`M-300,${y + 300} Q260,${y + 250} 640,${y + 320} Q1000,${y + 380} 1380,${y + 300}`} stroke={SNOW2} strokeWidth={24} fill="none" opacity={0.5} />
  </Svg>
);

// Snow chunks thrown up by the fall.
const Burst: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g opacity={1 - k}>
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI;
      return <circle key={i} cx={x + Math.cos(a) * k * 320} cy={y - Math.sin(a) * k * 260 + k * k * 120} r={14 + (i % 3) * 8} fill="#ffffff" />;
    })}
  </g>
);

const Drips: React.FC<{ x: number; y: number; t: number; w: number; on?: number }> = ({ x, y, t, w, on = 1 }) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const k = (t * 1.3 + i * 0.27) % 1;
      return <ellipse key={i} cx={x - w / 2 + (i * w) / 3} cy={y + k * 220} rx={9} ry={14} fill="#cfe9f7" opacity={on * (1 - k)} />;
    })}
  </g>
);

const Glove: React.FC<{ x: number; y: number; s?: number; rot?: number; wet?: number }> = ({ x, y, s = 1, rot = 0, wet = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-60,120 L-60,-20 L-80,-60 Q-90,-80 -70,-86 Q-54,-88 -44,-60 L-44,-120 Q-44,-140 -28,-140 Q-12,-140 -12,-120 L-12,-140 Q-12,-160 4,-160 Q20,-160 20,-140 L20,-126 Q20,-146 36,-146 Q52,-146 52,-126 L52,-100 Q52,-116 66,-116 Q80,-116 80,-96 L80,120 Z" fill="#3a3a3a" />
    <rect x={-64} y={90} width={148} height={40} rx={8} fill="#2a2a2a" />
    <path d="M-60,120 L-60,-20 L80,-20 L80,120 Z" fill="#0f1a22" opacity={0.35 * wet} />
  </g>
);

// Folded paper trail map.
const MapFold: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-110} y={-150} width={220} height={300} rx={6} fill="#f1ead8" />
    <path d="M-110,-50 L110,-50 M-110,50 L110,50 M0,-150 L0,150" stroke="#d6cbb0" strokeWidth={4} />
    <path d="M-80,110 Q-40,20 10,40 Q60,60 70,-100" stroke="#c23a32" strokeWidth={8} fill="none" strokeDasharray="16 10" />
    <path d="M-90,-120 Q-30,-90 20,-120 Q60,-140 90,-110" stroke="#7fa06a" strokeWidth={6} fill="none" />
  </g>
);

// Roll-top dry bag (screen coords, base centre). roll 0..3 folds; open shows the mouth.
const DryBag: React.FC<{ x: number; y: number; s?: number; roll: number; open?: number }> = ({ x, y, s = 1, roll, open = 0 }) => {
  const H = 520 - Math.min(3, roll) * 50;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={20} cy={10} rx={200} ry={30} fill="rgba(0,0,0,0.22)" />
      <path d={`M-170,0 L-170,${-H + 60} Q-170,${-H} -110,${-H} L110,${-H} Q170,${-H} 170,${-H + 60} L170,0 Z`} fill={BAG} />
      <path d={`M60,0 L60,${-H} L110,${-H} Q170,${-H} 170,${-H + 60} L170,0 Z`} fill={BAG2} />
      <rect x={-140} y={-H + 30} width={26} height={H - 60} rx={12} fill="#fff2b0" opacity={0.5} />
      {open > 0 && <ellipse cx={0} cy={-H} rx={170} ry={40 * open} fill="#3a3220" />}
      {Array.from({ length: Math.floor(roll) }, (_, i) => (
        <rect key={i} x={-182} y={-H - 34 - i * 30} width={364} height={40} rx={18} fill={i % 2 ? BAG2 : "#e8ba28"} />
      ))}
      {roll >= 3 && (
        <g>
          <rect x={-200} y={-H - 128} width={60} height={44} rx={10} fill="#222" />
          <rect x={140} y={-H - 128} width={60} height={44} rx={10} fill="#222" />
        </g>
      )}
    </g>
  );
};

// ============ S1 HOOK WIDE: Ethan topples sideways into deep snow (0 - 3.3) ============
const S1: React.FC = () => {
  const t = useT();
  const fall = at(t, [0.5, 1.2], [0, 1], outExpo);
  const hh = handheld(t, 0.45);
  const shake = t > 1.0 && t < 1.4 ? Math.sin(t * 90) * 8 : 0;
  const cam: Cam = { x: hh.x + t * 12, y: hh.y + shake, zoom: mix(1.03, 1.09, t / 3.3), rot: hh.rot };
  const g = 1340;
  const p: HikerProps = { x: 250, y: g + 60, scale: 2.0, phase: 1.2, walk: fall > 0 ? 0.2 : 0.5, lean: 0.06, poles: false, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="a" treeY={g - 120} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <DeepSnow y={g} />
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <g transform={`rotate(${mix(0, 74, fall)},${p.x},${p.y})`}>
            <Person {...p} outfit={ETHAN} expression={fall > 0.5 ? "tired" : "neutral"} />
          </g>
        </Subject>
        <Svg>
          <path d={`M60,${g + 110} Q300,${g + 40} 560,${g + 90} Q800,${g + 150} 1100,${g + 80} L1100,2400 L60,2400 Z`} fill={SNOW} opacity={fall} />
          <Burst x={640} y={g + 40} k={at(t, [1.0, 2.0], [0, 1])} />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="right" />
      </Plane>
      <Particles seed={2661} n={18} col="#ffffff" fall={10} bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="236,236,232" cool="30,45,80" vignette={0.5} />
      <Title text={"Fell in\ndeep snow.\nPhone soaked."} t={t} t0={0} top={110} size={124} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: snow packed into the open jacket pocket, melting (3.3 - 5.4) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.03], outExpo), rot: hh.rot };
  const melt = at(t, [3.6, 5.2], [0, 1]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="b" treeY={1300} blur={14} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <Svg>
            {/* jacket front filling the frame */}
            <path d="M-100,560 Q540,480 1180,560 L1180,2000 L-100,2000 Z" fill={ETHAN.jacket} />
            <path d="M520,520 L560,520 L560,2000 L520,2000 Z" fill={ETHAN.jacketShade} />
            <rect x={530} y={520} width={20} height={1480} fill="#9aa3aa" opacity={0.7} />
            {/* open hip pocket */}
            <path d="M600,1080 L1000,1040 L1020,1420 L620,1460 Z" fill={ETHAN.jacketShade} />
            <path d="M600,1080 L1000,1040" stroke="#1a2c3a" strokeWidth={14} />
            {/* phone sticking out of the pocket */}
            <g transform="translate(800,1060) rotate(-6)">
              <rect x={-90} y={-160} width={180} height={300} rx={24} fill="#1d2126" />
              <rect x={-76} y={-146} width={152} height={272} rx={16} fill="#2a3540" />
              <rect x={-76} y={-146} width={152} height={272} rx={16} fill="#9fd0ea" opacity={0.25 * melt} />
            </g>
            <path d="M600,1080 L1000,1040 L1004,1110 L604,1150 Z" fill={ETHAN.jacket} />
            {/* snow clump on the pocket, shrinking as it melts */}
            <g opacity={1 - melt * 0.6}>
              <ellipse cx={780} cy={1050} rx={mix(220, 150, melt)} ry={mix(80, 50, melt)} fill="#ffffff" />
              <ellipse cx={900} cy={1010} rx={mix(120, 70, melt)} ry={mix(60, 36, melt)} fill="#f3f6f8" />
              <ellipse cx={680} cy={1020} rx={mix(90, 50, melt)} ry={mix(44, 26, melt)} fill="#eef2f5" />
            </g>
            <path d="M620,1460 L1020,1420 L1020,1700 L620,1740 Z" fill="#1a2c3a" opacity={0.4 * melt} />
            <Drips x={810} y={1440} t={t} w={300} on={melt} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2662} n={14} col="#ffffff" fall={8} bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="236,236,232" cool="30,45,80" vignette={0.55} />
      <Chip text="Snow in the pocket" t={t} t0={3.4} x={60} y={170} icon="none" big />
      <Chip text="Body heat melts it" t={t} t0={4.4} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: wet phone and soaked spare gloves in his hands (5.4 - 7.7) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4, 0.25);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 2.3), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="c" treeY={1300} blur={16} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <Svg>
            <path d="M-200,1500 L340,1300 L380,1460 L-200,1700 Z" fill={ETHAN.jacket} />
            <ellipse cx={400} cy={1330} rx={110} ry={90} fill={ETHAN.skin} />
            <g transform="translate(470,1120) rotate(8) scale(0.72)">
              <rect x={-190} y={-380} width={380} height={760} rx={50} fill="#1d2126" />
              <rect x={-170} y={-350} width={340} height={700} rx={30} fill="#26323c" />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <ellipse key={i} cx={-120 + ((i * 73) % 240)} cy={-280 + i * 90} rx={16 + (i % 3) * 6} ry={22 + (i % 2) * 8} fill="#bfe3f5" opacity={0.75} />
              ))}
              <path d="M-170,-350 L170,350" stroke="#3b4a56" strokeWidth={4} opacity={0.6} />
            </g>
            <Drips x={470} y={1420} t={t} w={160} />
            <Glove x={820} y={1300} s={1.6} rot={18} wet={1} />
            <Drips x={840} y={1520} t={t + 0.3} w={160} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2663} n={18} col="#ffffff" fall={10} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="220,228,240" cool="30,45,80" vignette={0.6} />
      <Readout label="PHONE AND SPARE GLOVES" value="SOAKED" ok={false} t={t} t0={5.6} x={60} y={170} pulseAt={6.0} />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the rule, phone, map and gloves into a dry bag, roll it shut (7.7 - 10.0) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 2.3), rot: hh.rot };
  const d1 = at(t, [7.8, 8.3], [0, 1], outExpo);
  const d2 = at(t, [8.2, 8.7], [0, 1], outExpo);
  const d3 = at(t, [8.6, 9.1], [0, 1], outExpo);
  const roll = at(t, [9.1, 9.9], [0, 3]);
  const top = 1500 - 520;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={1250} blur={14} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1480} width={1480} height={900} fill={SNOW} />
        </Svg>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Svg>
            <DryBag x={540} y={1500} s={1.2} roll={roll} open={roll < 0.5 ? 1 : 0} />
            {d1 < 1 && <LockPhone x={mix(200, 540, d1)} y={mix(500, top + 60, d1)} s={0.4} rot={mix(-20, 0, d1)} uid="v266" time="2:14" />}
            {d2 < 1 && <MapFold x={mix(880, 540, d2)} y={mix(520, top + 60, d2)} s={0.9} rot={mix(15, 0, d2)} />}
            {d3 < 1 && <Glove x={mix(300, 540, d3)} y={mix(560, top + 60, d3)} s={1.0} rot={mix(-25, 0, d3)} />}
          </Svg>
        </Subject>
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1] - 200} strength={0.3} col="255,236,200" />
      <Particles seed={2664} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={500} warm="255,226,180" vignette={0.5} />
      <Chip text="The rule" t={t} t0={7.8} x={60} y={170} icon="none" big />
      <Chip text="Phone, map, spare gloves" t={t} t0={8.4} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 MEDIUM: Ethan walks on through the snow, dry bag in hand, gold light (10.0 - 12.35) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x + lt * 14, y: hh.y, zoom: mix(1.02, 1.07, lt / 2.35), rot: hh.rot };
  const g = 1500;
  const ph = t * 3;
  const p: HikerProps = { x: 420 + lt * 60, y: g + 60, scale: 2.4, phase: ph, walk: 0.6, lean: 0.05, poles: false, handOverride: [70, 10], breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="e" treeY={g - 120} t={t} snow={1} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.28} col="255,236,200" />
      <Plane cam={cam} depth={1}>
        <DeepSnow y={g} />
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={ETHAN} expression="happy" />
          <DryBag x={p.x + 170} y={p.y - 120} s={0.32} roll={3} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="left" />
      </Plane>
      <Particles seed={2665} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="255,232,196" vignette={0.5} />
      <Readout label="IN WINTER, KEEP THEM IN A" value="DRY BAG" ok={true} t={t} t0={10.1} x={60} y={170} />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/waterproof-dry-bag-cut.png"
      spec="ROLL-TOP · TAPED SEAMS · 3L TO 75L"
      name={
        <>
          Waterproof
          <br />
          Dry Bag
        </>
      }
      nameSize={104}
      price="from $16.99"
      save="Save this before your next snow hike"
    />
  );
};

export const V266: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.38} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.3} to={5.48} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.3} />
    </Scene>
    <Scene from={5.4} to={7.78} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.4} />
    </Scene>
    <Scene from={7.7} to={10.08} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={7.7} />
    </Scene>
    <Scene from={10.0} to={12.4} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={10.0} />
    </Scene>
    <Scene from={12.25} to={16.6} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.3, 1600],
        [3.3, 7.7, 1600],
        [7.7, 12.25, 1600],
      ]}
    />
  </AbsoluteFill>
);
