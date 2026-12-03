// V263: "Above treeline. No next cairn." Short format (16.4 s, 39 words), cinematic C01 style, winter 4,000-footer above treeline.
// Product: Peak Bagger's Logbook, $6.99 (live Shopify). End card: store cover photo (boxed, as V107).
// Advice (conservative, standard above-treeline practice): in cloud above treeline, if you can't see the next cairn or marker,
// turn back the way you came. No numbers, no named peak.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject } from "../fall";
import { Blizzard, STORM, Summit, WGOLD, WinterBackdrop } from "../winter";
import { BreathCU, FaceCU } from "../cold";
import { Cairn } from "../peak";
import vo from "../vo/v263.json";

const words = vo.words as unknown as Word[];

const JORDAN: Outfit = {
  ...GUIDE,
  skin: "#C98E68",
  skinShade: "#A9724F",
  hair: "#1e1712",
  ponytail: null,
  beard: "#2a1f17",
  cap: "#B8433A",
  capShade: "#93342d",
  jacket: "#2F5D7C",
  jacketShade: "#244a63",
  pants: "#3a3f47",
  pantsShade: "#2a2e34",
  boot: "#5a3e2a",
  sole: "#2a2421",
  pack: "#C2662E",
  packShade: "#9B4E20",
  glove: "#2a2a2a",
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.5) 42%, rgba(12,22,28,0.5) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Cloud rolling over the ridge: soft white veil, denser at the top and far side.
const Fog: React.FC<{ k: number; t: number }> = ({ k, t }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(226,231,235,${0.95 * k}) 0%, rgba(226,231,235,${0.85 * k}) 55%, rgba(226,231,235,${0.35 * k}) 100%)` }} />
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: -400 + ((t * (40 + i * 18) + i * 500) % 1600) - 200,
          top: 500 + i * 360,
          width: 900,
          height: 300,
          borderRadius: "50%",
          background: "rgba(240,243,245,1)",
          filter: "blur(60px)",
          opacity: 0.6 * k,
        }}
      />
    ))}
  </AbsoluteFill>
);

// ============ S1 HOOK WIDE: Jordan above treeline, cairns up the ridge, cloud coming in (0 - 3.0) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + t * 14, y: hh.y, zoom: mix(1.03, 1.09, t / 3.0), rot: hh.rot };
  const g = 1500;
  const ph = t * 3;
  const p: HikerProps = { x: 330 + t * 36, y: g + 30, scale: 2.1, phase: ph, walk: 0.5, lean: 0.08, poles: true, breathe: 0 };
  const fog = at(t, [0.8, 3.0], [0.05, 0.45]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="a" treeY={g - 60} t={t} woods={false} snow={0.7} />
      <Plane cam={cam} depth={1}>
        <Summit y={g} />
        <Svg>
          <Cairn x={720} y={g - 10} s={0.9} />
          <g opacity={1 - fog * 1.6}>
            <Cairn x={960} y={g - 40} s={0.5} />
          </g>
        </Svg>
      </Plane>
      <Fog k={fog} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <Person {...p} outfit={JORDAN} expression="neutral" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a4248" side="right" />
      </Plane>
      <Particles seed={2631} n={14} col="#ffffff" fall={10} bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="236,236,232" cool="30,45,80" vignette={0.5} />
      <Title text={"Above treeline.\nNo next\ncairn."} t={t} t0={0} top={110} size={128} />
      <Chip text="Winter 4,000-footer" t={t} t0={1.6} x={60} y={640} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S2 MEDIUM: the cloud closes in, the next cairn is gone (3.0 - 6.5) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x - lt * 10, y: hh.y, zoom: mix(1.0, 1.07, lt / 3.5), rot: hh.rot };
  const g = 1520;
  const fog = at(t, [3.0, 5.0], [0.45, 0.92]);
  const p: HikerProps = { x: 430, y: g + 20, scale: 2.6, walk: 0, lean: 0.02, poles: true, breathe: Math.sin(t * 4) * 2 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="b" treeY={g - 60} blur={6} t={t} woods={false} snow={0.7} />
      <Plane cam={cam} depth={1}>
        <Summit y={g} />
        <Svg>
          <g opacity={Math.max(0, 1 - fog * 1.3)}>
            <Cairn x={880} y={g - 30} s={0.6} />
          </g>
        </Svg>
      </Plane>
      <Fog k={fog} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-5} col="rgba(240,244,250,0.8)">
          <Person {...p} outfit={JORDAN} expression="tired" />
        </Subject>
      </Plane>
      <Blizzard seed={2632} n={22} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="226,230,236" cool="30,45,80" vignette={0.55} />
      <Chip text="Cloud rolls in" t={t} t0={3.1} x={60} y={170} icon="x" big />
      <Readout label="NEXT CAIRN" value="CAN'T SEE IT" ok={false} t={t} t0={4.9} x={60} y={300} pulseAt={5.2} />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: his face in the whiteout, he keeps walking anyway (6.5 - 8.08) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4, 0.2);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.02], outExpo), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="c" treeY={1300} blur={16} t={t} woods={false} snow={0.6} />
      <Fog k={0.8} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <Svg>
            <FaceCU cx={470} cy={880} s={3.3} o={JORDAN} t={t} hat={[JORDAN.cap, JORDAN.capShade]} eyes="squint" shiver={0.15} />
            <BreathCU x={840} y={1060} t={t} s={1.4} />
          </Svg>
        </Subject>
      </Plane>
      <Blizzard seed={2633} n={26} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="226,230,236" cool="30,45,80" vignette={0.6} />
      <Chip text="He kept walking" t={t} t0={6.6} x={60} y={170} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the rule, gloved hand on the last cairn, white nothing ahead (8.08 - 10.2) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 2.1), rot: hh.rot };
  const hand = at(t, [8.3, 8.9], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="d" treeY={1300} blur={16} t={t} woods={false} snow={0.6} />
      <Fog k={0.85} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={6} col="rgba(240,244,250,0.85)">
          <Svg>
            <path d="M-200,1460 Q540,1400 1280,1460 L1280,2200 L-200,2200 Z" fill="#e9eef1" />
            <ellipse cx={540} cy={1470} rx={420} ry={60} fill="#7d8288" />
            <Cairn x={540} y={1470} s={4.2} />
            {/* gloved hand resting on the top stone */}
            <g transform={`translate(${mix(1200, 700, hand)},${mix(1000, 880, hand)})`}>
              <path d="M420,60 L120,10 L110,130 L420,190 Z" fill={JORDAN.jacket} />
              <path d="M120,0 Q20,-30 -60,-10 L-70,120 Q20,150 120,130 Z" fill={JORDAN.glove as string} />
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={-120} y={-4 + i * 32} width={80} height={28} rx={14} fill={i % 2 ? "#1c1c1c" : (JORDAN.glove as string)} />
              ))}
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Blizzard seed={2634} n={18} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="230,232,236" cool="30,45,80" vignette={0.55} />
      <Chip text="The rule" t={t} t0={8.15} x={60} y={170} icon="none" big />
      <Chip text="Can't see the next marker?" t={t} t0={8.9} x={60} y={300} icon="x" big />
      <Chip text="Turn back" t={t} t0={9.6} x={60} y={430} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 MEDIUM: Jordan heads back down, below the cloud, gold light (10.2 - 12.1) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x - lt * 18, y: hh.y, zoom: mix(1.03, 1.08, lt / 1.9), rot: hh.rot };
  const g = 1520;
  const ph = t * 3.4;
  const p: HikerProps = { x: 700 - lt * 60, y: g, scale: 2.4, phase: ph, walk: 0.55, lean: -0.04, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="e" treeY={g - 120} t={t} woods snow={0.8} />
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.3} col="255,236,200" />
      <Plane cam={cam} depth={1}>
        <Summit y={g} />
        <Subject rimX={-6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={JORDAN} expression="happy" flip />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="left" />
      </Plane>
      <Particles seed={2635} n={14} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.5} />
      <Readout label="THE SUMMIT" value="WAITS" ok={true} t={t} t0={10.3} x={60} y={170} />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/peak-baggers-logbook.jpg"
      photoH={720}
      spec="40 PAGES · A LOG CARD FOR EVERY PEAK"
      name={
        <>
          Peak Bagger&apos;s
          <br />
          Logbook
        </>
      }
      nameSize={104}
      price="$6.99"
      save="Save this before your next climb"
    />
  );
};

export const V263: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.08} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.0} to={6.58} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.0} />
    </Scene>
    <Scene from={6.5} to={8.16} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={6.5} />
    </Scene>
    <Scene from={8.08} to={10.28} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={8.08} />
    </Scene>
    <Scene from={10.2} to={12.2} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={10.2} />
    </Scene>
    <Scene from={12.0} to={16.4} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.0, 1600],
        [3.0, 6.5, 1600],
        [6.5, 8.08, 1600],
        [8.08, 12.0, 1600],
      ]}
    />
  </AbsoluteFill>
);
