// V260: "Wet snow packed into her cleats." Short format (17.0 s, 43 words), cinematic C01 style, warm winter afternoon.
// Product: Chain Ice Cleats — Stainless Steel Spikes for Boots, Pair, $26.99 (live Shopify). End card: real product cutout.
// Advice (plain, conservative): warm, wet snow can ball up between the chains until the spikes stop gripping; in sticky snow
// stop often and knock the cleats against a rock or tree to clear them. No numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { WinterBackdrop, FrostTrail, SNOW, SNOW2 } from "../winter";
import { BootClose, Spikes } from "../icy";
import vo from "../vo/v260.json";

const words = vo.words as unknown as Word[];

const NOON: Sky = { top: "#3b6c98", mid: "#aac6dc", low: "#f4eee0", sun: [780, 600], sunR: 56, sunCol: "#fffaf0", glow: "#fbe6c2" };
const GOLD: Sky = { top: "#4f6f93", mid: "#e8b98a", low: "#ffe0ae", sun: [760, 640], sunR: 60, sunCol: "#fff6dc", glow: "#ffc77a" };

const ROSA: Outfit = {
  ...GUIDE,
  skin: "#C98E68",
  skinShade: "#A8724F",
  hair: "#2a1a12",
  ponytail: "#2a1a12",
  beard: null,
  cap: "#E0B43C",
  capShade: "#BF9628",
  jacket: "#2F6E8E",
  jacketShade: "#245873",
  pants: "#3a3530",
  pantsShade: "#2a2622",
  boot: "#6B4630",
  sole: "#211b17",
  pack: "#8a3b2e",
  packShade: "#6c2d23",
  glove: "#2f343a",
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.6) 40%, rgba(12,22,28,0.6) 72%, rgba(12,22,28,0) 100%)" }} />
);

// Wet snow clumps balled up under the close-up sole (BootClose sole spans x 210-860 at y 1300). k 0..1 = how packed.
const Clumps: React.FC<{ k: number; dx?: number; fly?: number }> = ({ k, dx = 0, fly = 0 }) => (
  <g opacity={k > 0 ? 1 : 0}>
    {[260, 360, 470, 580, 690, 790].map((x, i) => {
      const r = (34 + (i % 3) * 10) * Math.min(1, k * 1.3 - i * 0.04);
      if (r <= 0) return null;
      const fx = fly * (i - 2.5) * 70;
      const fy = fly * (120 + (i % 2) * 80) + fly * fly * 200;
      return (
        <g key={i} transform={`translate(${x + dx + fx},${1342 + fy}) rotate(${fly * (i * 40 - 90)})`} opacity={1 - fly * 0.9}>
          <ellipse cx={0} cy={0} rx={r * 1.4} ry={r} fill={SNOW} />
          <ellipse cx={-r * 0.3} cy={-r * 0.3} rx={r * 0.6} ry={r * 0.35} fill="#ffffff" />
          <ellipse cx={r * 0.4} cy={r * 0.4} rx={r * 0.7} ry={r * 0.3} fill={SNOW2} />
        </g>
      );
    })}
  </g>
);

// Grey boulder for the knock (screen coords).
const Rock: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-260,0 Q-280,-150 -140,-210 Q20,-260 170,-190 Q290,-120 260,0 Z" fill="#6f747a" />
    <path d="M-200,-150 Q-60,-220 120,-180" stroke="#8c9298" strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M-250,-60 Q-200,-120 -150,-60" stroke="#5a5f65" strokeWidth={12} fill="none" />
    <path d="M-170,-205 Q0,-262 160,-195 Q40,-230 -170,-205 Z" fill={SNOW} />
  </g>
);

