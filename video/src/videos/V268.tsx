// V268: "Snow on 441. The gate closed." Short format (16.8 s, 40 words), cinematic C01 style, Great Smoky Mountains after a snowfall.
// Product: Great Smoky Mountains Trip Pack, $19.99 (live Shopify). End card: store cover photo (boxed, as earlier Smokies videos).
// Facts (NPS): Newfound Gap Road (US 441) closes when snow or ice hits the high elevations; the park posts road status.
// Advice (plain): in winter, check the park's road status before you leave and pick a low-elevation trail. Status screen is generic, no logos.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Car, Chip, EndCard, HEAD, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject, Trail } from "../fall";
import { SNOW, SNOW2, STORM, WGOLD, WinterBackdrop } from "../winter";
import { BootClose } from "../icy";
import vo from "../vo/v268.json";

const words = vo.words as unknown as Word[];

const AARON: Outfit = {
  ...GUIDE,
  skin: "#B97E5A",
  skinShade: "#9A6444",
  hair: "#1e1410",
  ponytail: null,
  beard: "#1e1410",
  cap: "#4F7A3A",
  capShade: "#3d602d",
  jacket: "#C2662E",
  jacketShade: "#9B4E20",
  pants: "#454a52",
  pantsShade: "#33373d",
  boot: "#5a3e2a",
  sole: "#2a2421",
  pack: "#2F5D7C",
  packShade: "#244a63",
  glove: "#2a2a2a",
};

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.5) 42%, rgba(12,22,28,0.5) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Snowy mountain road (side view) with an optional closed gate at gx.
const MountainRoad: React.FC<{ y: number; gx?: number; gate?: number; sign?: number }> = ({ y, gx = 760, gate = 0, sign = 1 }) => (
  <Svg>
    <rect x={-400} y={y - 40} width={1880} height={1400} fill={SNOW} />
    <rect x={-400} y={y - 10} width={1880} height={90} fill="#6a6f74" />
    <rect x={-400} y={y - 10} width={1880} height={90} fill="#dfe7ec" opacity={0.35} />
    <path d={`M-400,${y + 35} L1480,${y + 35}`} stroke="#e2b93b" strokeWidth={6} strokeDasharray="60 50" opacity={0.6} />
    <path d={`M-400,${y - 12} L1480,${y - 12}`} stroke={SNOW2} strokeWidth={18} />
    {gate > 0 && (
      <g transform={`translate(${gx},${y + 60})`}>
        <rect x={-10} y={-210} width={22} height={230} fill="#5d6166" />
        <rect x={-10} y={-200} width={mix(20, 520, gate)} height={22} rx={6} fill="#e2b93b" transform={`rotate(${mix(-80, 0, gate)},0,-190)`} />
        <rect x={-14} y={-200} width={30} height={30} fill="#3a3e42" />
        <g opacity={sign}>
          <rect x={60} y={-430} width={16} height={240} fill="#5d6166" />
          <rect x={-150} y={-560} width={430} height={150} rx={10} fill="#c23a32" />
          <rect x={-140} y={-550} width={410} height={130} rx={8} fill="none" stroke="#ffffff" strokeWidth={4} />
          <text x={65} y={-494} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={58} fill="#fff" letterSpacing={3}>
            ROAD CLOSED
          </text>
          <text x={65} y={-442} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={36} fill="#fff" letterSpacing={3}>
            ICE AHEAD
          </text>
        </g>
      </g>
    )}
  </Svg>
);

// Phone held in a gloved hand showing a generic road status list (screen units, centre).
const StatusPhone: React.FC<{ x: number; y: number; s?: number; t: number; t0: number }> = ({ x, y, s = 1, t, t0 }) => {
  const rows: [string, string, boolean][] = [
    ["Newfound Gap Rd", "CLOSED", false],
    ["Low trails", "OPEN", true],
  ];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-190} y={-380} width={380} height={760} rx={50} fill="#1d2126" />
      <rect x={-170} y={-350} width={340} height={700} rx={30} fill="#f4f6f7" />
      <rect x={-170} y={-350} width={340} height={120} rx={30} fill="#2C3B2E" />
      <rect x={-170} y={-260} width={340} height={30} fill="#2C3B2E" />
      <text x={0} y={-262} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={44} fill="#fff" letterSpacing={2}>
        ROAD STATUS
      </text>
      {rows.map(([name, st, ok], i) => {
        const k = at(t, [t0 + i * 0.5, t0 + i * 0.5 + 0.3], [0, 1], outExpo);
        return (
          <g key={i} opacity={k} transform={`translate(0,${(1 - k) * 20})`}>
            <rect x={-150} y={-190 + i * 150} width={300} height={124} rx={16} fill="#ffffff" stroke="#dde3e6" strokeWidth={3} />
            <text x={-130} y={-140 + i * 150} fontFamily="Inter" fontWeight={600} fontSize={28} fill="#2a2e34">
              {name}
            </text>
            <rect x={-130} y={-118 + i * 150} width={130} height={40} rx={20} fill={ok ? "#3f8a4a" : "#c23a32"} />
            <text x={-65} y={-89 + i * 150} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={30} fill="#fff" letterSpacing={2}>
              {st}
            </text>
          </g>
        );
      })}
      <rect x={-50} y={318} width={100} height={8} rx={4} fill="rgba(0,0,0,0.3)" />
    </g>
  );
};

