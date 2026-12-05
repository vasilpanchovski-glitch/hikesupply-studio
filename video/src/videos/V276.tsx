// V276: "Steep snow above the trail." Short format (17.0 s, 40 words), cinematic C01 style, winter valley trail under a loaded slope.
// Product: Hiking Safety Guide, $8.99 (live Shopify). End card = the store cover (boxed photo, as V89).
// Advice (avalanche centres: avalanche.org US, avalanche.ca Canada): before winter hikes on or under steep slopes, read the local
// avalanche forecast; if unsure, choose low-angle terrain away from steep slopes. The phone screen is generic, no logos, no ratings
// invented for a real place.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, HEAD, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Breath, Subject } from "../fall";
import { FrostTrail, SNOW, SNOW2, WGOLD, WINTER, WinterBackdrop } from "../winter";
import { BreathCU, FaceCU } from "../cold";
import vo from "../vo/v276.json";

const words = vo.words as unknown as Word[];

const NATE: Outfit = {
  ...GUIDE,
  skin: "#C99572",
  skinShade: "#AB7A58",
  hair: "#2a1e16",
  ponytail: null,
  beard: "#2a1e16",
  cap: "#2F6F86",
  capShade: "#22566A",
  jacket: "#D08A2E",
  jacketShade: "#A86C1E",
  pants: "#3d4148",
  pantsShade: "#2c2f34",
  boot: "#5a3e2a",
  sole: "#2a2421",
  pack: "#3E5A4A",
  packShade: "#2E4538",
  glove: "#2a2a2a",
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.55) 42%, rgba(12,22,28,0.55) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Steep, freshly loaded snow slope rising above the trail (screen coords). y = trail level.
const LoadedSlope: React.FC<{ y: number; x0?: number }> = ({ y, x0 = 120 }) => (
  <Svg>
    <path d={`M${x0},${y - 40} L${x0 + 520},${y - 900} Q${x0 + 640},${y - 1010} ${x0 + 780},${y - 990} L1480,${y - 1060} L1480,${y - 40} Z`} fill="#dfe7ec" />
    <path d={`M${x0 + 120},${y - 40} L${x0 + 560},${y - 820} Q${x0 + 660},${y - 920} ${x0 + 780},${y - 920} L1480,${y - 980} L1480,${y - 40} Z`} fill={SNOW} />
    {/* wind-built cornice / pillow along the top edge */}
    <path d={`M${x0 + 500},${y - 905} Q${x0 + 620},${y - 1060} ${x0 + 800},${y - 1000} Q${x0 + 900},${y - 980} ${x0 + 960},${y - 1010} L${x0 + 960},${y - 960} Q${x0 + 700},${y - 950} ${x0 + 520},${y - 880} Z`} fill="#ffffff" />
    {/* a few rocks poking through and soft shading lines down the slope */}
    {[[x0 + 360, y - 560], [x0 + 720, y - 640], [x0 + 980, y - 420]].map(([x, yy], i) => (
      <path key={i} d={`M${x - 40},${yy} l30,-46 l44,10 l18,36 Z`} fill="#6f747a" />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <path key={`l${i}`} d={`M${x0 + 600 + i * 150},${y - 900 + i * 20} q-60,300 -220,${560 + i * 40}`} stroke={SNOW2} strokeWidth={10} fill="none" opacity={0.7} />
    ))}
  </Svg>
);

// Phone in a gloved hand with a generic avalanche forecast screen (screen units, centre).
const ForecastPhone: React.FC<{ x: number; y: number; s?: number; t: number; t0: number }> = ({ x, y, s = 1, t, t0 }) => {
  const rows: [string, string][] = [
    ["Danger level", "READ IT"],
    ["Steep slopes", "AVOID"],
    ["Low-angle", "BETTER"],
  ];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-190} y={-380} width={380} height={760} rx={50} fill="#1d2126" />
      <rect x={-170} y={-350} width={340} height={700} rx={30} fill="#f4f6f7" />
      <rect x={-170} y={-350} width={340} height={130} rx={30} fill="#2C3B2E" />
      <rect x={-170} y={-260} width={340} height={40} fill="#2C3B2E" />
      <text x={0} y={-284} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={40} fill="#fff" letterSpacing={2}>
        AVALANCHE
      </text>
      <text x={0} y={-240} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={40} fill="#fff" letterSpacing={2}>
        FORECAST
      </text>
      {rows.map(([name, st], i) => {
        const k = at(t, [t0 + i * 0.45, t0 + i * 0.45 + 0.3], [0, 1], outExpo);
        const col = i === 0 ? "#d98a2b" : i === 1 ? "#c23a32" : "#3f8a4a";
        return (
          <g key={i} opacity={k} transform={`translate(0,${(1 - k) * 20})`}>
            <rect x={-150} y={-190 + i * 160} width={300} height={130} rx={16} fill="#ffffff" stroke="#dde3e6" strokeWidth={3} />
            <text x={-130} y={-140 + i * 160} fontFamily="Inter" fontWeight={600} fontSize={28} fill="#2a2e34">
              {name}
            </text>
            <rect x={-130} y={-116 + i * 160} width={140} height={40} rx={20} fill={col} />
            <text x={-60} y={-87 + i * 160} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={30} fill="#fff" letterSpacing={2}>
              {st}
            </text>
          </g>
        );
      })}
      <rect x={-50} y={318} width={100} height={8} rx={4} fill="rgba(0,0,0,0.3)" />
    </g>
  );
};

