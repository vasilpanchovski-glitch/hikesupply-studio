// V265: "A sip of whiskey to warm up." Short format (17.0 s, 40 words), cinematic C01 style, cold winter summit with friends.
// Product: Hiking Safety Guide, $8.99 (live Shopify). End card: store cover photo (boxed, as V89).
// Advice (standard cold-weather safety, e.g. CDC/NWS winter guidance): alcohol feels warming but widens blood vessels in the skin,
// so the body loses heat faster. On cold hikes, carry a hot drink without alcohol. No numbers, no medical promises.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject } from "../fall";
import { STORM, Summit, WGOLD, WINTER, WinterBackdrop } from "../winter";
import { BreathCU, FaceCU } from "../cold";
import { Mug } from "../home";
import vo from "../vo/v265.json";

const words = vo.words as unknown as Word[];

const CRAIG: Outfit = {
  ...GUIDE,
  skin: "#E0AC88",
  skinShade: "#C28E6B",
  hair: "#7a4a28",
  ponytail: null,
  beard: "#7a4a28",
  cap: "#2C3B2E",
  capShade: "#1B2620",
  jacket: "#C2662E",
  jacketShade: "#9B4E20",
  pants: "#3a3f47",
  pantsShade: "#2a2e34",
  boot: "#5a3e2a",
  sole: "#2a2421",
  pack: "#2F5D7C",
  packShade: "#244a63",
  glove: null,
};
const ANA: Outfit = {
  ...GUIDE,
  skin: "#B97E5A",
  skinShade: "#9A6444",
  hair: "#1e1410",
  ponytail: "#1e1410",
  beard: null,
  cap: "#B83A55",
  capShade: "#8E2B42",
  jacket: "#2F7F86",
  jacketShade: "#256870",
  pants: "#454a52",
  pantsShade: "#33373d",
  boot: "#5a3e2a",
  sole: "#2a2421",
  pack: "#7a3a2e",
  packShade: "#5e2c23",
  glove: "#2a2a2a",
};
const BEN: Outfit = { ...CRAIG, skin: "#F0C4A4", skinShade: "#D2A584", hair: "#c9a060", beard: null, cap: "#e2b93b", capShade: "#c99f2a", jacket: "#4F7A3A", jacketShade: "#3d602d", pack: "#8a3b2e", packShade: "#6c2d23" };

const toScreen = (p: HikerProps, q: readonly number[]): [number, number] => {
  const s = p.scale ?? 1;
  return [p.x + q[0] * s, p.y + (q[1] - 182) * s];
};
const handOf = (p: HikerProps, i: number) => toScreen(p, hikerGeometry(p).arms[i].hand);

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.5) 42%, rgba(12,22,28,0.5) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Steel hip flask, centre (x,y).
const Flask: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-10} y={-62} width={20} height={14} rx={3} fill="#6f757b" />
    <path d="M-34,-48 Q0,-56 34,-48 L38,40 Q0,52 -38,40 Z" fill="#aeb6bd" />
    <path d="M-34,-48 Q-20,-52 -10,-50 L-14,44 Q-26,44 -38,40 Z" fill="#d8dee3" />
    <path d="M14,-46 L18,44" stroke="#8c949b" strokeWidth={6} />
  </g>
);

// Steel thermos pouring into a cup, steam rising (screen units, cup base centre x,y). A gloved hand holds the thermos.
const Pour: React.FC<{ x: number; y: number; t: number; k: number }> = ({ x, y, t, k }) => {
  const ang = mix(-10, -62, k);
  const r = (ang * Math.PI) / 180;
  const cx = x + 250;
  const cy = y - 330;
  const mx = cx + 340 * Math.sin(r);
  const my = cy - 340 * Math.cos(r);
  return (
    <g>
      <g transform={`translate(${cx},${cy}) rotate(${ang})`}>
        <rect x={-70} y={-300} width={140} height={360} rx={30} fill="#2f5d7c" />
        <rect x={-70} y={-300} width={44} height={360} rx={22} fill="#3d7398" />
        <rect x={-50} y={-340} width={100} height={48} rx={12} fill="#a9b1b8" />
        <rect x={-70} y={-120} width={140} height={26} fill="#244a63" />
        <path d="M60,-200 L700,-120 L700,40 L60,-60 Z" fill={ANA.jacket} />
        <ellipse cx={40} cy={-130} rx={70} ry={90} fill={ANA.glove as string} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={-90} y={-190 + i * 40} width={90} height={34} rx={17} fill={i % 2 ? "#1c1c1c" : (ANA.glove as string)} />
        ))}
      </g>
      {k > 0.7 && <path d={`M${mx},${my} Q${mx - 10},${my + 60} ${x + 4},${y - 180}`} stroke="#8a5a34" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.9} />}
      <Mug x={x} y={y} s={1.7} t={t} col="#B83A55" />
    </g>
  );
};

