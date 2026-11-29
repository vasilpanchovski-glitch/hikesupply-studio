// V244: "Week two. The hike resolution died." Short format (16.0 s, 41 words), cinematic C01 style, January at home and on a winter trail.
// Product: 2027 Hiking Year Planner & Hike-a-Week Challenge (Printable Gift), $5.99 (live Shopify). End card = the real cover (boxed, as in V99).
// Advice (plain): pick the trail on Thursday and put the hike in your calendar like an appointment. No statistics.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, JAKE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, freeHand, HEAD, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { Boots, Room, WindowView } from "../home";
import { GpxPhone, INK, PAPER } from "../trip";
import { FrostTrail, WinterBackdrop, WGOLD } from "../winter";
import vo from "../vo/v244.json";

const words = vo.words as unknown as Word[];

const DUSKSKY: Sky = { top: "#2c3e6b", mid: "#8a7fa0", low: "#e8b08a", sun: [700, 900], sunR: 40, sunCol: "#ffe2b0", glow: "#ff9d5c" };
const DAYSKY: Sky = { top: "#3f6e9c", mid: "#a9c3d8", low: "#eef1ee", sun: [800, 560], sunR: 46, sunCol: "#fffdf2", glow: "#f3efe0" };

const DAN: Outfit = {
  ...JAKE,
  skin: "#C68B63",
  skinShade: "#A66F4C",
  hair: "#2a1d15",
  beard: "#2a1d15",
  cap: "#2F5D7C",
  capShade: "#244a63",
  jacket: "#C2662E",
  jacketShade: "#9B4E20",
  pants: "#3d4550",
  pantsShade: "#2d333b",
  pack: "#3F6B55",
  packShade: "#2D5141",
};
const DAN_HOME: Outfit = { ...DAN, jacket: "#5b6f86", jacketShade: "#475769", cap: "none", capShade: "none" };

const GREEN = "#3e7d4f";
const RED = "#B83A55";

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(20,16,12,0) 0%, rgba(20,16,12,0.45) 45%, rgba(20,16,12,0.45) 70%, rgba(20,16,12,0) 100%)" }} />
);

type Pill = { text: string; col: string; k: number; strike?: number; dx?: number };

