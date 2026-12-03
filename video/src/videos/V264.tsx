// V264: "Wall Street? Closed for winter." Short format (17.0 s, 41 words), cinematic C01 style, Bryce Canyon in winter.
// Product: Utah's Mighty 5 Trip Pack — Planning Guide + 10 GPX Day Hikes, $19.99 (live Shopify). End card: real store cover (boxed photo card, as V69).
// Facts (NPS Bryce Canyon): the Wall Street side of the Navajo Loop is usually closed in winter because of ice and rockfall
// hazards. Advice: check the park's current trail status first and plan a way down that is open. Sign is generic (no NPS logo).
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, HEAD, Pine, Readout, Scene, Title, useT } from "../kit";
import { Cam, Clouds, FrameLeaves, Grade, handheld, Haze, Particles, Plane, Rays, Ridge, Sky, SkyPlane, Svg } from "../cine";
import { Subject } from "../fall";
import { PlanPage } from "../home";
import vo from "../vo/v264.json";

const words = vo.words as unknown as Word[];

const WINTER: Sky = { top: "#3f6e9c", mid: "#a9c3d8", low: "#f1ece4", sun: [800, 560], sunR: 46, sunCol: "#fffdf2", glow: "#f6e8d2" };
const COLD: Sky = { top: "#56677a", mid: "#9aa8b3", low: "#dfe0e0", sun: [820, 520], sunR: 34, sunCol: "#f4f4ee", glow: "#dde0e0" };
const GOLD: Sky = { top: "#4f6f93", mid: "#e8b98a", low: "#ffe0ae", sun: [760, 640], sunR: 60, sunCol: "#fff6dc", glow: "#ffc77a" };

const MEGAN: Outfit = {
  ...GUIDE,
  skin: "#E3B394",
  skinShade: "#C69274",
  hair: "#3a2416",
  ponytail: "#3a2416",
  beard: null,
  cap: "#2C3B2E",
  capShade: "#1B2620",
  jacket: "#B83A55",
  jacketShade: "#8E2B42",
  pants: "#3f444b",
  pantsShade: "#2e3238",
  boot: "#5a3e2a",
  sole: "#1d1916",
  pack: "#2F7F86",
  packShade: "#256870",
  glove: "#2C3B2E",
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);

const SNOW = "#f3f6f8";
const ROCK = ["#d9774a", "#c9643a", "#e08a5a", "#b8552f"];

// One hoodoo spire with bands and a snow cap. (x, y) = base centre.
const Hoodoo: React.FC<{ x: number; y: number; h: number; w: number; i: number; haze?: number }> = ({ x, y, h, w, i, haze = 0 }) => {
  const c = ROCK[i % 4];
  const wob = (k: number) => Math.sin(i * 1.7 + k * 5) * w * 0.12;
  const pts = [0, 0.2, 0.4, 0.6, 0.8, 1].map((k) => [(w / 2) * (1 - 0.3 * k) + wob(k) * 0.5 - (k === 0.6 ? w * 0.08 : 0), -h * k]);
  const right = pts.map(([px, py]) => `L${x + px},${y + py}`).join(" ");
  const left = [...pts].reverse().map(([px, py], k) => `L${x - px + wob(k + 3)},${y + py}`).join(" ");
  return (
    <g opacity={1 - haze * 0.5}>
      <path d={`M${x - w / 2},${y} ${right} ${left} Z`} fill={c} />
      <path d={`M${x - w / 2},${y} L${x - w * 0.15},${y} L${x - w * 0.2},${y - h} L${x - w * 0.42},${y - h} Z`} fill="rgba(0,0,0,0.12)" />
      {[0.3, 0.55, 0.78].map((k) => (
        <rect key={k} x={x - w / 2 - 4} y={y - h * k} width={w + 8} height={h * 0.05} fill="rgba(255,240,220,0.3)" />
      ))}
      <ellipse cx={x} cy={y - h - 4} rx={w * 0.48} ry={w * 0.2} fill={SNOW} />
      <ellipse cx={x - w * 0.1} cy={y - h * 0.55} rx={w * 0.3} ry={w * 0.06} fill={SNOW} opacity={0.8} />
      {haze > 0 && <path d={`M${x - w / 2},${y} ${right} ${left} Z`} fill="#dfe6ee" opacity={haze * 0.5} />}
    </g>
  );
};

