// V257: "Snow camp. The stakes wouldn't hold." Short format (16.0 s, 42 words), cinematic C01 style, winter camp in deep snow.
// Product: Aluminum Tent Stakes — 7 in (18 cm), Pack of 10 with Hooks, from $16.99 (live Shopify). End card: real store photo, cut out.
// Advice (standard snow-camping practice, "deadman" anchor): in soft snow a stake pushed straight down pulls out; bury it
// sideways in a trench, tie the guyline around its middle, pack snow down on top. No numbers, no claims.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry } from "../Hiker";
import { Person, JAKE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject } from "../fall";
import { Blizzard, DAWN, STORM, WGOLD, WinterBackdrop, SNOW, SNOW2 } from "../winter";
import vo from "../vo/v257.json";

const words = vo.words as unknown as Word[];

const OMAR: Outfit = {
  ...JAKE,
  skin: "#A8714F",
  skinShade: "#8A5A3C",
  hair: "#15110e",
  beard: "#15110e",
  cap: "#B83A55",
  capShade: "#8E2B42",
  jacket: "#2F6F8F",
  jacketShade: "#245873",
  pants: "#3a3e46",
  pantsShade: "#2a2d33",
  pack: "#6b5a3a",
  packShade: "#54462c",
  glove: "#2a2d31",
};
const LINE = "#e2603a";

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.55) 42%, rgba(12,22,28,0.55) 70%, rgba(12,22,28,0) 100%)" }} />
);

const Drift: React.FC<{ y: number; k?: number }> = ({ y, k = 1 }) => (
  <g>
    {Array.from({ length: 12 }, (_, i) => {
      const x = -160 + i * 120 + ((i * 37) % 50);
      return <ellipse key={i} cx={x} cy={y + ((i * 13) % 20) * k} rx={(110 + (i % 3) * 30) * k} ry={(44 + (i % 2) * 14) * k} fill={i % 3 === 0 ? SNOW2 : SNOW} />;
    })}
    <rect x={-200} y={y + 20 * k} width={1480} height={1200} fill={SNOW} />
  </g>
);

// Dome tent. flap = wall flutter, fold = right corner caving in, lines = guylines drawn.
const SnowTent: React.FC<{ x: number; y: number; s?: number; t: number; flap?: number; fold?: number; lines?: number }> = ({ x, y, s = 1, t, flap = 0, fold = 0, lines = 0 }) => {
  const f = Math.sin(t * 17) * 18 * flap + Math.sin(t * 29) * 8 * flap;
  const rx = 220 - fold * 70;
  const ry = -fold * 60;
  const right = `Q${200 + f},${-230 + f * 0.4} ${rx},${ry}`;
  const body = `M-220,0 Q-200,-230 0,-250 ${right} Z`;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={8} rx={240} ry={20} fill="rgba(60,80,100,0.3)" />
      {lines > 0 && (
        <g stroke={LINE} strokeWidth={3} opacity={lines}>
          <path d="M-150,-170 L-340,0" />
          <path d="M150,-170 L340,0" />
        </g>
      )}
      <path d={body} fill="#d9822b" />
      <path d={`M0,-250 ${right} L80,0 Q90,-150 0,-250 Z`} fill="#ad6420" />
      <path d="M-90,0 Q-80,-160 0,-180 Q80,-160 90,0 Z" fill="#3a2a1c" />
      <path d={`M-200,-60 Q0,-120 ${190 - fold * 60 + f * 0.6},${-60 - fold * 30}`} stroke="#7a4214" strokeWidth={5} fill="none" />
      <path d="M-210,-8 Q0,-30 210,-8 L215,4 Q0,-16 -215,4 Z" fill={SNOW} />
    </g>
  );
};

// Hook stake in local coords: top of the hook at (0,0), shaft down along +y, length L.
const Stake: React.FC<{ L?: number; w?: number }> = ({ L = 520, w = 18 }) => (
  <g>
    <path d={`M-58,22 Q-60,-14 -20,-14 L4,-14 Q20,-14 20,10 L20,${L - 30} L0,${L} L-12,${L - 30} L-12,10`} fill="none" stroke="#9aa3ab" strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
    <path d={`M-52,14 Q-52,-6 -20,-6 L2,-6 Q12,-6 12,12 L12,${L - 40}`} fill="none" stroke="#e8edf1" strokeWidth={w * 0.32} strokeLinecap="round" />
  </g>
);

// Gloved hand seen from above, fingers down (screen coords, centre x,y), sleeve going up-right.
const Glove: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M30,-60 L420,-460" stroke={OMAR.jacket} strokeWidth={170} strokeLinecap="round" />
    <path d="M60,-90 L130,-160" stroke={OMAR.jacketShade} strokeWidth={176} />
    <ellipse cx={0} cy={0} rx={110} ry={80} fill={OMAR.glove ?? "#2a2d31"} />
    <path d="M-80,40 Q-70,80 -30,80 L60,70 Q100,50 100,10" stroke="#1a1c1f" strokeWidth={8} fill="none" />
    <path d="M-100,-20 Q-150,-30 -150,20" stroke={OMAR.glove ?? "#2a2d31"} strokeWidth={50} strokeLinecap="round" fill="none" />
  </g>
);