// ============ S1 HOOK WIDE: warm afternoon, Rosa on the snowy trail in her cleats (0 - 2.5) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 14, y: hh.y, zoom: mix(1.03, 1.08, t / 2.5), rot: hh.rot };
  const g = 1480;
  const ph = t * 3;
  const p: HikerProps = { x: 470 + t * 60, y: g + 30, scale: 2.1, phase: ph, walk: 0.6, lean: 0.05, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NOON} uid="a" treeY={g - 260} t={t} snow={1} />
      <Rays x={NOON.sun[0]} y={NOON.sun[1]} strength={0.3} col="255,246,225" />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Svg>
          <rect x={-400} y={g + 10} width={1880} height={1000} fill={SNOW} />
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse key={i} cx={p.x - 160 - i * 130} cy={g + 34 + (i % 2) * 8} rx={34} ry={10} fill="#c8d4dc" />
          ))}
        </Svg>
        <Subject rimX={-5} col="rgba(255,240,215,0.85)">
          <Person {...p} outfit={ROSA} expression="happy" />
          <Spikes p={p} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="left" />
      </Plane>
      <Particles seed={2601} n={16} col="#fff6e0" bokeh />
      <LowScrim />
      <Grade sunX={780} sunY={600} warm="255,238,212" cool="40,60,90" />
      <Title text={"Wet snow\npacked into\nher cleats."} t={t} t0={0} top={110} size={124} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: boot and cleat, wet snow balls up between the chains (2.5 - 5.2) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y - 40, zoom: mix(1.0, 1.08, lt / 2.7), rot: hh.rot };
  const ball = at(t, [2.7, 4.9], [0.1, 1], outExpo);
  const drip = (i: number) => (lt * 0.8 + i * 0.33) % 1;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NOON} uid="b" treeY={1150} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1330} width={1480} height={900} fill={SNOW2} />
          <path d="M-200,1360 Q300,1320 700,1350 T1280,1340 L1280,2300 L-200,2300 Z" fill={SNOW} />
        </Svg>
        <Subject rimX={5} col="rgba(255,240,215,0.85)">
          <Svg>
            <BootClose toe={1} heel={1} pants={ROSA.pants} pantsShade={ROSA.pantsShade} boot={ROSA.boot} sole={ROSA.sole} y={-60} glove={null} />
            <g transform="translate(0,-60)">
              <Clumps k={ball} />
              {[0, 1, 2].map((i) => (
                <ellipse key={i} cx={380 + i * 170} cy={1400 + drip(i) * 80} rx={5} ry={8} fill="#dff2ff" opacity={0.85 * (1 - drip(i))} />
              ))}
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Rays x={780} y={600} strength={0.3} col="255,246,225" />
      <Particles seed={2602} n={10} col="#ffffff" bokeh />
      <LowScrim />
      <Grade sunX={780} sunY={600} warm="255,238,212" cool="40,60,100" vignette={0.55} />
      <Chip text="Warm afternoon" t={t} t0={2.6} x={60} y={170} icon="none" big />
      <Chip text="Wet snow packs in" t={t} t0={3.6} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 MEDIUM: the spikes stop biting, she slides (5.2 - 7.5) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const slip = at(t, [6.6, 7.05], [0, 1], outExpo);
  const hh = handheld(t, 0.5, t > 6.6 && t < 7.0 ? 1 : 0);
  const cam: Cam = { x: hh.x + lt * 6, y: hh.y, zoom: mix(1.05, 1.1, lt / 2.3), rot: hh.rot + 0.004 };
  const g = 1500;
  const ph = t * 2.4;
  const p: HikerProps = { x: 520 + lt * 30 + slip * 70, y: g + 30, scale: 2.4, phase: ph, walk: mix(0.5, 0.9, slip), lean: mix(0.12, -0.25, slip), poles: true, slope: -0.12, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NOON} uid="c" treeY={g - 240} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <path d={`M-400,${g - 120} L1480,${g + 110} L1480,2600 L-400,2600 Z`} fill={SNOW} />
          <path d={`M-400,${g - 100} L1480,${g + 130}`} stroke={SNOW2} strokeWidth={30} />
          <path d={`M${p.x - 40},${g + 30} l${120 * slip},${18 * slip}`} stroke="#b9ccd6" strokeWidth={18} strokeLinecap="round" opacity={slip} />
        </Svg>
        <Subject rimX={5} col="rgba(255,240,215,0.8)">
          <g transform={`rotate(${-slip * 8} ${p.x} ${g + 30})`}>
            <Person {...p} outfit={ROSA} expression={slip > 0.3 ? "tired" : "neutral"} />
            <g transform={hikerTransform(p)}>
              {[-20, 30].map((dx, i) => (
                <ellipse key={i} cx={dx} cy={190} rx={30} ry={12} fill={SNOW} />
              ))}
            </g>
          </g>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2a3238" side="right" />
      </Plane>
      <Particles seed={2603} n={14} col="#ffffff" bokeh />
      <LowScrim />
      <Grade sunX={780} sunY={600} warm="250,236,214" cool="40,55,80" vignette={0.55} />
      <Readout label="CLEATS" value="NO GRIP" ok={false} t={t} t0={5.4} x={60} y={170} pulseAt={5.7} />
      <Chip text="She slid" t={t} t0={6.8} x={60} y={430} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the rule, she knocks the cleat against a rock, snow flies off (7.5 - 10.1) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const k1 = at(t, [8.6, 8.8, 9.0], [0, 1, 0]);
  const k2 = at(t, [9.3, 9.5, 9.7], [0, 1, 0]);
  const knock = Math.max(k1, k2);
  const fly = at(t, [8.8, 9.9], [0, 1]);
  const hh = handheld(t, 0.3, knock > 0.8 ? 1 : 0);
  const cam: Cam = { x: hh.x, y: hh.y - 40, zoom: mix(1.0, 1.06, lt / 2.6), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={GOLD} uid="d" treeY={1150} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1400} width={1480} height={900} fill={SNOW} />
          <Rock x={930} y={1500} s={1.3} />
        </Svg>
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <Svg>
            <g transform={`translate(${-80 + knock * 70},${-140}) rotate(${-6 - knock * 4} 560 1300)`}>
              <BootClose toe={1} heel={1} pants={ROSA.pants} pantsShade={ROSA.pantsShade} boot={ROSA.boot} sole={ROSA.sole} glove={null} />
              <Clumps k={1} fly={fly} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Rays x={760} y={640} strength={0.3} col="255,226,180" />
      <Particles seed={2604} n={12} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.55} />
      <Chip text="The rule" t={t} t0={7.6} x={60} y={170} icon="none" big />
      <Chip text="Knock it out" t={t} t0={9.0} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 MEDIUM: clean spikes, she taps them on a trunk and walks on, gold light (10.1 - 12.6) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 20, y: hh.y, zoom: mix(1.0, 1.06, lt / 2.5), rot: hh.rot };
  const g = 1460;
  const ph = t * 3;
  const p: HikerProps = { x: 430 + lt * 100, y: g + 30, scale: 2.3, phase: ph, walk: 0.7, lean: 0.05, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={GOLD} uid="e" treeY={g - 200} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Svg>
          <rect x={-400} y={g + 10} width={1880} height={1000} fill={SNOW} />
          <path d={`M-400,${g + 40} L1480,${g + 40} L1480,${g + 150} L-400,${g + 150} Z`} fill="#efe2cf" />
        </Svg>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={ROSA} expression="happy" />
          <Spikes p={p} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="left" />
      </Plane>
      <Rays x={GOLD.sun[0]} y={GOLD.sun[1]} strength={0.32} col="255,226,180" />
      <Particles seed={2605} n={14} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" />
      <Readout label="STICKY SNOW" value="STOP OFTEN" ok={true} t={t} t0={10.2} x={60} y={170} />
      <Chip text="Rock or tree" t={t} t0={11.1} x={60} y={430} icon="check" big />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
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
      save="Save this for winter"
    />
  );
};

export const V260: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.58} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.5} to={5.28} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.5} />
    </Scene>
    <Scene from={5.2} to={7.58} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.2} />
    </Scene>
    <Scene from={7.5} to={10.18} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={7.5} />
    </Scene>
    <Scene from={10.1} to={12.7} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={10.1} />
    </Scene>
    <Scene from={12.6} to={17.0} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 5.2, 1600],
        [5.2, 7.5, 1600],
        [7.5, 12.6, 1600],
      ]}
    />
  </AbsoluteFill>
);
