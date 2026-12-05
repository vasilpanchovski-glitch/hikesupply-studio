// V275: "No shuttle on Hermit Road?" Short format (17.0 s, 43 words), cinematic C01 style, Grand Canyon South Rim in January.
// Product: Grand Canyon South Rim — Trip Planning Guide, $9.99 (live Shopify). End card = the store cover (boxed photo, as V75).
// Facts (NPS Grand Canyon): the Hermit Road shuttle (Red Route) runs March to November; from December 1 to the end of February
// Hermit Road is open to private vehicles. Advice (plain): go early, rim overlooks can be icy in winter. Signs are generic, no NPS logo.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Car, Chip, EndCard, HEAD, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { CanyonBackdrop, CanyonTrail } from "../canyon";
import { SNOW, SNOW2 } from "../winter";
import { BootClose } from "../icy";
import vo from "../vo/v275.json";

const words = vo.words as unknown as Word[];

const JAN: Sky = { top: "#3c6c9e", mid: "#a9c4da", low: "#f2e6d6", sun: [800, 540], sunR: 46, sunCol: "#fffbee", glow: "#fbe2c0" };
const EARLY: Sky = { top: "#3a5482", mid: "#d9a888", low: "#ffd9ae", sun: [260, 700], sunR: 58, sunCol: "#fff3d6", glow: "#ffbf7e" };

const ELLA: Outfit = {
  ...GUIDE,
  skin: "#D9A47E",
  skinShade: "#BC8762",
  hair: "#4a2c1c",
  ponytail: "#4a2c1c",
  beard: null,
  cap: "#E0D2B8",
  capShade: "#c4b597",
  jacket: "#8E3B46",
  jacketShade: "#702c36",
  pants: "#3f4650",
  pantsShade: "#2e343c",
  boot: "#5a3e2a",
  sole: "#2a2421",
  pack: "#3E5A4A",
  packShade: "#2E4538",
  glove: "#2a2a2a",
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.52) 42%, rgba(12,22,28,0.52) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Snow patches on the rim ground (screen coords).
const RimSnow: React.FC<{ y: number }> = ({ y }) => (
  <Svg>
    {[[-120, 30, 200], [320, 70, 150], [720, 40, 230], [1100, 90, 180], [140, 190, 260], [900, 230, 220]].map(([x, dy, w], i) => (
      <g key={i}>
        <ellipse cx={x} cy={y + dy} rx={w} ry={w * 0.16} fill={SNOW} opacity={0.92} />
        <ellipse cx={x + 20} cy={y + dy + 6} rx={w * 0.7} ry={w * 0.08} fill={SNOW2} opacity={0.8} />
      </g>
    ))}
  </Svg>
);

// Generic shuttle stop sign. off = "NOT RUNNING" banner (0..1).
const StopSign: React.FC<{ x: number; y: number; s?: number; off?: number }> = ({ x, y, s = 1, off = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-10} y={-420} width={20} height={420} fill="#4d5156" />
    <rect x={-150} y={-560} width={300} height={170} rx={14} fill="#2C5F86" />
    <rect x={-140} y={-550} width={280} height={150} rx={10} fill="none" stroke="#ffffff" strokeWidth={4} />
    <text x={0} y={-490} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={50} fill="#fff" letterSpacing={3}>
      SHUTTLE
    </text>
    <text x={0} y={-436} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill="#fff" letterSpacing={2}>
      HERMIT ROAD
    </text>
    {off > 0 && (
      <g opacity={off} transform={`rotate(-8) translate(0,${(1 - off) * -30})`}>
        <rect x={-170} y={-470} width={340} height={64} rx={8} fill="#c23a32" />
        <text x={0} y={-424} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={44} fill="#fff" letterSpacing={3}>
          NOT RUNNING
        </text>
      </g>
    )}
  </g>
);

// Rim road seen from the side, with the canyon behind (screen coords).
const RimRoad: React.FC<{ y: number }> = ({ y }) => (
  <Svg>
    <rect x={-400} y={y - 40} width={1880} height={1400} fill="#9b5a36" />
    <rect x={-400} y={y - 40} width={1880} height={40} fill="#c98b5e" />
    <rect x={-400} y={y} width={1880} height={96} fill="#5f6368" />
    <path d={`M-400,${y + 48} L1480,${y + 48}`} stroke="#e2b93b" strokeWidth={6} strokeDasharray="60 50" opacity={0.7} />
    <rect x={-400} y={y + 96} width={1880} height={30} fill="#c98b5e" />
    {[[-200, 30, 160], [260, 20, 120], [640, 34, 200], [1080, 26, 150]].map(([x, dy, w], i) => (
      <ellipse key={i} cx={x} cy={y - 40 + dy * 0.2} rx={w} ry={16} fill={SNOW} opacity={0.9} />
    ))}
    {[[-100, 200], [380, 260], [820, 210], [1200, 300]].map(([x, dy], i) => (
      <ellipse key={`s${i}`} cx={x} cy={y + dy} rx={140} ry={22} fill={SNOW} opacity={0.85} />
    ))}
  </Svg>
);

