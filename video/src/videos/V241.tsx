// V241: "Dark trail. Where's the dog?" Short format (16.2 s, 41 words), cinematic C01 style, forest trail home after dark.
// Product: Clip-On LED Dog Collar Light — Safety Light with Carabiner Clip, 3 Modes, 9 Colors, $11.99 (live Shopify, red ball shown).
// Advice (plain, safe): on dark walks clip a small light to the dog's collar so you and everyone else can see him.
// No brightness or battery numbers. Helpers from V217; end card = real Shopify cover, cut out.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, freeHand, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { Dog, DogLook } from "../dog";
import { FrostTrail, WinterBackdrop } from "../winter";
import vo from "../vo/v241.json";

const words = vo.words as unknown as Word[];


const PIP: DogLook = { coat: "#6b4a33", shade: "#4f3524", belly: "#8a6a4e", ear: "#3d281b", collar: "#2F5D8A", nose: "#120c08" };
const BALL = "#e0281e";
const BALLGLOW = "#ff5a3c";

const ROSA: Outfit = {
  ...GUIDE,
  skin: "#C98E6A",
  skinShade: "#A9724F",
  hair: "#1c1410",
  ponytail: "#1c1410",
  beard: null,
  cap: "none",
  capShade: "none",
  jacket: "#3E6E5A",
  jacketShade: "#2e5444",
  pants: "#2f343b",
  pantsShade: "#23272c",
  boot: "#4a3a2c",
  sole: "#1d1916",
  glove: "#2a2a2a",
};
const HAT = "#C2662E";
const HAT2 = "#9B4E20";

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);
const Dark: React.FC<{ k?: number }> = ({ k = 0.4 }) => <AbsoluteFill style={{ background: `rgba(6,12,30,${k})` }} />;

// Knit beanie on a Person (hiker coords).
const Beanie: React.FC<{ p: HikerProps }> = ({ p }) => {
  const [hx, hy] = hikerGeometry(p).head;
  return (
    <g transform={hikerTransform(p)}>
      <path d={`M${hx - 27},${hy - 3} Q${hx - 29},${hy - 41} ${hx},${hy - 43} Q${hx + 28},${hy - 41} ${hx + 26},${hy - 7} Z`} fill={HAT} />
      <path d={`M${hx - 27},${hy - 3} Q${hx - 29},${hy - 41} ${hx},${hy - 43} Q${hx - 14},${hy - 30} ${hx - 15},${hy - 5} Z`} fill={HAT2} />
      <rect x={hx - 29} y={hy - 14} width={57} height={12} rx={4} fill={HAT2} />
      <circle cx={hx - 2} cy={hy - 46} r={9} fill={HAT} />
    </g>
  );
};

// The clip-on ball light hanging from the Dog's collar ring (dog.tsx local coords). on 0..1 lights it, hang 0..1 drops it into place.
const ClipLight: React.FC<{ x: number; y: number; s: number; phase?: number; walk?: number; on: number; t: number; hang?: number; uid: string }> = ({ x, y, s, phase = 0, walk = 0, on, t, hang = 1, uid }) => {
  if (hang <= 0) return null;
  const bob = Math.abs(Math.sin(phase)) * 4 * walk;
  const sway = Math.sin(phase * 0.5) * 8 * walk;
  const pulse = 0.88 + 0.12 * Math.sin(t * 6);
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s})`} opacity={hang}>
      <defs>
        <filter id={`bl${uid}`} x="-300%" y="-300%" width="700%" height="700%">
          <feGaussianBlur stdDeviation={12} />
        </filter>
      </defs>
      <g transform={`rotate(${sway},86,-122)`}>
        {on > 0 && <circle cx={86} cy={-96} r={58 * pulse} fill={BALLGLOW} opacity={0.55 * on} filter={`url(#bl${uid})`} />}
        <path d="M80,-124 Q78,-140 86,-142 Q96,-140 93,-126 L90,-112 L82,-112 Z" fill="none" stroke="#151515" strokeWidth={4} />
        <path d="M78,-112 L94,-112 L98,-104 L74,-104 Z" fill="#151515" />
        <circle cx={86} cy={-92} r={15} fill={BALL} />
        <circle cx={86} cy={-92} r={15} fill="#ffd2b8" opacity={0.75 * on} />
        <circle cx={82} cy={-98} r={3.5} fill="#ffffff" opacity={0.7} />
      </g>
    </g>
  );
};

