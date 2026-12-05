// V280: "Snack bar froze into a brick." Short format (16.4 s, 42 words), cinematic C01 style, cold winter lookout.
// Product: Winter Hiking Guide & Cold-Weather Checklist, $7.99 (live Shopify). End card: the real cover, cut out (as V221/V259).
// Advice (plain, standard): snack bars carried in an outside pocket can freeze hard on cold days; keep them in an inside jacket
// pocket, close to your body, so they stay soft enough to eat. No numbers, no medical claims. Bar wrapper is generic, no brand.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Breath, Subject } from "../fall";
import { FrostTrail, SNOW, SNOW2, Summit, WGOLD, WinterBackdrop } from "../winter";
import vo from "../vo/v280.json";

const words = vo.words as unknown as Word[];

const COLD: Sky = { top: "#3a6390", mid: "#a6bfd3", low: "#eceee9", sun: [800, 580], sunR: 44, sunCol: "#fffdf2", glow: "#eef0e6" };

const KATE: Outfit = {
  ...GUIDE,
  skin: "#F2CBA8",
  skinShade: "#D6AB86",
  hair: "#8a4a26",
  ponytail: "#8a4a26",
  beard: null,
  cap: "#2F5D7C",
  capShade: "#244a63",
  jacket: "#C0504D",
  jacketShade: "#9c3f3c",
  pants: "#3a3d44",
  pantsShade: "#2a2c31",
  boot: "#6B4630",
  sole: "#211b17",
  pack: "#3E5A4A",
  packShade: "#2E4538",
  glove: "#2f343a",
};

