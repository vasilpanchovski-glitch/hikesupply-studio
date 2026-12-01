// V256: "Door opened. Dog bolted." Short format (15.7 s, 44 words), cinematic C01 style, busy winter trailhead lot.
// Product: Dog Car Seat Belt — Adjustable Tether with Bungee and Reflective Stitching, $16.99 (live Shopify). End card: real store
// photo (coiled tether with snap hook and buckle tongue), cut out.
// Advice (plain, from our own product page): keep the dog tethered in the back seat; at the trailhead clip the leash on first,
// then unclip the tether. No crash-safety claims.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, JAKE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject } from "../fall";
import { STORM, WINTER, WGOLD, WinterBackdrop } from "../winter";
import { IceLot, SnowCar } from "../icy";
import { Dog, DogLook } from "../dog";
import { BigCar, carPt, dogRing, Harness, REAR_BUCKLE, REAR_SEAT_Y, SnapHook, Tether } from "../dogcar";
import vo from "../vo/v256.json";

const words = vo.words as unknown as Word[];

const BEN: Outfit = {
  ...JAKE,
  skin: "#B98262",
  skinShade: "#9A6748",
  hair: "#1f1712",
  beard: "#1f1712",
  cap: "#3F6B55",
  capShade: "#2D5141",
  jacket: "#C2662E",
  jacketShade: "#9B4E20",
  pants: "#3d4148",
  pantsShade: "#2c2f34",
  pack: "#2f4f6b",
  packShade: "#233c52",
  glove: null,
};
const RUSTY: DogLook = { coat: "#8a4b2a", shade: "#6b3920", belly: "#d9a77a", ear: "#5e301a", collar: "#2F7F86", nose: "#1c1410" };
const CAR = { body: "#2f5a7a", shade: "#244660" };
const LEASH = "#2F7F86";

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);

// ============ S1 HOOK MEDIUM: busy trailhead, Ben opens the back door, his dog is loose on the back seat (0 - 2.76) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.04, 1.09, t / 2.76), rot: hh.rot };
  const g = 1500;
  const cx = 760;
  const cs = 1.6;
  const door = at(t, [1.7, 2.3], [0, 1], outExpo);
  const seat = carPt(cx, g, cs, [-70, REAR_SEAT_Y]);
  const ds = 1.15;
  const p: HikerProps = { x: 170, y: g + 40, scale: 2.1, walk: 0, lean: 0.04, poles: false, handOverride: [70, 10], breathe: Math.sin(t * 3) * 1.5 };
  const inside = <Dog x={seat[0]} y={seat[1]} s={ds} phase={0} walk={0} look={RUSTY} mood="alert" headUp={0.2} tailWag={t * 14} flip />;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={g - 300} t={t} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.2} />
      <Plane cam={cam} depth={1}>
        <IceLot y={g} glaze={0.35} shine={0.4} />
        <Svg>
          <SnowCar x={160} y={g - 130} s={1.3} body="#8a5b4a" shade="#6c4538" />
          <SnowCar x={520} y={g - 140} s={1.2} flip body="#c9cdd2" shade="#9aa0a6" />
          <SnowCar x={900} y={g - 130} s={1.3} />
        </Svg>
        <Subject rimX={5} col="rgba(255,240,220,0.85)">
          <BigCar x={cx} y={g} s={cs} {...CAR} rear={door} rearIn={inside} />
          <Person {...p} outfit={BEN} expression="happy" />
        </Subject>
      </Plane>
      <Particles seed={2561} n={14} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="245,236,224" cool="30,45,80" vignette={0.5} />
      <Title text={"Door opened.\nDog bolted."} t={t} t0={0} top={110} size={120} />
    </AbsoluteFill>
  );
};