// ============ S1 HOOK WIDE: three friends on a cold summit, Craig holds out a flask (0 - 4.09) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.03, 1.09, t / 4.09), rot: hh.rot };
  const g = 1500;
  const c: HikerProps = { x: 330, y: g + 20, scale: 2.2, walk: 0, lean: 0.02, poles: false, handOverride: [70, -40], breathe: Math.sin(t * 2.4) * 1.5 };
  const a: HikerProps = { x: 640, y: g + 10, scale: 2.0, walk: 0, lean: 0.06, poles: false, breathe: Math.sin(t * 2.0 + 1) * 1.5 };
  const b: HikerProps = { x: 860, y: g + 30, scale: 2.1, walk: 0, lean: 0.06, poles: false, breathe: Math.sin(t * 2.2 + 2) * 1.5 };
  const h = handOf(c, 1);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="a" treeY={g - 80} t={t} woods={false} snow={0.7} />
      <Plane cam={cam} depth={1}>
        <Summit y={g} />
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <Person {...a} outfit={ANA} expression="neutral" flip />
          <Person {...b} outfit={BEN} expression="tired" flip />
          <Person {...c} outfit={CRAIG} expression="happy" />
          <Flask x={h[0] + 10} y={h[1] - 20} s={1.2} rot={10} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a4248" side="right" />
      </Plane>
      <Particles seed={2651} n={16} col="#ffffff" fall={10} bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="236,236,232" cool="30,45,80" vignette={0.5} />
      <Title text={"A sip of\nwhiskey to\nwarm up."} t={t} t0={0} top={110} size={128} />
      <Chip text="Cold summit" t={t} t0={1.8} x={60} y={640} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: the flask passes hand to hand (4.09 - 6.0) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.02], outExpo), rot: hh.rot };
  const pass = at(t, [4.2, 5.2], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="b" treeY={1300} blur={14} t={t} woods={false} snow={0.6} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <Svg>
            {/* Craig's arm from the left */}
            <g transform={`translate(${mix(-60, 120, pass)},0)`}>
              <path d="M-400,1180 L280,1000 L320,1140 L-400,1360 Z" fill={CRAIG.jacket} />
              <path d="M-400,1180 L280,1000 L290,1040 L-400,1230 Z" fill={CRAIG.jacketShade} />
              <ellipse cx={360} cy={1060} rx={80} ry={70} fill={CRAIG.skin} />
              <Flask x={400} y={960} s={3.2} rot={8} />
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={410} y={1000 + i * 30} width={70} height={26} rx={13} fill={i % 2 ? CRAIG.skinShade : CRAIG.skin} />
              ))}
            </g>
            {/* Ana's gloved hand reaching from the right */}
            <g transform={`translate(${mix(260, 0, pass)},0)`}>
              <path d="M1480,1260 L820,1080 L790,1210 L1480,1440 Z" fill={ANA.jacket} />
              <ellipse cx={760} cy={1120} rx={80} ry={66} fill={ANA.glove as string} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2652} n={14} col="#ffffff" fall={8} bokeh />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="236,236,232" cool="30,45,80" vignette={0.55} />
      <Chip text="It felt warm" t={t} t0={4.2} x={60} y={170} icon="none" big />
      <Chip text="It wasn't" t={t} t0={5.0} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: Ana shivers after the sip (6.0 - 8.72) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4, 0.25);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 2.72), rot: hh.rot };
  const sh = at(t, [6.2, 7.2], [0.2, 1]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="c" treeY={1300} blur={16} t={t} woods={false} snow={0.6} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={5} col="rgba(240,244,250,0.85)">
          <Svg>
            <FaceCU cx={500} cy={1000} s={3.2} o={ANA} t={t} hat={[ANA.cap, ANA.capShade]} eyes="tired" shiver={sh} />
            <BreathCU x={860} y={1170} t={t} s={1.4} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2653} n={18} col="#ffffff" fall={10} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="220,228,240" cool="30,45,80" vignette={0.6} />
      <Readout label="ALCOHOL MAKES YOU" value="LOSE HEAT FASTER" ok={false} t={t} t0={6.9} x={60} y={170} pulseAt={7.3} />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: the rule, hot drink from a thermos (8.72 - 10.6) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 1.88), rot: hh.rot };
  const k = at(t, [8.8, 9.5], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={1250} blur={14} t={t} woods={false} snow={0.6} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <path d="M-200,1360 Q540,1320 1280,1370 L1280,2200 L-200,2200 Z" fill="#7d8288" />
          <path d="M-200,1380 Q540,1340 1280,1390 L1280,1420 Q540,1370 -200,1410 Z" fill="#e9eef1" />
        </Svg>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Svg>
            <Pour x={360} y={1400} t={t} k={k} />
          </Svg>
        </Subject>
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1] - 200} strength={0.3} col="255,236,200" />
      <Particles seed={2654} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={500} warm="255,226,180" vignette={0.5} />
      <Chip text="The rule" t={t} t0={8.8} x={60} y={170} icon="none" big />
      <Chip text="Hot drink, no alcohol" t={t} t0={9.9} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 MEDIUM: the three warm up with hot cups, gold light (10.6 - 12.6) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x - lt * 12, y: hh.y, zoom: mix(1.02, 1.07, lt / 2.0), rot: hh.rot };
  const g = 1500;
  const c: HikerProps = { x: 300, y: g + 20, scale: 2.3, walk: 0, lean: 0.02, poles: false, handOverride: [60, 0], breathe: Math.sin(t * 2) * 1.5 };
  const a: HikerProps = { x: 620, y: g + 10, scale: 2.2, walk: 0, lean: 0.02, poles: false, handOverride: [60, 0], breathe: Math.sin(t * 2 + 1) * 1.5 };
  const b: HikerProps = { x: 880, y: g + 30, scale: 2.2, walk: 0, lean: 0.02, poles: false, handOverride: [60, 0], breathe: Math.sin(t * 2 + 2) * 1.5 };
  const hc = handOf(c, 1);
  const ha = handOf(a, 1);
  const hb = handOf(b, 1);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="e" treeY={g - 80} t={t} woods={false} snow={0.7} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.28} col="255,236,200" />
      <Plane cam={cam} depth={1}>
        <Summit y={g} />
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...c} outfit={CRAIG} expression="happy" />
          <Mug x={hc[0] + 14} y={hc[1] + 30} s={0.5} t={t} col="#2f5d7c" />
          <Person {...a} outfit={ANA} expression="happy" />
          <Mug x={ha[0] + 14} y={ha[1] + 30} s={0.5} t={t} col="#B83A55" />
          <Person {...b} outfit={BEN} expression="happy" />
          <Mug x={hb[0] + 14} y={hb[1] + 30} s={0.5} t={t} col="#e2b93b" />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#3a3226" side="left" />
      </Plane>
      <Particles seed={2655} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="255,232,196" vignette={0.5} />
      <Readout label="ON COLD HIKES, CARRY A" value="HOT DRINK" ok={true} t={t} t0={10.7} x={60} y={170} />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/hiking-safety-guide.jpg"
      photoH={800}
      spec="10 CHAPTERS · PRINT + PHONE PDF"
      name={
        <>
          Hiking
          <br />
          Safety Guide
        </>
      }
      price="$8.99"
      save="Save this for winter"
    />
  );
};

export const V265: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={4.17} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={4.09} to={6.08} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={4.09} />
    </Scene>
    <Scene from={6.0} to={8.8} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={6.0} />
    </Scene>
    <Scene from={8.72} to={10.68} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={8.72} />
    </Scene>
    <Scene from={10.6} to={12.7} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={10.6} />
    </Scene>
    <Scene from={12.5} to={17.0} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 4.09, 1600],
        [4.09, 8.72, 1600],
        [8.72, 12.5, 1600],
      ]}
    />
  </AbsoluteFill>
);
