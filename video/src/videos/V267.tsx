// V267: "Boot holes in the ski track." Short format (15.6 s, 39 words), cinematic C01 style, snowy forest with a set ski track.
// Product: Beginner's Hiking Guide, $9.99 (live Shopify). End card: store cover photo (boxed).
// Advice (common winter trail etiquette): walk beside set ski tracks, never in them; boot holes ruin the track. Let skiers pass. No numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject } from "../fall";
import { SNOW, SNOW2, WGOLD, WINTER, WinterBackdrop } from "../winter";
import vo from "../vo/v267.json";

const words = vo.words as unknown as Word[];

const NINA: Outfit = {
  ...GUIDE,
  skin: "#E3B08E",
  skinShade: "#C69272",
  hair: "#5a3a22",
  ponytail: "#5a3a22",
  beard: null,
  cap: "#2F7F86",
  capShade: "#256870",
  jacket: "#B83A55",
  jacketShade: "#8E2B42",
  pants: "#3a3f47",
  pantsShade: "#2a2e34",
  boot: "#5a3e2a",
  sole: "#2a2421",
  pack: "#2F5D7C",
  packShade: "#244a63",
  glove: "#2a2a2a",
};
const SKIER: Outfit = { ...NINA, skin: "#C98E68", skinShade: "#A9724F", hair: "#1e1410", ponytail: null, beard: "#1e1410", cap: "#e2b93b", capShade: "#c99f2a", jacket: "#2F5D7C", jacketShade: "#244a63", pack: "#4F7A3A", packShade: "#3d602d" };

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.5) 42%, rgba(12,22,28,0.5) 70%, rgba(12,22,28,0) 100%)" }} />
);

const GROOVE = "#c3d0d8";
const HOLE = "#8fa3b2";

// Snow ground with a classic ski track running across the frame (side view). holes = boot holes left in the grooves (0..1 drawn from the left up to holesTo x).
const SnowTrack: React.FC<{ y: number; holesTo?: number; holesFrom?: number; foot?: number }> = ({ y, holesTo = -999, holesFrom = -400, foot = 0 }) => (
  <Svg>
    <rect x={-400} y={y - 20} width={1880} height={1400} fill={SNOW} />
    <path d={`M-400,${y + 130} Q540,${y + 110} 1480,${y + 130}`} stroke={SNOW2} strokeWidth={40} fill="none" opacity={0.6} />
    {/* two grooves */}
    {[0, 1].map((k) => (
      <g key={k}>
        <rect x={-400} y={y + 4 + k * 46} width={1880} height={16} rx={8} fill={GROOVE} />
        <rect x={-400} y={y + 4 + k * 46} width={1880} height={5} fill="#aebfca" />
      </g>
    ))}
    {Array.from({ length: 22 }, (_, i) => {
      const x = holesFrom + i * 90;
      if (x > holesTo) return null;
      return <ellipse key={i} cx={x} cy={y + 12 + (i % 2) * 46} rx={34} ry={13} fill={HOLE} />;
    })}
    {/* side path beside the track */}
    {foot > 0 && <path d={`M-400,${y + 120} L1480,${y + 120}`} stroke="#dfe7ec" strokeWidth={50} opacity={foot} />}
  </Svg>
);

const Skis: React.FC<{ p: HikerProps }> = ({ p }) => {
  const g = hikerGeometry(p);
  return (
    <g transform={hikerTransform(p)}>
      {g.legs.map((l, i) => (
        <rect key={i} x={l.foot[0] - 90} y={l.foot[1] + 2} width={210} height={8} rx={4} fill={i ? "#2c6fb0" : "#245c93"} />
      ))}
    </g>
  );
};

// ============ S1 HOOK WIDE: Nina walks inside the ski track, holes behind her (0 - 2.6) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 30, y: hh.y, zoom: mix(1.03, 1.08, t / 2.6), rot: hh.rot };
  const g = 1420;
  const ph = t * 3;
  const p: HikerProps = { x: 420 + t * 70, y: g + 20, scale: 2.2, phase: ph, walk: 0.7, lean: 0.06, poles: false, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={g - 120} t={t} snow={1} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.22} col="255,246,225" />
      <Plane cam={cam} depth={1}>
        <SnowTrack y={g} holesTo={p.x - 60} />
        <Subject rimX={5} col="rgba(255,240,215,0.85)">
          <Person {...p} outfit={NINA} expression="neutral" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="right" />
      </Plane>
      <Particles seed={2671} n={16} col="#ffffff" fall={8} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="250,240,222" cool="40,60,100" />
      <Title text={"Boot holes\nin the\nski track."} t={t} t0={0} top={110} size={128} />
    </AbsoluteFill>
  );
};