// ============ S2 WIDE: the dog shoots out and runs between the parked cars, a car pulls in (2.76 - 5.33) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.55);
  const cam: Cam = { x: hh.x + lt * 30, y: hh.y, zoom: at(lt, [0, 0.6], [1.08, 1.02], outExpo) + lt * 0.006, rot: hh.rot };
  const g = 1560;
  const run = at(t, [2.8, 5.3], [0, 1]);
  const dx = mix(330, 1020, run);
  const dy = g + 30 - Math.abs(Math.sin(t * 9)) * 14;
  const p: HikerProps = { x: 150, y: g + 40, scale: 1.6, walk: 0, lean: -0.14, poles: false, handOverride: [80, -20], breathe: 0 };
  const inX = mix(1300, 960, at(t, [3.4, 5.3], [0, 1]));
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="b" treeY={g - 420} t={t} />
      <Plane cam={cam} depth={1}>
        <IceLot y={g - 120} glaze={0.35} shine={0.4} />
        <Svg>
          {/* back row of parked cars */}
          <SnowCar x={430} y={g - 150} s={1.15} body="#8a5b4a" shade="#6c4538" />
          <SnowCar x={760} y={g - 150} s={1.15} flip body="#c9cdd2" shade="#9aa0a6" />
          {/* a car pulling into the lane, headlights on */}
          <SnowCar x={inX} y={g - 70} s={1.3} flip body="#7a4f6e" shade="#5f3c55" />
          <ellipse cx={inX - 165} cy={g - 150} rx={44} ry={18} fill="#fff6c8" opacity={0.6} />
        </Svg>
        <Subject rimX={5} col="rgba(255,240,220,0.85)">
          <BigCar x={-130} y={g + 20} s={1.0} {...CAR} rear={1} />
          <Person {...p} outfit={BEN} expression="neutral" />
          <Dog x={dx} y={dy} s={1.0} phase={t * 14} walk={1} look={RUSTY} mood="alert" headUp={0} tailWag={t * 14} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2f3a3a" side="right" />
      </Plane>
      <Particles seed={2562} n={14} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="245,236,224" cool="30,45,80" vignette={0.5} />
      <Chip text="No leash on" t={t} t0={3.0} x={60} y={170} icon="x" big />
      <Chip text="Moving cars" t={t} t0={4.3} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 MEDIUM: the rule, the dog waits in the back seat, tethered to its harness (5.33 - 8.08) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x + lt * 10, y: hh.y, zoom: mix(1.03, 1.09, lt / 2.75), rot: hh.rot };
  const g = 1500;
  const cx = 760;
  const cs = 1.6;
  const ds = 1.15;
  const seat = carPt(cx, g, cs, [-70, REAR_SEAT_Y]);
  const buckle = carPt(cx, g, cs, REAR_BUCKLE);
  const ring = dogRing(seat[0], seat[1], ds, true);
  const p: HikerProps = { x: 170, y: g + 40, scale: 2.1, walk: 0, lean: 0.02, poles: false, handOverride: [60, 40], breathe: Math.sin(t * 2.5) * 1.5 };
  const inside = (
    <g>
      <Dog x={seat[0]} y={seat[1]} s={ds} phase={0} walk={0} look={RUSTY} mood="happy" headUp={0.3} tailWag={t * 8} flip />
      <Harness x={seat[0]} y={seat[1]} s={ds} flip />
      <Tether a={buckle} b={ring} w={12} sag={16} />
    </g>
  );
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="c" treeY={g - 300} t={t} />
      <Plane cam={cam} depth={1}>
        <IceLot y={g} glaze={0.35} shine={0.4} />
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <BigCar x={cx} y={g} s={cs} {...CAR} rear={1} rearIn={inside} />
          <Person {...p} outfit={BEN} expression="happy" />
        </Subject>
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.28} col="255,226,180" />
      <Particles seed={2563} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.5} />
      <Chip text="The rule" t={t} t0={5.4} x={60} y={170} icon="none" big />
      <Chip text="Tethered in the back" t={t} t0={7.0} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: leash clips on first, then the tether comes off (8.08 - 11.18) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 3.1), rot: hh.rot };
  const ds = 3.4;
  const dx = 520;
  const dy = 1760;
  const ring = dogRing(dx, dy, ds);
  const hs = 2.4;
  const leashIn = at(t, [8.3, 8.75], [0, 1], outExpo);
  const tetherOff = at(t, [9.8, 10.3], [0, 1], outExpo);
  const lh: [number, number] = [ring[0] - 4 * hs + mix(260, 0, leashIn), ring[1] - 56 * hs + mix(-260, 0, leashIn)];
  const th: [number, number] = [ring[0] - 30 * hs + mix(0, -220, tetherOff), ring[1] - 56 * hs + mix(0, -260, tetherOff)];
  const handA = at(t, [8.2, 8.3, 8.9, 9.2], [0, 1, 1, 0]);
  const handB = at(t, [9.6, 9.75, 10.4, 10.7], [0, 1, 1, 0]);
  const Hand: React.FC<{ at: [number, number]; from: [number, number]; o: number }> = ({ at: h, from, o }) =>
    o > 0 ? (
      <g opacity={o}>
        <path d={`M${from[0]},${from[1]} L${h[0]},${h[1] + 40}`} stroke={BEN.jacket} strokeWidth={150} strokeLinecap="round" />
        <ellipse cx={h[0] + 10} cy={h[1] + 40} rx={70} ry={56} fill={BEN.skin} />
      </g>
    ) : null;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="d" treeY={1200} blur={14} t={t} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <path d="M-200,1180 Q540,1130 1300,1170 L1300,2200 L-200,2200 Z" fill="#4d535a" />
          <path d="M-200,1180 Q540,1130 1300,1170 L1300,1220 Q540,1180 -200,1230 Z" fill="#3b4046" />
        </Svg>
        <Subject rimX={6} col="rgba(255,240,220,0.85)">
          <Dog x={dx} y={dy} s={ds} phase={0} walk={0} look={RUSTY} mood="happy" headUp={0.2} tailWag={t * 6} />
          <Harness x={dx} y={dy} s={ds} />
          {/* tether from the seat buckle (off frame, left) */}
          <Tether a={[-120, 700]} b={[th[0], th[1] - 30 * hs]} w={26} sag={60} />
          <SnapHook x={th[0]} y={th[1]} s={hs} open={tetherOff > 0.05 && tetherOff < 0.6 ? 1 : 0} />
          {/* leash from the right */}
          <path d={`M1300,${640} Q${lh[0] + 200},${lh[1] - 200} ${lh[0]},${lh[1] - 30 * hs}`} stroke={LEASH} strokeWidth={26} fill="none" strokeLinecap="round" />
          <SnapHook x={lh[0]} y={lh[1]} s={hs} open={leashIn < 0.9 ? 1 : 0} />
          <Hand at={lh} from={[1400, lh[1] + 300]} o={handA} />
          <Hand at={th} from={[-400, th[1] + 300]} o={handB} />
        </Subject>
      </Plane>
      <Particles seed={2564} n={10} col="#ffffff" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={600} warm="245,236,224" vignette={0.55} />
      <Chip text="Leash on first" t={t} t0={8.6} x={60} y={170} icon="check" big />
      <Chip text="Then unclip the tether" t={t} t0={9.8} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/dog-car-seat-belt-cut.png"
      cutoutH={560}
      spec="BUNGEE · REFLECTIVE · 5 COLORS"
      name={
        <>
          Dog Car
          <br />
          Seat Belt
        </>
      }
      nameSize={108}
      price="$16.99"
      save="Save this for your next trip"
    />
  );
};

export const V256: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.84} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.76} to={5.41} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.76} />
    </Scene>
    <Scene from={5.33} to={8.16} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.33} />
    </Scene>
    <Scene from={8.08} to={11.26} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={8.08} />
    </Scene>
    <Scene from={11.16} to={15.7} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.76, 1600],
        [2.76, 5.33, 1600],
        [5.33, 8.08, 1600],
        [8.08, 11.16, 1600],
      ]}
    />
  </AbsoluteFill>
);
