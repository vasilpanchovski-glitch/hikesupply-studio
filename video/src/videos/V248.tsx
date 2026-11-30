// V248: "His pack strap snapped at mile three." Short format (16.4 s, 41 words), cinematic C01 style, a snowy winter trail.
// Product: Round Hiking Boot Laces — 4 mm Two-Tone, 1 Pair, $10.99 (live Shopify). End card = real product photo cut out (as V141).
// Advice (simple, practical): keep one spare boot lace in your pack; it replaces a broken lace and can tie a broken strap
// back on. No numbers or claims beyond the story's "mile three".
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry } from "../Hiker";
import { Person, JAKE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject } from "../fall";
import { WINTER, WGOLD, WinterBackdrop, FrostTrail } from "../winter";
import vo from "../vo/v248.json";

const words = vo.words as unknown as Word[];

const OMAR: Outfit = {
  ...JAKE,
  skin: "#B98466",
  skinShade: "#9a6a4e",
  hair: "#1e1612",
  beard: "#1e1612",
  cap: "#2F3B45",
  capShade: "#222c34",
  jacket: "#B5553A",
  jacketShade: "#8E3F2A",
  pants: "#3a3f46",
  pantsShade: "#2b2f35",
  pack: "#3F6B55",
  packShade: "#2D5141",
  glove: "#2a2a2a",
};

const WEB = "#23272b"; // black webbing
const BUCKLE = "#15181a";
const LACE = "#C27A2C";
const LACE2 = "#2a1c12";

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.42) 45%, rgba(12,22,28,0.42) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Two-tone lace stroke; k 0..1 draws it along its length (needs pathLength).
const Lace: React.FC<{ d: string; w?: number; k?: number }> = ({ d, w = 14, k = 1 }) => (
  <g>
    <path d={d} pathLength={1} strokeDasharray={`${k} 2`} stroke={LACE2} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} pathLength={1} strokeDasharray={`${k} 2`} stroke={LACE} strokeWidth={w * 0.55} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
  </g>
);

const toScreen = (p: HikerProps, q: readonly number[]): [number, number] => {
  const s = p.scale ?? 1;
  return [p.x + q[0] * s, p.y + (q[1] - 182) * s];
};

// ============ S1 HOOK MEDIUM: snowy trail, the hip-belt buckle snaps, the pack drops off one shoulder (0 - 2.81) ============
const S1: React.FC = () => {
  const t = useT();
  const snap = 1.45;
  const hh = handheld(t, 0.4, at(t, [snap, snap + 0.08, snap + 0.45], [0, 1, 0]));
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.04, 1.1, t / 2.81), rot: hh.rot };
  const g = 1500;
  const k = at(t, [snap, snap + 0.5], [0, 1], outExpo);
  const walk = mix(0.6, 0.1, k);
  const p: HikerProps = { x: 420 + t * 34 * (1 - k * 0.7), y: g + 30, scale: 2.4, phase: t * 3.2, walk, lean: mix(0.1, 0.02, k), poles: false, handOverride: k > 0.2 ? [56, -10] : null };
  // flying buckle half
  const ft = t - snap;
  const [bx, by] = toScreen(p, [-10, 40]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={g - 220} t={t} snow={0.9} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Subject rimX={5} col="rgba(255,248,232,0.85)">
          <Person {...p} outfit={OMAR} expression={t > snap ? "tired" : "neutral"} packOut={k * 8} packSwing={k * 34} />
          {ft > 0 && ft < 1.1 && (
            <g transform={`translate(${bx - ft * 260},${by - ft * 300 + ft * ft * 520}) rotate(${ft * 540})`}>
              <rect x={-22} y={-14} width={44} height={28} rx={6} fill={BUCKLE} />
              <rect x={-12} y={-6} width={24} height={12} rx={3} fill="#3a4046" />
            </g>
          )}
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24403a" side="right" />
      </Plane>
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.2} col="255,248,232" />
      <Particles seed={2481} n={16} col="#ffffff" fall={10} />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="252,240,220" cool="30,45,80" />
      <Title text={"His pack strap\nsnapped at\nmile three."} t={t} t0={0} top={110} size={120} />
    </AbsoluteFill>
  );
};

