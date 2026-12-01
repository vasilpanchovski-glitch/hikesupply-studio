// V255: "Muddy dog in the front seat." Short format (15.4 s, 43 words), cinematic C01 style, thawing winter trailhead lot.
// Product: Dog Car Seat Belt — Adjustable Tether with Bungee and Reflective Stitching, $16.99 (live Shopify). End card: real store
// photo (coiled tether with snap hook and buckle tongue), cut out.
// Advice (plain, from our own product page): dogs ride in the back seat, tethered to a harness, never to the collar. No crash-safety claims.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject } from "../fall";
import { STORM, WINTER, WGOLD, WinterBackdrop } from "../winter";
import { IceLot } from "../icy";
import { Dog, DogLook } from "../dog";
import { BigCar, carPt, dogRing, FRONT_SEAT_Y, Harness, Mud, Paw, REAR_BUCKLE, REAR_SEAT_Y, SnapHook, Tether } from "../dogcar";
import vo from "../vo/v255.json";

const words = vo.words as unknown as Word[];

const JESS: Outfit = {
  ...GUIDE,
  skin: "#F0C2A0",
  skinShade: "#D4A07E",
  hair: "#8a5a2e",
  ponytail: "#8a5a2e",
  beard: null,
  cap: "#B83A3A",
  capShade: "#922c2c",
  jacket: "#2F6B6F",
  jacketShade: "#235255",
  pants: "#7d8a99",
  pantsShade: "#64707e",
  pack: "#C9A13A",
  packShade: "#a3812a",
  glove: null,
};
const MOSS: DogLook = { coat: "#d8c3a0", shade: "#b59f7c", belly: "#efe3cc", ear: "#a8865c", collar: "#2f56c8", nose: "#1c1410" };
const CAR = { body: "#6a6f76", shade: "#50555b" };

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);

// ============ S1 HOOK MEDIUM: trailhead lot after the hike, Jess opens the driver door, muddy dog beside her (0 - 2.13) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.04, 1.09, t / 2.13), rot: hh.rot };
  const g = 1500;
  const cx = 380;
  const cs = 1.6;
  const p: HikerProps = { x: 220, y: g + 40, scale: 2.1, walk: 0, lean: 0.04, poles: false, handOverride: [70, 10], breathe: Math.sin(t * 3) * 1.5 };
  const door = at(t, [0.7, 1.3], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={g - 260} t={t} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.2} />
      <Plane cam={cam} depth={1}>
        <IceLot y={g} glaze={0.15} shine={0.3} />
        <Subject rimX={5} col="rgba(255,240,220,0.85)">
          <BigCar x={cx} y={g} s={cs} {...CAR} front={door} mud={0.6} />
          <Person {...p} outfit={JESS} expression="tired" />
          <Dog x={560} y={g + 90} s={1.35} phase={0} walk={0} look={MOSS} mood="happy" headUp={0.6} tailWag={t * 10} />
          <Mud x={560} y={g + 90} s={1.35} />
        </Subject>
      </Plane>
      <Particles seed={2551} n={14} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="245,236,224" cool="30,45,80" vignette={0.5} />
      <Title text={"Muddy dog in\nthe front seat."} t={t} t0={0} top={110} size={120} />
    </AbsoluteFill>
  );
};

