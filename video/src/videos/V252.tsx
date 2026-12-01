// V252: "First winter hike. Nobody's tracks." Short format (16.8 s, 40 words), cinematic C01 style, fresh snow in the woods.
// Product: Beginner-Friendly Trails USA — GPX Route Collection, $12.99 (live Shopify, 10 GPX routes + route guide), boxed store photo as in V27.
// Advice (plain, conservative): fresh snow can hide trail markers, and on a trail nobody has walked there are no tracks to follow.
// For a first winter hike pick a short, popular, well-marked trail where the snow is packed down. No numbers or statistics.
// Blaze trees, footprints and the gloved hand from V228.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Pine, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Breath, Subject } from "../fall";
import { FrostTrail, SNOW, SNOW2, STORM, WINTER, WGOLD, WinterBackdrop } from "../winter";
import vo from "../vo/v252.json";

const words = vo.words as unknown as Word[];

const RYAN: Outfit = {
  ...GUIDE,
  skin: "#E2B08C",
  skinShade: "#C4916E",
  hair: "#5a3a22",
  beard: "#5a3a22",
  ponytail: null,
  cap: "#2F5D3E",
  capShade: "#244a31",
  jacket: "#C2662E",
  jacketShade: "#9B4E20",
  pants: "#3d4148",
  pantsShade: "#2c2f34",
  pack: "#2F6F8E",
  packShade: "#22546c",
  glove: "#2a2a2a",
};
const OTHER1: Outfit = { ...GUIDE, jacket: "#7A3E4E", jacketShade: "#5d2f3b", cap: "#d9c34a", capShade: "#b8a33a", beard: null, ponytail: "#2a1d16", hair: "#2a1d16" };
const OTHER2: Outfit = { ...GUIDE, jacket: "#2F7F86", jacketShade: "#256870", cap: "#C8476A", capShade: "#A23552", beard: null };

// Paint blaze on a tree trunk (screen coords); cover 0..1 = snow plastered over the blaze.
const BlazeTree: React.FC<{ x: number; y: number; h: number; w?: number; cover?: number }> = ({ x, y, h, w = 70, cover = 0 }) => (
  <g>
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill="#5a4030" />
    <rect x={x - w / 2} y={y - h} width={w * 0.35} height={h} fill="#4a3426" />
    <rect x={x - w * 0.22} y={y - h * 0.55} width={w * 0.44} height={w * 0.7} rx={4} fill="#f2f2ee" />
    {cover > 0 && <ellipse cx={x} cy={y - h * 0.55 + w * 0.35} rx={w * 0.55} ry={w * 0.6} fill={SNOW} opacity={cover} />}
    <path d={`M${x - w / 2 - 6},${y - h} q${w / 2 + 6},-18 ${w + 12},0`} fill={SNOW} />
  </g>
);

// Many footprints on a packed path (screen coords).
const Packed: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <path d={`M-200,${y - 10} Q540,${y - 40} 1300,${y - 10} L1300,${y + 120} Q540,${y + 90} -200,${y + 120} Z`} fill="#cdd6dc" />
    {Array.from({ length: 60 }, (_, i) => (
      <ellipse key={i} cx={-150 + ((i * 89) % 1400)} cy={y + 10 + ((i * 37) % 90)} rx={22} ry={8} fill="#aebbc4" />
    ))}
  </g>
);

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);

