// V279: "Coldest feet? At the rink." Short format (17.0 s, 43 words), cinematic C01 style, indoor hockey rink in winter.
// Product: Merino Wool Socks — Warm Winter Crew, 80% Merino, Cushioned, $19.99 (live Shopify). End card: the real store photo, cut out (as V258).
// Advice (simple, conservative): feet get coldest when you sit still; wear wool socks instead of cotton, keep laces loose enough
// for blood flow and wiggle your toes. No numbers, no medical promises. Leg close-up adapted from V258 (speckled real-look wool sock).
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, Grade, handheld, Particles, Plane, Svg } from "../cine";
import { Breath, Subject } from "../fall";
import vo from "../vo/v279.json";

const words = vo.words as unknown as Word[];

const WOOL = "#a7a59f";
const WOOL2 = "#6f6d69";

const DAN: Outfit = {
  ...GUIDE,
  skin: "#C68E64",
  skinShade: "#A8724C",
  hair: "#2a1d14",
  ponytail: null,
  beard: "#2a1d14",
  cap: "#B33A3A",
  capShade: "#8f2c2c",
  jacket: "#2B3F5C",
  jacketShade: "#1f2f45",
  pants: "#4a505a",
  pantsShade: "#363b43",
  boot: "#3b2c22",
  sole: "#1d1916",
  pack: "#2B3F5C",
  packShade: "#1f2f45",
  glove: "#2a2a2a",
};

const KID: Outfit = { ...GUIDE, jacket: "#C94F2E", jacketShade: "#a63f22", pants: "#1f2328", pantsShade: "#15181b", cap: "#f2f2f2", capShade: "#d0d0d0", beard: null, glove: "#1f2328" };
const KID2: Outfit = { ...KID, jacket: "#2F6FB0", jacketShade: "#245a91" };

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.55) 42%, rgba(12,22,28,0.55) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Indoor arena in depth planes: roof lights, far stands, the rink with boards and glass, small skaters on the ice.
const Arena: React.FC<{ cam: Cam; t: number; rinkY: number; blur?: number }> = ({ cam, t, rinkY, blur = 0 }) => (
  <>
    <Plane cam={cam} depth={0.05} blur={2 + blur * 0.6}>
      <div style={{ position: "absolute", inset: -400, background: "linear-gradient(180deg, #18212b 0%, #2b3a48 45%, #44576a 100%)" }} />
      <Svg>
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i}>
            <line x1={-300 + i * 260} y1={0} x2={-200 + i * 260} y2={520} stroke="#3b4a59" strokeWidth={10} />
            <circle cx={-160 + i * 260} cy={300} r={70} fill="#fff6e0" opacity={0.18} />
            <circle cx={-160 + i * 260} cy={300} r={22} fill="#fffaf0" />
          </g>
        ))}
      </Svg>
    </Plane>
    <Plane cam={cam} depth={0.2} blur={4 + blur}>
      <Svg>
        {Array.from({ length: 7 }, (_, r) => (
          <g key={r}>
            <rect x={-400} y={rinkY - 420 + r * 56} width={1880} height={40} fill={r % 2 ? "#516476" : "#5b6f82"} />
            {Array.from({ length: 22 }, (_, i) =>
              (i * 7 + r * 3) % 5 === 0 ? (
                <circle key={i} cx={-340 + i * 86 + (r % 2) * 40} cy={rinkY - 432 + r * 56} r={16} fill={["#c94f2e", "#e2b93b", "#2f6fb0", "#e9e6dc"][(i + r) % 4]} opacity={0.8} />
              ) : null
            )}
          </g>
        ))}
      </Svg>
    </Plane>
    <Plane cam={cam} depth={0.45} blur={1.6 + blur}>
      <Svg>
        <rect x={-400} y={rinkY - 40} width={1880} height={44} fill="#f4f4f0" />
        <rect x={-400} y={rinkY - 4} width={1880} height={16} fill="#e2b93b" />
        <rect x={-400} y={rinkY + 12} width={1880} height={300} fill="#e8f1f6" />
        <rect x={500} y={rinkY + 12} width={16} height={300} fill="#c23a32" opacity={0.75} />
        <rect x={100} y={rinkY + 12} width={20} height={300} fill="#2f6fb0" opacity={0.7} />
        <rect x={900} y={rinkY + 12} width={20} height={300} fill="#2f6fb0" opacity={0.7} />
        <ellipse cx={508} cy={rinkY + 160} rx={150} ry={46} fill="none" stroke="#2f6fb0" strokeWidth={6} opacity={0.6} />
      </Svg>
      <Person x={((t * 140) % 1700) - 300} y={rinkY + 220} scale={0.9} walk={0.8} phase={t * 5} lean={0.35} poles={false} outfit={KID} noPack />
      <Person x={1300 - ((t * 110 + 500) % 1700)} y={rinkY + 260} scale={0.95} walk={0.8} phase={t * 5 + 1} lean={0.35} poles={false} outfit={KID2} noPack flip />
      <Svg>
        <rect x={-400} y={rinkY + 300} width={1880} height={90} fill="#f4f4f0" />
        <rect x={-400} y={rinkY + 360} width={1880} height={30} fill="#e2b93b" />
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i}>
            <rect x={-380 + i * 220} y={rinkY - 200} width={210} height={500} fill="#dff0ff" opacity={0.08} />
            <rect x={-380 + i * 220} y={rinkY - 200} width={6} height={500} fill="#c9d6de" opacity={0.6} />
          </g>
        ))}
      </Svg>
    </Plane>
  </>
);