const HoodooRow: React.FC<{ y: number; n: number; h: number; w: number; seed: number; shift: number; haze?: number }> = ({ y, n, h, w, seed, shift, haze }) => (
  <Svg>
    <rect x={-400} y={y - 10} width={1880} height={1400} fill={haze ? "#d8b7a0" : "#c9906c"} />
    {Array.from({ length: n }, (_, k) => {
      const span = 1700;
      const xx = ((((-200 + k * (span / n) - shift) % span) + span) % span) - 300;
      const hh = h * (0.7 + ((k * 37 + seed) % 10) / 20);
      return <Hoodoo key={k} x={xx} y={y + ((k * 13) % 3) * 12} h={hh} w={w * (0.8 + ((k * 7) % 5) / 10)} i={k + seed} haze={haze} />;
    })}
  </Svg>
);

const SnowPines: React.FC<{ y: number; shift: number }> = ({ y, shift }) => (
  <Svg>
    {Array.from({ length: 7 }, (_, i) => {
      const x = ((((-100 + i * 260 - shift) % 1820) + 1820) % 1820) - 300;
      const h = 420 + (i % 3) * 80;
      return (
        <g key={i}>
          <Pine x={x} y={y + (i % 2) * 20} h={h} c="#2f5446" c2="#24443a" />
          {[0, 1, 2].map((k) => {
            const w = h * (0.38 - k * 0.09);
            const ty = y - h * 0.15 - k * h * 0.24;
            return <path key={k} d={`M${x - w * 0.8},${ty - 4} Q${x - w * 0.2},${ty - h * 0.06} ${x + w * 0.3},${ty - 6} L${x + w * 0.1},${ty} Z`} fill={SNOW} opacity={0.9} />;
          })}
        </g>
      );
    })}
  </Svg>
);

// Sky, snowy far ridge, then the hoodoo amphitheater in three depths, rim pines.
const Backdrop: React.FC<{ cam: Cam; sky: Sky; uid: string; y: number; blur?: number; t: number; pines?: boolean }> = ({ cam, sky, uid, y, blur = 0, t, pines = true }) => (
  <>
    <Plane cam={cam} depth={0.04} blur={blur * 0.6}>
      <SkyPlane sky={sky} uid={uid} />
      <Clouds y={420} col="#ffffff" seed={7} drift={t * 12} opacity={0.4} />
    </Plane>
    <Plane cam={cam} depth={0.12} blur={2.5 + blur}>
      <Ridge seed={17} base={y - 420} amp={260} scale={260} col="#b9c3cf" lit="#ffffff" peak={80} />
    </Plane>
    <Haze y={y - 520} h={360} col={sky.low} opacity={0.7} />
    <Plane cam={cam} depth={0.22} blur={2 + blur}>
      <HoodooRow y={y - 230} n={16} h={190} w={46} seed={3} shift={cam.x * 0.1} haze={1} />
    </Plane>
    <Haze y={y - 300} h={220} col={sky.low} opacity={0.4} />
    <Plane cam={cam} depth={0.36} blur={1.3 + blur}>
      <HoodooRow y={y - 90} n={11} h={300} w={70} seed={11} shift={cam.x * 0.18} />
    </Plane>
    {pines && (
      <Plane cam={cam} depth={0.6} blur={0.9 + blur}>
        <SnowPines y={y + 20} shift={cam.x * 0.25} />
      </Plane>
    )}
  </>
);