// ============ S1 HOOK WIDE: Ryan at a remote trailhead, smooth fresh snow, not one track ahead (0 - 3.0) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 14, y: hh.y, zoom: mix(1.04, 1.1, t / 3.0), rot: hh.rot };
  const g = 1500;
  const slow = at(t, [1.6, 2.4], [1, 0]);
  const p: HikerProps = { x: 300 + Math.min(t, 2.0) * 45, y: g + 20, scale: 2.3, phase: t * 3.2, walk: slow, lean: 0.05, poles: false, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="a" treeY={g - 200} t={t} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Svg>
          <rect x={-200} y={g - 40} width={1500} height={900} fill={SNOW2} />
          <path d={`M-200,${g - 30} Q540,${g - 60} 1300,${g - 30}`} fill={SNOW} />
          {/* his own prints behind him only */}
          {Array.from({ length: 5 }, (_, i) => (
            <ellipse key={i} cx={mix(-60, p.x - 60, i / 4)} cy={g + 30 + (i % 2) * 20} rx={26} ry={9} fill="#b9c6cf" />
          ))}
          <Pine x={1000} y={g - 20} h={820} c="#2f5a48" c2="#244a3a" />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={1000 + (i - 1) * 60} cy={g - 280 - i * 170} rx={70} ry={14} fill={SNOW} />
          ))}
        </Svg>
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <Person {...p} outfit={RYAN} expression={t > 2.0 ? "tired" : "happy"} />
          <Breath p={p} t={t} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#1e3a32" side="right" />
      </Plane>
      <Particles seed={2521} n={24} col="#ffffff" fall={16} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="225,232,245" cool="30,45,80" vignette={0.55} />
      <Title text={"First winter hike.\nNobody's tracks."} t={t} t0={0} top={110} size={120} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: the trail marker on a trunk, plastered over with fresh snow (3.0 - 6.3) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.6], [1.12, 1.03], outExpo) + lt * 0.01, rot: hh.rot };
  const cover = at(t, [3.2, 4.2], [0.35, 1]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="b" treeY={1300} blur={12} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={6} col="rgba(230,238,250,0.9)">
          <Svg>
            <rect x={360} y={-100} width={360} height={2100} fill="#5a4030" />
            <rect x={360} y={-100} width={120} height={2100} fill="#4a3426" />
            {[200, 520, 1150, 1300].map((y) => (
              <path key={y} d={`M${400 + (y % 3) * 60},${y} q20,60 0,140`} stroke="#3f2c20" strokeWidth={10} fill="none" />
            ))}
            <rect x={470} y={700} width={150} height={230} rx={10} fill="#f2f2ee" />
            {/* wind-driven snow stuck over the blaze */}
            <g opacity={cover}>
              <path d="M380,640 Q470,600 560,650 Q650,610 720,660 L720,1000 Q620,1040 540,990 Q450,1030 380,990 Z" fill={SNOW} />
              <path d="M380,700 Q540,680 720,720" stroke={SNOW2} strokeWidth={14} fill="none" />
              <path d="M390,900 Q540,880 710,910" stroke={SNOW2} strokeWidth={12} fill="none" />
            </g>
            <path d="M350,-100 q190,-30 380,0" fill={SNOW} />
            <rect x={-200} y={1420} width={1500} height={700} fill={SNOW} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2522} n={30} col="#ffffff" fall={24} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="220,230,245" cool="30,45,80" vignette={0.6} />
      <Chip text="Markers under snow" t={t} t0={4.3} x={60} y={170} icon="x" big />
      <Chip text="No tracks to follow" t={t} t0={5.0} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 MEDIUM: the rule, a popular trail, packed snow, other hikers ahead (6.3 - 9.2) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 12, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.04], outExpo) + lt * 0.01, rot: hh.rot };
  const g = 1500;
  const p: HikerProps = { x: 300 + lt * 40, y: g + 20, scale: 2.3, phase: t * 3.2, walk: 1, lean: 0.05, poles: false, breathe: 0 };
  const a: HikerProps = { x: 760 + lt * 30, y: g - 60, scale: 1.15, phase: t * 3.0 + 1, walk: 1, lean: 0.05, poles: false };
  const b: HikerProps = { x: 930 + lt * 30, y: g - 80, scale: 1.05, phase: t * 3.1 + 2, walk: 1, lean: 0.05, poles: false };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="c" treeY={g - 220} t={t} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Svg>
          <rect x={-200} y={g - 60} width={1500} height={900} fill={SNOW2} />
          <Packed y={g - 30} />
          {/* trail sign */}
          <rect x={120} y={g - 320} width={16} height={300} fill="#5a4030" />
          <rect x={30} y={g - 340} width={200} height={70} rx={8} fill="#6b4a32" />
          <path d={`M24,${g - 342} q103,-20 212,0`} fill={SNOW} />
          <BlazeTree x={640} y={g - 40} h={760} />
        </Svg>
        <Subject rimX={4} col="rgba(255,240,220,0.8)">
          <Person {...b} outfit={OTHER2} expression="happy" />
          <Person {...a} outfit={OTHER1} expression="happy" />
        </Subject>
        <Subject rimX={5} col="rgba(255,240,220,0.85)">
          <Person {...p} outfit={RYAN} expression="happy" />
          <Breath p={p} t={t} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2f3a3a" side="left" />
      </Plane>
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.24} />
      <Particles seed={2523} n={14} col="#ffffff" fall={8} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="250,236,214" vignette={0.5} />
      <Chip text="The rule" t={t} t0={6.4} x={60} y={170} icon="none" big />
      <Chip text="Short and popular" t={t} t0={8.4} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: gloved hand on a clear blaze, packed boot tracks below (9.2 - 12.3) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.07, lt / 3.1), rot: hh.rot };
  const reach = at(t, [9.4, 9.9], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={1300} blur={12} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={6} col="rgba(255,214,150,0.9)">
          <Svg>
            <rect x={360} y={-100} width={360} height={2100} fill="#5a4030" />
            <rect x={360} y={-100} width={120} height={2100} fill="#4a3426" />
            {[200, 520, 1150].map((y) => (
              <path key={y} d={`M${400 + (y % 3) * 60},${y} q20,60 0,140`} stroke="#3f2c20" strokeWidth={10} fill="none" />
            ))}
            <rect x={470} y={560} width={150} height={230} rx={10} fill="#f2f2ee" />
            <path d="M350,-100 q190,-30 380,0" fill={SNOW} />
            <rect x={-200} y={1380} width={1500} height={700} fill="#d4dce1" />
            <Packed y={1400} />
            <g transform={`translate(${mix(-300, 0, reach)},40)`}>
              <path d="M-200,1240 Q200,1150 420,1000" stroke={RYAN.jacketShade} strokeWidth={170} fill="none" strokeLinecap="round" />
              <path d="M-200,1240 Q200,1150 420,1000" stroke={RYAN.jacket} strokeWidth={140} fill="none" strokeLinecap="round" />
              <ellipse cx={480} cy={960} rx={95} ry={80} fill="#2a2a2a" />
              <ellipse cx={540} cy={900} rx={34} ry={60} fill="#2a2a2a" transform="rotate(-20 540 900)" />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Rays x={760} y={440} strength={0.26} col="255,214,150" />
      <LowScrim />
      <Particles seed={2524} n={12} col="#fff3d6" fall={5} bokeh />
      <Grade sunX={760} sunY={600} warm="255,214,170" vignette={0.5} />
      <Chip text="Well-marked" t={t} t0={9.6} x={60} y={170} icon="check" big />
      <Chip text="Snow packed down" t={t} t0={11.1} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/beginner-friendly-trails-usa-gpx-route-collection-card.jpg"
      spec="10 GPX ROUTES · ROUTE GUIDE INCLUDED"
      name={
        <>
          Beginner-Friendly
          <br />
          Trails USA
        </>
      }
      nameSize={86}
      price="$12.99"
      save="Save this for winter"
    />
  );
};

export const V252: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.08} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.0} to={6.38} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.0} />
    </Scene>
    <Scene from={6.3} to={9.28} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={6.3} />
    </Scene>
    <Scene from={9.2} to={12.4} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={9.2} />
    </Scene>
    <Scene from={12.3} to={16.8} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.0, 1600],
        [3.0, 6.3, 1600],
        [6.3, 9.2, 1600],
        [9.2, 12.3, 1600],
      ]}
    />
  </AbsoluteFill>
);