// A paper week planner (screen coords), rows MON..SUN, optional highlighted row, pills per row.
const WeekCard: React.FC<{ x: number; y: number; w: number; title: string; hi?: string; pills: Record<string, Pill[]>; rot?: number }> = ({ x, y, w, title, hi, pills, rot = 0 }) => {
  const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const rh = 108;
  const head = 128;
  const h = head + days.length * rh + 20;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`}>
      <rect x={14} y={22} width={w} height={h} rx={18} fill="rgba(0,0,0,0.3)" />
      <rect x={0} y={0} width={w} height={h} rx={18} fill={PAPER} />
      <rect x={0} y={0} width={w} height={head - 20} rx={18} fill="#3e5f4a" />
      <text x={36} y={76} fontFamily={HEAD} fontWeight={800} fontSize={64} fill={PAPER} letterSpacing={3}>
        {title}
      </text>
      {days.map((d, i) => {
        const yy = head + i * rh;
        return (
          <g key={d}>
            {d === hi && <rect x={12} y={yy - 4} width={w - 24} height={rh - 6} rx={12} fill="#f1e2c6" />}
            <line x1={24} y1={yy + rh - 8} x2={w - 24} y2={yy + rh - 8} stroke="#d9cfbd" strokeWidth={3} />
            <text x={36} y={yy + 66} fontFamily={HEAD} fontWeight={800} fontSize={48} fill={d === hi ? RED : "#5b625c"}>
              {d}
            </text>
            {(pills[d] ?? []).reduce<{ x: number; els: React.ReactNode[] }>(
              (acc, p, j) => {
                const pw = p.text.length * 22 + 56;
                const px = acc.x + (p.dx ?? 0);
                acc.els.push(
                  <g key={j} opacity={p.k} transform={`translate(${px},${yy + 16 + (1 - p.k) * 20})`}>
                    <rect x={0} y={0} width={pw} height={66} rx={33} fill={p.col} />
                    <text x={pw / 2} y={46} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={40} fill="#fff">
                      {p.text}
                    </text>
                    {(p.strike ?? 0) > 0 && <line x1={14} y1={33} x2={14 + (pw - 28) * (p.strike ?? 0)} y2={33} stroke={INK} strokeWidth={7} strokeLinecap="round" />}
                  </g>,
                );
                acc.x += pw + 14;
                return acc;
              },
              { x: 170, els: [] },
            ).els}
          </g>
        );
      })}
    </g>
  );
};

// ============ S1 HOOK MEDIUM: New Year at home, Dan pins "Hike every week" by the door, boots ready (0 - 2.6) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + t * 8, y: hh.y, zoom: mix(1.04, 1.1, t / 2.6), rot: hh.rot };
  const floorY = 1560;
  const p: HikerProps = { x: 700, y: floorY - 100, scale: 2.3, walk: 0, lean: 0.04, poles: false, handOverride: [46, -60], breathe: Math.sin(t * 2.2) * 1.5 };
  const note = at(t, [0.6, 1.1], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <Plane cam={cam} depth={1}>
        <Svg>
          <WindowView x={-300} y={520} w={360} h={520} sky={DAYSKY} uid="a" />
        </Svg>
        <Room floorY={floorY} win={[-300, 520, 360, 520]} lamp={[220, 600]} />
        <Svg>
          {/* sticky note on the wall, red heading */}
          <g transform={`translate(945,${860 - (1 - note) * 30}) rotate(4) scale(0.88)`} opacity={note}>
            <rect x={-150} y={-120} width={300} height={260} rx={8} fill="#f6e7a6" />
            <text x={0} y={-30} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={54} fill={INK}>
              HIKE
            </text>
            <text x={0} y={30} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={54} fill={INK}>
              EVERY
            </text>
            <text x={0} y={90} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={54} fill={INK}>
              WEEK
            </text>
          </g>
          <Boots x={240} y={floorY + 40} s={1.5} />
        </Svg>
        <Subject rimX={5} col="rgba(255,226,170,0.8)">
          <Person {...p} outfit={DAN_HOME} expression="happy" noPack />
        </Subject>
      </Plane>
      <Particles seed={2441} n={10} col="#ffe6b8" fall={-1} bokeh />
      <LowScrim />
      <Grade sunX={220} sunY={600} warm="255,214,160" cool="40,40,70" vignette={0.55} />
      <Title text={"Week two.\nThe hike\nresolution died."} t={t} t0={0} top={100} size={106} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: week two, Saturday fills up, the hike gets crossed out (2.6 - 4.45) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 1.85), rot: hh.rot };
  const k = (t0: number) => at(t, [t0, t0 + 0.3], [0, 1], outExpo);
  return (
    <AbsoluteFill style={{ background: "#c9b48e" }}>
      <Plane cam={cam} depth={0.3} blur={10}>
        <Room floorY={2400} win={[700, 200, 400, 400]} lamp={[200, 500]} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <Subject rimX={4} col="rgba(255,226,170,0.7)">
          <Svg>
            <WeekCard
              x={70}
              y={470}
              w={940}
              title="WEEK 2"
              hi="SAT"
              rot={-1.5}
              pills={{
                MON: [{ text: "Work", col: "#7a8590", k: 1 }],
                WED: [{ text: "Work", col: "#7a8590", k: 1 }],
                SAT: [
                  { text: "Hike", col: GREEN, k: 1, strike: at(t, [4.1, 4.4], [0, 1]) },
                  { text: "Errands", col: "#7a8590", k: k(3.35) },
                  { text: "Party", col: "#7a8590", k: k(3.75) },
                ],
                SUN: [{ text: "Laundry", col: "#7a8590", k: k(4.05) }],
              }}
            />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2442} n={8} col="#ffe6b8" fall={-1} bokeh />
      <LowScrim />
      <Grade sunX={300} sunY={500} warm="255,214,160" cool="40,40,70" vignette={0.5} />
      <Chip text="Week two" t={t} t0={2.75} x={60} y={170} icon="none" big />
      <Chip text="Saturday filled up" t={t} t0={3.4} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 MEDIUM: Saturday dusk, boots still by the door, Dan never went (4.45 - 6.2) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x - lt * 10, y: hh.y, zoom: mix(1.03, 1.09, lt / 1.75), rot: hh.rot };
  const floorY = 1560;
  const p: HikerProps = { x: 700, y: floorY - 160, scale: 2.5, walk: 0, lean: 0.12, poles: false, handOverride: [18, 36], breathe: Math.sin(t * 2) * 1.2 };
  return (
    <AbsoluteFill>
      <Plane cam={cam} depth={1}>
        <Svg>
          <WindowView x={300} y={420} w={460} h={560} sky={DUSKSKY} uid="c" />
        </Svg>
        <Room floorY={floorY} win={[300, 420, 460, 560]} wall="#b9a78a" lamp={[120, 700]} />
        <Svg>
          <Boots x={170} y={floorY + 40} s={1.7} />
        </Svg>
        <Subject rimX={-5} col="rgba(255,170,120,0.7)">
          <Person {...p} outfit={DAN_HOME} expression="tired" noPack flip />
        </Subject>
      </Plane>
      <div style={{ position: "absolute", inset: 0, background: "rgba(30,24,60,0.22)" }} />
      <LowScrim />
      <Grade sunX={530} sunY={700} warm="255,180,130" cool="40,40,80" vignette={0.6} />
      <Chip text="The hike never happened" t={t} t0={4.75} x={60} y={170} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the fix, on Thursday he picks the trail on his phone (6.2 - 8.25) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.6], [1.08, 1.0], outExpo), rot: hh.rot };
  const draw = at(t, [6.7, 7.8], [0, 1]);
  return (
    <AbsoluteFill style={{ background: "#c9b48e" }}>
      <Plane cam={cam} depth={0.3} blur={10}>
        <Room floorY={2400} win={[620, 160, 460, 500]} lamp={[200, 500]} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(255,226,170,0.8)">
          <Svg>
            {/* hand holding the phone from below */}
            <ellipse cx={620} cy={1450} rx={150} ry={110} fill={DAN.skin} />
            <rect x={520} y={1470} width={220} height={500} rx={70} fill={DAN_HOME.jacket} />
            <GpxPhone x={600} y={930} s={1.15} draw={draw} rot={4} label="SATURDAY'S TRAIL" land="#e6ecdf" topo="#c3d1bb" />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2444} n={8} col="#ffe6b8" fall={-1} bokeh />
      <LowScrim />
      <Grade sunX={300} sunY={500} warm="255,214,160" cool="40,40,70" vignette={0.5} />
      <Chip text="The fix" t={t} t0={6.3} x={60} y={170} icon="none" big />
      <Chip text="Pick the trail on Thursday" t={t} t0={7.1} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 CLOSE-UP: the hike goes in the calendar like an appointment, Saturday 9:00 (8.25 - 10.45) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 2.2), rot: hh.rot };
  const k = (t0: number) => at(t, [t0, t0 + 0.3], [0, 1], outExpo);
  return (
    <AbsoluteFill style={{ background: "#c9b48e" }}>
      <Plane cam={cam} depth={0.3} blur={10}>
        <Room floorY={2400} win={[700, 200, 400, 400]} lamp={[200, 500]} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <Subject rimX={4} col="rgba(255,226,170,0.7)">
          <Svg>
            <WeekCard
              x={70}
              y={470}
              w={940}
              title="WEEK 3"
              hi="SAT"
              rot={1.2}
              pills={{
                MON: [{ text: "Work", col: "#7a8590", k: 1 }],
                THU: [{ text: "Trail picked", col: GREEN, k: 1 }],
                SAT: [{ text: "HIKE 9:00 AM", col: GREEN, k: k(8.6) }],
              }}
            />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2445} n={8} col="#ffe6b8" fall={-1} bokeh />
      <LowScrim />
      <Grade sunX={300} sunY={500} warm="255,214,160" cool="40,40,70" vignette={0.5} />
      <Chip text="In your calendar" t={t} t0={9.35} x={60} y={170} icon="check" big />
      <Chip text="Like an appointment" t={t} t0={10.2} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S6 WIDE: payoff, Saturday morning on a winter trail, Dan hiking, happy (10.45 - 11.5) ============
const S6: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + lt * 16, y: hh.y, zoom: mix(1.04, 1.09, lt / 1.05), rot: hh.rot };
  const g = 1500;
  const ph = t * 3.3;
  const p: HikerProps = { x: 380 + lt * 60, y: g + 20, scale: 2.5, phase: ph, walk: 0.6, lean: 0.06, poles: false, handOverride: freeHand(ph, 0.6), breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="f" treeY={g - 200} t={t} snow={0.6} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={0.6} />
        <Subject rimX={-6} col="rgba(255,200,140,0.9)">
          <Person {...p} outfit={DAN} expression="happy" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24342c" side="right" />
      </Plane>
      <Rays x={760} y={640} strength={0.24} spin={t * 2} />
      <Particles seed={2446} n={14} col="#fff1d6" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,200,140" cool="40,40,80" vignette={0.5} />
      <Chip text="Saturday: hiked" t={t} t0={10.55} x={60} y={170} icon="check" big />
    </AbsoluteFill>
  );
};

const S7: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/2027-hiking-year-planner.jpg"
      spec="28 PRINTABLE PAGES · INSTANT DOWNLOAD"
      name={
        <>
          2027 Hiking
          <br />
          Year Planner
        </>
      }
      nameSize={100}
      price="$5.99"
      save="Save this and start this weekend"
    />
  );
};

export const V244: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.68} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.6} to={4.53} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.6} />
    </Scene>
    <Scene from={4.45} to={6.28} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={4.45} />
    </Scene>
    <Scene from={6.2} to={8.33} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={6.2} />
    </Scene>
    <Scene from={8.25} to={10.53} fadeIn={0.06} fadeOut={0.08}>
      <S5 off={8.25} />
    </Scene>
    <Scene from={10.45} to={11.58} fadeIn={0.06} fadeOut={0.1}>
      <S6 off={10.45} />
    </Scene>
    <Scene from={11.5} to={16.0} fadeOut={0}>
      <S7 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.6, 1600],
        [2.6, 4.45, 1600],
        [4.45, 6.2, 1600],
        [6.2, 8.25, 1600],
        [8.25, 10.45, 1600],
        [10.45, 11.5, 1600],
      ]}
    />
  </AbsoluteFill>
);
