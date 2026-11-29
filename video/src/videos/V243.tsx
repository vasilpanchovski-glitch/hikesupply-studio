// V243: "No room for her warm layer." Short format (16.0 s, 39 words), cinematic C01 style, winter day hike to a windy summit.
// Product: Lightweight Trail Backpack — Unisex, $39.99 (live Shopify, grey). End card = the real product cutout (as in V40B).
// Advice (plain, safe): in winter the top is windier and colder than the trailhead, so the day pack needs room for one more warm layer.
// No temperature or litre numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Car, Chip, EndCard, freeHand, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Breath, Subject } from "../fall";
import { Blizzard, FrostTrail, STORM, Summit, WINTER, WinterBackdrop, SNOW, SNOW2 } from "../winter";
import vo from "../vo/v243.json";

const words = vo.words as unknown as Word[];

const KIM: Outfit = {
  ...GUIDE,
  skin: "#EBC0A0",
  skinShade: "#CFA07F",
  hair: "#141010",
  ponytail: "#141010",
  beard: null,
  cap: "#2F5D7C",
  capShade: "#244a63",
  jacket: "#7A8F6A", // thin fleece
  jacketShade: "#5f7252",
  pants: "#2f343b",
  pantsShade: "#23272c",
  boot: "#4a3a2c",
  sole: "#1d1916",
  pack: "#7b8086",
  packShade: "#5d6268",
  glove: "#2a2a2a",
};
const PUFFY = "#B83A3A";
const PUFFY2 = "#8E2B2B";
const KIM_WARM: Outfit = { ...KIM, jacket: PUFFY, jacketShade: PUFFY2 };
const PACK = "#80868c";
const PACK2 = "#60666c";

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(20,26,34,0) 0%, rgba(20,26,34,0.45) 45%, rgba(20,26,34,0.45) 70%, rgba(20,26,34,0) 100%)" }} />
);

// A tiny, overstuffed bag on her back (hiker local coords). Drawn BEFORE the Person so it sits behind.
const TinyBag: React.FC<{ p: HikerProps }> = ({ p }) => {
  const g = hikerGeometry(p);
  const [sx, sy] = g.sh;
  return (
    <g transform={hikerTransform(p)}>
      <rect x={sx - 52} y={sy + 6} width={40} height={50} rx={16} fill="#C2662E" />
      <rect x={sx - 52} y={sy + 6} width={14} height={50} rx={9} fill="#9B4E20" />
      <path d={`M${sx - 50},${sy + 22} Q${sx - 32},${sy + 14} ${sx - 14},${sy + 22}`} stroke="#6e3616" strokeWidth={2.5} fill="none" />
    </g>
  );
};