// Cross-section of snow: surface at y=SURF, trench, stake lying sideways at (x0, ty).
const SURF = 1020;
const TY = 1260;
const SnowCut: React.FC<{ fill?: number }> = ({ fill = 0 }) => (
  <g>
    <rect x={-300} y={SURF} width={1700} height={1300} fill="#e9f0f5" />
    {Array.from({ length: 6 }, (_, i) => (
      <path key={i} d={`M-300,${SURF + 120 + i * 150} Q540,${SURF + 100 + i * 150} 1400,${SURF + 130 + i * 150}`} stroke="#d3dee7" strokeWidth={6} fill="none" />
    ))}
    {/* trench */}
    <path d={`M180,${SURF} L240,${TY + 50} L860,${TY + 50} L920,${SURF} Z`} fill="#bccdd9" />
    {/* packed snow refilling it */}
    {fill > 0 && <path d={`M${180 + 60 * (1 - fill)},${mix(TY + 50, SURF, fill)} L${240 - 60 * fill},${TY + 50} L${860 + 60 * fill},${TY + 50} L${920 - 60 * (1 - fill)},${mix(TY + 50, SURF, fill)} Z`} fill="#f4f8fb" />}
    <path d={`M-300,${SURF} Q540,${SURF - 20} 1400,${SURF}`} stroke="#ffffff" strokeWidth={14} fill="none" />
  </g>
);

// ============ S1 HOOK MEDIUM: Omar pushes a stake straight down into deep, soft snow beside his tent (0 - 2.27) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.04, 1.09, t / 2.27), rot: hh.rot };
  const g = 1520;
  const push = at(t, [0.6, 1.6], [0, 1]);
  const p: HikerProps = { x: 640, y: g + 40, scale: 2.3, walk: 0, lean: 0.32, poles: false, handOverride: [70, 60], breathe: Math.sin(t * 3) * 1.5 };
  const hq = hikerGeometry(p).arms[1].hand;
  const sx = p.x + hq[0] * 2.3 + 6;
  const sy = p.y + (hq[1] - 182) * 2.3 - 10 + push * 60;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={DAWN} uid="a" treeY={g - 260} t={t} snow={1} />
      <Rays x={DAWN.sun[0]} y={DAWN.sun[1]} strength={0.24} col="255,226,190" />
      <Plane cam={cam} depth={1}>
        <Svg>
          <Drift y={g - 120} k={1} />
          <SnowTent x={220} y={g - 40} s={1.2} t={t} lines={0.7} />
        </Svg>
        <Subject rimX={5} col="rgba(255,226,190,0.85)">
          <Svg>
            <g transform={`translate(${sx},${sy}) scale(0.62)`}>
              <Stake L={420} w={20} />
            </g>
          </Svg>
          <Person {...p} outfit={OMAR} expression="neutral" />
        </Subject>
        <Svg>
          <rect x={-400} y={g + 50} width={1880} height={900} fill={SNOW} />
          <ellipse cx={sx} cy={g + 52} rx={120} ry={16} fill={SNOW2} />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="right" />
      </Plane>
      <Particles seed={2571} n={16} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={300} sunY={760} warm="255,220,190" cool="40,60,90" />
      <Title text={"Snow camp.\nThe stakes\nwouldn't hold."} t={t} t0={0} top={110} size={124} />
    </AbsoluteFill>
  );
};

