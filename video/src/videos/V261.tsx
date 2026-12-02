// V261: "The road was closed. Perfect." Short format (16.9 s, 41 words), cinematic C01 style, Grand Teton in January.
// Product: Yellowstone & Grand Teton — Trip Planning Guide, $9.99 (live Shopify). End card: store cover photo (boxed, as V225).
// Facts (NPS): in winter part of the Teton Park Road closes to cars and is used by skiers, snowshoers and walkers.
// Advice (plain): closed park roads can be a winter route; check the park's winter page first. Gate sign is generic, no logos.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, HEAD, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { WinterBackdrop, SNOW, SNOW2 } from "../winter";
import { BootClose } from "../icy";
import vo from "../vo/v261.json";

const words = vo.words as unknown as Word[];

const COLD: Sky = { top: "#2f5e8c", mid: "#a3bfd6", low: "#eef1ee", sun: [820, 600], sunR: 44, sunCol: "#fffdf2", glow: "#eef0e6" };
const GOLD: Sky = { top: "#4f6f93", mid: "#e8b98a", low: "#ffe0ae", sun: [760, 640], sunR: 60, sunCol: "#fff6dc", glow: "#ffc77a" };

const DAN: Outfit = {
  ...GUIDE,
  skin: "#E8BE9A",
  skinShade: "#C99C78",
  hair: "#5a3a22",
  ponytail: null,
  beard: "#5a3a22",
  cap: "#3d4a3a",
  capShade: "#2e3a2c",
  jacket: "#C2552E",
  jacketShade: "#9c4324",
  pants: "#2f343c",
  pantsShade: "#22262c",
  boot: "#4a3a2c",
  sole: "#1d1814",
  pack: "#3d5a73",
  packShade: "#2c4458",
  glove: "#2f343a",
};
const SKIER: Outfit = { ...GUIDE, jacket: "#3E7D4F", jacketShade: "#2f6340", cap: "#B23A48", capShade: "#8C2C38", pack: "#555", packShade: "#444" };
const SHOER: Outfit = { ...GUIDE, skin: "#8D5A3B", skinShade: "#6f4630", hair: "#1a1310", ponytail: "#1a1310", beard: null, jacket: "#7A4E9C", jacketShade: "#5f3c7a", cap: "#e0e0e0", capShade: "#bdbdbd" };

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.55) 40%, rgba(12,22,28,0.55) 72%, rgba(12,22,28,0) 100%)" }} />
);

// Jagged Teton-like range rising straight from the valley floor, snow on top (screen coords).
const Tetons: React.FC<{ base: number; cam: Cam; blur?: number }> = ({ base, cam, blur = 2 }) => {
  const pts: [number, number][] = [
    [-300, 0], [-160, -240], [-60, -330], [40, -300], [140, -520], [220, -440], [300, -700], [360, -620], [420, -760], [480, -640], [560, -560], [650, -600], [740, -420], [860, -470], [980, -300], [1120, -340], [1300, -160], [1400, 0],
  ];
  const d = `M${pts.map(([x, y]) => `${x},${base + y}`).join(" L")} L1400,${base + 400} L-300,${base + 400} Z`;
  return (
    <Plane cam={cam} depth={0.12} blur={blur}>
      <Svg>
        <path d={d} fill="#8ea3b7" />
        <path d={`M300,${base - 700} L360,${base - 620} L420,${base - 760} L480,${base - 640} L560,${base - 560} L520,${base - 500} L470,${base - 560} L420,${base - 520} L380,${base - 580} L330,${base - 560} L270,${base - 620} Z`} fill="#ffffff" />
        <path d={`M140,${base - 520} L220,${base - 440} L180,${base - 400} L120,${base - 460} Z`} fill="#ffffff" />
        <path d={`M650,${base - 600} L740,${base - 420} L700,${base - 400} L640,${base - 520} L600,${base - 520} Z`} fill="#f3f6f8" />
        <path d={`M420,${base - 760} L440,${base} L560,${base} L480,${base - 640} Z`} fill="#7a8fa3" opacity={0.6} />
      </Svg>
    </Plane>
  );
};

