// V247: "Packed at 6 AM. No gloves." Short format (15.9 s, 40 words), cinematic C01 style, a dark bedroom at dawn and a frosty trailhead.
// Product: Ultimate Hiking Packing Checklist, $4.99 (live Shopify). End card: the real store card image (boxed photo card, as V31B).
// Advice (plain): pack the night before from a written checklist and tick each item off. 25 degrees is the story's temperature,
// shown as 25°F / -4°C. Room and checklist page from home.tsx, trailhead car from icy.tsx.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { FrostTrail, WinterBackdrop } from "../winter";
import { SnowCar } from "../icy";
import { PlanPage, Room, WindowView } from "../home";
import vo from "../vo/v247.json";

const words = vo.words as unknown as Word[];

const PREDAWN: Sky = { top: "#0b1222", mid: "#1c2742", low: "#3a3f5c", sun: [820, 900], sunR: 18, sunCol: "#c8d0ee", glow: "#3e4a6e" };
const FROST: Sky = { top: "#4a74a0", mid: "#b8cbdc", low: "#f3e4d2", sun: [260, 760], sunR: 48, sunCol: "#fff4e0", glow: "#ffd7aa" };
const EVE: Sky = { top: "#1a2440", mid: "#3c4a70", low: "#8a7a8e", sun: [800, 900], sunR: 20, sunCol: "#ffe2c0", glow: "#7a6a80" };

const TOM: Outfit = {
  ...GUIDE,
  skin: "#E3B28E",
  skinShade: "#C6926C",
  hair: "#4a3020",
  ponytail: null,
  beard: "#4a3020",
  cap: "#3E5A3A",
  capShade: "#2e432b",
  jacket: "#3E6E9E",
  jacketShade: "#2f567c",
  pants: "#3a3f47",
  pantsShade: "#2a2e34",
  boot: "#5a3e2c",
  sole: "#231d19",
  pack: "#C2662E",
  packShade: "#9B4E20",
  glove: null,
};
const GLOVE = "#B8453A";
const GLOVE_SH = "#93362d";

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.42) 45%, rgba(12,22,28,0.42) 70%, rgba(12,22,28,0) 100%)" }} />
);

const Breath: React.FC<{ p: HikerProps; t: number }> = ({ p, t }) => {
  const [hx, hy] = hikerGeometry(p).head;
  const k = (t * 0.6) % 1;
  return (
    <g transform={hikerTransform(p)}>
      <circle cx={hx + 55 + k * 70} cy={hy + 10 - k * 24} r={8 + k * 22} fill="#ffffff" opacity={0.4 * (1 - k)} />
    </g>
  );
};