// ============ S2 WIDE: the long walk down, the pack carried in his arms (2.81 - 5.47) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x - lt * 14, y: hh.y, zoom: mix(1.02, 1.08, lt / 2.66), rot: hh.rot };
  const g = 1420;
  const p: HikerProps = { x: 720 - lt * 40, y: g + 40, scale: 1.7, phase: t * 2.6, walk: 0.45, lean: -0.04, poles: false, handOverride: [60, -30], slope: -0.08 };
  const hq = hikerGeometry(p).arms[1].hand;
  const [hx, hy] = [p.x - hq[0] * (p.scale ?? 1), p.y + (hq[1] - 182) * (p.scale ?? 1)];
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="b" treeY={g - 120} t={t} snow={0.9} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g + 60} tilt={0.08} snow={1} />
        <Subject rimX={-5} col="rgba(255,248,232,0.85)">
          <Person {...p} outfit={OMAR} expression="tired" noPack flip />
          {/* the pack hugged against his chest, dangling strap */}
          <g transform={`translate(${hx + 20},${hy - 40}) rotate(${Math.sin(t * 2.6) * 3})`}>
            <path d="M-70,60 Q-82,-60 -56,-110 L56,-110 Q82,-60 70,60 Z" fill={OMAR.pack} />
            <path d="M-56,-110 Q0,-130 56,-110 L60,-86 Q0,-100 -60,-86 Z" fill={OMAR.packShade} />
            <path d={`M60,40 Q90,${100 + Math.sin(t * 3) * 10} 70,${160 + Math.sin(t * 3) * 14}`} stroke={WEB} strokeWidth={12} fill="none" strokeLinecap="round" />
          </g>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24403a" side="left" />
      </Plane>
      <Particles seed={2482} n={18} col="#ffffff" fall={10} />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="250,240,225" cool="30,45,90" />
      <Chip text="Carried all the way down" t={t} t0={3.6} x={60} y={170} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the fix, a coiled spare lace drops into the pack's lid pocket (5.47 - 7.98) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x + lt * 8, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.03], outExpo) + lt * 0.01, rot: hh.rot };
  const drop = at(t, [6.4, 7.2], [0, 1], outExpo);
  const zip = at(t, [7.3, 7.8], [0, 1]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="c" treeY={1100} blur={12} t={t} snow={0.9} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <path d="M-200,1500 L1300,1480 L1300,2400 L-200,2400 Z" fill="#dfe6ea" />
        </Svg>
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <Svg>
            <g transform="translate(540,1600)">
              <ellipse cx={0} cy={10} rx={360} ry={30} fill="rgba(0,0,0,0.25)" />
              <path d="M-300,0 Q-330,-520 -240,-760 L240,-760 Q330,-520 300,0 Z" fill={OMAR.pack} />
              <path d="M-260,-720 Q0,-800 260,-720 L250,-560 Q0,-600 -250,-560 Z" fill={OMAR.packShade} />
              {/* open lid pocket */}
              <rect x={-170} y={-690} width={340} height={90} rx={24} fill="#1f3a2e" />
              <path d={`M-150,-645 L${mix(-150, 150, zip)},-645`} stroke="#c9ced2" strokeWidth={8} strokeLinecap="round" />
              <rect x={mix(-160, 140, zip)} y={-665} width={26} height={40} rx={6} fill="#c9ced2" />
            </g>
            <g transform={`translate(540,${mix(520, 950, drop)}) scale(${mix(1.1, 0.7, drop)})`} opacity={1 - at(t, [7.15, 7.35], [0, 1])}>
              <Lace d="M-130,0 a130,64 0 1,0 260,0 a130,64 0 1,0 -260,0" w={24} />
              <Lace d="M-96,0 a96,46 0 1,0 192,0 a96,46 0 1,0 -192,0" w={24} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1] - 100} strength={0.3} col="255,236,200" />
      <Particles seed={2483} n={12} col="#fff3d6" fall={6} />
      <LowScrim />
      <Grade sunX={760} sunY={560} warm="255,226,180" vignette={0.5} />
      <Chip text="The fix" t={t} t0={5.55} x={60} y={170} icon="none" big />
      <Chip text="One spare boot lace" t={t} t0={6.2} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the lace lashes the broken strap back onto the pack, then a tight knot (7.98 - 11.92) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 3.94), rot: hh.rot };
  const wrap = at(t, [9.9, 11.0], [0, 1]);
  const knot = at(t, [11.0, 11.4], [0, 1], outExpo);
  const pull = at(t, [10.0, 11.2], [60, 0]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={1150} blur={16} t={t} snow={0.9} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <Svg>
            {/* pack body filling the frame */}
            <rect x={-100} y={300} width={1280} height={1500} rx={120} fill={OMAR.pack} />
            <path d="M-100,700 Q540,660 1180,700" stroke={OMAR.packShade} strokeWidth={14} fill="none" />
            <path d="M-100,1300 Q540,1340 1180,1300" stroke={OMAR.packShade} strokeWidth={14} fill="none" />
            {/* sewn webbing loop on the pack (lower) */}
            <rect x={470} y={1110} width={140} height={260} rx={20} fill={WEB} />
            <rect x={500} y={1140} width={80} height={110} rx={14} fill={OMAR.packShade} />
            {/* strap coming down from above, ends in the broken buckle half */}
            <g transform={`translate(0,${-pull})`}>
              <rect x={480} y={200} width={120} height={560} fill={WEB} />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <line key={i} x1={486} y1={240 + i * 90} x2={594} y2={240 + i * 90} stroke="#33383d" strokeWidth={4} />
              ))}
              <path d="M466,760 L614,760 L614,850 L580,880 L540,850 L500,880 L466,850 Z" fill={BUCKLE} />
              <rect x={500} y={780} width={80} height={30} rx={6} fill="#3a4046" />
            </g>
            {/* the lace: through the buckle frame, round the loop, several wraps */}
            <Lace
              w={22}
              k={wrap}
              d={`M380,1050 Q520,${790 - pull} 640,${800 - pull} Q700,${960 - pull * 0.5} 560,1190 Q440,1260 470,1120 Q520,${830 - pull} 620,${830 - pull} Q690,1000 600,1220 Q500,1300 470,1180 Q520,${860 - pull} 600,${860 - pull} Q660,1040 560,1230`}
            />
            {/* knot and two tails */}
            {knot > 0 && (
              <g transform={`translate(540,1240) scale(${mix(0.4, 1, knot)})`}>
                <circle cx={0} cy={0} r={34} fill={LACE2} />
                <circle cx={0} cy={0} r={20} fill={LACE} />
                <Lace d="M0,10 Q-60,80 -40,150" w={20} />
                <Lace d="M10,10 Q70,70 80,140" w={20} />
              </g>
            )}
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2484} n={10} col="#fff3d6" fall={4} bokeh />
      <Grade sunX={760} sunY={560} warm="255,226,180" vignette={0.55} />
      <Chip text="Replaces a broken lace" t={t} t0={8.2} x={60} y={170} icon="check" big />
      <Chip text="Ties a strap back on" t={t} t0={10.0} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/round-hiking-boot-laces-two-tone-cut.png"
      cutoutH={600}
      spec="4 MM ROUND · TWO-TONE · 1 PAIR"
      name={
        <>
          Hiking Boot
          <br />
          Laces
        </>
      }
      nameSize={108}
      price="$10.99"
      save="Save this before your next climb"
    />
  );
};

export const V248: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.89} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.81} to={5.55} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.81} />
    </Scene>
    <Scene from={5.47} to={8.06} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.47} />
    </Scene>
    <Scene from={7.98} to={12.02} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={7.98} />
    </Scene>
    <Scene from={11.92} to={16.4} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.81, 1600],
        [2.81, 5.47, 1600],
        [5.47, 7.98, 1600],
        [7.98, 11.92, 1600],
      ]}
    />
  </AbsoluteFill>
);