// Snowy rim trail with a glossy packed-ice strip. tilt > 0 rises to the right.
const IceTrail: React.FC<{ y: number; tilt?: number; ice?: number }> = ({ y, tilt = 0, ice = 1 }) => {
  const Y = (x: number) => y - tilt * (x - 540);
  return (
    <Svg>
      <path d={`M-400,${Y(-400) - 40} L1480,${Y(1480) - 40} L1480,2600 L-400,2600 Z`} fill="#e9eef1" />
      <path d={`M-400,${Y(-400) - 4} L1480,${Y(1480) - 4} L1480,${Y(1480) + 70} L-400,${Y(-400) + 70} Z`} fill="#c9d6de" />
      <path d={`M-400,${Y(-400) + 6} L1480,${Y(1480) + 6} L1480,${Y(1480) + 40} L-400,${Y(-400) + 40} Z`} fill="#a9c4d6" opacity={0.8 * ice} />
      {Array.from({ length: 8 }, (_, i) => {
        const x = -300 + i * 230;
        return <path key={i} d={`M${x},${Y(x) + 14} l70,-6`} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.8 * ice} />;
      })}
      <path d={`M-400,${Y(-400) + 70} L1480,${Y(1480) + 70} L1480,2600 L-400,2600 Z`} fill="#b7c3cc" />
      {Array.from({ length: 10 }, (_, i) => (
        <ellipse key={`s${i}`} cx={-260 + i * 190} cy={Y(-260 + i * 190) + 160 + (i % 3) * 70} rx={80} ry={10} fill="#a3b1bb" />
      ))}
    </Svg>
  );
};


// Generic wooden trail sign with a red winter-closure placard and a rope across the trail (screen units, base centre x,y).
const ClosedSign: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-16} y={-420} width={32} height={420} fill="#6b4a2e" />
    <rect x={-230} y={-430} width={460} height={110} rx={10} fill="#7a5434" />
    <rect x={-220} y={-420} width={440} height={90} rx={8} fill="none" stroke="#5a3e26" strokeWidth={4} />
    <text x={0} y={-356} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={56} fill="#f3e6cf" letterSpacing={3}>
      WALL STREET
    </text>
    <path d="M-236,-432 Q0,-456 236,-432" stroke={SNOW} strokeWidth={16} fill="none" strokeLinecap="round" />
    <g transform={`translate(0,${-250 + (1 - k) * -40})`} opacity={k}>
      <rect x={-200} y={-50} width={400} height={130} rx={10} fill="#c23a32" />
      <rect x={-190} y={-40} width={380} height={110} rx={8} fill="none" stroke="#ffffff" strokeWidth={4} />
      <text x={0} y={10} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={54} fill="#fff" letterSpacing={3}>
        CLOSED
      </text>
      <text x={0} y={56} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill="#fff" letterSpacing={3}>
        FOR WINTER
      </text>
    </g>
    <path d="M16,-120 Q260,-60 520,-120" stroke="#e2b93b" strokeWidth={10} fill="none" />
    <rect x={500} y={-200} width={26} height={200} fill="#6b4a2e" />
  </g>
);

