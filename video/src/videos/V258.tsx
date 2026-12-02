// V258: "Long photo stop. Numb toes." Short format (17.2 s, 41 words), cinematic C01 style, snowy overlook.
// Product: Merino Wool Socks — Warm Winter Crew, 80% Merino, Cushioned, $19.99 (live Shopify). End card: the real store photo, cut out.
// Advice (simple, conservative): standing still in the cold chills feet fast; on cold days keep stops short, wiggle your toes,
// and wear warm wool socks. No numbers beyond the story's twenty minutes, no medical claims.
// Socks drawn in the real look (speckled grey knit, darker heel), never the smooth oatmeal look.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { WinterBackdrop, FrostTrail, Summit, SNOW, SNOW2, WGOLD } from "../winter";
import vo from "../vo/v258.json";

const words = vo.words as unknown as Word[];

const VIEW: Sky = { top: "#2f5f8f", mid: "#a3bfd8", low: "#f0eee6", sun: [820, 600], sunR: 46, sunCol: "#fffdf2", glow: "#f3ecda" };
const CHILL: Sky = { top: "#4a6280", mid: "#9fb0c2", low: "#dfe5ea", sun: [820, 560], sunR: 36, sunCol: "#f4f6f6", glow: "#dfe4e8" };

const WOOL = "#a7a59f";
const WOOL2 = "#6f6d69";

const CLAIRE: Outfit = {
  ...GUIDE,
  skin: "#F2C9A6",
  skinShade: "#D6A884",
  hair: "#b8823e",
  ponytail: "#b8823e",
  beard: null,
  cap: "#3F6B55",
  capShade: "#2D5141",
  jacket: "#C9902E",
  jacketShade: "#A27222",
  pants: "#3a3f47",
  pantsShade: "#2a2e34",
  boot: "#6B4630",
  sole: "#2A2421",
  pack: "#3E4F5C",
  packShade: "#2C3943",
  glove: "#2f343a",
};

