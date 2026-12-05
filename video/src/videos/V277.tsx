// V277: "Ice first. Cleats second. Wrong." Short format (15.8 s, 43 words), cinematic C01 style, icy winter trail.
// Product: Chain Ice Cleats — Stainless Steel Spikes for Boots, Pair, $26.99 (live Shopify). End card: real product cutout.
// Advice (plain, conservative): put traction on at the first icy patch, while you still stand on solid ground, not on the ice
// itself. No numbers. Boot and cleat close-ups reuse BootClose from icy.tsx (V129/V260).
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { FrostTrail, SNOW, SNOW2, WinterBackdrop } from "../winter";
import { BootClose, CHAIN, CLEAT } from "../icy";
import vo from "../vo/v277.json";

const words = vo.words as unknown as Word[];

const COLD: Sky = { top: "#3a6390", mid: "#a6bfd3", low: "#eceee9", sun: [780, 580], sunR: 44, sunCol: "#fffdf2", glow: "#eef0e6" };
const GOLD: Sky = { top: "#4f6f93", mid: "#e8b98a", low: "#ffe0ae", sun: [760, 640], sunR: 60, sunCol: "#fff6dc", glow: "#ffc77a" };

const GRACE: Outfit = {
  ...GUIDE,
  skin: "#8A5A3C",
  skinShade: "#70462C",
  hair: "#1a120d",
  ponytail: "#1a120d",
  beard: null,
  cap: "#C94F6D",
  capShade: "#A63D58",
  jacket: "#3F7D5A",
  jacketShade: "#2F6246",
  pants: "#3a3d44",
  pantsShade: "#2a2c31",
  boot: "#6B4630",
  sole: "#211b17",
  pack: "#2F5D7C",
  packShade: "#244a63",
  glove: "#2f343a",
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.58) 40%, rgba(12,22,28,0.58) 72%, rgba(12,22,28,0) 100%)" }} />
);

// Glazed ice across the trail from x = ix onward (screen coords); left of it, solid frozen dirt with snow edges.
const IceTrail: React.FC<{ y: number; ix?: number }> = ({ y, ix = -400 }) => (
  <Svg>
    <path d={`M${ix},${y - 30} L1480,${y - 30} L1480,${y + 90} L${ix},${y + 90} Z`} fill="#b9ccd6" />
    {Array.from({ length: 8 }, (_, i) => {
      const x = ix + 40 + i * 190;
      return <path key={i} d={`M${x},${y + 4 + (i % 3) * 24} l${120 + (i % 2) * 50},-4`} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />;
    })}
    <path d={`M${ix},${y - 30} q20,60 -10,120`} stroke="#9fb6c2" strokeWidth={8} fill="none" opacity={ix > -400 ? 1 : 0} />
  </Svg>
);

// A loose cleat dangling from the near hand of a Person (hiker local units).
const HeldCleat: React.FC<{ p: HikerProps; t: number }> = ({ p, t }) => {
  const g = hikerGeometry(p);
  const h = g.arms[1].hand;
  const sw = Math.sin(t * 5) * 6;
  return (
    <g transform={hikerTransform(p)}>
      <g transform={`translate(${h[0]},${h[1] + 6}) rotate(${sw})`}>
        <ellipse cx={0} cy={34} rx={20} ry={32} fill="none" stroke={CLEAT} strokeWidth={6} />
        <path d={`M-14,40 ${[0, 1, 2, 3].map(() => "l5,6 l5,-6").join(" ")}`} stroke={CHAIN} strokeWidth={3} fill="none" />
      </g>
    </g>
  );
};