// Folded puffy jacket (screen coords).
const Puffy: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-230} y={-120} width={460} height={240} rx={90} fill={PUFFY} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M-220,${-60 + i * 62} Q0,${-40 + i * 62} 220,${-60 + i * 62}`} stroke={PUFFY2} strokeWidth={10} fill="none" />
    ))}
    <rect x={-12} y={-120} width={24} height={240} fill="#d9d9d9" opacity={0.7} />
    <ellipse cx={-90} cy={-70} rx={70} ry={20} fill="#fff" opacity={0.15} />
  </g>
);

// ============ S1 HOOK WIDE: Kim leaves the car at a snowy trailhead with a tiny bag, thin fleece on (0 - 2.85) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 12, y: hh.y, zoom: mix(1.04, 1.11, t / 2.85), rot: hh.rot };
  const g = 1500;
  const ph = t * 3.3;
  const p: HikerProps = { x: 420 + t * 60, y: g + 20, scale: 2.4, phase: ph, walk: 0.6, lean: 0.05, poles: false, handOverride: freeHand(ph, 0.6), breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={g - 200} t={t} snow={0.8} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={0.8} />
        <Subject rimX={5}>
          <Svg>
            <Car x={170} y={g + 10} s={1.9} body="#3E5F7A" shade="#2e475c" />
          </Svg>
          <TinyBag p={p} />
          <Person {...p} outfit={KIM} expression="happy" noPack />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24342c" side="right" />
      </Plane>
      <Rays x={800} y={560} strength={0.16} spin={t * 2} />
      <Particles seed={2431} n={14} col="#ffffff" fall={5} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="255,236,210" cool="30,50,80" vignette={0.5} />
      <Title text={"No room for\nher warm\nlayer."} t={t} t0={0} top={110} size={128} />
    </AbsoluteFill>
  );
};

// ============ S2 WIDE: the summit, wind hits, Kim hunches in her thin fleece (2.85 - 4.95) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const gust = t > 4.05 && t < 4.35 ? 1.2 : 0.2;
  const hh = handheld(t, 0.5, gust);
  const cam: Cam = { x: hh.x - lt * 10, y: hh.y, zoom: mix(1.02, 1.09, lt / 2.1), rot: hh.rot };
  const g = 1500;
  const hit = at(t, [4.05, 4.4], [0, 1], outExpo);
  const jx = Math.sin(t * 70) * 3 * hit;
  const p: HikerProps = { x: 560 + jx, y: g + 20, scale: 2.5, walk: 0, lean: mix(0.06, 0.2, hit), poles: false, handOverride: mix(0, 1, hit) > 0.5 ? [30, -40] : [18, 36], breathe: Math.sin(t * 9) * 2 * hit };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="b" treeY={g + 120} blur={3} t={t} woods={false} />
      <Plane cam={cam} depth={1}>
        <Summit y={g} />
        <Subject rimX={-5} col="rgba(230,240,255,0.7)">
          <TinyBag p={p} />
          <Person {...p} outfit={KIM} expression={hit > 0.5 ? "tired" : "neutral"} noPack />
          <Breath p={p} t={t} k={1} />
        </Subject>
      </Plane>
      <Blizzard seed={243} n={Math.round(10 + 26 * hit)} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="230,236,240" cool="30,45,70" vignette={0.58} />
      <Chip text="The summit" t={t} t0={3.2} x={60} y={170} icon="none" big />
      <Chip text="The wind hits" t={t} t0={4.1} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: through the car window, the warm jacket on the back seat (4.95 - 6.9) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.08, lt / 1.95), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="c" treeY={1250} blur={12} t={t} snow={0.8} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5}>
          <Svg>
            {/* car door and window frame */}
            <rect x={-80} y={560} width={1240} height={1500} rx={60} fill="#3E5F7A" />
            <rect x={-80} y={1420} width={1240} height={640} fill="#2e475c" />
            <path d="M60,660 L960,660 Q1010,660 1010,710 L1010,1330 L60,1330 Z" fill="#1a2630" />
            {/* back seat */}
            <path d="M80,1000 Q500,930 990,990 L990,1330 L80,1330 Z" fill="#4a4f56" />
            <path d="M80,1000 Q500,930 990,990 L990,1040 Q500,980 80,1050 Z" fill="#5a6068" />
            <rect x={80} y={700} width={910} height={300} fill="#3a3f46" />
            <Puffy x={540} y={1100} s={1.15} rot={-4} />
            {/* glass reflection and snow on the sill */}
            <path d="M60,660 L420,660 L160,1330 L60,1330 Z" fill="#ffffff" opacity={0.1} />
            <path d="M560,660 L700,660 L440,1330 L300,1330 Z" fill="#ffffff" opacity={0.06} />
            <rect x={40} y={1330} width={990} height={34} rx={14} fill={SNOW} />
            <rect x={40} y={1352} width={990} height={14} fill={SNOW2} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2433} n={12} col="#ffffff" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="255,236,210" cool="30,50,80" vignette={0.55} />
      <Chip text="Her warm jacket" t={t} t0={5.05} x={60} y={170} icon="none" big />
      <Chip text="Back in the car" t={t} t0={5.9} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the fix, a roomier day pack, the puffy folds in with room to spare (6.9 - 10.0) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 3.1), rot: hh.rot };
  const drop = at(t, [9.35, 9.95], [0, 1], outExpo);
  const zip = at(t, [9.95, 10.0], [0, 1]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="d" treeY={1250} blur={12} t={t} snow={0.8} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={6}>
          <Svg>
            {/* snowy tailgate */}
            <rect x={-80} y={1360} width={1240} height={700} fill="#cfd9df" />
            <rect x={-80} y={1340} width={1240} height={40} fill={SNOW} />
            {/* open day pack */}
            <ellipse cx={540} cy={1370} rx={360} ry={40} fill="rgba(30,40,50,0.25)" />
            <path d="M240,1360 L240,820 Q240,700 360,690 L720,690 Q840,700 840,820 L840,1360 Z" fill={PACK} />
            <path d="M240,1360 L240,820 Q240,700 360,690 L420,690 L420,1360 Z" fill={PACK2} opacity={0.6} />
            <ellipse cx={540} cy={700} rx={300} ry={58} fill="#2b2f33" />
            {/* other gear already inside, a hint at the top */}
            <ellipse cx={420} cy={706} rx={80} ry={26} fill="#3F6B55" />
            <rect x={600} y={672} width={70} height={40} rx={14} fill="#3f8fb0" />
            {/* puffy going in */}
            <g opacity={1 - drop * 0.85}>
              <Puffy x={540} y={mix(470, 690, drop)} s={mix(0.95, 0.5, drop)} rot={mix(-8, 0, drop)} />
            </g>
            {/* zipper pull and front pocket */}
            <rect x={300} y={1040} width={480} height={220} rx={50} fill={PACK2} />
            <path d="M320,1060 Q540,1030 760,1060" stroke="#2b2f33" strokeWidth={8} fill="none" />
            <rect x={540} y={1052} width={20} height={44} rx={6} fill="#C2662E" />
            <path d="M210,780 Q160,1060 220,1340" stroke={PACK2} strokeWidth={34} fill="none" strokeLinecap="round" />
            <path d="M870,780 Q920,1060 860,1340" stroke={PACK2} strokeWidth={34} fill="none" strokeLinecap="round" opacity={0.8 + zip * 0.2} />
          </Svg>
        </Subject>
      </Plane>
      <Rays x={800} y={560} strength={0.16} spin={t * 2} />
      <Particles seed={2434} n={10} col="#ffffff" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="255,236,210" cool="30,50,80" vignette={0.5} />
      <Chip text="The rule" t={t} t0={7.0} x={60} y={170} icon="none" big />
      <Chip text="In winter" t={t} t0={7.65} x={60} y={300} icon="none" big />
      <Chip text="Room for one more layer" t={t} t0={9.35} x={60} y={430} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 MEDIUM: payoff, same windy summit, Kim warm in the puffy, pack on, smiling (10.0 - 11.35) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4, 0.15);
  const cam: Cam = { x: hh.x + lt * 14, y: hh.y, zoom: mix(1.05, 1.1, lt / 1.35), rot: hh.rot };
  const g = 1500;
  const p: HikerProps = { x: 520, y: g + 20, scale: 2.7, walk: 0, lean: 0.06, poles: false, handOverride: [18, 36], breathe: Math.sin(t * 2.2) * 1.5 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="e" treeY={g + 120} blur={3} t={t} woods={false} />
      <Plane cam={cam} depth={1}>
        <Summit y={g} />
        <Subject rimX={-5} col="rgba(255,230,200,0.8)">
          <Person {...p} outfit={{ ...KIM_WARM, pack: PACK, packShade: PACK2 }} expression="happy" />
          <Breath p={p} t={t} k={0.6} />
        </Subject>
      </Plane>
      <Blizzard seed={2435} n={18} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="255,226,200" cool="30,45,70" vignette={0.52} />
      <Chip text="Warm at the top" t={t} t0={10.1} x={60} y={170} icon="check" big />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/lightweight-trail-backpack-cut.png"
      spec="DAYPACK · UNISEX"
      name={
        <>
          Lightweight
          <br />
          Trail Backpack
        </>
      }
      nameSize={92}
      price="$39.99"
      save="Save this for winter hikes"
    />
  );
};

export const V243: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.93} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.85} to={5.03} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.85} />
    </Scene>
    <Scene from={4.95} to={6.98} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={4.95} />
    </Scene>
    <Scene from={6.9} to={10.08} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={6.9} />
    </Scene>
    <Scene from={10.0} to={11.43} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={10.0} />
    </Scene>
    <Scene from={11.35} to={16.0} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.85, 1600],
        [2.85, 4.95, 1600],
        [4.95, 6.9, 1600],
        [6.9, 10.0, 1600],
        [10.0, 11.35, 1600],
      ]}
    />
  </AbsoluteFill>
);