// ============ S2 MEDIUM: why she does it, the groove is firmer (2.6 - 4.68) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x - lt * 16, y: hh.y, zoom: mix(1.02, 1.07, lt / 2.08), rot: hh.rot };
  const g = 1400;
  const ph = t * 3;
  const p: HikerProps = { x: 520 + lt * 50, y: g + 30, scale: 2.7, phase: ph, walk: 0.6, lean: 0.05, poles: false, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="b" treeY={1320} blur={8} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <SnowTrack y={g} holesTo={p.x - 80} holesFrom={-200} />
        <Subject rimX={5} col="rgba(255,240,215,0.85)">
          <Person {...p} outfit={NINA} expression="happy" />
        </Subject>
      </Plane>
      <Particles seed={2672} n={14} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="250,240,222" cool="40,60,100" vignette={0.5} />
      <Chip text="Neat ski grooves" t={t} t0={2.7} x={60} y={170} icon="none" big />
      <Chip text="Firmer to walk in" t={t} t0={3.7} x={60} y={300} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: looking down at the track, deep boot holes in both grooves (4.68 - 6.36) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4, 0.25);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.04, 1.1, lt / 1.68), rot: hh.rot };
  const n = Math.floor(at(t, [4.75, 5.6], [0, 6]));
  return (
    <AbsoluteFill style={{ background: SNOW }}>
      <Plane cam={cam} depth={1}>
        <Subject rimX={3} col="rgba(255,255,255,0.6)">
          <Svg>
            <rect x={-200} y={-200} width={1480} height={2400} fill={SNOW} />
            {/* grooves in perspective, from the bottom toward the top */}
            {[-1, 1].map((k) => (
              <path key={k} d={`M${540 + k * 260},2100 L${540 + k * 300},2100 L${540 + k * 70},300 L${540 + k * 55},300 Z`} fill={GROOVE} />
            ))}
            {Array.from({ length: 6 }, (_, i) => {
              if (i >= n) return null;
              const yy = 1900 - i * 260;
              const sc = 1 - i * 0.13;
              const k = i % 2 ? 1 : -1;
              const x = 540 + k * (280 - i * 36);
              return (
                <g key={i}>
                  <ellipse cx={x} cy={yy} rx={110 * sc} ry={150 * sc} fill={HOLE} />
                  <ellipse cx={x} cy={yy + 20 * sc} rx={80 * sc} ry={110 * sc} fill="#6e8494" />
                  <path d={`M${x - 70 * sc},${yy + 60 * sc} L${x + 70 * sc},${yy + 60 * sc}`} stroke="#5b6f7e" strokeWidth={10 * sc} />
                </g>
              );
            })}
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2673} n={14} col="#ffffff" fall={8} />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="236,236,232" cool="30,45,80" vignette={0.6} />
      <Readout label="BOOT HOLES" value="RUIN THE TRACK" ok={false} t={t} t0={4.8} x={60} y={170} pulseAt={5.3} />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the rule, her boot steps out beside the grooves (6.36 - 8.6) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 2.24), rot: hh.rot };
  const g = 1300;
  const s = 4.2;
  const step = at(t, [6.5, 7.3], [0, 1], outExpo);
  const p: HikerProps = { x: 460 + step * 80, y: g + 140, scale: s, phase: 1.5 + step * 1.2, walk: 0.5, lean: 0.04, poles: false, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={1150} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <SnowTrack y={g} holesTo={-999} foot={1} />
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={NINA} expression="happy" />
        </Subject>
      </Plane>
      <Rays x={760} y={640} strength={0.3} col="255,226,180" />
      <Particles seed={2674} n={12} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.55} />
      <Chip text="The rule" t={t} t0={6.4} x={60} y={170} icon="none" big />
      <Chip text="Walk beside, never in" t={t} t0={7.2} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 WIDE: Nina waits beside the track, a skier glides past, gold light (8.6 - 10.9) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x + lt * 10, y: hh.y, zoom: mix(1.02, 1.07, lt / 2.3), rot: hh.rot };
  const g = 1360;
  const n: HikerProps = { x: 900, y: g + 150, scale: 2.3, walk: 0, lean: 0.02, poles: false, breathe: Math.sin(t * 2) * 1.5 };
  const sk: HikerProps = { x: 40 + lt * 220, y: g + 20, scale: 1.8, phase: t * 2.4, walk: 0.55, lean: 0.14, poles: true };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="e" treeY={g - 120} t={t} snow={1} />
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.32} col="255,226,180" />
      <Plane cam={cam} depth={1}>
        <SnowTrack y={g} holesTo={-999} foot={1} />
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...sk} outfit={SKIER} expression="happy" />
          <Skis p={sk} />
          <Person {...n} outfit={NINA} expression="happy" flip />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="left" />
      </Plane>
      <Particles seed={2675} n={14} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" />
      <Readout label="SKIER COMING?" value="LET THEM PASS" ok={true} t={t} t0={8.9} x={60} y={170} />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/beginners-hiking-guide.jpg"
      photoH={800}
      spec="12 CHAPTERS · PRINTABLE PDF"
      name={
        <>
          Beginner's
          <br />
          Hiking Guide
        </>
      }
      nameSize={104}
      price="$9.99"
      save="Save this before your first snow hike"
    />
  );
};

export const V267: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.68} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.6} to={4.76} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.6} />
    </Scene>
    <Scene from={4.68} to={6.44} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={4.68} />
    </Scene>
    <Scene from={6.36} to={8.68} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={6.36} />
    </Scene>
    <Scene from={8.6} to={11.0} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={8.6} />
    </Scene>
    <Scene from={10.85} to={15.6} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 4.68, 1600],
        [4.68, 6.36, 1600],
        [6.36, 10.85, 1600],
      ]}
    />
  </AbsoluteFill>
);