// Big close-up face (screen coords), three-quarter view to the right, knit beanie, ponytail. look: 0 worried, 1 relieved.
const FaceRosa: React.FC<{ cx: number; cy: number; s: number; look: number; t: number }> = ({ cx, cy, s, look }) => {
  const o = ROSA;
  const happy = look > 0.5;
  return (
    <g transform={`translate(${cx},${cy}) scale(${s})`}>
      <path d="M-80,-40 Q-170,0 -150,120 Q-120,60 -70,10 Z" fill={o.hair} />
      <path d="M-170,190 Q-120,150 -40,150 L60,150 Q150,150 190,200 L190,280 L-170,280 Z" fill={o.jacket} />
      <path d="M-50,150 L70,150 L60,196 L-40,196 Z" fill={o.jacketShade} />
      <path d="M-36,60 L56,60 L58,150 L-38,150 Z" fill={o.skinShade} />
      <ellipse cx={20} cy={4} rx={84} ry={92} fill={o.skin} />
      <ellipse cx={-30} cy={10} rx={16} ry={22} fill={o.skinShade} />
      <ellipse cx={-62} cy={12} rx={20} ry={30} fill={o.skin} />
      <path d="M-66,-6 q-10,18 0,36" stroke={o.skinShade} strokeWidth={5} fill="none" strokeLinecap="round" />
      {[0, 46].map((dx, i) => (
        <g key={i}>
          {happy ? (
            <path d={`M${4 + dx},-10 q7,-8 14,0`} stroke="#2a1f1a" strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <ellipse cx={13 + dx} cy={-12} rx={7} ry={9} fill="#2a1f1a" />
          )}
          <path d={happy ? `M${dx},-32 q11,-5 22,0` : `M${dx + (i ? 0 : 2)},${i ? -30 : -36} q11,${i ? -8 : 4} 22,${i ? 2 : 6}`} stroke={o.hair} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d="M44,0 q12,18 0,26" stroke={o.skinShade} strokeWidth={4} fill="none" strokeLinecap="round" />
      {happy ? (
        <path d="M22,50 q14,10 28,0" stroke="#5a2e22" strokeWidth={4} fill="none" strokeLinecap="round" />
      ) : (
        <ellipse cx={36} cy={54} rx={9} ry={11} fill="#5a2e22" />
      )}
      <ellipse cx={58} cy={30} rx={22} ry={14} fill="#e2736a" opacity={0.25} />
      {/* knit beanie with a pompom */}
      <path d="M-100,-26 Q-112,-158 12,-160 Q132,-158 120,-30 Z" fill={HAT} />
      <path d="M-100,-26 Q-112,-158 12,-160 Q-40,-126 -46,-28 Z" fill={HAT2} />
      {[-40, -10, 20, 50].map((x) => (
        <path key={x} d={`M${x},-130 Q${x - 4},-100 ${x},-64`} stroke={HAT2} strokeWidth={4} fill="none" opacity={0.8} />
      ))}
      <rect x={-110} y={-66} width={240} height={48} rx={18} fill={HAT2} />
      {[-90, -66, -42, -18, 6, 30, 54, 78, 102].map((x) => (
        <path key={x} d={`M${x},-62 v40`} stroke={HAT} strokeWidth={5} opacity={0.7} />
      ))}
      <circle cx={8} cy={-172} r={34} fill={HAT} />
    </g>
  );
};

// Sound arcs coming out of the dark (he can be heard). x,y = where the sound comes from.
const SoundArcs: React.FC<{ x: number; y: number; t: number; t0: number; k?: number }> = ({ x, y, t, t0, k = 1 }) => (
  <g opacity={k}>
    {[0, 1, 2].map((i) => {
      const q = ((t - t0) * 0.9 + i / 3) % 1;
      if (t < t0) return null;
      const r = 40 + q * 220;
      return <path key={i} d={`M${x - r * 0.7},${y - r * 0.7} A${r},${r} 0 0 0 ${x - r * 0.7},${y + r * 0.7}`} stroke="#e8eeff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7 * (1 - q)} />;
    })}
  </g>
);

const NIGHT: Sky = { top: "#0b1226", mid: "#1c2a48", low: "#3b4a68", sun: [780, 380], sunR: 26, sunCol: "#eef2ff", glow: "#5b6d92" };

// ============ S1 HOOK WIDE: the dog runs ahead down the dark trail home and fades out (0 - 3.1) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.04, 1.1, t / 3.1), rot: hh.rot };
  const g = 1500;
  const ph = t * 3.0;
  const p: HikerProps = { x: 300 + t * 26, y: g + 20, scale: 2.2, phase: ph, walk: 0.5, lean: 0.06, poles: false, handOverride: freeHand(ph, 0.5), breathe: Math.sin(t * 2.2) * 1.5 };
  const dx = 600 + t * 190;
  const fade = at(t, [1.0, 2.4], [1, 0.03]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NIGHT} uid="a" treeY={g - 220} t={t} snow={0.3} />
      <Dark k={0.42} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={0.3} />
        <Subject rimX={5} col="rgba(200,215,255,0.55)">
          <Person {...p} outfit={ROSA} expression="neutral" />
          <Beanie p={p} />
          <g opacity={fade}>
            <Dog x={dx} y={g + 22} s={1.15} phase={t * 9} walk={1} look={PIP} mood="happy" tailWag={t * 14} />
          </g>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#070d16" side="right" />
      </Plane>
      <Particles seed={2411} n={14} col="#dfe8ff" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={780} sunY={380} warm="220,215,210" cool="15,25,60" vignette={0.62} />
      <Title text={"Dark trail.\nWhere's\nthe dog?"} t={t} t0={0} top={110} size={128} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: Rosa hears him in the dark but can't see him (3.1 - 5.2) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + Math.sin(t * 1.4) * 10, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.02], outExpo), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NIGHT} uid="b" treeY={1250} blur={12} t={t} snow={0.3} />
      <Dark k={0.45} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-6} col="rgba(200,215,255,0.6)">
          <Svg>
            <FaceRosa cx={430} cy={1060} s={3.0} look={0} t={t} />
            <SoundArcs x={1020} y={760} t={t} t0={3.2} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2412} n={12} col="#dfe8ff" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={780} sunY={380} warm="220,215,210" cool="15,25,60" vignette={0.6} />
      <Chip text="She can hear him" t={t} t0={3.3} x={60} y={170} icon="none" big />
      <Chip text="She can't see him" t={t} t0={4.3} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the fix, a small light clipped to the collar, it lights up (5.2 - 8.5) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.07, lt / 3.3), rot: hh.rot };
  const s = 3.6;
  const x = 150;
  const y = 1560;
  const reach = at(t, [5.5, 6.3], [0, 1], outExpo);
  const away = at(t, [6.6, 7.3], [0, 1]);
  const on = at(t, [6.8, 7.0], [0, 1], outExpo);
  const hx = mix(1180, 520, reach) + away * 700;
  const hy = mix(900, 1000, reach);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NIGHT} uid="c" treeY={1250} blur={12} t={t} snow={0.3} />
      <Dark k={0.4 - on * 0.1} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-6} col="rgba(200,215,255,0.5)">
          <Svg>
            <Dog x={x} y={y} s={s} phase={0} walk={0} look={PIP} mood={on > 0.5 ? "happy" : "alert"} tailWag={t * 8} headUp={0.3} />
            <ClipLight x={x} y={y} s={s} on={on} t={t} hang={at(t, [6.2, 6.4], [0, 1])} uid="c" />
            {/* gloved hand bringing the light in */}
            <g transform={`translate(${hx},${hy})`} opacity={away < 1 ? 1 : 0}>
              {reach < 0.95 && (
                <g transform="translate(-40,40) scale(3.4)">
                  <path d="M-6,-24 Q-8,-40 0,-42 Q10,-40 7,-26 L4,-12 L-4,-12 Z" fill="none" stroke="#151515" strokeWidth={1.4} />
                  <circle cx={0} cy={6} r={12} fill={BALL} />
                </g>
              )}
              <ellipse cx={0} cy={0} rx={80} ry={60} fill={ROSA.glove ?? "#2a2a2a"} />
              <rect x={40} y={-34} width={420} height={80} rx={34} fill={ROSA.jacket} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2413} n={12} col="#ffd2c0" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={500} sunY={1100} warm="255,210,190" cool="15,25,60" vignette={0.55} />
      <Chip text="The fix" t={t} t0={5.3} x={60} y={170} icon="none" big />
      <Chip text="A light on the collar" t={t} t0={6.85} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 WIDE: the red light bobbing ahead on the dark trail, a walker passing sees him too (8.5 - 11.7) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 14, y: hh.y, zoom: mix(1.0, 1.06, lt / 3.2), rot: hh.rot };
  const g = 1500;
  const ph = t * 3.2;
  const p: HikerProps = { x: 260 + lt * 40, y: g + 20, scale: 2.3, phase: ph, walk: 0.6, lean: 0.06, poles: false, handOverride: freeHand(ph, 0.5), breathe: 0 };
  const dx = 700 + lt * 40;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={NIGHT} uid="d" treeY={g - 220} t={t} snow={0.3} />
      <Dark k={0.5} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={0.3} />
        <Subject rimX={5} col="rgba(200,215,255,0.55)">
          <Person {...p} outfit={ROSA} expression="happy" />
          <Beanie p={p} />
          <Dog x={dx} y={g + 22} s={1.15} phase={t * 5} walk={0.8} look={PIP} mood="happy" tailWag={t * 12} />
        </Subject>
        <Svg>
          <ClipLight x={dx} y={g + 22} s={1.15} phase={t * 5} walk={0.8} on={1} t={t} uid="d" />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#070d16" side="left" />
      </Plane>
      <Particles seed={2414} n={16} col="#ffd2c0" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={780} sunY={380} warm="255,210,190" cool="15,25,60" vignette={0.58} />
      <Chip text="You can see him" t={t} t0={9.45} x={60} y={170} icon="check" big />
      <Chip text="So can everyone else" t={t} t0={10.3} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/clip-on-led-dog-light-cut.png"
      cutoutH={700}
      spec="CARABINER CLIP · 3 MODES · 9 COLORS"
      name={
        <>
          Clip-On LED
          <br />
          Dog Light
        </>
      }
      nameSize={100}
      price="$11.99"
      save="Save this for your next dark walk"
    />
  );
};

export const V241: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.18} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.1} to={5.28} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.1} />
    </Scene>
    <Scene from={5.2} to={8.58} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.2} />
    </Scene>
    <Scene from={8.5} to={11.78} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={8.5} />
    </Scene>
    <Scene from={11.7} to={16.2} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.1, 1600],
        [3.1, 5.2, 1600],
        [5.2, 8.5, 1600],
        [8.5, 11.7, 1600],
      ]}
    />
  </AbsoluteFill>
);
