// V269: "Snowed in at home? Go south." Short format (16.6 s, 38 words), cinematic C01 style, snowy home window, then Death Valley in winter.
// Product: US National Parks Hiking Tracker — All 64 Parks + Canada (Printable), $4.99 (live Shopify). End card: the tracker card (boxed photo, like V52).
// Facts (NPS): winter is the main hiking season in Death Valley (summer heat is extreme), Saguaro (cool winter days) and the
// Everglades (the dry season, December to April). Advice: in January, plan hikes in the warm parks. No temperature numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject } from "../fall";
import { STORM } from "../winter";
import { Room, WindowView, Mug } from "../home";
import { CanyonBackdrop, CanyonTrail, DESERT, DUSK } from "../canyon";
import { ParkList } from "../parks64";
import vo from "../vo/v269.json";

const words = vo.words as unknown as Word[];

const JEN_HOME: Outfit = {
  ...GUIDE,
  skin: "#E7B996",
  skinShade: "#C99A76",
  hair: "#7a4a2a",
  ponytail: "#7a4a2a",
  beard: null,
  cap: "none",
  capShade: "none",
  jacket: "#8a8f96",
  jacketShade: "#6f747b",
  pants: "#3a3f46",
  pantsShade: "#2b2f35",
  boot: "#6b4a3a",
  sole: "#2a2421",
  glove: null,
};
const JEN: Outfit = {
  ...JEN_HOME,
  cap: "#E0C79A",
  capShade: "#c4ab7e",
  jacket: "#2F7F86",
  jacketShade: "#24646a",
  pants: "#8a7a62",
  pantsShade: "#6f614c",
  boot: "#5a3e2c",
  sole: "#231d19",
};

const toScreen = (p: HikerProps, q: readonly number[]): [number, number] => {
  const s = p.scale ?? 1;
  return [p.x + q[0] * s, p.y + (q[1] - 182) * s];
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.5) 42%, rgba(12,22,28,0.5) 70%, rgba(12,22,28,0) 100%)" }} />
);

const HAT = "#9aa7b4";
const HAT2 = "#7d8a97";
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

// Falling snow seen through the window (screen units, clipped to the window).
const WindowSnow: React.FC<{ x: number; y: number; w: number; h: number; t: number }> = ({ x, y, w, h, t }) => (
  <AbsoluteFill style={{ clipPath: `inset(${y}px ${1080 - x - w}px ${1920 - y - h}px ${x}px)` }}>
    <Svg>
      {Array.from({ length: 40 }, (_, i) => {
        const r1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
        const r2 = Math.abs(Math.sin(i * 78.233) * 12345.678) % 1;
        const sx = x + r1 * w + Math.sin(t * 1.5 + i) * 12;
        const sy = y + ((r2 * h + t * (60 + (i % 5) * 14)) % h);
        return <circle key={i} cx={sx} cy={sy} r={3 + (i % 3) * 2} fill="#ffffff" opacity={0.85} />;
      })}
    </Svg>
  </AbsoluteFill>
);

