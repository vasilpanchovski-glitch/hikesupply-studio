// V259: "Five miles on snowshoes. Big mistake." Short format (16.2 s, 43 words), cinematic C01 style, first snowshoe day.
// Product: Winter Hiking Guide & Cold-Weather Checklist, $7.99 (live Shopify). End card: the real store cover, cut out.
// Advice (conservative rule of thumb): snowshoeing takes much more effort than summer hiking, so plan about half your usual
// summer distance. Sweat is shown only as "soaked". No other numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { WinterBackdrop, FrostTrail, SNOW, SNOW2 } from "../winter";
import { BootClose } from "../icy";
import vo from "../vo/v259.json";

const words = vo.words as unknown as Word[];

// Crisp morning, then flat grey mid-day while she struggles, warm gold for the rule.
const MORN: Sky = { top: "#35648f", mid: "#a5bfd5", low: "#f1ece2", sun: [300, 700], sunR: 50, sunCol: "#fffaf0", glow: "#f8e4c4" };
const FLAT: Sky = { top: "#5b6d80", mid: "#a2b0bc", low: "#dfe3e5", sun: [820, 520], sunR: 34, sunCol: "#f4f4ee", glow: "#dde0e0" };
const GOLD: Sky = { top: "#4f6f93", mid: "#e8b98a", low: "#ffe0ae", sun: [760, 640], sunR: 60, sunCol: "#fff6dc", glow: "#ffc77a" };

const KIM: Outfit = {
  ...GUIDE,
  skin: "#E2B48E",
  skinShade: "#C4946E",
  hair: "#16110e",
  ponytail: "#16110e",
  beard: null,
  cap: "#2F7F86",
  capShade: "#246970",
  jacket: "#B23A48",
  jacketShade: "#8C2C38",
  pants: "#2f343c",
  pantsShade: "#22262c",
  boot: "#5a4030",
  sole: "#211b17",
  pack: "#3d5a73",
  packShade: "#2c4458",
  glove: "#2f343a",
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.6) 40%, rgba(12,22,28,0.6) 72%, rgba(12,22,28,0) 100%)" }} />
);

const Drift: React.FC<{ y: number; k?: number; seed?: number }> = ({ y, k = 1, seed = 1 }) => (
  <g>
    {Array.from({ length: 12 }, (_, i) => {
      const x = -160 + i * 120 + ((i * 37 * seed) % 50);
      return <ellipse key={i} cx={x} cy={y + ((i * 13) % 20) * k} rx={(110 + (i % 3) * 30) * k} ry={(44 + (i % 2) * 14) * k} fill={i % 3 === 0 ? SNOW2 : SNOW} />;
    })}
    <rect x={-200} y={y + 20 * k} width={1480} height={900} fill={SNOW} />
  </g>
);