const toScreen = (p: HikerProps, q: readonly number[]): [number, number] => {
  const s = p.scale ?? 1;
  return [p.x + q[0] * s, p.y + (q[1] - 182) * s];
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.55) 42%, rgba(12,22,28,0.55) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Phone held up in the hand (screen coords).
const Phone: React.FC<{ x: number; y: number; s: number; flash?: number }> = ({ x, y, s, flash = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(-8)`}>
    <rect x={-16} y={-30} width={32} height={56} rx={6} fill="#1d2126" />
    <rect x={-12} y={-25} width={24} height={44} rx={3} fill="#7fa8c8" />
    {flash > 0 && <rect x={-12} y={-25} width={24} height={44} rx={3} fill="#ffffff" opacity={flash} />}
  </g>
);

// Close-up lower leg, boot cut-away hint: speckled grey wool sock above the boot. cold = blue chill at the toes,
// warm = soft warm glow, wiggle = small toe-box flex.
const Leg: React.FC<{ cold?: number; warm?: number; wiggle?: number; t: number; sock?: boolean }> = ({ cold = 0, warm = 0, wiggle = 0, t, sock = true }) => {
  const flex = Math.sin(t * 14) * 10 * wiggle;
  return (
    <g>
      <rect x={380} y={-200} width={300} height={1110} rx={40} fill={CLAIRE.pants} />
      <rect x={370} y={880} width={320} height={70} rx={20} fill={CLAIRE.pantsShade} />
      {sock ? (
        <g>
          <rect x={404} y={940} width={252} height={300} fill={WOOL} />
          <rect x={400} y={940} width={260} height={40} rx={10} fill={WOOL2} />
          {Array.from({ length: 6 }, (_, i) => (
            <line key={i} x1={430 + i * 40} y1={990} x2={430 + i * 40} y2={1180} stroke={WOOL2} strokeWidth={5} opacity={0.45} />
          ))}
          {Array.from({ length: 40 }, (_, i) => (
            <circle key={`d${i}`} cx={412 + ((i * 53) % 236)} cy={990 + ((i * 71) % 190)} r={3 + (i % 2)} fill={i % 3 ? "#5d5b57" : "#e4e2dc"} opacity={0.8} />
          ))}
        </g>
      ) : (
        <rect x={404} y={940} width={252} height={300} fill="#dcd9d2" />
      )}
      {/* waterproof hiking boot */}
      <g transform={`translate(0,0)`}>
        <path d={`M360,1180 L700,1180 L720,1480 Q900,${1500 - flex} 990,${1570 - flex} Q1040,1620 1030,1700 L300,1700 Q280,1580 330,1470 Z`} fill={CLAIRE.boot} />
        <path d="M360,1180 L700,1180 L700,1230 L360,1230 Z" fill="#8a5f42" />
        {[1290, 1360, 1430].map((yy) => (
          <path key={yy} d={`M420,${yy} l200,-14`} stroke="#d9c49a" strokeWidth={10} strokeLinecap="round" />
        ))}
        <path d="M300,1640 L1035,1640 L1032,1700 L300,1700 Z" fill="#4a3222" />
        <rect x={290} y={1690} width={760} height={44} rx={14} fill={CLAIRE.sole} />
      </g>
      {cold > 0 && (
        <g opacity={cold}>
          <circle cx={880} cy={1600} r={120 * (1 + 0.12 * Math.sin(t * 7))} fill="#7fc4ff" opacity={0.32} />
          <circle cx={880} cy={1600} r={60 * (1 + 0.12 * Math.sin(t * 7))} fill="#bfe4ff" opacity={0.6} />
        </g>
      )}
      {warm > 0 && (
        <g opacity={warm}>
          <circle cx={820} cy={1580} r={170 * (1 + 0.05 * Math.sin(t * 4))} fill="#ffb15e" opacity={0.22} />
          <circle cx={820} cy={1580} r={80} fill="#ffd9a0" opacity={0.28} />
        </g>
      )}
      {wiggle > 0 && (
        <g opacity={wiggle} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" fill="none">
          <path d={`M900,${1420 + flex} q30,-20 60,0`} />
          <path d={`M960,${1470 - flex} q30,-20 60,0`} />
        </g>
      )}
    </g>
  );
};

// ============ S1 HOOK MEDIUM: Claire at the snowy overlook, phone up, standing still (0 - 4.12) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + t * 8, y: hh.y, zoom: mix(1.04, 1.1, t / 4.12), rot: hh.rot };
  const g = 1500;
  const p: HikerProps = { x: 560, y: g + 40, scale: 2.3, walk: 0, lean: 0.0, poles: false, handOverride: [70, -70], breathe: Math.sin(t * 2.4) * 1.5 };
  const hand = toScreen(p, hikerGeometry(p).arms[1].hand);
  const flash = Math.max(0, 1 - ((t * 1.3) % 1) * 6);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={VIEW} uid="a" treeY={g - 200} t={t} snow={1} woods={false} />
      <Rays x={VIEW.sun[0]} y={VIEW.sun[1]} strength={0.24} col="255,246,225" />
      <Plane cam={cam} depth={1}>
        <Summit y={g} />
        <Svg>
          <rect x={-400} y={g + 10} width={1880} height={1000} fill={SNOW} />
          <ellipse cx={560} cy={g + 40} rx={200} ry={24} fill={SNOW2} />
        </Svg>
        <Subject rimX={-5} col="rgba(255,240,215,0.85)">
          <Person {...p} outfit={CLAIRE} expression={t > 2.4 ? "neutral" : "happy"} />
          <Svg>
            <Phone x={hand[0]} y={hand[1] - 30} s={2.3} flash={flash} />
          </Svg>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="left" />
      </Plane>
      <Particles seed={2581} n={16} col="#ffffff" bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={600} warm="255,240,220" cool="40,60,90" />
      <Title text={"Long photo stop.\nNumb toes."} t={t} t0={0} top={110} size={124} />
      <Chip text="20 minutes, standing still" t={t} t0={2.2} x={60} y={470} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: boots planted in the snow, the cold creeps into the toes (4.12 - 7.6) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y - 40, zoom: mix(1.0, 1.07, lt / 3.48), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={CHILL} uid="b" treeY={1250} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={1430} snow={1} />
        <Svg>
          <rect x={-300} y={1440} width={1700} height={900} fill={SNOW} />
        </Svg>
        <Subject rimX={5} col="rgba(230,240,255,0.8)">
          <Svg>
            <g transform="translate(-40,-260)"><Leg t={t} cold={at(t, [5.6, 6.3], [0, 1])} sock={false} /></g>
          </Svg>
        </Subject>
        <Svg>
          <ellipse cx={480} cy={1470} rx={560} ry={40} fill="#ffffff" opacity={0.85} />
        </Svg>
      </Plane>
      <Particles seed={2582} n={18} col="#ffffff" fall={8} />
      <LowScrim />
      <Grade sunX={820} sunY={560} warm="235,240,245" cool="40,60,110" vignette={0.6} />
      <Chip text="Hardly moved" t={t} t0={4.3} x={60} y={200} icon="x" big />
      <Chip text="Toes went numb" t={t} t0={5.8} x={60} y={330} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 WIDE: the rule, one quick photo, then she keeps moving (7.6 - 10.1) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 24, y: hh.y, zoom: mix(1.0, 1.05, lt / 2.5), rot: hh.rot };
  const g = 1480;
  const go = at(t, [8.3, 8.8], [0, 1]);
  const p: HikerProps = { x: 380 + Math.max(0, lt - 0.7) * 150, y: g + 20, scale: 1.9, phase: t * 3, walk: 0.7 * go, lean: 0.05, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="c" treeY={g - 220} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Svg>
          <rect x={-400} y={g + 10} width={1880} height={1000} fill={SNOW} />
          <path d={`M-400,${g + 40} L1480,${g + 40} L1480,${g + 140} L-400,${g + 140} Z`} fill="#efe2cf" />
        </Svg>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={CLAIRE} expression="happy" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="right" />
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.32} col="255,226,180" />
      <Particles seed={2583} n={14} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" />
      <Chip text="The rule" t={t} t0={7.7} x={60} y={170} icon="none" big />
      <Chip text="Keep stops short" t={t} t0={9.0} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: warm wool sock, toes wiggling, warmth back (10.1 - 12.82) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y - 40, zoom: mix(1.08, 1.02, lt / 2.72), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={1250} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={1430} snow={1} />
        <Svg>
          <rect x={-300} y={1440} width={1700} height={900} fill={SNOW} />
        </Svg>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Svg>
            <g transform="translate(-40,-260)"><Leg t={t} wiggle={at(t, [10.2, 10.5, 11.2, 11.5], [0, 1, 1, 0])} warm={at(t, [11.4, 12.0], [0, 1])} /></g>
          </Svg>
        </Subject>
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1] - 100} strength={0.36} col="255,236,200" />
      <Particles seed={2584} n={14} col="#fff3d6" fall={5} />
      <LowScrim />
      <Grade sunX={760} sunY={560} warm="255,226,180" vignette={0.5} />
      <Chip text="Wiggle your toes" t={t} t0={10.2} x={60} y={200} icon="check" big />
      <Chip text="Warm wool socks" t={t} t0={11.4} x={60} y={330} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/merino-wool-hiking-socks-2026-cut.png"
      cutoutH={760}
      spec="80% MERINO · CUSHIONED CREW"
      name={
        <>
          Merino Wool
          <br />
          Socks
        </>
      }
      nameSize={104}
      price="$19.99"
      save="Save this for winter"
    />
  );
};

export const V258: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={4.2} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={4.12} to={7.68} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={4.12} />
    </Scene>
    <Scene from={7.6} to={10.18} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={7.6} />
    </Scene>
    <Scene from={10.1} to={12.92} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={10.1} />
    </Scene>
    <Scene from={12.82} to={17.2} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 4.12, 1600],
        [4.12, 7.6, 1600],
        [7.6, 10.1, 1600],
        [10.1, 12.82, 1600],
      ]}
    />
  </AbsoluteFill>
);