// ============ S2 WIDE: the dog leaps past her, straight onto the driver seat (2.13 - 4.0) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const k = at(t, [2.3, 3.1], [0, 1]);
  const hh = handheld(t, 0.5, at(t, [3.05, 3.15, 3.5], [0, 0.8, 0]));
  const cam: Cam = { x: hh.x - lt * 8, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.03], outExpo) + lt * 0.01, rot: hh.rot };
  const g = 1500;
  const cx = 380;
  const cs = 1.6;
  const seat = carPt(cx, g, cs, [120, FRONT_SEAT_Y]);
  const dx = mix(560, seat[0], k);
  const dy = mix(g + 90, seat[1], k) - Math.sin(k * Math.PI) * 300;
  const ds = mix(1.35, 1.15, k);
  const p: HikerProps = { x: 220, y: g + 40, scale: 2.1, walk: 0, lean: mix(0.04, -0.1, k), poles: false, handOverride: k > 0.3 ? [74, -30] : [60, 30], breathe: 0 };
  const inside = (
    <g>
      <Dog x={dx} y={dy} s={ds} phase={t * 12} walk={k < 0.95 ? 0.8 : 0} look={MOSS} mood="happy" headUp={k < 0.95 ? 0.3 : 0.5} tailWag={t * 12} />
      <Mud x={dx} y={dy} s={ds} />
      {t > 3.2 && <Paw x={seat[0] - 90} y={seat[1] + 10} s={1.1} rot={80} o={at(t, [3.2, 3.4], [0, 1])} />}
      {t > 3.4 && <Paw x={seat[0] + 120} y={seat[1] + 14} s={1.1} rot={90} o={at(t, [3.4, 3.6], [0, 1])} />}
    </g>
  );
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="b" treeY={g - 260} t={t} />
      <Plane cam={cam} depth={1}>
        <IceLot y={g} glaze={0.15} shine={0.3} />
        <Subject rimX={5} col="rgba(255,240,220,0.85)">
          <BigCar x={cx} y={g} s={cs} {...CAR} front={1} mud={0.6} frontIn={inside} />
          <Person {...p} outfit={JESS} expression="neutral" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2f3a3a" side="left" />
      </Plane>
      <Particles seed={2552} n={14} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="245,236,224" cool="30,45,80" vignette={0.5} />
      <Chip text="Muddy paws" t={t} t0={2.5} x={60} y={170} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: inside the car, the dog stands on her lap, mud prints on her pants and the seat (4.0 - 6.06) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.7], [1.12, 1.03], outExpo) + lt * 0.008, rot: hh.rot };
  const ds = 2.4;
  const dx = 840;
  const dy = 1236;
  const lick = Math.max(0, Math.sin(t * 9)) ** 2;
  return (
    <AbsoluteFill style={{ background: "#202428" }}>
      <Plane cam={cam} depth={1}>
        <Svg>
          {/* car interior: roof liner, side window with the snowy lot outside, door panel, seat */}
          <rect x={-200} y={-200} width={1500} height={2400} fill="#2a2e33" />
          <path d="M-100,240 L1180,240 L1180,860 L-100,900 Z" fill="#9fb2bf" />
          <path d="M-100,700 Q300,640 700,690 Q1000,720 1180,680 L1180,860 L-100,900 Z" fill="#e8eef2" />
          {[80, 260, 470, 690, 900].map((tx, i) => (
            <path key={i} d={`M${tx},${700 - (i % 2) * 30} l60,-260 l60,260 Z`} fill="#4d6158" opacity={0.7} />
          ))}
          <path d="M-100,880 L1180,840 L1180,2100 L-100,2100 Z" fill="#33383e" />
          {/* driver seat cushion */}
          <path d="M-100,1300 Q500,1250 1180,1290 L1180,2100 L-100,2100 Z" fill="#4d535a" />
          {/* her lap: thighs in dark pants, knees to the right */}
          <path d="M-120,1150 Q300,1110 720,1150 Q800,1160 800,1240 Q800,1320 720,1330 Q300,1370 -120,1360 Z" fill={JESS.pantsShade} />
          <path d="M-120,1130 Q300,1090 700,1124 Q780,1132 784,1200 Q784,1270 700,1280 Q300,1310 -120,1300 Z" fill={JESS.pants} />
          {/* steering wheel rim, top left */}
          <ellipse cx={60} cy={760} rx={300} ry={300} fill="none" stroke="#15181b" strokeWidth={46} />
          {/* muddy prints on the pants */}
          {t > 4.3 && <Paw x={560} y={1170} s={1.5} rot={-80} o={at(t, [4.3, 4.5], [0, 1])} />}
          {t > 4.7 && <Paw x={380} y={1200} s={1.5} rot={-95} o={at(t, [4.7, 4.9], [0, 1])} />}
          {t > 5.2 && <Paw x={230} y={1160} s={1.4} rot={-70} o={at(t, [5.2, 5.4], [0, 1])} />}
        </Svg>
        <Subject rimX={6} col="rgba(255,240,220,0.8)">
          <Dog x={dx} y={dy} s={ds} phase={0} walk={0} look={MOSS} mood="happy" headUp={0.2} tailWag={t * 12} flip />
          <Mud x={dx} y={dy} s={ds} flip />
          <ellipse cx={dx - 142 * ds} cy={dy - 120 * ds + lick * 10} rx={16} ry={14 + lick * 12} fill="#d9667a" />
        </Subject>
      </Plane>
      <Particles seed={2553} n={8} col="#ffffff" fall={2} bokeh />
      <LowScrim />
      <Grade sunX={600} sunY={500} warm="235,236,236" cool="30,45,80" vignette={0.6} />
      <Chip text="Front seat" t={t} t0={4.2} x={60} y={170} icon="x" big />
      <Chip text="Mud on her lap" t={t} t0={5.4} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 MEDIUM: the rule, the dog rides in the back seat, tethered to its harness (6.06 - 8.4) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x + lt * 10, y: hh.y, zoom: mix(1.03, 1.09, lt / 2.34), rot: hh.rot };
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
      <Dog x={seat[0]} y={seat[1]} s={ds} phase={0} walk={0} look={MOSS} mood="happy" headUp={0.3} tailWag={t * 8} flip />
      <Harness x={seat[0]} y={seat[1]} s={ds} flip />
      <Tether a={buckle} b={ring} w={12} sag={16} />
    </g>
  );
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={g - 260} t={t} />
      <Plane cam={cam} depth={1}>
        <IceLot y={g} glaze={0.15} shine={0.3} />
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <BigCar x={cx} y={g} s={cs} {...CAR} rear={1} mud={0.6} rearIn={inside} />
          <Person {...p} outfit={JESS} expression="happy" />
        </Subject>
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.28} col="255,226,180" />
      <Particles seed={2554} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.5} />
      <Chip text="The rule" t={t} t0={6.1} x={60} y={170} icon="none" big />
      <Chip text="Back seat" t={t} t0={7.4} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 CLOSE-UP: the tether's snap hook clips onto the harness ring, not the collar (8.4 - 10.82) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 2.42), rot: hh.rot };
  const ds = 3.4;
  const dx = 520;
  const dy = 1760;
  const ring = dogRing(dx, dy, ds);
  const clip = at(t, [8.5, 8.95], [0, 1], outExpo);
  const hs = 2.4;
  const hook: [number, number] = [ring[0] - 18 * hs + mix(-160, 0, clip), ring[1] - 56 * hs + mix(-220, 0, clip)];
  const hand = at(t, [9.0, 9.4], [1, 0]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="e" treeY={1200} blur={14} t={t} />
      <Plane cam={cam} depth={1}>
        <Svg>
          {/* back seat behind the dog */}
          <path d="M-200,1180 Q540,1130 1300,1170 L1300,2200 L-200,2200 Z" fill="#4d535a" />
          <path d="M-200,1180 Q540,1130 1300,1170 L1300,1220 Q540,1180 -200,1230 Z" fill="#3b4046" />
        </Svg>
        <Subject rimX={6} col="rgba(255,240,220,0.85)">
          <Dog x={dx} y={dy} s={ds} phase={0} walk={0} look={MOSS} mood="happy" headUp={0.2} tailWag={t * 6} />
          <Harness x={dx} y={dy} s={ds} />
          <Tether a={[-120, 700]} b={[hook[0], hook[1] - 30 * hs]} w={26} sag={60} />
          <SnapHook x={hook[0]} y={hook[1]} s={hs} open={clip < 0.9 ? 1 : 0} />
          {hand > 0 && (
            <g opacity={hand}>
              <path d={`M${hook[0] - 700},${hook[1] + 200} L${hook[0] - 60},${hook[1] + 40}`} stroke={JESS.jacket} strokeWidth={150} strokeLinecap="round" />
              <ellipse cx={hook[0] - 20} cy={hook[1] + 40} rx={70} ry={56} fill={JESS.skin} />
            </g>
          )}
        </Subject>
      </Plane>
      <Particles seed={2555} n={10} col="#ffffff" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={600} warm="245,236,224" vignette={0.55} />
      <Chip text="Clip to the harness" t={t} t0={8.8} x={60} y={170} icon="check" big />
      <Chip text="Never the collar" t={t} t0={9.35} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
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
      save="Save this before your next trailhead"
    />
  );
};

export const V255: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.21} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.13} to={4.08} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.13} />
    </Scene>
    <Scene from={4.0} to={6.14} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={4.0} />
    </Scene>
    <Scene from={6.06} to={8.48} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={6.06} />
    </Scene>
    <Scene from={8.4} to={10.9} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={8.4} />
    </Scene>
    <Scene from={10.8} to={15.4} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.13, 1600],
        [2.13, 4.0, 1600],
        [4.0, 6.06, 1600],
        [6.06, 8.4, 1600],
        [8.4, 10.8, 1600],
      ]}
    />
  </AbsoluteFill>
);
