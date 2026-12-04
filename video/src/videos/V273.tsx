// V273: "Carrier hurts after an hour?" Short format (16.4 s, 44 words), cinematic C01 style, sunny winter trail and home.
// Product: Hiking With Babies & Toddlers — Parent's Guide & Checklists (Printable), $7.99 (live Shopify). End card: the real cover, boxed.
// Advice (common carrier-fitting guidance, plain): before the trail, walk 30-60 minutes at home with your child in the carrier,
// and sit the hip belt on the hip bones so the hips carry the load. Carrier drawing from V182, room from home.tsx.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { WinterBackdrop, WINTER, FrostTrail } from "../winter";
import { Subject, Sweat } from "../fall";
import { Room, WindowView } from "../home";
import vo from "../vo/v273.json";

const words = vo.words as unknown as Word[];

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);

const SAM: Outfit = {
  ...GUIDE,
  skin: "#B97E58",
  skinShade: "#9A6544",
  hair: "#1f1611",
  ponytail: null,
  beard: "#1f1611",
  cap: "#C2662E",
  capShade: "#9B4E20",
  jacket: "#2F6E8E",
  jacketShade: "#235770",
  pants: "#4a4e44",
  pantsShade: "#373a33",
  glove: null,
};
const KID_SKIN = "#C99070";
const KID_SUIT = "#E3B23C";
const KID_HAT = "#3E7D4F";
const CARRIER = "#3a4a5a";
const CARRIER2 = "#2c3946";
const STRAP = "#26313b";