// ============ S1 HOOK MEDIUM: Ella waits at the Hermit Road shuttle stop on the rim (0 - 4.44) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + t * 12, y: hh.y, zoom: mix(1.03, 1.1, t / 4.44), rot: hh.rot };
  const g = 1500;
  const p: HikerProps = { x: 400, y: g + 40, scale: 2.4, walk: 0, lean: 0.02, poles: false, handOverride: [24, 40], breathe: Math.sin(t * 2.6) * 1.5 };
  return (
    <AbsoluteFill>
      <CanyonBackdrop cam={cam} sky={JAN} uid="a" y={g - 120} t={t} />
      <Rays x={JAN.sun[0]} y={JAN.sun[1]} strength={0.24} col="255,244,222" />
      <Plane cam={cam} depth={1}>
        <CanyonTrail y={g} />
        <RimSnow y={g + 20} />
        <Subject rimX={6} col="rgba(255,240,215,0.85)">
          <Svg>
            <StopSign x={880} y={g + 60} s={1.15} />
          </Svg>
          <Person {...p} outfit={ELLA} expression="neutral" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3a26" side="left" />
      </Plane>
      <Particles seed={2751} n={14} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={540} warm="252,240,222" cool="40,60,90" />
      <Title text={"No shuttle on\nHermit Road?"} t={t} t0={0} top={110} size={120} />
      <Chip text="Grand Canyon, January" t={t} t0={1.8} x={60} y={500} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: the sign, not running in January (4.44 - 6.5) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3, 0.2);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.09, lt / 2.06), rot: hh.rot };
  const ban = at(t, [4.7, 5.15], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <CanyonBackdrop cam={cam} sky={JAN} uid="b" y={1300} blur={12} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(255,240,215,0.85)">
          <Svg>
            <StopSign x={540} y={2250} s={2.3} off={ban} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2752} n={12} col="#ffffff" fall={5} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={540} warm="250,240,226" cool="40,60,90" vignette={0.55} />
      <Chip text="Not running in winter" t={t} t0={5.3} x={60} y={200} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 WIDE: the rule, Ella drives Hermit Road herself along the rim (6.5 - 10.6) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x + lt * 30, y: hh.y, zoom: mix(1.0, 1.07, lt / 4.1), rot: hh.rot };
  const g = 1440;
  return (
    <AbsoluteFill>
      <CanyonBackdrop cam={cam} sky={JAN} uid="c" y={g - 100} t={t} />
      <Rays x={JAN.sun[0]} y={JAN.sun[1]} strength={0.3} col="255,244,222" />
      <Plane cam={cam} depth={1}>
        <RimRoad y={g} />
        <Subject rimX={5} col="rgba(255,240,215,0.85)">
          <Svg>
            <Car x={180 + lt * 150} y={g + 78} s={2.3} body="#8E3B46" shade="#702c36" lights />
          </Svg>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3a26" side="right" />
      </Plane>
      <Particles seed={2753} n={12} col="#ffffff" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={540} warm="252,240,222" cool="40,60,90" />
      <Chip text="The rule" t={t} t0={6.6} x={60} y={170} icon="none" big />
      <Readout label="DECEMBER TO FEBRUARY" value="DRIVE IT YOURSELF" ok={true} t={t} t0={7.5} x={60} y={300} />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: early light, a boot on the icy overlook (10.6 - 12.7) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x - lt * 16, y: hh.y - 30, zoom: mix(1.0, 1.06, lt / 2.1), rot: hh.rot };
  const st = at(t, [10.7, 11.3], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <CanyonBackdrop cam={cam} sky={EARLY} uid="d" y={1250} blur={12} t={t} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1330} width={1480} height={900} fill="#b8a99a" />
          <path d="M-200,1330 L1280,1330 L1280,1372 L-200,1372 Z" fill="#cdbfb0" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={`M${-150 + i * 190},${1420 + (i % 3) * 110} l${140 + (i % 2) * 50},-6`} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" opacity={0.75} />
          ))}
          <rect x={-200} y={1150} width={1480} height={14} rx={6} fill="#4d5156" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={-140 + i * 260} y={1150} width={16} height={190} fill="#4d5156" />
          ))}
        </Svg>
        <Subject rimX={5} col="rgba(255,214,160,0.9)">
          <Svg>
            <g transform={`translate(${mix(-80, 20, st)},0)`}>
              <BootClose toe={0} heel={0} pants={ELLA.pants} pantsShade={ELLA.pantsShade} boot={ELLA.boot} sole={ELLA.sole} y={-10} glove={null} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Rays x={EARLY.sun[0]} y={EARLY.sun[1]} strength={0.34} col="255,214,160" />
      <Particles seed={2754} n={12} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={260} sunY={700} warm="255,220,176" vignette={0.55} />
      <Chip text="Go early" t={t} t0={10.7} x={60} y={170} icon="check" big />
      <Chip text="Icy overlooks" t={t} t0={11.6} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/grand-canyon-south-rim-trip-planning-guide.jpg"
      photoH={800}
      spec="30 PAGES · 10 WALKS AND HIKES · MI + KM"
      name={
        <>
          Grand Canyon
          <br />
          Trip Guide
        </>
      }
      nameSize={100}
      price="$9.99"
      save="Save this for your winter trip"
    />
  );
};

export const V275: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={4.52} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={4.44} to={6.58} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={4.44} />
    </Scene>
    <Scene from={6.5} to={10.68} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={6.5} />
    </Scene>
    <Scene from={10.6} to={12.8} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={10.6} />
    </Scene>
    <Scene from={12.7} to={17.0} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 4.44, 1600],
        [4.44, 6.5, 1600],
        [6.5, 10.6, 1600],
        [10.6, 12.7, 1600],
      ]}
    />
  </AbsoluteFill>
);