// Aluminium bleacher plank (screen coords).
const Plank: React.FC<{ y: number; h?: number; riser?: boolean }> = ({ y, h = 60, riser = false }) => (
  <g>
    {riser && <rect x={-400} y={y + h - 4} width={1880} height={900} fill="#262d35" />}
    {riser && <rect x={-400} y={y + h + 80} width={1880} height={50} fill="#9aa4ac" />}
    <rect x={-400} y={y} width={1880} height={h} fill="#b9c2c8" />
    <rect x={-400} y={y} width={1880} height={10} fill="#e2e8ec" />
    <rect x={-400} y={y + h - 8} width={1880} height={8} fill="#7d8790" />
  </g>
);

// Close-up lower leg and shoe. cotton = plain white sock, else speckled wool. loose = laces loosened (0..1).
const Leg: React.FC<{ cold?: number; warm?: number; wiggle?: number; t: number; sock?: boolean; loose?: number }> = ({ cold = 0, warm = 0, wiggle = 0, t, sock = true, loose = 0 }) => {
  const flex = Math.sin(t * 14) * 10 * wiggle;
  return (
    <g>
      <rect x={380} y={-200} width={300} height={1110} rx={40} fill={DAN.pants} />
      <rect x={370} y={880} width={320} height={70} rx={20} fill={DAN.pantsShade} />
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
        <g>
          <rect x={404} y={940} width={252} height={300} fill="#ecebe6" />
          <rect x={400} y={940} width={260} height={36} rx={10} fill="#dcdad3" />
        </g>
      )}
      <path d={`M360,1180 L700,1180 L720,1480 Q900,${1500 - flex} 990,${1570 - flex} Q1040,1620 1030,1700 L300,1700 Q280,1580 330,1470 Z`} fill={DAN.boot} />
      <path d="M360,1180 L700,1180 L700,1230 L360,1230 Z" fill="#54402f" />
      {[1290, 1360, 1430].map((yy) => (
        <path key={yy} d={`M420,${yy} q100,${-6 + loose * 34} 200,-14`} stroke="#d9c49a" strokeWidth={10} strokeLinecap="round" fill="none" />
      ))}
      {loose > 0 && (
        <g opacity={loose} stroke="#d9c49a" strokeWidth={9} fill="none" strokeLinecap="round">
          <path d={`M610,1260 q${60 + 40 * loose},-40 ${70 + 40 * loose},${30 + 40 * loose}`} />
          <path d={`M610,1260 q${90 + 30 * loose},${20 * loose} ${40 + 30 * loose},${90 + 60 * loose}`} />
        </g>
      )}
      <path d="M300,1640 L1035,1640 L1032,1700 L300,1700 Z" fill="#2b2019" />
      <rect x={290} y={1690} width={760} height={44} rx={14} fill={DAN.sole} />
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