// ============ S1 HOOK WIDE: Megan at the snowy rim above the hoodoos (0 - 3.96) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + t * 14, y: hh.y, zoom: mix(1.03, 1.09, t / 3.96), rot: hh.rot };
  const g = 1500;
  const p: HikerProps = { x: 380 + t * 30, y: g + 20, scale: 2.2, phase: t * 3, walk: 0.45, lean: 0.03, poles: false, breathe: 0 };
  return (
    <AbsoluteFill>
      <Backdrop cam={cam} sky={WINTER} uid="a" y={g - 120} t={t} pines={false} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.24} />
      <Plane cam={cam} depth={0.7} blur={0.8}>
        <HoodooRow y={g + 10} n={6} h={520} w={120} seed={21} shift={cam.x * 0.3} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <IceTrail y={g} ice={0.4} />
        <Subject rimX={5} col="rgba(255,240,215,0.85)">
          <Person {...p} outfit={MEGAN} expression="happy" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2f4038" side="right" />
      </Plane>
      <Particles seed={2641} n={14} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="250,238,222" cool="40,60,100" />
      <Title text={"Wall Street?\nClosed for\nwinter."} t={t} t0={0} top={110} size={128} />
      <Chip text="Navajo Loop, Bryce" t={t} t0={1.6} x={60} y={640} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: the Wall Street sign, closed for winter (3.96 - 5.8) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.7], [1.12, 1.02], outExpo), rot: hh.rot };
  return (
    <AbsoluteFill>
      <Backdrop cam={cam} sky={COLD} uid="b" y={1250} blur={12} t={t} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1380} width={1480} height={900} fill={SNOW} />
          <path d="M-200,1380 Q540,1350 1280,1390" stroke="#ffffff" strokeWidth={20} fill="none" />
        </Svg>
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <Svg>
            <ClosedSign x={430} y={1420} s={1.55} k={at(t, [4.2, 4.6], [0, 1], outExpo)} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2642} n={16} col="#ffffff" fall={8} bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="236,236,232" cool="30,45,80" vignette={0.55} />
      <Chip text="Closed in winter" t={t} t0={4.1} x={60} y={170} icon="x" big />
    </AbsoluteFill>
  );
};