const Snowshoes: React.FC<{ p: HikerProps; sink?: number }> = ({ p, sink = 0 }) => {
  const g = hikerGeometry(p);
  return (
    <g transform={hikerTransform(p)}>
      {g.legs.map((l, i) => (
        <g key={i} transform={`translate(0,${sink})`}>
          <ellipse cx={l.foot[0] + 6} cy={l.foot[1] + 4} rx={58} ry={13} fill="#2c3238" />
          <ellipse cx={l.foot[0] + 6} cy={l.foot[1] + 4} rx={50} ry={8} fill="#5f6b74" />
          <path d={`M${l.foot[0] - 40},${l.foot[1] + 4} L${l.foot[0] + 52},${l.foot[1] + 4}`} stroke="#c23a32" strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

// Wooden trail sign on a post. Text in the board.
const TrailSign: React.FC<{ x: number; y: number; s?: number; top: string; bottom: string }> = ({ x, y, s = 1, top, bottom }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-14} y={-300} width={28} height={300} fill="#5b3d26" />
    <rect x={-150} y={-330} width={300} height={130} rx={10} fill="#7a5233" stroke="#4e321e" strokeWidth={6} />
    <path d="M-150,-330 Q0,-350 150,-330 L150,-322 Q0,-342 -150,-322 Z" fill="#f3f6f8" />
    <text x={0} y={-278} textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight={800} fontSize={44} fill="#f3e6cf">{top}</text>
    <text x={0} y={-226} textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight={800} fontSize={44} fill="#f3e6cf">{bottom}</text>
  </g>
);

// Close-up snowshoe under the BootClose boot (boot sole spans about x 220-850, y 1300).
const ShoeClose: React.FC<{ strap: number }> = ({ strap }) => (
  <g>
    <ellipse cx={540} cy={1330} rx={520} ry={70} fill="#2c3238" />
    <ellipse cx={540} cy={1326} rx={490} ry={50} fill="#5f6b74" />
    <path d="M60,1326 L1020,1326" stroke="#c23a32" strokeWidth={10} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${300 + i * 170},${1300} L${300 + i * 170},${1300 - mix(0, 170 - i * 40, strap)}`} stroke="#1d2227" strokeWidth={26} strokeLinecap="round" />
    ))}
  </g>
);

// ============ S1 HOOK WIDE: Kim at the trailhead sign, snowshoes on, ready for her usual five miles (0 - 2.3) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 12, y: hh.y, zoom: mix(1.03, 1.08, t / 2.3), rot: hh.rot };
  const g = 1480;
  const p: HikerProps = { x: 640, y: g + 40, scale: 2.1, walk: 0, lean: 0.02, poles: true, breathe: Math.sin(t * 3) * 1.5 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={MORN} uid="a" treeY={g - 260} t={t} snow={1} />
      <Rays x={MORN.sun[0]} y={MORN.sun[1]} strength={0.26} col="255,246,225" />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Svg>
          <rect x={-400} y={g + 10} width={1880} height={1000} fill={SNOW} />
          <TrailSign x={280} y={g + 30} s={1.15} top="SUMMIT LOOP" bottom="5 MI" />
        </Svg>
        <Subject rimX={-5} col="rgba(255,240,215,0.85)">
          <Person {...p} outfit={KIM} expression="happy" />
          <Snowshoes p={p} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="right" />
      </Plane>
      <Particles seed={2591} n={16} col="#ffffff" bokeh />
      <LowScrim />
      <Grade sunX={300} sunY={700} warm="255,240,220" cool="40,60,90" />
      <Title text={"Five miles on\nsnowshoes.\nBig mistake."} t={t} t0={0} top={110} size={124} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: straps cinch over the boot, first snowshoe trip (2.3 - 4.45) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y - 40, zoom: mix(1.0, 1.07, lt / 2.15), rot: hh.rot };
  const strap = at(t, [2.5, 3.3], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={MORN} uid="b" treeY={1150} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <Drift y={1290} k={1.6} seed={2} />
        </Svg>
        <Subject rimX={5} col="rgba(255,240,215,0.85)">
          <Svg>
            <ShoeClose strap={0} />
            <BootClose toe={0} heel={0} pants={KIM.pants} pantsShade={KIM.pantsShade} boot={KIM.boot} sole={KIM.sole} y={-10} glove={null} />
            <g>
              {[0, 1, 2].map((i) => (
                <path
                  key={i}
                  d={`M${250 + i * 175},${1296} Q${330 + i * 175},${1200 - i * 30} ${420 + i * 175},${1296}`}
                  stroke="#1d2227"
                  strokeWidth={24}
                  fill="none"
                  strokeLinecap="round"
                  opacity={at(strap, [i * 0.25, i * 0.25 + 0.3], [0, 1])}
                />
              ))}
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Rays x={300} y={700} strength={0.3} col="255,246,225" />
      <Particles seed={2592} n={12} col="#ffffff" fall={8} bokeh />
      <LowScrim />
      <Grade sunX={300} sunY={700} warm="255,240,220" cool="40,60,100" vignette={0.55} />
      <Chip text="Her usual summer hike" t={t} t0={2.4} x={60} y={170} icon="none" big />
      <Chip text="First snowshoe trip" t={t} t0={3.5} x={60} y={300} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S3 MEDIUM: mile two, uphill, deep snow, she is spent (4.45 - 7.0) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.5);
  const cam: Cam = { x: hh.x + lt * 8, y: hh.y, zoom: mix(1.06, 1.1, lt / 2.55), rot: hh.rot + 0.004 };
  const g = 1500;
  const ph = t * 1.4;
  const p: HikerProps = { x: 560 + lt * 20, y: g + 40, scale: 2.4, phase: ph, walk: 0.45, lean: 0.24, poles: true, breathe: Math.sin(t * 5) * 3 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={FLAT} uid="c" treeY={g - 240} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <path d={`M-400,${g - 40} L1480,${g - 160} L1480,2600 L-400,2600 Z`} fill={SNOW} />
        </Svg>
        <Subject rimX={5} col="rgba(240,240,240,0.7)">
          <Person {...p} outfit={KIM} expression="tired" />
          <Snowshoes p={p} sink={10} />
        </Subject>
        <Svg>
          <Drift y={g - 20} k={0.8} seed={4} />
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={p.x - 200 - i * 120} cy={g - 6 + i * 10} rx={50} ry={12} fill="#a9bac7" />
          ))}
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2a3238" side="left" />
      </Plane>
      <Particles seed={2593} n={22} col="#ffffff" fall={14} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="235,235,230" cool="40,55,80" vignette={0.55} />
      <Readout label="DISTANCE" value="MILE 2 OF 5" ok={false} t={t} t0={4.6} x={60} y={170} pulseAt={4.9} />
      <Chip text="Soaked and exhausted" t={t} t0={5.5} x={60} y={430} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: her face, flushed and sweaty in the cold (7.0 - 9.1) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 2.1), rot: hh.rot };
  const s = 4.4;
  const p: HikerProps = { x: 470, y: 1700 + 182 * s - 80, scale: s, walk: 0, lean: 0.08, poles: false, handOverride: [40, 40], breathe: Math.sin(t * 5) * 3 };
  const [hx, hy] = hikerGeometry(p).head;
  const drop = (i: number) => (lt * 0.9 + i * 0.37) % 1;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={FLAT} uid="d" treeY={1250} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-6} col="rgba(240,240,240,0.7)">
          <Person {...p} outfit={KIM} expression="tired" />
          <g transform={hikerTransform(p)}>
            {[0, 1, 2].map((i) => (
              <ellipse key={i} cx={hx - 30 + i * 34} cy={hy - 30 + drop(i) * 50} rx={4} ry={6} fill="#dff2ff" opacity={0.9 * (1 - drop(i))} />
            ))}
            <ellipse cx={hx + 18} cy={hy + 10} rx={12} ry={6} fill="#e0705a" opacity={0.35} />
          </g>
        </Subject>
      </Plane>
      <Particles seed={2594} n={16} col="#ffffff" fall={16} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="235,235,230" cool="40,55,80" vignette={0.6} />
      <Chip text="Much more effort" t={t} t0={7.4} x={60} y={200} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S5 MEDIUM: the rule, half the distance, easy smiling steps in gold light (9.1 - 11.75) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 22, y: hh.y, zoom: mix(1.0, 1.06, lt / 2.65), rot: hh.rot };
  const g = 1460;
  const ph = t * 3;
  const p: HikerProps = { x: 420 + lt * 110, y: g, scale: 2.3, phase: ph, walk: 0.7, lean: 0.05, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={GOLD} uid="e" treeY={g - 200} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Svg>
          <rect x={-400} y={g + 10} width={1880} height={1000} fill={SNOW} />
          <path d={`M-400,${g + 40} L1480,${g + 40} L1480,${g + 150} L-400,${g + 150} Z`} fill="#efe2cf" />
        </Svg>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={KIM} expression="happy" />
          <Snowshoes p={p} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="right" />
      </Plane>
      <Rays x={GOLD.sun[0]} y={GOLD.sun[1]} strength={0.32} col="255,226,180" />
      <Particles seed={2595} n={14} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" />
      <Chip text="The rule" t={t} t0={9.2} x={60} y={170} icon="none" big />
      <Readout label="SNOWSHOE PLAN" value="ABOUT HALF" ok={true} t={t} t0={10.2} x={60} y={300} />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/winter-hiking-guide-cold-weather-checklist-cover-cut.png"
      cutoutH={800}
      spec="PRINTABLE GUIDE · COLD-WEATHER CHECKLIST"
      name={
        <>
          Winter Hiking
          <br />
          Guide
        </>
      }
      nameSize={100}
      price="$7.99"
      save="Save this for snowshoe season"
    />
  );
};

export const V259: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.38} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.3} to={4.53} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.3} />
    </Scene>
    <Scene from={4.45} to={7.08} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={4.45} />
    </Scene>
    <Scene from={7.0} to={9.18} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={7.0} />
    </Scene>
    <Scene from={9.1} to={11.85} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={9.1} />
    </Scene>
    <Scene from={11.75} to={16.2} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 4.45, 1600],
        [4.45, 9.1, 1600],
        [9.1, 11.75, 1600],
      ]}
    />
  </AbsoluteFill>
);