// A pair of red gloves lying flat (screen units).
const Gloves: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${i * 70},${-i * 12}) rotate(${i ? 12 : -6})`}>
        <path d="M-30,0 L-34,-60 Q-36,-90 -20,-92 L-18,-118 Q-14,-130 -4,-118 L-2,-98 L4,-126 Q10,-136 16,-124 L14,-96 L22,-118 Q30,-126 34,-112 L30,-84 Q48,-96 50,-80 L32,-50 L30,0 Z" fill={i ? GLOVE_SH : GLOVE} />
        <rect x={-34} y={-8} width={68} height={22} rx={6} fill="#2a2a2a" />
      </g>
    ))}
  </g>
);

// Open daypack seen from the front (screen units, ground at y).
const OpenPack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-130,0 Q-150,-200 -110,-300 L110,-300 Q150,-200 130,0 Z" fill={TOM.pack} />
    <path d="M-110,-300 Q0,-340 110,-300 L120,-270 Q0,-300 -120,-270 Z" fill={TOM.packShade} />
    <ellipse cx={0} cy={-292} rx={104} ry={26} fill="#3a2418" />
    {/* shoulder straps and grab loop */}
    <path d="M-120,-260 Q-190,-150 -140,-30" stroke="#2a2a2a" strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M120,-260 Q190,-150 140,-30" stroke="#2a2a2a" strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M-30,-310 Q0,-360 30,-310" stroke="#2a2a2a" strokeWidth={12} fill="none" strokeLinecap="round" />
    {/* jacket sleeve stuffed in the top */}
    <path d="M-60,-300 Q-40,-350 10,-330 Q50,-345 70,-300 Z" fill="#6b7f5a" />
    <path d="M-100,-190 Q0,-210 100,-190" stroke="#e8d9c0" strokeWidth={5} fill="none" />
    <rect x={-90} y={-150} width={180} height={110} rx={20} fill={TOM.packShade} />
    <path d="M-90,-150 L90,-150" stroke="#e8d9c0" strokeWidth={5} />
  </g>
);

// ============ S1 HOOK MEDIUM: 6 AM, dark room, Tom stuffs his pack half awake (0 - 2.58) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x + t * 8, y: hh.y, zoom: mix(1.03, 1.08, t / 2.58), rot: hh.rot };
  const g = 1640;
  const p: HikerProps = { x: 400, y: g, scale: 2.5, walk: 0, lean: 0.14 + Math.sin(t * 2.2) * 0.03, poles: false, handOverride: [60, 40], breathe: Math.sin(t * 1.6) * 2 };
  return (
    <AbsoluteFill style={{ background: "#07090f" }}>
      <Plane cam={cam} depth={0.7} blur={4}>
        <WindowView x={620} y={330} w={380} h={460} sky={PREDAWN} uid="a" />
        <Room floorY={g - 40} win={[620, 330, 380, 460]} wall="#2b2e3c" floor="#2a2422" />
        <Svg>
          {/* wall clock at six */}
          <circle cx={260} cy={720} r={78} fill="#e6e1d6" stroke="#1d2027" strokeWidth={10} />
          <line x1={260} y1={720} x2={260} y2={662} stroke="#1d2027" strokeWidth={8} strokeLinecap="round" />
          <line x1={260} y1={720} x2={260} y2={772} stroke="#1d2027" strokeWidth={6} strokeLinecap="round" />
          {/* chair by the door with the gloves left on it */}
          <rect x={860} y={1180} width={190} height={24} rx={6} fill="#4a3a30" />
          <rect x={870} y={1204} width={18} height={400} fill="#4a3a30" />
          <rect x={1020} y={1204} width={18} height={400} fill="#4a3a30" />
          <rect x={1020} y={900} width={18} height={300} fill="#4a3a30" />
          <Gloves x={900} y={1178} s={0.9} />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1}>
        <Subject rimX={-5} col="rgba(160,190,255,0.55)">
          <Svg>
            <OpenPack x={720} y={g - 10} s={1.25} />
          </Svg>
          <Person {...p} outfit={TOM} expression="tired" />
        </Subject>
      </Plane>
      <Particles seed={2471} n={8} col="#c8d8ff" fall={2} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="190,205,240" cool="10,15,40" vignette={0.65} />
      <Title text={"Packed at\n6 AM.\nNo gloves."} t={t} t0={0} top={110} size={130} />
    </AbsoluteFill>
  );
};

// ============ S2 WIDE: the frosty trailhead, 25°F (2.58 - 4.9) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 12, y: hh.y, zoom: mix(1.02, 1.08, lt / 2.32), rot: hh.rot };
  const g = 1440;
  const p: HikerProps = { x: 640, y: g + 270, scale: 2.2, walk: 0, lean: 0.06, poles: false, handOverride: [30, 10], breathe: Math.sin(t * 2.4) * 1.8 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={FROST} uid="b" treeY={g - 80} t={t} snow={0.9} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g + 60} snow={0.9} />
        <Svg>
          <SnowCar x={260} y={g + 250} s={2.0} body="#8a96a0" shade="#6d7880" />
        </Svg>
        <Subject rimX={6} col="rgba(255,236,210,0.85)">
          <Person {...p} outfit={TOM} expression="tired" />
          <Breath p={p} t={t} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#1e3a32" side="right" />
      </Plane>
      <Rays x={FROST.sun[0]} y={FROST.sun[1]} strength={0.24} col="255,240,215" />
      <Particles seed={2472} n={18} col="#ffffff" fall={6} />
      <LowScrim />
      <Grade sunX={260} sunY={760} warm="255,236,214" cool="40,60,90" />
      <Chip text="The trailhead" t={t} t0={2.7} x={60} y={170} icon="none" big />
      <Readout label="OUTSIDE" value="25°F / -4°C" ok={false} t={t} t0={3.9} x={60} y={300} />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: bare red hands, the pack holds no gloves (4.9 - 7.03) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.02], outExpo) + lt * 0.01, rot: hh.rot };
  const rub = Math.sin(t * 9) * 26;
  const k = (t * 0.7) % 1;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={FROST} uid="c" treeY={1200} blur={14} t={t} snow={0.9} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(255,236,210,0.85)">
          <Svg>
            {/* sleeves from both sides */}
            <path d="M-200,1500 L330,1060" stroke={TOM.jacket} strokeWidth={220} strokeLinecap="round" />
            <path d="M1280,1500 L760,1060" stroke={TOM.jacketShade} strokeWidth={220} strokeLinecap="round" />
            {/* cuffs */}
            <ellipse cx={360} cy={1040} rx={70} ry={100} fill="#2a3a4e" transform="rotate(50 360 1040)" />
            <ellipse cx={730} cy={1040} rx={70} ry={100} fill="#24344a" transform="rotate(-50 730 1040)" />
            {/* bare hands, reddened by the cold, rubbing together */}
            <g transform={`translate(${470 + rub},900) rotate(-20)`}>
              <rect x={-90} y={-150} width={180} height={230} rx={80} fill={TOM.skin} />
              <rect x={-90} y={-150} width={180} height={120} rx={60} fill="#e08a7a" opacity={0.55} />
              {[0, 1, 2, 3].map((i) => (
                <line key={i} x1={-50 + i * 34} y1={-140} x2={-50 + i * 34} y2={-60} stroke={TOM.skinShade} strokeWidth={6} strokeLinecap="round" />
              ))}
              <ellipse cx={96} cy={-10} rx={26} ry={56} fill={TOM.skin} stroke={TOM.skinShade} strokeWidth={4} transform="rotate(-20 96 -10)" />
            </g>
            <g transform={`translate(${620 - rub},900) rotate(20)`}>
              <rect x={-90} y={-150} width={180} height={230} rx={80} fill={TOM.skinShade} />
              <rect x={-90} y={-150} width={180} height={120} rx={60} fill="#d97a6c" opacity={0.55} />
            </g>
            {/* his breath on the hands */}
            <ellipse cx={540 + k * 60} cy={620 - k * 120} rx={60 + k * 120} ry={40 + k * 70} fill="#f2f4f6" opacity={0.45 * (1 - k)} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2473} n={12} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={260} sunY={760} warm="255,236,214" cool="40,60,90" vignette={0.55} />
      <Chip text="No gloves" t={t} t0={5.3} x={60} y={170} icon="x" big />
      <Chip text="Still at home" t={t} t0={6.1} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 MEDIUM: the night before, lamp on, Tom packs from a written list (7.03 - 9.35) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x - lt * 8, y: hh.y, zoom: mix(1.04, 1.09, lt / 2.32), rot: hh.rot };
  const g = 1640;
  const p: HikerProps = { x: 380, y: g, scale: 2.5, walk: 0, lean: 0.06, poles: false, handOverride: [44, -30], breathe: Math.sin(t * 1.6) * 1.5 };
  const [hx, hy] = hikerGeometry(p).arms[0].hand;
  return (
    <AbsoluteFill>
      <Plane cam={cam} depth={0.7} blur={4}>
        <WindowView x={620} y={330} w={380} h={460} sky={EVE} uid="d" />
        <Room floorY={g - 40} win={[620, 330, 380, 460]} lamp={[200, 640]} />
        <Svg>
          <rect x={150} y={760} width={20} height={300} fill="#3a2e26" />
          <path d="M100,760 L220,760 L190,660 L130,660 Z" fill="#f3e2b8" />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(255,214,160,0.85)">
          <Svg>
            <OpenPack x={760} y={g - 10} s={1.25} />
            <Gloves x={700} y={g - 395} s={0.8} rot={-8} />
          </Svg>
          <Person {...p} outfit={TOM} expression="happy" />
          <g transform={hikerTransform(p)}>
            <rect x={hx - 4} y={hy - 46} width={40} height={54} rx={3} fill="#f7f2e8" transform={`rotate(-8 ${hx} ${hy})`} />
            {[0, 1, 2].map((i) => (
              <line key={i} x1={hx + 4} y1={hy - 34 + i * 12} x2={hx + 28} y2={hy - 36 + i * 12} stroke="#5b625c" strokeWidth={2} />
            ))}
          </g>
        </Subject>
      </Plane>
      <Particles seed={2474} n={10} col="#ffe2c8" fall={2} bokeh />
      <LowScrim />
      <Grade sunX={200} sunY={640} warm="255,214,170" cool="30,40,70" vignette={0.55} />
      <Chip text="The fix" t={t} t0={7.1} x={60} y={170} icon="none" big />
      <Chip text="Pack the night before" t={t} t0={7.7} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 CLOSE-UP: the written checklist, each item ticked off (9.35 - 11.4) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.05, lt / 2.05), rot: hh.rot };
  const t0 = 10.0;
  const gap = 0.45;
  const row = Math.max(0, Math.min(2, Math.floor((t - t0) / gap)));
  // pen tip follows the box being ticked (page at translate(150,440) scale 1.3, boxes at x 88, y 250 + i*180 - 18)
  const px = 150 + 1.3 * 100;
  const py = 440 + 1.3 * (232 + row * 180);
  return (
    <AbsoluteFill>
      <Plane cam={cam} depth={0.6} blur={8}>
        <WindowView x={520} y={220} w={600} h={640} sky={EVE} uid="e" />
        <Room floorY={2000} win={[520, 220, 600, 640]} lamp={[160, 420]} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1300} width={1480} height={800} fill="#7a573c" />
          <rect x={-200} y={1300} width={1480} height={16} fill="#8e6849" />
        </Svg>
        <Subject rimX={4} col="rgba(255,226,180,0.7)">
          <Svg>
            <g transform="translate(150,440) rotate(-2) scale(1.3)">
              <PlanPage title="PACKING LIST" x={0} y={0} w={600} rows={[["Gloves", "In the pack"], ["Warm hat", "In the pack"], ["Headlamp", "In the pack"]]} t={t} t0={t0} gap={gap} />
            </g>
            {/* his arm from the lower right, hand holding a pen at the box being ticked */}
            <path d={`M${px + 150},${py + 150} L${px + 700},${py + 760}`} stroke={TOM.jacket} strokeWidth={120} strokeLinecap="round" />
            <ellipse cx={px + 95} cy={py + 85} rx={62} ry={46} fill={TOM.skin} transform={`rotate(40 ${px + 95} ${py + 85})`} />
            <ellipse cx={px + 52} cy={py + 70} rx={26} ry={14} fill={TOM.skinShade} transform={`rotate(30 ${px + 52} ${py + 70})`} />
            <line x1={px + 6} y1={py + 4} x2={px + 150} y2={py - 40} stroke="#2a3a8a" strokeWidth={16} strokeLinecap="round" />
            <circle cx={px + 4} cy={py + 4} r={6} fill="#1a1a1a" />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2475} n={10} col="#ffe2c8" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={300} sunY={600} warm="255,226,190" cool="30,40,70" vignette={0.55} />
      <Chip text="A written checklist" t={t} t0={9.4} x={60} y={170} icon="check" big />
      <Chip text="Tick each item off" t={t} t0={10.2} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/ultimate-hiking-packing-checklist-card.jpg"
      spec="SIX PACKING LISTS · DIGITAL DOWNLOAD"
      name={
        <>
          Ultimate Hiking
          <br />
          Packing Checklist
        </>
      }
      nameSize={84}
      price="$4.99"
      save="Save this before your next hike"
    />
  );
};

export const V247: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.66} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.58} to={4.98} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.58} />
    </Scene>
    <Scene from={4.9} to={7.11} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={4.9} />
    </Scene>
    <Scene from={7.03} to={9.43} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={7.03} />
    </Scene>
    <Scene from={9.35} to={11.5} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={9.35} />
    </Scene>
    <Scene from={11.4} to={15.9} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.58, 1600],
        [2.58, 4.9, 1600],
        [4.9, 7.03, 1600],
        [7.03, 9.35, 1600],
        [9.35, 11.4, 1600],
      ]}
    />
  </AbsoluteFill>
);