// ============ S2 WIDE: wind comes up, the tent flaps, a stake slides out of the snow (2.27 - 5.28) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.7);
  const shake = t > 4.0 && t < 4.4 ? Math.sin(t * 90) * 6 : 0;
  const cam: Cam = { x: hh.x + lt * 14 + shake, y: hh.y, zoom: at(lt, [0, 0.6], [1.08, 1.02], outExpo) + lt * 0.008, rot: hh.rot };
  const g = 1540;
  const fold = at(t, [4.1, 4.7], [0, 1], outExpo);
  const fly = at(t, [4.0, 5.0], [0, 1]);
  const stX = 760 + fly * 260;
  const stY = g - 30 - Math.sin(fly * Math.PI) * 260 + fly * 40;
  const p: HikerProps = { x: 240, y: g + 30, scale: 1.6, walk: 0, lean: -0.14, poles: false, handOverride: [80, -30], breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="b" treeY={g - 380} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <Drift y={g - 80} k={0.9} />
          <SnowTent x={560} y={g - 10} s={1.25} t={t} flap={1} fold={fold} lines={1 - fold * 0.6} />
          {fly < 1 && (
            <g transform={`translate(${stX},${stY}) rotate(${fly * 220}) scale(0.4)`}>
              <Stake L={420} w={22} />
            </g>
          )}
          {/* empty hole where the stake was */}
          <ellipse cx={780} cy={g + 6} rx={22} ry={8} fill="#9fb2c2" opacity={fly > 0 ? 1 : 0} />
        </Svg>
        <Subject rimX={5} col="rgba(230,240,250,0.8)">
          <Person {...p} outfit={OMAR} expression={t > 4.2 ? "tired" : "neutral"} />
        </Subject>
      </Plane>
      <Blizzard seed={2572} n={30} angle={-60} />
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2f3a3a" side="left" />
      </Plane>
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="235,240,245" cool="30,45,80" vignette={0.55} />
      <Chip text="Pushed straight down" t={t} t0={2.5} x={60} y={170} icon="x" big />
      <Chip text="Slid out in the wind" t={t} t0={4.1} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP cross-section: the rule, a trench, the stake laid in sideways (5.28 - 8.4) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 3.12), rot: hh.rot };
  const drop = at(t, [6.4, 7.0], [0, 1], outExpo);
  const sy = mix(SURF - 420, TY, drop);
  const gl = at(t, [6.2, 6.4, 7.0, 7.3], [0, 1, 1, 0]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="c" treeY={SURF - 40} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(255,226,170,0.85)">
          <Svg>
            <SnowCut />
            <g transform={`translate(${280},${sy}) rotate(-90)`}>
              <Stake L={540} w={26} />
            </g>
            {gl > 0 && (
              <g opacity={gl}>
                <Glove x={560} y={sy - 90} s={1} rot={0} />
              </g>
            )}
          </Svg>
        </Subject>
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1] - 200} strength={0.3} col="255,226,180" />
      <Particles seed={2573} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={440} warm="255,226,180" vignette={0.5} />
      <Chip text="The rule" t={t} t0={5.35} x={60} y={170} icon="none" big />
      <Chip text="Bury it sideways" t={t} t0={6.4} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP cross-section: guyline tied round the middle, snow packed on top, line pulls tight (8.4 - 11.54) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.06, 1.0, lt / 3.14), rot: hh.rot };
  const tie = at(t, [8.5, 9.1], [0, 1], outExpo);
  const fill = at(t, [10.2, 11.0], [0, 1]);
  const taut = at(t, [11.0, 11.4], [0, 1], outExpo);
  const mid: [number, number] = [550, TY];
  const top: [number, number] = [1180, 380];
  const sag = mix(160, 0, taut);
  const pat = at(t, [10.1, 10.3, 11.0, 11.2], [0, 1, 1, 0]);
  const bob = Math.abs(Math.sin(t * 9)) * 40;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={SURF - 40} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(255,226,170,0.85)">
          <Svg>
            <SnowCut fill={fill} />
            <g transform={`translate(${280},${TY}) rotate(-90)`} opacity={1 - fill * 0.55}>
              <Stake L={540} w={26} />
            </g>
            {/* guyline from the stake's middle up out of the snow to the tent */}
            <path
              d={`M${mid[0]},${mid[1]} Q${(mid[0] + top[0]) / 2 + sag},${(mid[1] + top[1]) / 2 + sag} ${top[0]},${top[1]}`}
              stroke={LINE}
              strokeWidth={10}
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${tie * 1600} 1600`}
            />
            <circle cx={mid[0]} cy={mid[1]} r={mix(0, 26, tie)} fill="none" stroke={LINE} strokeWidth={10} />
            {pat > 0 && (
              <g opacity={pat}>
                <Glove x={460} y={SURF - 70 - bob} s={1} />
              </g>
            )}
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2574} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={440} warm="255,226,180" vignette={0.5} />
      <Chip text="Line tied at the middle" t={t} t0={8.5} x={60} y={170} icon="check" big />
      <Chip text="Pack snow on top" t={t} t0={10.3} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/aluminum-tent-stakes-10-pack-cut.png"
      cutoutH={700}
      spec="7 IN (18 CM) · PACK OF 10 · HOOKS"
      name={
        <>
          Aluminum
          <br />
          Tent Stakes
        </>
      }
      nameSize={96}
      price="From $16.99"
      save="Save this before your winter camp"
    />
  );
};

export const V257: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.35} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.27} to={5.36} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.27} />
    </Scene>
    <Scene from={5.28} to={8.48} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.28} />
    </Scene>
    <Scene from={8.4} to={11.64} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={8.4} />
    </Scene>
    <Scene from={11.54} to={16.0} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.27, 1600],
        [2.27, 5.28, 1600],
        [5.28, 8.4, 1600],
        [8.4, 11.54, 1600],
      ]}
    />
  </AbsoluteFill>
);