// ============ S1 HOOK MEDIUM: Grace stops on the ice itself, cleat still in her hand (0 - 4.11) ============
const S1: React.FC = () => {
  const t = useT();
  const wob = t > 2.4 ? Math.sin(t * 9) * 0.05 : 0;
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.03, 1.1, t / 4.11), rot: hh.rot };
  const g = 1500;
  const p: HikerProps = { x: 360, y: g + 30, scale: 2.4, walk: 0.15, phase: 0.6, lean: 0.12 + wob, poles: false, handOverride: [40, 30], breathe: Math.sin(t * 2.6) * 1.5 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={COLD} uid="a" treeY={g - 240} t={t} snow={1} />
      <Rays x={COLD.sun[0]} y={COLD.sun[1]} strength={0.22} col="255,246,226" />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <IceTrail y={g} />
        <Subject rimX={5} col="rgba(255,246,225,0.85)">
          <Person {...p} outfit={GRACE} expression={t > 2.4 ? "tired" : "neutral"} />
          <HeldCleat p={p} t={t} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="right" />
      </Plane>
      <Particles seed={2771} n={14} col="#ffffff" fall={6} />
      <LowScrim />
      <Grade sunX={780} sunY={580} warm="244,242,236" cool="40,60,90" />
      <Title text={"Ice first.\nCleats second.\nWrong."} t={t} t0={0} top={110} size={118} />
      <Chip text="On the ice" t={t} t0={2.4} x={600} y={640} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: mid-strap on glare ice, the boot slides out (4.11 - 5.81) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const slip = at(t, [4.7, 5.15], [0, 1], outExpo);
  const hh = handheld(t, 0.3, t > 4.7 && t < 5.2 ? 1 : 0);
  const cam: Cam = { x: hh.x, y: hh.y - 40, zoom: mix(1.02, 1.08, lt / 1.7), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={COLD} uid="b" treeY={1150} blur={14} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1290} width={1480} height={1000} fill="#b9ccd6" />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M${-120 + i * 200},${1400 + (i % 3) * 120} l${150 + (i % 2) * 60},-6`} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
          ))}
        </Svg>
        <Subject rimX={5} col="rgba(255,246,225,0.85)">
          <Svg>
            <g transform={`rotate(${slip * 9} 560 1300)`}>
              <BootClose toe={1} heel={0.35} pants={GRACE.pants} pantsShade={GRACE.pantsShade} boot={GRACE.boot} sole={GRACE.sole} y={-30} slipX={slip * 240} glove={GRACE.glove} hand={1 - slip} />
            </g>
            <path d={`M${300 + slip * 60},1300 l${slip * 260},${slip * 8}`} stroke="#ffffff" strokeWidth={16} strokeLinecap="round" opacity={slip * 0.8} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2772} n={12} col="#ffffff" fall={5} />
      <LowScrim />
      <Grade sunX={780} sunY={560} warm="240,244,248" cool="40,60,100" vignette={0.6} />
      <Chip text="Slid out mid-strap" t={t} t0={4.85} x={60} y={200} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 MEDIUM: the rule, she stops on solid ground before the first icy patch (5.81 - 8.4) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 8, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.04], outExpo) + lt * 0.01, rot: hh.rot };
  const g = 1500;
  const stop = at(t, [5.9, 6.6], [0, 1], outExpo);
  const p: HikerProps = { x: mix(260, 380, stop), y: g + 30, scale: 2.4, phase: t * 3, walk: mix(0.6, 0, stop), lean: 0.05, poles: true, breathe: Math.sin(t * 2.6) * 1.5 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={COLD} uid="c" treeY={g - 240} t={t} snow={1} />
      <Rays x={COLD.sun[0]} y={COLD.sun[1]} strength={0.26} col="255,246,226" />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <IceTrail y={g} ix={620} />
        <Subject rimX={6} col="rgba(255,246,225,0.85)">
          <Person {...p} outfit={GRACE} expression="neutral" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="left" />
      </Plane>
      <Particles seed={2773} n={14} col="#ffffff" fall={6} />
      <LowScrim />
      <Grade sunX={780} sunY={580} warm="246,242,234" cool="40,60,90" />
      <Chip text="The rule" t={t} t0={5.9} x={60} y={170} icon="none" big />
      <Readout label="TRACTION ON AT THE" value="FIRST ICY PATCH" ok={true} t={t} t0={6.8} x={60} y={300} />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: boot on solid ground, toe loop, then the heel goes on (8.4 - 11.3) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y - 40, zoom: mix(1.0, 1.06, lt / 2.9), rot: hh.rot };
  const toe = at(t, [8.5, 9.2], [0, 1], outExpo);
  const heel = at(t, [9.4, 10.3], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={GOLD} uid="d" treeY={1150} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1290} width={1480} height={1000} fill="#7a6648" />
          <path d="M-200,1290 L1280,1290 L1280,1340 L-200,1340 Z" fill="#8d7656" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse key={i} cx={-80 + i * 240} cy={1420 + (i % 3) * 110} rx={40} ry={16} fill="#5e4e38" />
          ))}
          <path d="M-200,1300 Q100,1270 260,1300 L260,1330 L-200,1330 Z" fill={SNOW} />
          <path d="M900,1300 Q1100,1270 1280,1296 L1280,1330 L900,1330 Z" fill={SNOW2} />
        </Svg>
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <Svg>
            <BootClose toe={toe} heel={heel} pants={GRACE.pants} pantsShade={GRACE.pantsShade} boot={GRACE.boot} sole={GRACE.sole} y={-30} glove={GRACE.glove} hand={heel > 0 && heel < 1 ? 1 : 0} />
          </Svg>
        </Subject>
      </Plane>
      <Rays x={760} y={640} strength={0.3} col="255,226,180" />
      <Particles seed={2774} n={12} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.55} />
      <Chip text="On solid ground" t={t} t0={9.6} x={60} y={170} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/chain-ice-cleats-cut.png"
      cutoutH={760}
      spec="STAINLESS STEEL SPIKES · PAIR"
      name={
        <>
          Chain Ice
          <br />
          Cleats
        </>
      }
      nameSize={104}
      price="$26.99"
      save="Save this before an icy trail"
    />
  );
};

export const V277: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={4.19} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={4.11} to={5.89} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={4.11} />
    </Scene>
    <Scene from={5.81} to={8.48} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.81} />
    </Scene>
    <Scene from={8.4} to={11.4} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={8.4} />
    </Scene>
    <Scene from={11.3} to={15.8} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 4.11, 1600],
        [4.11, 5.81, 1600],
        [5.81, 11.3, 1600],
      ]}
    />
  </AbsoluteFill>
);