// Snowy park road (screen coords) with a closed gate at gx. gate=0 hides the gate.
const RoadGate: React.FC<{ y: number; gx?: number; s?: number; gate?: number; packed?: number }> = ({ y, gx = 720, s = 1, gate = 1, packed = 0 }) => (
  <Svg>
    <rect x={-400} y={y - 30} width={1880} height={1400} fill={SNOW} />
    <path d={`M-400,${y + 300} L380,${y - 10} L700,${y - 10} L1480,${y + 300} Z`} fill={packed ? "#e3e9ed" : "#6a6f74"} />
    {packed > 0 && (
      <g opacity={packed}>
        {[-1, 1].map((k) => (
          <path key={k} d={`M${540 + k * 30},${y - 10} L${540 + k * 260},${y + 300}`} stroke="#c3d0d8" strokeWidth={10} />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <ellipse key={i} cx={470 - i * 18 + (i % 2) * 40} cy={y + 20 + i * 48} rx={16 + i * 4} ry={5 + i} fill="#c3d0d8" />
        ))}
      </g>
    )}
    <path d={`M-400,${y + 300} L380,${y - 10}`} stroke={SNOW2} strokeWidth={24} />
    <path d={`M1480,${y + 300} L700,${y - 10}`} stroke={SNOW2} strokeWidth={24} />
    {gate > 0 && (
      <g transform={`translate(${gx},${y + 140}) scale(${s})`}>
        <rect x={-270} y={-160} width={26} height={180} fill="#5d6166" />
        <rect x={244} y={-170} width={26} height={190} fill="#5d6166" />
        <rect x={-250} y={-150} width={500} height={22} rx={6} fill="#e2b93b" />
        <rect x={-250} y={-80} width={500} height={22} rx={6} fill="#e2b93b" />
        <path d="M-240,-62 L240,-140" stroke="#c99f2a" strokeWidth={16} />
        <path d="M-252,-150 Q-120,-170 0,-158 Q120,-170 252,-152" stroke={SNOW} strokeWidth={12} fill="none" strokeLinecap="round" />
        <rect x={-8} y={-290} width={16} height={140} fill="#5d6166" />
        <rect x={-200} y={-420} width={400} height={150} rx={10} fill="#c23a32" />
        <rect x={-190} y={-410} width={380} height={130} rx={8} fill="none" stroke="#ffffff" strokeWidth={4} />
        <text x={0} y={-355} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={58} fill="#fff" letterSpacing={3}>
          ROAD CLOSED
        </text>
        <text x={0} y={-302} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={36} fill="#fff" letterSpacing={3}>
          TO VEHICLES
        </text>
      </g>
    )}
  </Svg>
);

const Skis: React.FC<{ p: HikerProps }> = ({ p }) => {
  const g = hikerGeometry(p);
  return (
    <g transform={hikerTransform(p)}>
      {g.legs.map((l, i) => (
        <rect key={i} x={l.foot[0] - 90} y={l.foot[1] + 2} width={210} height={8} rx={4} fill={i ? "#2c6fb0" : "#245c93"} />
      ))}
    </g>
  );
};
const Snowshoes: React.FC<{ p: HikerProps }> = ({ p }) => {
  const g = hikerGeometry(p);
  return (
    <g transform={hikerTransform(p)}>
      {g.legs.map((l, i) => (
        <g key={i}>
          <ellipse cx={l.foot[0] + 6} cy={l.foot[1] + 4} rx={58} ry={13} fill="#2c3238" />
          <ellipse cx={l.foot[0] + 6} cy={l.foot[1] + 4} rx={50} ry={8} fill="#5f6b74" />
        </g>
      ))}
    </g>
  );
};