// ============ S1 HOOK WIDE: Nate small on an easy trail, a steep loaded slope above (0 - 4.62) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + t * 14, y: hh.y, zoom: mix(1.02, 1.08, t / 4.62), rot: hh.rot };
  const g = 1560;
  const p: HikerProps = { x: 300 + t * 40, y: g + 30, scale: 1.5, phase: t * 3.4, walk: 0.7, lean: 0.05, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={g - 260} t={t} woods={false} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.24} col="255,246,226" />
      <Plane cam={cam} depth={1}>
        <LoadedSlope y={g} />
        <FrostTrail y={g} snow={1} />
        <Subject rimX={5} col="rgba(255,246,225,0.85)">
          <Person {...p} outfit={NATE} expression="neutral" />
          <Breath p={p} t={t} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24403a" side="left" />
      </Plane>
      <Particles seed={2761} n={16} col="#ffffff" fall={8} />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="248,240,228" cool="40,60,90" />
      <Title text={"Steep snow\nabove the trail."} t={t} t0={0} top={110} size={124} />
      <Chip text="Fresh snow on it" t={t} t0={2.6} x={60} y={520} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: Nate's face, squinting up at the slope (4.62 - 6.3) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3, 0.2);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.03, 1.1, lt / 1.68), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="b" treeY={1250} blur={14} t={t} woods={false} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={6} col="rgba(255,246,225,0.85)">
          <Svg>
            <FaceCU cx={470} cy={900} s={3.3} o={NATE} t={t} hat={[NATE.cap, NATE.capShade]} eyes="squint" />
            <BreathCU x={840} y={1080} t={t} s={1.3} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2762} n={14} col="#ffffff" fall={8} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="244,244,240" cool="40,60,90" vignette={0.6} />
      <Chip text="Almost kept going" t={t} t0={4.75} x={60} y={200} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 MEDIUM: the rule, Nate stops and checks before he goes (6.3 - 8.6) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x - lt * 10, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.04], outExpo) + lt * 0.01, rot: hh.rot };
  const g = 1540;
  const p: HikerProps = { x: 480, y: g + 40, scale: 2.4, walk: 0, lean: 0.06, poles: false, handOverride: [60, -40], breathe: Math.sin(t * 2.6) * 1.5 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="c" treeY={g - 260} blur={3} t={t} woods={false} />
      <Plane cam={cam} depth={1}>
        <LoadedSlope y={g} x0={380} />
        <FrostTrail y={g} snow={1} />
        <Subject rimX={6} col="rgba(255,246,225,0.85)">
          <Person {...p} outfit={NATE} expression="neutral" />
          <Breath p={p} t={t} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24403a" side="right" />
      </Plane>
      <Particles seed={2763} n={14} col="#ffffff" fall={8} />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="248,240,228" cool="40,60,90" />
      <Chip text="The rule" t={t} t0={6.4} x={60} y={170} icon="none" big />
      <Chip text="Winter, under steep slopes" t={t} t0={7.4} x={60} y={300} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the local avalanche forecast on the phone (8.6 - 11.3) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3, 0.2);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.07, lt / 2.7), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="d" treeY={1250} blur={16} t={t} woods={false} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={6} col="rgba(255,246,225,0.85)">
          <Svg>
            <path d="M-200,1700 L420,1360 L520,1500 L-200,1960 Z" fill={NATE.jacket} />
            <path d="M-200,1700 L420,1360 L440,1400 L-200,1760 Z" fill={NATE.jacketShade} />
            <ForecastPhone x={600} y={880} s={1.15} t={t} t0={8.9} />
            <ellipse cx={470} cy={1350} rx={95} ry={80} fill={NATE.glove as string} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2764} n={12} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="246,242,232" vignette={0.55} />
      <Chip text="Read the local forecast" t={t} t0={9.3} x={60} y={170} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 WIDE: Nate on a gentle, low-angle forest trail instead (11.3 - 13.35) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 18, y: hh.y, zoom: mix(1.0, 1.06, lt / 2.05), rot: hh.rot };
  const g = 1500;
  const p: HikerProps = { x: 380 + lt * 90, y: g + 30, scale: 2.3, phase: t * 3, walk: 0.7, lean: 0.05, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="e" treeY={g - 140} t={t} snow={1} />
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.32} col="255,226,180" />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={NATE} expression="happy" />
          <Breath p={p} t={t} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="left" />
      </Plane>
      <Particles seed={2765} n={14} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" />
      <Readout label="IF UNSURE, CHOOSE" value="LOW-ANGLE TERRAIN" ok={true} t={t} t0={11.4} x={60} y={170} />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/hiking-safety-guide.jpg"
      photoH={800}
      spec="10 CHAPTERS · PRINT + PHONE PDF"
      name={
        <>
          Hiking
          <br />
          Safety Guide
        </>
      }
      nameSize={100}
      price="$8.99"
      save="Save this for snowy trails"
    />
  );
};

export const V276: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={4.7} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={4.62} to={6.38} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={4.62} />
    </Scene>
    <Scene from={6.3} to={8.68} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={6.3} />
    </Scene>
    <Scene from={8.6} to={11.38} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={8.6} />
    </Scene>
    <Scene from={11.3} to={13.45} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={11.3} />
    </Scene>
    <Scene from={13.35} to={17.0} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 4.62, 1600],
        [4.62, 6.3, 1600],
        [6.3, 11.3, 1600],
        [11.3, 13.35, 1600],
      ]}
    />
  </AbsoluteFill>
);