const BAR = "#D9A441";
const BAR2 = "#8A5A2B";

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.55) 42%, rgba(12,22,28,0.55) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Generic snack bar in a wrapper (centred at 0,0, length 2w). frost 0..1 = white frost crystals.
const Bar: React.FC<{ x: number; y: number; w: number; rot?: number; frost?: number; open?: number }> = ({ x, y, w, rot = 0, frost = 0, open = 0 }) => {
  const h = w * 0.34;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`}>
      <rect x={-w} y={-h} width={w * 2} height={h * 2} rx={h * 0.25} fill={BAR} />
      <rect x={-w * 0.55} y={-h} width={w * 1.1} height={h * 2} fill={BAR2} />
      <rect x={-w * 0.45} y={-h * 0.45} width={w * 0.9} height={h * 0.9} rx={h * 0.2} fill="#f4e6c8" opacity={0.9} />
      {[-1, 1].map((s) => (
        <path key={s} d={`M${s * w},${-h} l${s * w * 0.12},${h * 0.25} l${-s * w * 0.06},${h * 0.25} l${s * w * 0.06},${h * 0.25} l${-s * w * 0.06},${h * 0.25} l${s * w * 0.06},${h * 0.25} l${-s * w * 0.12},${h * 0.75} Z`} fill={BAR} />
      ))}
      {open > 0 && <rect x={w - w * 0.5 * open} y={-h} width={w * 0.5 * open + 2} height={h * 2} fill="#b98a5a" />}
      {frost > 0 && (
        <g opacity={frost}>
          <rect x={-w} y={-h} width={w * 2} height={h * 2} rx={h * 0.25} fill="#e8f4fb" opacity={0.35} />
          {Array.from({ length: 26 }, (_, i) => (
            <circle key={i} cx={-w + ((i * 61) % (w * 2))} cy={-h + ((i * 37) % (h * 2))} r={w * 0.02 + (i % 3) * w * 0.008} fill="#ffffff" />
          ))}
        </g>
      )}
    </g>
  );
};

// Gloved hand (screen coords), fingers to the right.
const Glove: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-60} width={180} height={120} rx={30} fill={KATE.glove ?? "#2f343a"} />
    <rect x={-10} y={-56} width={90} height={110} rx={44} fill="#3a4048" />
    <ellipse cx={-40} cy={-64} rx={60} ry={26} fill="#3a4048" />
    <rect x={-220} y={-56} width={90} height={112} rx={16} fill={KATE.jacketShade} />
  </g>
);

// ============ S1 HOOK MEDIUM: Kate at the cold lookout bites the bar, it doesn't give (0 - 4.46) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4, t > 2.6 && t < 2.9 ? 0.8 : 0);
  const cam: Cam = { x: hh.x + t * 8, y: hh.y, zoom: mix(1.04, 1.1, t / 4.46), rot: hh.rot };
  const g = 1500;
  const lift = at(t, [1.4, 2.4], [0, 1], outExpo);
  const p: HikerProps = { x: 480, y: g + 40, scale: 2.4, walk: 0, lean: 0.02, poles: false, handOverride: [mix(30, 70, lift), mix(30, -128, lift)], breathe: Math.sin(t * 2.4) * 1.5 };
  const hx = p.x + mix(30, 70, lift) * 2.4;
  const hy = p.y + (mix(30, -128, lift) - 182) * 2.4;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={COLD} uid="a" treeY={g - 200} t={t} snow={1} woods={false} />
      <Rays x={COLD.sun[0]} y={COLD.sun[1]} strength={0.24} col="255,246,225" />
      <Plane cam={cam} depth={1}>
        <Summit y={g} />
        <Svg>
          <rect x={-400} y={g + 10} width={1880} height={1000} fill={SNOW} />
          <ellipse cx={480} cy={g + 40} rx={200} ry={24} fill={SNOW2} />
        </Svg>
        <Subject rimX={-5} col="rgba(255,240,215,0.85)">
          <Person {...p} outfit={KATE} expression={t > 2.6 ? "tired" : "neutral"} />
          <Breath p={p} t={t} />
          <Svg>
            <Bar x={hx + 20} y={hy - 2} w={40} rot={-6} frost={0.8} open={1} />
          </Svg>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="right" />
      </Plane>
      <Particles seed={2801} n={16} col="#ffffff" fall={5} />
      <LowScrim />
      <Grade sunX={800} sunY={580} warm="246,242,234" cool="40,60,90" />
      <Title text={"Snack bar froze\ninto a brick."} t={t} t0={0} top={110} size={124} />
      <Chip text="Hard as a rock" t={t} t0={2.7} x={600} y={560} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: the outside hip pocket, the bar comes out frosted (4.46 - 6.62) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y - 30, zoom: mix(1.02, 1.08, lt / 2.16), rot: hh.rot };
  const out = at(t, [4.6, 5.4], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={COLD} uid="b" treeY={1150} blur={14} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(230,240,255,0.8)">
          <Svg>
            <path d="M80,560 Q540,500 1000,560 L1060,1500 L20,1500 Z" fill={KATE.jacket} />
            <path d="M80,560 Q540,500 1000,560 L1000,620 Q540,560 80,620 Z" fill={KATE.jacketShade} />
            <path d="M20,1380 L1060,1380 L1060,1500 L20,1500 Z" fill={KATE.jacketShade} />
            {/* outside pocket with frost on the flap */}
            <path d="M220,820 L860,780 L880,1240 L240,1270 Z" fill={KATE.jacketShade} opacity={0.55} />
            <path d="M220,820 L860,780" stroke="#1f2328" strokeWidth={14} strokeLinecap="round" />
            <rect x={820} y={772} width={30} height={60} rx={8} fill="#cfd6da" />
            {Array.from({ length: 30 }, (_, i) => (
              <circle key={i} cx={200 + ((i * 97) % 700)} cy={600 + ((i * 53) % 260)} r={4 + (i % 3) * 2} fill="#ffffff" opacity={0.75} />
            ))}
            <g transform={`translate(${mix(560, 600, out)},${mix(900, 560, out)})`}>
              <Bar x={0} y={0} w={190} rot={mix(-4, -12, out)} frost={1} />
            </g>
            <Glove x={mix(560, 600, out) - 260} y={mix(900, 560, out) + 40} s={1.3} rot={-12} />
            <path d={`M220,820 L860,780 L880,840 L240,880 Z`} fill={KATE.jacket} opacity={1 - out} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2802} n={14} col="#ffffff" fall={6} />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="238,242,248" cool="40,60,110" vignette={0.6} />
      <Chip text="Outside pocket" t={t} t0={4.6} x={60} y={170} icon="x" big />
      <Chip text="Frozen solid" t={t} t0={5.6} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the rule, the bar goes into the inside chest pocket (6.62 - 9.3) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y - 30, zoom: mix(1.08, 1.02, lt / 2.68), rot: hh.rot };
  const inn = at(t, [7.6, 8.5], [0, 1], outExpo);
  const warm = at(t, [8.4, 9.0], [0, 1]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="c" treeY={1150} blur={14} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <Svg>
            {/* open jacket: inner fleece lining in the middle */}
            <rect x={300} y={480} width={480} height={1100} fill="#5d6a5f" />
            {Array.from({ length: 50 }, (_, i) => (
              <circle key={i} cx={310 + ((i * 89) % 460)} cy={500 + ((i * 67) % 1060)} r={5} fill="#6f7c70" />
            ))}
            <path d="M-100,460 L360,460 Q420,900 380,1580 L-100,1580 Z" fill={KATE.jacket} />
            <path d="M720,460 L1180,460 L1180,1580 L700,1580 Q660,900 720,460 Z" fill={KATE.jacket} />
            {/* inside pocket sewn to the lining of the left panel */}
            <path d="M380,760 L700,760 L700,1120 L380,1120 Z" fill="#46524a" />
            <path d="M380,760 L700,760" stroke="#2a312c" strokeWidth={12} />
            <g transform={`translate(${mix(820, 540, inn)},${mix(560, 900, inn)})`}>
              <Bar x={0} y={0} w={150} rot={mix(-30, 88, inn)} />
            </g>
            <path d="M380,900 L700,900 L700,1120 L380,1120 Z" fill="#46524a" opacity={inn} />
            {(() => {
              const r = (mix(-30, 88, inn) * Math.PI) / 180;
              const ex = mix(820, 540, inn) - 150 * Math.cos(r);
              const ey = mix(560, 900, inn) - 150 * Math.sin(r);
              return <Glove x={ex - 70 * Math.cos(r)} y={ey - 70 * Math.sin(r)} s={1.1} rot={mix(-30, 88, inn)} />;
            })()}
            {warm > 0 && (
              <g opacity={warm}>
                <circle cx={540} cy={960} r={260 * (1 + 0.05 * Math.sin(t * 4))} fill="#ffb15e" opacity={0.2} />
                <circle cx={540} cy={960} r={120} fill="#ffd9a0" opacity={0.25} />
              </g>
            )}
          </Svg>
        </Subject>
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.3} col="255,226,180" />
      <Particles seed={2803} n={12} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.55} />
      <Chip text="The rule" t={t} t0={6.75} x={60} y={170} icon="none" big />
      <Readout label="SNACKS GO IN THE" value="INSIDE POCKET" ok={true} t={t} t0={7.5} x={60} y={300} />
    </AbsoluteFill>
  );
};

// ============ S4 MEDIUM: back on the trail, a soft bar, an easy bite (9.3 - 11.92) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 20, y: hh.y, zoom: mix(1.0, 1.05, lt / 2.62), rot: hh.rot };
  const g = 1490;
  const lift = at(t, [10.2, 10.9], [0, 1], outExpo);
  const p: HikerProps = { x: 520, y: g + 30, scale: 2.3, walk: mix(0.5, 0.1, lift), phase: t * 3, lean: 0.04, poles: false, handOverride: [mix(30, 70, lift), mix(30, -128, lift)], breathe: 0 };
  const hx = p.x + mix(30, 70, lift) * 2.3;
  const hy = p.y + (mix(30, -128, lift) - 182) * 2.3;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={g - 220} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Svg>
          <rect x={-400} y={g + 10} width={1880} height={1000} fill={SNOW} />
          <path d={`M-400,${g + 40} L1480,${g + 40} L1480,${g + 140} L-400,${g + 140} Z`} fill="#efe2cf" />
        </Svg>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={KATE} expression="happy" />
          <Svg>
            <Bar x={hx + 20} y={hy - 2} w={40} rot={-6} open={1} />
          </Svg>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="left" />
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.32} col="255,226,180" />
      <Particles seed={2804} n={14} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" />
      <Chip text="Close to your body" t={t} t0={9.6} x={60} y={170} icon="check" big />
      <Chip text="Soft enough to eat" t={t} t0={10.9} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/winter-hiking-guide-cold-weather-checklist-cover-cut.png"
      cutoutH={800}
      spec="PRINTABLE GUIDE · COLD-WEATHER CHECKLIST"
      name={
        <>
          Winter Hiking
          <br />
          Guide
        </>
      }
      nameSize={104}
      price="$7.99"
      save="Save this for your next cold hike"
    />
  );
};

export const V280: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={4.54} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={4.46} to={6.7} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={4.46} />
    </Scene>
    <Scene from={6.62} to={9.38} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={6.62} />
    </Scene>
    <Scene from={9.3} to={12.02} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={9.3} />
    </Scene>
    <Scene from={11.92} to={16.4} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 4.46, 1600],
        [4.46, 6.62, 1600],
        [6.62, 11.92, 1600],
      ]}
    />
  </AbsoluteFill>
);