// Child in a back carrier, in the parent's local hiker units. sag 0..1 = carrier slipping down and back.
const CarrierKid: React.FC<{ p: HikerProps; sag?: number }> = ({ p, sag = 0 }) => {
  const { hip, sh, lean } = hikerGeometry(p);
  const u = [Math.sin(lean), -Math.cos(lean)];
  const n = [Math.cos(lean), Math.sin(lean)];
  const P = (b: readonly number[], a: number, f: number) => [b[0] + u[0] * a + n[0] * f, b[1] + u[1] * a + n[1] * f];
  const deg = (lean * 180) / Math.PI - sag * 10;
  const c = P(hip, 78 - sag * 22, -64 - sag * 10);
  const body = P(sh, 4 - sag * 22, -64 - sag * 10);
  const head = P(sh, 46 - sag * 22, -60 - sag * 10);
  return (
    <g transform={hikerTransform(p)}>
      <ellipse cx={body[0]} cy={body[1]} rx={24} ry={30} fill={KID_SUIT} transform={`rotate(${deg} ${body[0]} ${body[1]})`} />
      <circle cx={head[0]} cy={head[1]} r={20} fill={KID_SKIN} />
      <circle cx={head[0] + 10} cy={head[1] - 2} r={2.4} fill="#2a1f1a" />
      <path d={`M${head[0] - 21},${head[1] - 4} Q${head[0]},${head[1] - 34} ${head[0] + 21},${head[1] - 4} Z`} fill={KID_HAT} />
      <circle cx={head[0]} cy={head[1] - 24} r={6} fill="#f3e6cf" />
      <g transform={`translate(${c[0]},${c[1]}) rotate(${deg})`}>
        <rect x={-34} y={-70} width={68} height={128} rx={22} fill={CARRIER} stroke="rgba(0,0,0,0.25)" strokeWidth={1.5} />
        <rect x={-34} y={-70} width={22} height={128} rx={14} fill={CARRIER2} />
        <rect x={-30} y={-80} width={60} height={22} rx={10} fill={CARRIER2} />
        <path d="M-40,60 L-60,96" stroke="#5a6773" strokeWidth={6} strokeLinecap="round" />
      </g>
      {/* shoulder strap and hip belt across the parent's front */}
      <path d={`M${sh[0] - 6},${sh[1] - 4} L${sh[0] + 14},${sh[1] + 40}`} stroke={STRAP} strokeWidth={9} strokeLinecap="round" />
      <path d={`M${hip[0] - 18},${hip[1] - 4 + sag * 14} L${hip[0] + 18},${hip[1] + 2 + sag * 14}`} stroke={STRAP} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

// ============ S1 HOOK MEDIUM-WIDE: Sam climbs with his child on his back, tired (0 - 2.45) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x - t * 16, y: hh.y, zoom: mix(1.03, 1.1, t / 2.45), rot: hh.rot };
  const g = 1460;
  const ph = t * 4.6;
  const p: HikerProps = { x: mix(360, 500, t / 2.45), y: g + 60, scale: 2.25, phase: ph, walk: 0.9, lean: 0.24, poles: false, handOverride: [26, 40], slope: 0.08 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={g - 260} t={t} snow={0.3} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.18} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g + 60} tilt={0.08} />
        <Subject rimX={4} col="rgba(255,236,196,0.85)">
          <CarrierKid p={p} sag={0.4} />
          <Person {...p} outfit={SAM} expression="tired" noPack />
          <Sweat p={p} t={t} on={1} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#1c2a24" side="right" />
      </Plane>
      <Particles seed={2731} n={16} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="255,232,196" cool="20,40,70" vignette={0.5} />
      <Title text={"Carrier hurts\nafter an hour?"} t={t} t0={0} top={110} size={124} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: the strap digs into his shoulder, the carrier slides down (2.45 - 5.4) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const slip = at(t, [4.1, 5.0], [0, 1], outExpo);
  const hh = handheld(t, 0.3, slip > 0 && slip < 1 ? 0.6 : 0);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.1, lt / 2.95), rot: hh.rot };
  const burn = at(t, [2.8, 3.4], [0, 1]) * (0.75 + 0.25 * Math.sin(t * 8));
  return (
    <AbsoluteFill style={{ background: "#9fb4c4" }}>
      <Plane cam={cam} depth={0.3} blur={14}>
        <Svg>
          <rect x={-300} y={-200} width={1680} height={2400} fill="#b9c9d4" />
          <circle cx={820} cy={380} r={300} fill="#fff4dc" opacity={0.5} />
          {[80, 380, 720, 1000].map((x, i) => (
            <rect key={i} x={x} y={200} width={60} height={1400} fill="#5f6c66" opacity={0.6} />
          ))}
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1}>
        <Subject rimX={4} col="rgba(255,236,196,0.8)">
          <Svg>
            <g transform="translate(540,980)">
              {/* back of his head, from behind his right shoulder */}
              <rect x={-290} y={-330} width={170} height={170} rx={60} fill={SAM.skinShade} />
              <ellipse cx={-200} cy={-500} rx={165} ry={190} fill={SAM.skin} />
              <path d="M-362,-470 Q-360,-330 -200,-312 Q-40,-330 -38,-470 Q-120,-420 -200,-420 Q-280,-420 -362,-470 Z" fill={SAM.hair} />
              <ellipse cx={-30} cy={-490} rx={30} ry={52} fill={SAM.skinShade} />
              <path d="M-372,-540 Q-360,-720 -200,-726 Q-40,-720 -28,-540 Q-200,-580 -372,-540 Z" fill={SAM.cap} />
              <path d="M-40,-560 Q60,-560 120,-520 Q40,-510 -36,-530 Z" fill={SAM.capShade} />
              {/* shoulder and arm in the jacket */}
              <path d="M-700,-200 Q-200,-260 200,-180 Q470,-120 520,160 L560,900 L-700,900 Z" fill={SAM.jacket} />
              <path d="M200,-180 Q470,-120 520,160 L560,900 L360,900 L330,160 Q300,-60 200,-120 Z" fill={SAM.jacketShade} />
              {/* pain glow under the strap */}
              <ellipse cx={30} cy={-170} rx={240} ry={110} fill="#ff5a3c" opacity={0.32 * burn} />
              {/* carrier frame behind, sliding down */}
              <g transform={`translate(0,${slip * 170}) rotate(${slip * -5})`}>
                <rect x={-120} y={-160 + 300} width={700} height={900} rx={90} fill={CARRIER} />
                <rect x={-120} y={-160 + 300} width={700} height={70} rx={30} fill={CARRIER2} />
              </g>
              {/* the strap: it cuts into the shoulder and slips outward */}
              <path d={`M${-40 + slip * 70},-230 Q${60 + slip * 90},-200 ${120 + slip * 110},${160 + slip * 160} L${210 + slip * 110},${170 + slip * 160} Q${150 + slip * 90},-200 ${40 + slip * 70},-250 Z`} fill={STRAP} />
              <rect x={30 + slip * 120} y={30 + slip * 160} width={90} height={60} rx={12} fill="#11171c" transform={`rotate(14 ${75 + slip * 120} ${60 + slip * 160})`} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2732} n={12} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={380} warm="255,232,196" cool="20,40,70" vignette={0.55} />
      <Chip text="Shoulders burning" t={t} t0={2.9} x={60} y={200} icon="x" big />
      <Chip text="Carrier slipping" t={t} t0={4.15} x={60} y={330} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 MEDIUM, HOME: the rule, a practice walk around the house with the child in the carrier (5.4 - 10.15) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x + lt * 10, y: hh.y, zoom: mix(1.03, 1.1, lt / 4.75), rot: hh.rot };
  const floorY = 1500;
  const ph = t * 4.2;
  const p: HikerProps = { x: mix(260, 520, lt / 4.75), y: floorY + 182 * 2.45 - 190, scale: 2.45, phase: ph, walk: 0.7, lean: 0.06, poles: false, handOverride: [26, 40] };
  return (
    <AbsoluteFill style={{ background: "#d8c6a8" }}>
      <Plane cam={cam} depth={1}>
        <WindowView x={560} y={520} w={420} h={480} sky={WINTER} uid="c" snow={false} />
        <Room floorY={floorY} win={[560, 520, 420, 480]} lamp={[180, 620]} />
        <Subject rimX={-4} col="rgba(255,226,170,0.75)">
          <CarrierKid p={p} sag={0} />
          <Person {...p} outfit={SAM} expression="happy" noPack />
        </Subject>
      </Plane>
      <Particles seed={2733} n={8} col="#fff1d6" fall={2} bokeh />
      <LowScrim />
      <Grade sunX={180} sunY={620} warm="255,226,180" cool="40,40,60" vignette={0.5} />
      <Chip text="The rule" t={t} t0={5.5} x={60} y={200} icon="none" big />
      <Chip text="Before the trail" t={t} t0={5.95} x={60} y={330} icon="check" big />
      <Chip text="30-60 min at home" t={t} t0={7.1} x={60} y={460} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the hip belt rises from the belly to the hip bones and clicks shut (10.15 - 11.9) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const up = at(t, [10.2, 10.75], [0, 1], outExpo);
  const click = at(t, [10.85, 11.0], [0, 1], outExpo);
  const hh = handheld(t, 0.3, click > 0 && click < 1 ? 0.5 : 0);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.08, 1.03, lt / 1.75), rot: hh.rot };
  const by = mix(-150, 60, up); // belt height (hip bones at about +60)
  return (
    <AbsoluteFill style={{ background: "#d8c6a8" }}>
      <Plane cam={cam} depth={0.3} blur={14}>
        <WindowView x={620} y={260} w={380} h={420} sky={WINTER} uid="d" snow={false} />
        <Room floorY={1700} win={[620, 260, 380, 420]} lamp={[160, 520]} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <Subject rimX={4} col="rgba(255,226,170,0.8)">
          <Svg>
            <g transform="translate(540,1000)">
              {/* jacket bottom and trousers, front view */}
              <path d="M-330,-700 L330,-700 L360,20 L-360,20 Z" fill={SAM.jacket} />
              <path d="M150,-700 L330,-700 L360,20 L180,20 Z" fill={SAM.jacketShade} />
              <path d="M0,-700 L0,10" stroke="#1d4a60" strokeWidth={10} />
              <rect x={-360} y={-10} width={720} height={34} rx={10} fill={SAM.jacketShade} />
              <path d="M-360,20 L360,20 L380,900 L40,900 L0,260 L-40,900 L-380,900 Z" fill={SAM.pants} />
              <path d="M200,20 L360,20 L380,900 L240,900 Z" fill={SAM.pantsShade} />
              {/* hip bone marks */}
              <circle cx={-300} cy={70} r={14} fill="#ffffff" opacity={0.45 * up} />
              <circle cx={300} cy={70} r={14} fill="#ffffff" opacity={0.45 * up} />
              {/* padded hip belt */}
              <path d={`M-440,${by - 70} Q0,${by - 110} 440,${by - 70} L440,${by + 70} Q0,${by + 40} -440,${by + 70} Z`} fill={CARRIER} />
              <path d={`M-440,${by - 70} Q0,${by - 110} 440,${by - 70} L440,${by - 40} Q0,${by - 80} -440,${by - 40} Z`} fill={CARRIER2} />
              {/* buckle halves meet in the middle */}
              <rect x={mix(-200, -70, click)} y={by - 50} width={70} height={70} rx={12} fill="#11171c" />
              <rect x={mix(130, 0, click)} y={by - 50} width={70} height={70} rx={12} fill="#11171c" />
              <rect x={mix(-140, -10, click)} y={by - 30} width={mix(280, 20, click)} height={26} fill={STRAP} />
              {/* his hands pull the buckle halves together */}
              <g transform={`translate(${mix(-280, -150, click)},${by - 10})`}>
                <rect x={-260} y={-60} width={200} height={110} rx={50} fill={SAM.jacketShade} />
                <ellipse cx={-30} cy={0} rx={80} ry={60} fill={SAM.skin} />
                <rect x={-20} y={-20} width={90} height={34} rx={17} fill={SAM.skinShade} />
              </g>
              <g transform={`translate(${mix(310, 180, click)},${by - 10}) scale(-1,1)`}>
                <rect x={-260} y={-60} width={200} height={110} rx={50} fill={SAM.jacketShade} />
                <ellipse cx={-30} cy={0} rx={80} ry={60} fill={SAM.skin} />
                <rect x={-20} y={-20} width={90} height={34} rx={17} fill={SAM.skinShade} />
              </g>
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2734} n={8} col="#fff1d6" fall={2} bokeh />
      <LowScrim />
      <Grade sunX={160} sunY={520} warm="255,226,180" cool="40,40,60" vignette={0.5} />
      <Chip text="Hip belt on the hip bones" t={t} t0={10.25} x={60} y={200} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/hiking-with-babies-toddlers-guide.jpg"
      photoH={800}
      spec="24 PRINTABLE PAGES · BIRTH TO ABOUT AGE 4"
      name={
        <>
          Hiking With
          <br />
          Babies & Toddlers
        </>
      }
      nameSize={86}
      price="$7.99"
      save="Save this before baby's first hike"
    />
  );
};

export const V273: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.53} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.45} to={5.5} fadeIn={0.06} fadeOut={0.1}>
      <S2 off={2.45} />
    </Scene>
    <Scene from={5.4} to={10.25} fadeIn={0.06} fadeOut={0.1}>
      <S3 off={5.4} />
    </Scene>
    <Scene from={10.15} to={11.95} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={10.15} />
    </Scene>
    <Scene from={11.85} to={16.4} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.45, 1600],
        [2.45, 5.4, 1600],
        [5.4, 10.15, 1600],
        [10.15, 11.85, 1600],
      ]}
    />
  </AbsoluteFill>
);