// ============ S1 HOOK WIDE: Dan at the closed gate, Tetons behind (0 - 2.5) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.03, 1.08, t / 2.5), rot: hh.rot };
  const g = 1440;
  const p: HikerProps = { x: 190, y: g + 260, scale: 2.0, walk: 0, lean: 0.02, poles: false, breathe: Math.sin(t * 3) * 1.5 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={COLD} uid="a" treeY={g - 120} t={t} snow={1} woods={false} />
      <Tetons base={g - 60} cam={cam} />
      <Rays x={COLD.sun[0]} y={COLD.sun[1]} strength={0.24} col="255,246,225" />
      <Plane cam={cam} depth={1}>
        <RoadGate y={g} gx={640} s={1.05} />
        <Subject rimX={-5} col="rgba(255,240,215,0.85)">
          <Person {...p} outfit={DAN} expression="neutral" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="right" />
      </Plane>
      <Particles seed={2611} n={16} col="#ffffff" fall={8} bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={600} warm="250,240,222" cool="40,60,100" />
      <Title text={"The road\nwas closed.\nPerfect."} t={t} t0={0} top={110} size={124} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: Dan's face, January, closed to cars (2.5 - 4.95) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 2.45), rot: hh.rot };
  const s = 4.4;
  const p: HikerProps = { x: 500, y: 1700 + 182 * s - 80, scale: s, walk: 0, lean: 0.04, poles: false, handOverride: [40, 40], breathe: Math.sin(t * 3) * 2 };
  const [hx, hy] = hikerGeometry(p).head;
  const k = (lt * 0.6) % 1;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={COLD} uid="b" treeY={1250} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-6} col="rgba(255,240,215,0.8)">
          <Person {...p} outfit={DAN} expression="tired" />
          <g transform={hikerTransform(p)}>
            <circle cx={hx + 50 + k * 60} cy={hy + 14 - k * 20} r={8 + k * 18} fill="#ffffff" opacity={0.4 * (1 - k)} />
          </g>
        </Subject>
      </Plane>
      <Particles seed={2612} n={14} col="#ffffff" fall={10} />
      <LowScrim />
      <Grade sunX={820} sunY={600} warm="245,240,228" cool="40,60,100" vignette={0.6} />
      <Chip text="Grand Teton, January" t={t} t0={2.6} x={60} y={170} icon="none" big />
      <Chip text="Closed to cars" t={t} t0={3.9} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 WIDE: skiers and snowshoers glide along the snowy road (4.95 - 7.9) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x - lt * 10, y: hh.y, zoom: mix(1.04, 1.1, lt / 2.95), rot: hh.rot };
  const g = 1380;
  const sk: HikerProps = { x: 180 + lt * 50, y: g + 110, scale: 1.4, phase: t * 2.2, walk: 0.5, lean: 0.12, poles: true };
  const sh: HikerProps = { x: 640 + lt * 40, y: g + 320, scale: 1.9, phase: t * 3, walk: 0.6, lean: 0.06, poles: true };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={COLD} uid="c" treeY={g - 120} t={t} snow={1} woods={false} />
      <Tetons base={g - 60} cam={cam} />
      <Rays x={COLD.sun[0]} y={COLD.sun[1]} strength={0.26} col="255,246,225" />
      <Plane cam={cam} depth={1}>
        <RoadGate y={g} gate={0} packed={1} />
        <Subject rimX={5} col="rgba(255,240,215,0.8)">
          <Person {...sk} outfit={SKIER} expression="happy" />
          <Skis p={sk} />
          <Person {...sh} outfit={SHOER} expression="happy" />
          <Snowshoes p={sh} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="left" />
      </Plane>
      <Particles seed={2613} n={16} col="#ffffff" bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={600} warm="250,240,222" cool="40,60,100" />
      <Chip text="Skiers" t={t} t0={5.5} x={60} y={170} icon="check" big />
      <Chip text="Snowshoers" t={t} t0={6.2} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the rule, Dan straps on snowshoes (7.9 - 10.3) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y - 40, zoom: mix(1.0, 1.07, lt / 2.4), rot: hh.rot };
  const strap = at(t, [8.2, 9.2], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={GOLD} uid="d" treeY={1150} blur={12} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1330} width={1480} height={900} fill={SNOW} />
        </Svg>
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <Svg>
            <ellipse cx={540} cy={1330} rx={520} ry={70} fill="#2c3238" />
            <ellipse cx={540} cy={1326} rx={490} ry={50} fill="#5f6b74" />
            <path d="M60,1326 L1020,1326" stroke="#2f6e8e" strokeWidth={10} />
            <BootClose toe={0} heel={0} pants={DAN.pants} pantsShade={DAN.pantsShade} boot={DAN.boot} sole={DAN.sole} y={-10} glove={null} />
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
          </Svg>
        </Subject>
      </Plane>
      <Rays x={760} y={640} strength={0.3} col="255,226,180" />
      <Particles seed={2614} n={12} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.55} />
      <Chip text="The rule" t={t} t0={8.0} x={60} y={170} icon="none" big />
      <Readout label="CLOSED ROAD" value="WINTER TRAIL" ok={true} t={t} t0={9.2} x={60} y={300} />
    </AbsoluteFill>
  );
};

// ============ S5 MEDIUM: Dan snowshoes the closed road toward the peaks, gold light (10.3 - 12.4) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 18, y: hh.y, zoom: mix(1.0, 1.06, lt / 2.1), rot: hh.rot };
  const g = 1380;
  const p: HikerProps = { x: 380 + lt * 90, y: g + 260, scale: 2.3, phase: t * 3, walk: 0.7, lean: 0.05, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={GOLD} uid="e" treeY={g - 120} t={t} snow={1} woods={false} />
      <Tetons base={g - 60} cam={cam} />
      <Rays x={GOLD.sun[0]} y={GOLD.sun[1]} strength={0.32} col="255,226,180" />
      <Plane cam={cam} depth={1}>
        <RoadGate y={g} gate={0} packed={1} />
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={DAN} expression="happy" />
          <Snowshoes p={p} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="right" />
      </Plane>
      <Particles seed={2615} n={14} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" />
      <Chip text="Check the park's winter page" t={t} t0={10.5} x={60} y={170} icon="check" big />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/yellowstone-grand-teton-trip-planning-guide.jpg"
      photoH={800}
      spec="30 PAGES · PRINTABLE PDF"
      name={
        <>
          Yellowstone &amp;
          <br />
          Grand Teton Guide
        </>
      }
      nameSize={96}
      price="$9.99"
      save="Save this for your winter trip"
    />
  );
};

export const V261: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.58} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.5} to={5.03} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.5} />
    </Scene>
    <Scene from={4.95} to={7.98} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={4.95} />
    </Scene>
    <Scene from={7.9} to={10.38} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={7.9} />
    </Scene>
    <Scene from={10.3} to={12.5} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={10.3} />
    </Scene>
    <Scene from={12.4} to={16.9} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 4.95, 1600],
        [4.95, 7.9, 1600],
        [7.9, 12.4, 1600],
      ]}
    />
  </AbsoluteFill>
);