// Narrow slot: tall sandstone walls, icicles, a falling rock.
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const fall = at(t, [6.4, 7.0], [0, 1]);
  const hh = handheld(t, 0.35, t > 6.95 && t < 7.3 ? 1.2 : 0);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 2.04), rot: hh.rot };
  return (
    <AbsoluteFill>
      <Plane cam={cam} depth={0.04}>
        <SkyPlane sky={COLD} uid="c" />
      </Plane>
      <Plane cam={cam} depth={0.4} blur={3}>
        <Svg>
          <rect x={-400} y={-300} width={1880} height={2700} fill="#a8552f" />
          <path d="M380,-300 Q430,600 400,1300 L680,1300 Q640,600 700,-300 Z" fill="#cfd8de" />
          <path d="M400,1300 L680,1300 L760,2400 L320,2400 Z" fill="#e9eef1" />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1}>
        <Svg>
          <path d="M-400,-300 L240,-300 Q330,500 260,1200 Q220,1700 300,2400 L-400,2400 Z" fill="#c9643a" />
          <path d="M1480,-300 L840,-300 Q760,500 830,1200 Q870,1700 790,2400 L1480,2400 Z" fill="#b8552f" />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <g key={k}>
              <path d={`M-400,${100 + k * 320} L${250 - (k % 2) * 20},${130 + k * 320}`} stroke="#e08a5a" strokeWidth={14} opacity={0.5} />
              <path d={`M1480,${150 + k * 320} L${830 + (k % 2) * 20},${170 + k * 320}`} stroke="#d9774a" strokeWidth={14} opacity={0.5} />
            </g>
          ))}
          {/* icicles on both walls */}
          {[0, 1, 2, 3, 4, 5, 6].map((k) => (
            <path key={k} d={`M${200 + (k % 2) * 40},${300 + k * 200} l20,0 l-10,${90 + (k % 3) * 40} Z`} fill="#dff1fa" stroke="#a9cbe0" strokeWidth={3} />
          ))}
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <path key={`r${k}`} d={`M${850 - (k % 2) * 40},${380 + k * 220} l20,0 l-10,${80 + (k % 3) * 50} Z`} fill="#dff1fa" stroke="#a9cbe0" strokeWidth={3} />
          ))}
          {/* glazed ice on the floor */}
          <path d="M260,1780 Q540,1740 830,1780 L860,2400 L240,2400 Z" fill="#cfe4ee" />
          <path d="M320,1840 l180,-10 M560,1900 l160,-8" stroke="#ffffff" strokeWidth={8} strokeLinecap="round" />
          {/* falling rock */}
          <g transform={`translate(${mix(700, 600, fall)},${mix(260, 1760, fall * fall)}) rotate(${fall * 220})`} opacity={fall > 0 ? 1 : 0}>
            <path d="M-50,-30 L20,-46 L56,0 L30,44 L-36,40 L-60,4 Z" fill="#8f4a2a" />
            <path d="M-50,-30 L20,-46 L10,-10 L-40,0 Z" fill="#b8693e" />
          </g>
          {t > 7.0 &&
            [0, 1, 2, 3, 4].map((i) => {
              const k = Math.min(1, (t - 7.0) / 0.6);
              return <circle key={i} cx={600 + (i - 2) * 60 * k} cy={1780 - k * (50 + (i % 2) * 40) + k * k * 60} r={12 + (i % 3) * 5} fill="#e9eef1" opacity={1 - k} />;
            })}
        </Svg>
      </Plane>
      <Particles seed={2643} n={12} col="#ffffff" fall={8} bokeh />
      <LowScrim />
      <Grade sunX={560} sunY={120} warm="236,230,222" cool="30,45,80" vignette={0.6} />
      <Chip text="Ice" t={t} t0={5.9} x={60} y={170} icon="x" big />
      <Chip text="Falling rock" t={t} t0={6.6} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the rule, today's trail status in her gloved hands (7.84 - 10.1) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.05, lt / 2.26), rot: hh.rot };
  const up = at(t, [7.84, 8.4], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <Backdrop cam={cam} sky={GOLD} uid="d" y={1250} blur={14} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Svg>
            <g transform={`translate(0,${(1 - up) * 300}) rotate(-3,540,1100)`}>
              <PlanPage x={150} y={620} w={780} title="TRAIL STATUS" rows={[["Wall Street side", "Closed"], ["Today's status", "Checked"], ["Way down", "Open route"]]} t={t} t0={8.6} gap={0.55} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Rays x={GOLD.sun[0]} y={GOLD.sun[1] - 200} strength={0.26} col="255,236,200" />
      <Particles seed={2644} n={10} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={500} warm="255,226,180" vignette={0.5} />
      <Chip text="The rule" t={t} t0={7.9} x={60} y={170} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S5 MEDIUM: Megan heads down the open route among snowy hoodoos, gold light (10.1 - 12.5) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 18, y: hh.y, zoom: mix(1.02, 1.08, lt / 2.4), rot: hh.rot };
  const g = 1500;
  const p: HikerProps = { x: 360 + lt * 70, y: g + 20, scale: 2.4, phase: t * 3.2, walk: 0.6, lean: -0.03, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <Backdrop cam={cam} sky={GOLD} uid="e" y={g - 100} t={t} />
      <Rays x={GOLD.sun[0]} y={GOLD.sun[1]} strength={0.3} col="255,226,180" />
      <Plane cam={cam} depth={1}>
        <IceTrail y={g} tilt={-0.04} ice={0.2} />
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={MEGAN} expression="happy" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="left" />
      </Plane>
      <Particles seed={2645} n={14} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" />
      <Readout label="CHECK FIRST, THEN TAKE THE" value="OPEN WAY DOWN" ok={true} t={t} t0={10.2} x={60} y={170} />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/utahs-mighty-5-trip-pack-card.jpg"
      photoH={760}
      spec="PLANNING GUIDE + 10 GPX DAY HIKES"
      name={
        <>
          Utah&apos;s Mighty 5
          <br />
          Trip Pack
        </>
      }
      nameSize={104}
      price="$19.99"
      save="Save this before your Utah trip"
    />
  );
};

export const V264: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={4.04} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.96} to={5.88} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.96} />
    </Scene>
    <Scene from={5.8} to={7.92} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.8} />
    </Scene>
    <Scene from={7.84} to={10.18} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={7.84} />
    </Scene>
    <Scene from={10.1} to={12.6} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={10.1} />
    </Scene>
    <Scene from={12.4} to={17.0} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.96, 1600],
        [3.96, 7.84, 1600],
        [7.84, 12.4, 1600],
      ]}
    />
  </AbsoluteFill>
);