// ============ S1 HOOK WIDE: Jen at the window at home, snow falling, gray sky (0 - 2.36) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.03, 1.09, t / 2.36), rot: hh.rot };
  const g = 1700;
  const p: HikerProps = { x: 330, y: g + 20, scale: 2.4, walk: 0, lean: 0.02, poles: false, handOverride: [40, -10], breathe: Math.sin(t * 2.2) * 1.5 };
  const hand = toScreen(p, hikerGeometry(p).arms[1].hand);
  return (
    <AbsoluteFill>
      <Plane cam={cam} depth={0.6}>
        <WindowView x={480} y={300} w={560} h={900} sky={STORM} uid="a" />
        <WindowSnow x={480} y={300} w={560} h={900} t={t} />
      </Plane>
      <Plane cam={cam} depth={0.8}>
        <Room floorY={1720} win={[480, 300, 560, 900]} wall="#bfb4a2" floor="#6e5440" />
      </Plane>
      <Plane cam={cam} depth={1}>
        <Subject rimX={6} col="rgba(230,236,245,0.8)">
          <Person {...p} outfit={JEN_HOME} expression="tired" noPack />
          <Beanie p={p} />
          <Svg>
            <Mug x={hand[0] + 6} y={hand[1] + 6} s={0.8} t={t} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2691} n={8} col="#eef2f6" fall={2} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={600} warm="226,228,232" cool="30,45,80" vignette={0.55} />
      <Title text={"Snowed in\nat home?\nGo south."} t={t} t0={0} top={110} size={128} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: her parks list, Death Valley gets the tick and the highlight (2.36 - 5.13) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y + mix(10, -20, lt / 2.8), zoom: mix(1.04, 1.1, lt / 2.8), rot: hh.rot };
  const hi = at(t, [4.2, 4.6], [0, 1], outExpo);
  return (
    <AbsoluteFill style={{ background: "#3a2a1c" }}>
      <Plane cam={cam} depth={0.4} blur={10}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 70% 30%, #a9a296 0%, #5a5650 60%, #2e2c2a 100%)" }} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <Subject rimX={-4} col="rgba(255,236,200,0.8)">
          <Svg>
            <g transform="translate(160,430) rotate(-3)">
              <ParkList
                title="MY PARKS"
                rows={[
                  { name: "Crater Lake" },
                  { name: "Death Valley", tick: at(t, [4.4, 4.8], [0, 1]), hi },
                  { name: "Denali" },
                  { name: "Dry Tortugas" },
                  { name: "Everglades" },
                ]}
              />
            </g>
            {/* thumb holding the page */}
            <ellipse cx={250} cy={1150} rx={62} ry={44} fill={JEN.skin} />
            <ellipse cx={268} cy={1138} rx={30} ry={20} fill={JEN.skinShade} opacity={0.6} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2692} n={10} col="#ffe8c0" fall={3} bokeh />
      <Grade sunX={800} sunY={400} warm="255,226,190" vignette={0.55} />
      <Chip text="Her parks list" t={t} t0={2.9} x={60} y={170} icon="none" big />
      <Chip text="Booked: Death Valley" t={t} t0={4.4} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S3 WIDE: Jen hikes Death Valley badlands in warm winter sun; the three warm parks appear (5.13 - 9.33) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 16, y: hh.y, zoom: mix(1.02, 1.08, lt / 4.2), rot: hh.rot };
  const g = 1500;
  const p: HikerProps = { x: 300 + lt * 60, y: g + 20, scale: 2.0, phase: t * 3, walk: 0.7, lean: 0.06, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <CanyonBackdrop cam={cam} sky={DESERT} uid="c" y={g - 60} t={t} />
      <Rays x={DESERT.sun[0]} y={DESERT.sun[1]} strength={0.32} col="255,240,210" />
      <Plane cam={cam} depth={1}>
        <CanyonTrail y={g} />
        <Subject rimX={6} col="rgba(255,236,200,0.9)">
          <Person {...p} outfit={JEN} expression="happy" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#5a4630" side="right" />
      </Plane>
      <Particles seed={2693} n={14} col="#fff3d6" fall={-2} bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="255,232,196" vignette={0.45} />
      <Chip text="Best in winter" t={t} t0={5.3} x={60} y={170} icon="none" big />
      <Chip text="Death Valley" t={t} t0={6.3} x={60} y={300} icon="check" big />
      <Chip text="Saguaro" t={t} t0={7.2} x={60} y={430} icon="check" big />
      <Chip text="Everglades" t={t} t0={8.3} x={60} y={560} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 MEDIUM: the rule, Jen at a desert viewpoint in golden light (9.33 - 12.2) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x - lt * 12, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.03], outExpo) + lt * 0.01, rot: hh.rot };
  const g = 1540;
  const p: HikerProps = { x: 420, y: g + 30, scale: 2.5, walk: 0, lean: 0.0, poles: true, breathe: Math.sin(t * 2.4) * 1.5 };
  return (
    <AbsoluteFill>
      <CanyonBackdrop cam={cam} sky={DUSK} uid="d" y={g - 80} t={t} blur={2} />
      <Rays x={DUSK.sun[0]} y={DUSK.sun[1]} strength={0.36} col="255,226,180" />
      <Plane cam={cam} depth={1}>
        <CanyonTrail y={g} />
        <Subject rimX={6} col="rgba(255,226,170,0.95)">
          <Person {...p} outfit={JEN} expression="happy" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#4a3626" side="left" />
      </Plane>
      <Particles seed={2694} n={14} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={700} warm="255,226,180" vignette={0.5} />
      <Chip text="The rule" t={t} t0={9.5} x={60} y={170} icon="none" big />
      <Readout label="IN JANUARY, HIKE THE" value="WARM PARKS" ok={true} t={t} t0={10.3} x={60} y={300} />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/national-parks-tracker-64.jpg"
      photoH={720}
      spec="ALL 64 US PARKS + CANADA · PRINTABLE"
      name={
        <>
          National Parks
          <br />
          Hiking Tracker
        </>
      }
      nameSize={88}
      price="$4.99"
      save="Save this for your winter trip"
    />
  );
};

export const V269: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.44} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.36} to={5.21} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.36} />
    </Scene>
    <Scene from={5.13} to={9.41} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.13} />
    </Scene>
    <Scene from={9.33} to={12.3} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={9.33} />
    </Scene>
    <Scene from={12.2} to={16.6} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.36, 1600],
        [2.36, 5.13, 1600],
        [5.13, 9.33, 1600],
        [9.33, 12.2, 1600],
      ]}
    />
  </AbsoluteFill>
);