// ============ S1 HOOK MEDIUM: Dan in the cold stands at the early game (0 - 3.66) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.04, 1.1, t / 3.66), rot: hh.rot };
  const p: HikerProps = { x: 420, y: 1830, scale: 2.4, walk: 0, lean: -0.02, poles: false, handOverride: [40, 20], breathe: Math.sin(t * 2.4) * 1.5 };
  return (
    <AbsoluteFill>
      <Arena cam={cam} t={t} rinkY={760} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <Plank y={1500} h={70} />
        </Svg>
        <Subject rimX={-5} col="rgba(255,244,222,0.7)">
          <Person {...p} outfit={DAN} expression="neutral" noPack />
          <Breath p={p} t={t} />
          <Svg>
            <Plank y={1390} h={90} riser />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2791} n={12} col="#ffffff" bokeh />
      <LowScrim />
      <Grade sunX={540} sunY={300} warm="244,242,236" cool="40,60,90" />
      <Title text={"Coldest feet?\nAt the rink."} t={t} t0={0} top={110} size={124} />
      <Chip text="Early hockey game" t={t} t0={1.8} x={60} y={480} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: thin cotton sock, shoe on the cold bench floor, the toes go numb (3.66 - 7.05) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y - 40, zoom: mix(1.0, 1.07, lt / 3.4), rot: hh.rot };
  return (
    <AbsoluteFill>
      <Arena cam={cam} t={t} rinkY={900} blur={10} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-300} y={1440} width={1700} height={900} fill="#2c3035" />
          <rect x={-300} y={1440} width={1700} height={14} fill="#4a5058" />
          {Array.from({ length: 12 }, (_, i) => (
            <circle key={i} cx={-200 + i * 130} cy={1600 + (i % 3) * 60} r={10} fill="#3a3f46" />
          ))}
        </Svg>
        <Subject rimX={5} col="rgba(230,240,255,0.8)">
          <Svg>
            <g transform="translate(-40,-260)">
              <Leg t={t} cold={at(t, [5.2, 5.9], [0, 1])} sock={false} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2792} n={12} col="#dfefff" bokeh />
      <LowScrim />
      <Grade sunX={540} sunY={300} warm="235,240,245" cool="40,60,110" vignette={0.6} />
      <Chip text="Thick cotton socks" t={t} t0={3.8} x={60} y={200} icon="x" big />
      <Chip text="Numb by the second period" t={t} t0={5.4} x={60} y={330} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 WIDE: the rule, a still crowd on cold benches (7.05 - 10.0) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x - lt * 20, y: hh.y, zoom: mix(1.0, 1.05, lt / 2.95), rot: hh.rot };
  const p: HikerProps = { x: 700, y: 1760, scale: 1.6, walk: 0, lean: 0, poles: false, handOverride: [30, 30], breathe: Math.sin(t * 2.4) * 1.2 };
  return (
    <AbsoluteFill>
      <Arena cam={cam} t={t} rinkY={900} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <Plank y={1660} h={60} />
        </Svg>
        <Subject rimX={5} col="rgba(255,244,222,0.7)">
          <Person {...p} outfit={DAN} expression="tired" noPack flip />
          <Breath p={p} t={t} />
          <Svg>
            <Plank y={1460} h={70} riser />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2793} n={14} col="#ffffff" bokeh />
      <LowScrim />
      <Grade sunX={540} sunY={300} warm="244,242,236" cool="40,60,100" />
      <Chip text="The rule" t={t} t0={7.2} x={60} y={170} icon="none" big />
      <Readout label="SITTING STILL" value="COLDEST FEET" ok={false} t={t} t0={7.9} x={60} y={300} />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: wool sock, laces loosened, toes wiggling, warmth back (10.0 - 12.78) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y - 40, zoom: mix(1.08, 1.02, lt / 2.78), rot: hh.rot };
  return (
    <AbsoluteFill>
      <Arena cam={cam} t={t} rinkY={900} blur={10} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-300} y={1440} width={1700} height={900} fill="#2c3035" />
          <rect x={-300} y={1440} width={1700} height={14} fill="#4a5058" />
        </Svg>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Svg>
            <g transform="translate(-40,-260)">
              <Leg t={t} loose={at(t, [10.8, 11.3], [0, 1])} wiggle={at(t, [11.6, 11.9, 12.4, 12.7], [0, 1, 1, 0])} warm={at(t, [11.9, 12.5], [0, 1])} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2794} n={14} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={540} sunY={300} warm="255,226,180" vignette={0.5} />
      <Chip text="Wool socks" t={t} t0={10.1} x={60} y={170} icon="check" big />
      <Chip text="Looser laces" t={t} t0={10.9} x={60} y={300} icon="check" big />
      <Chip text="Wiggle your toes" t={t} t0={11.7} x={60} y={430} icon="check" big />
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

export const V279: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.74} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.66} to={7.13} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.66} />
    </Scene>
    <Scene from={7.05} to={10.08} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={7.05} />
    </Scene>
    <Scene from={10.0} to={12.88} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={10.0} />
    </Scene>
    <Scene from={12.78} to={17.0} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.66, 1600],
        [3.66, 7.05, 1600],
        [7.05, 10.0, 1600],
        [10.0, 12.78, 1600],
      ]}
    />
  </AbsoluteFill>
);