// ============ S1 HOOK WIDE: Aaron's car climbs the snowy mountain road (0 - 3.03) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + t * 24, y: hh.y, zoom: mix(1.03, 1.09, t / 3.03), rot: hh.rot };
  const g = 1420;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="a" treeY={g - 140} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <MountainRoad y={g} />
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <Car x={260 + t * 150} y={g + 40} s={2.2} body="#2F5D7C" shade="#244a63" lights />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24323a" side="right" />
      </Plane>
      <Particles seed={2681} n={20} col="#ffffff" fall={12} bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="236,236,232" cool="30,45,80" vignette={0.5} />
      <Title text={"Snow on 441.\nThe gate\nclosed."} t={t} t0={0} top={110} size={124} />
      <Chip text="Smokies, after a snowfall" t={t} t0={1.6} x={60} y={640} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S2 MEDIUM: the closed gate, Aaron out of the car (3.03 - 6.17) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.03], outExpo) + lt * 0.01, rot: hh.rot };
  const g = 1420;
  const gate = at(t, [3.2, 3.9], [0, 1], outExpo);
  const p: HikerProps = { x: 330, y: g + 60, scale: 2.4, walk: 0, lean: 0.02, poles: false, breathe: Math.sin(t * 2.6) * 1.5 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="b" treeY={g - 140} blur={4} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <MountainRoad y={g} gx={720} gate={gate} sign={gate} />
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <Car x={-40} y={g + 40} s={2.2} body="#2F5D7C" shade="#244a63" />
          <Person {...p} outfit={AARON} expression="tired" />
        </Subject>
      </Plane>
      <Particles seed={2682} n={18} col="#ffffff" fall={10} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="236,236,232" cool="30,45,80" vignette={0.55} />
      <Chip text="Newfound Gap Road" t={t} t0={3.3} x={60} y={170} icon="none" big />
      <Chip text="Closed for ice" t={t} t0={4.6} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the rule, road status on the phone before leaving (6.17 - 8.6) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3, 0.25);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.07, lt / 2.43), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="c" treeY={1250} blur={16} t={t} snow={0.8} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Svg>
            <path d="M-200,1700 L420,1360 L520,1500 L-200,1960 Z" fill={AARON.jacket} />
            <path d="M-200,1700 L420,1360 L440,1400 L-200,1760 Z" fill={AARON.jacketShade} />
            <StatusPhone x={600} y={1020} s={1.15} t={t} t0={6.9} />
            <ellipse cx={470} cy={1340} rx={95} ry={80} fill={AARON.glove as string} />
            
          </Svg>
        </Subject>
      </Plane>
      <Rays x={760} y={600} strength={0.26} col="255,236,200" />
      <Particles seed={2683} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={520} warm="255,226,180" vignette={0.55} />
      <Chip text="The rule" t={t} t0={6.25} x={60} y={170} icon="none" big />
      <Chip text="Check road status first" t={t} t0={7.0} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: boots on a wet, snow-free low trail (8.6 - 10.3) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x - lt * 20, y: hh.y - 40, zoom: mix(1.0, 1.06, lt / 1.7), rot: hh.rot };
  const st = at(t, [8.7, 9.4], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={1150} blur={12} t={t} snow={0} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1330} width={1480} height={900} fill="#7a6648" />
          <path d="M-200,1330 L1280,1330 L1280,1380 L-200,1380 Z" fill="#8d7656" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <ellipse key={i} cx={-100 + i * 220} cy={1420 + (i % 3) * 120} rx={70} ry={18} fill="#b0472e" opacity={0.7} />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse key={`s${i}`} cx={60 + i * 260} cy={1560 + (i % 2) * 140} rx={46} ry={26} fill="#8a8f8c" />
          ))}
        </Svg>
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <Svg>
            <g transform={`translate(${mix(-60, 40, st)},0)`}>
              <BootClose toe={0} heel={mix(-30, 0, st)} pants={AARON.pants} pantsShade={AARON.pantsShade} boot={AARON.boot} sole={AARON.sole} y={-10} glove={null} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Rays x={760} y={640} strength={0.3} col="255,226,180" />
      <Particles seed={2684} n={12} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.55} />
      <Chip text="Low-elevation trail" t={t} t0={9.0} x={60} y={170} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 MEDIUM: Aaron hikes the low forest trail, gold light (10.3 - 12.25) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 18, y: hh.y, zoom: mix(1.0, 1.06, lt / 1.95), rot: hh.rot };
  const g = 1480;
  const p: HikerProps = { x: 400 + lt * 90, y: g + 30, scale: 2.4, phase: t * 3, walk: 0.7, lean: 0.05, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="e" treeY={g - 120} t={t} snow={0} />
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.32} col="255,226,180" />
      <Plane cam={cam} depth={1}>
        <Trail y={g} grass="#7d7a52" dirt="#8a6f52" />
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={AARON} expression="happy" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="left" />
      </Plane>
      <Particles seed={2685} n={14} col="#fff3d6" bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" />
      <Readout label="IN WINTER, PICK A" value="LOW TRAIL" ok={true} t={t} t0={10.4} x={60} y={170} />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/great-smoky-mountains-trip-pack.jpg"
      photoH={720}
      spec="PLANNING GUIDE + 10 GPX DAY HIKES"
      name={
        <>
          Great Smoky
          <br />
          Mountains
          <br />
          Trip Pack
        </>
      }
      nameSize={82}
      price="$19.99"
      save="Save this before your Smokies trip"
    />
  );
};

export const V268: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.11} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.03} to={6.25} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.03} />
    </Scene>
    <Scene from={6.17} to={8.68} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={6.17} />
    </Scene>
    <Scene from={8.6} to={10.38} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={8.6} />
    </Scene>
    <Scene from={10.3} to={12.35} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={10.3} />
    </Scene>
    <Scene from={12.1} to={16.8} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.03, 1600],
        [3.03, 6.17, 1600],
        [6.17, 12.1, 1600],
      ]}
    />
  </AbsoluteFill>
);
