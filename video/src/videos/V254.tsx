// V254: "One bottle. Two drinkers." Short format (15.2 s, 42 words), cinematic C01 style, winter woods climb with a dog.
// Product: Collapsible Dog Bowl — Silicone Travel Bowl with Carabiner, 350 ml, $12.99 (live Shopify). End card: real studio cover, cut out.
// Advice (plain, conservative): a dog drinking straight from your bottle spills most of it and slobbers the rest; give the dog
// its own bowl, clipped to the pack. No numbers, no medical claims. Bowl drawing from V253.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Bottle, Subject } from "../fall";
import { FrostTrail, STORM, Summit, WINTER, WGOLD, WinterBackdrop } from "../winter";
import { Dog, DogLook } from "../dog";
import vo from "../vo/v254.json";

const words = vo.words as unknown as Word[];

const MARK: Outfit = {
  ...GUIDE,
  skin: "#D9A47F",
  skinShade: "#B8845F",
  hair: "#5a3a24",
  ponytail: null,
  beard: "#5a3a24",
  cap: "#C2662E",
  capShade: "#9B4E20",
  jacket: "#3F5E8C",
  jacketShade: "#2f4769",
  pants: "#3d4148",
  pantsShade: "#2c2f34",
  pack: "#2F6B4F",
  packShade: "#22513b",
  glove: null,
};
const JUNO: DogLook = { coat: "#e9e2d4", shade: "#cfc5b2", belly: "#f6f1e6", ear: "#b9a98c", collar: "#C2662E", nose: "#1a1410" };
const BLUE = { c: "#1f6fd1", s: "#1857a8", d: "#134687" };

const toScreen = (p: HikerProps, q: readonly number[]): [number, number] => {
  const s = p.scale ?? 1;
  return [p.x + q[0] * s, p.y + (q[1] - 182) * s];
};
const handOf = (p: HikerProps, i: number) => toScreen(p, hikerGeometry(p).arms[i].hand);

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);


const SNOUT_DOWN: [number, number] = [108, -34];

// The real product, side view: blue collapsible silicone tiers, black rim, blue carabiner on the right.
// open 0..1: 0 = folded flat, 1 = popped open. water 0..1 shows water at the top.
const Bowl: React.FC<{ x: number; y: number; s?: number; open?: number; water?: number; t?: number }> = ({ x, y, s = 1, open = 1, water = 0, t = 0 }) => {
  const h = mix(26, 110, open);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={170} ry={16} fill="rgba(0,0,0,0.25)" />
      {/* tiers, narrower toward the base */}
      {[0, 1, 2].map((i) => {
        const y0 = -h + (i * h) / 3;
        const w0 = 150 - (2 - i) * 0 - i * 10;
        return <path key={i} d={`M${-w0},${y0} L${w0},${y0} L${w0 - 12},${y0 + h / 3} L${-w0 + 12},${y0 + h / 3} Z`} fill={i % 2 ? BLUE.s : BLUE.c} />;
      })}
      {/* black rim */}
      <ellipse cx={0} cy={-h} rx={160} ry={30} fill="#16181a" />
      <ellipse cx={0} cy={-h + 2} rx={144} ry={22} fill={BLUE.d} />
      {water > 0 && <ellipse cx={0} cy={-h + 4} rx={136 * water} ry={18 * water} fill="#a9dbe6" />}
      {water > 0 && <path d={`M-60,${-h + 2 + Math.sin(t * 6) * 2} Q0,${-h - 6 + Math.sin(t * 6) * 2} 60,${-h + 2 + Math.sin(t * 6) * 2}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.7 * water} />}
      {/* carabiner through the rim tab */}
      <rect x={150} y={-h - 18} width={36} height={22} rx={8} fill="#16181a" />
      <path d={`M180,${-h - 10} q50,-10 54,40 l-6,${mix(40, 90, open)} q-6,30 -36,20 l-14,${-mix(40, 90, open) + 10}`} stroke={BLUE.c} strokeWidth={14} fill="none" strokeLinecap="round" />
    </g>
  );
};


const toLocal = (p: HikerProps, X: number, Y: number): [number, number] => {
  const s = p.scale ?? 1;
  return [(X - p.x) / s, (Y - p.y) / s + 182];
};
const capDir = (rot: number): [number, number] => [Math.sin((rot * Math.PI) / 180), -Math.cos((rot * Math.PI) / 180)];
// Bottle placed so its cap sits at (cx, cy), tilted by rot. Returns the bottle and where its base is.
const bottleAt = (cx: number, cy: number, rot: number, s: number): [number, number] => {
  const d = capDir(rot);
  return [cx - d[0] * 216 * s, cy - d[1] * 216 * s];
};
// Slobber strings hanging from a point.
const Slobber: React.FC<{ x: number; y: number; k: number; t: number; s?: number }> = ({ x, y, k, t, s = 1 }) =>
  k > 0 ? (
    <g opacity={0.85 * k}>
      {[-10, 6, 18].map((o, i) => {
        const L = (40 + i * 22 + Math.sin(t * 3 + i) * 8) * s * k;
        return <path key={i} d={`M${x + o * s},${y} Q${x + o * s + 6 * s},${y + L * 0.6} ${x + o * s},${y + L}`} stroke="#e8f3f8" strokeWidth={5 * s} fill="none" strokeLinecap="round" />;
      })}
      <circle cx={x + 18 * s} cy={y + (84 + Math.sin(t * 3 + 2) * 8) * s * k} r={7 * s} fill="#e8f3f8" />
    </g>
  ) : null;

// ============ S1 HOOK MEDIUM: Mark tips his own water bottle into his dog's mouth (0 - 3.0) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 12, y: hh.y, zoom: mix(1.04, 1.1, t / 3.0), rot: hh.rot };
  const g = 1500;
  const ds = 1.35;
  const dx = 760;
  const dy = g + 26;
  const snout: [number, number] = [dx - 150 * ds, dy - 196 * ds];
  const rot = 112 + Math.sin(t * 2) * 3;
  const base = bottleAt(snout[0] + 6, snout[1] - 6, rot, 1.1);
  const p0: HikerProps = { x: 330, y: g + 20, scale: 2.3, walk: 0, lean: 0.1, poles: false, breathe: Math.sin(t * 3) * 1.5 };
  const p: HikerProps = { ...p0, handOverride: toLocal(p0, base[0] + 30, base[1] - 60) };
  const lap = Math.max(0, Math.sin(t * 9)) ** 2;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={g - 200} t={t} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.22} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Subject rimX={5} col="rgba(255,240,220,0.85)">
          <Dog x={dx} y={dy} s={ds} phase={0} walk={0} look={JUNO} mood="happy" headUp={1} tailWag={t * 9} flip />
          <Person {...p} outfit={MARK} expression="happy" />
          <Svg>
            <Bottle x={base[0]} y={base[1]} s={1.1} rot={rot} col="#3f8fb0" />
            {/* water dribbling off the dog's chin */}
            {[0, 1, 2].map((i) => {
              const q = (t * 1.6 + i * 0.33) % 1;
              return <circle key={i} cx={snout[0] + 30 + i * 8} cy={mix(snout[1] + 40, dy - 10, q)} r={7} fill="#cfe6f5" opacity={0.9 * (1 - q)} />;
            })}
            <ellipse cx={snout[0] + 14} cy={snout[1] + 28 + lap * 6} rx={9} ry={6 + lap * 8} fill="#d9667a" />
          </Svg>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2f3a3a" side="right" />
      </Plane>
      <Particles seed={2541} n={16} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="245,236,224" cool="30,45,80" vignette={0.5} />
      <Title text={"One bottle.\nTwo drinkers."} t={t} t0={0} top={110} size={120} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: half the water splashes off the dog's muzzle, slobber on the bottle mouth (3.0 - 5.05) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.7], [1.12, 1.03], outExpo) + lt * 0.008, rot: hh.rot };
  const ds = 3.0;
  const dx = 1000;
  const dy = 1780;
  const snout: [number, number] = [dx - 150 * ds, dy - 190 * ds];
  const pull = at(t, [4.25, 4.7], [0, 1], outExpo);
  const rot = mix(118, 160, pull);
  const cap: [number, number] = [snout[0] - 10 - pull * 120, snout[1] - 40 - pull * 180];
  const base = bottleAt(cap[0], cap[1], rot, 1.7);
  const pour = at(t, [3.0, 3.2, 4.1, 4.3], [0, 1, 1, 0]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="b" treeY={1260} blur={12} t={t} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={1560} snow={1} />
        <Subject rimX={6} col="rgba(255,240,220,0.8)">
          <Svg>
            {/* wet patch spreading in the snow under the dog's chin */}
            <ellipse cx={snout[0] + 60} cy={1640} rx={260 * at(t, [3.1, 4.6], [0.15, 1])} ry={40} fill="#9fb3c2" opacity={0.6} />
          </Svg>
          <Dog x={dx} y={dy} s={ds} phase={0} walk={0} look={JUNO} mood="happy" headUp={0.9} tailWag={t * 6} flip />
          <Svg>
            {/* his arm and the bottle from the top left */}
            <path d={`M-300,${base[1] - 300} L${base[0]},${base[1] - 40}`} stroke={MARK.jacketShade} strokeWidth={170} strokeLinecap="round" />
            <path d={`M-300,${base[1] - 310} L${base[0] - 10},${base[1] - 50}`} stroke={MARK.jacket} strokeWidth={145} strokeLinecap="round" />
            <Bottle x={base[0]} y={base[1]} s={1.7} rot={rot} col="#3f8fb0" />
            <ellipse cx={base[0] + 10} cy={base[1] - 40} rx={74} ry={62} fill={MARK.skin} />
            {/* water splashing off the muzzle and falling */}
            {pour > 0 &&
              Array.from({ length: 9 }, (_, i) => {
                const q = (t * 1.5 + i * 0.111) % 1;
                const sx = snout[0] + 20 + (i % 3) * 40 - 40;
                return <path key={i} d="M0,-16 Q11,3 0,13 Q-11,3 0,-16 Z" transform={`translate(${sx + (i % 2 ? 1 : -1) * q * 120},${mix(snout[1] + 20, 1640, q)}) scale(2)`} fill="#cfe6f5" opacity={0.9 * (1 - q * 0.5) * pour} />;
              })}
            {pour > 0 && <path d={`M${cap[0]},${cap[1]} Q${cap[0] + 30},${cap[1] + 40} ${snout[0] + 10},${snout[1] + 10}`} stroke="#cfe6f5" strokeWidth={22} fill="none" opacity={0.85 * pour} strokeLinecap="round" />}
            <Slobber x={cap[0]} y={cap[1]} k={pull} t={t} s={1.6} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2542} n={14} col="#ffffff" fall={6} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="235,236,236" cool="30,45,80" vignette={0.55} />
      <Chip text="Half spilled" t={t} t0={3.2} x={60} y={170} icon="x" big />
      <Chip text="Slobber on the bottle" t={t} t0={4.5} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 MEDIUM: near the top, Mark looks at his slobbery bottle and puts it away (5.05 - 7.1) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x - lt * 10, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.04], outExpo) + lt * 0.01, rot: hh.rot };
  const g = 1500;
  const p0: HikerProps = { x: 420, y: g + 20, scale: 2.4, walk: 0, lean: 0.02, poles: false, breathe: Math.sin(t * 2.5) * 2 };
  const rot = 25;
  const cap: [number, number] = [p0.x + 190, p0.y - 175 * 2.4];
  const base = bottleAt(cap[0], cap[1], rot, 1.0);
  const p: HikerProps = { ...p0, handOverride: toLocal(p0, base[0], base[1] + 20) };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="c" treeY={g + 200} t={t} woods={false} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.24} />
      <Plane cam={cam} depth={1}>
        <Summit y={g} />
        <Subject rimX={5} col="rgba(255,240,220,0.85)">
          <Dog x={800} y={g + 60} s={1.3} phase={0} walk={0} look={JUNO} mood="happy" headUp={0.5} tailWag={t * 10} flip />
          <Person {...p} outfit={MARK} expression="tired" />
          <Svg>
            <Bottle x={base[0]} y={base[1]} s={1.0} rot={rot} col="#3f8fb0" />
            <Slobber x={cap[0]} y={cap[1] + 4} k={1} t={t} s={1.0} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2543} n={12} col="#ffffff" fall={5} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="245,236,224" cool="30,45,80" vignette={0.5} />
      <Chip text="He won't drink it" t={t} t0={5.7} x={60} y={170} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 MEDIUM: the rule, the dog drinks from its own bowl, Mark from his bottle (7.1 - 9.0) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x - lt * 10, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.04], outExpo) + lt * 0.01, rot: hh.rot };
  const g = 1520;
  const p: HikerProps = { x: 300, y: g + 20, scale: 2.4, walk: 0, lean: 0.08, poles: false, handOverride: [56, 40], breathe: Math.sin(t * 2.5) * 1.5 };
  const ds = 1.6;
  const dx = 560;
  const dy = g + 30;
  const bx = dx + SNOUT_DOWN[0] * ds + 20;
  const by = g + 34;
  const lap = Math.max(0, Math.sin(t * 10)) ** 2;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={g - 200} t={t} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g} snow={1} />
        <Subject rimX={5} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={MARK} expression="happy" />
          <Svg>
            <Bottle x={handOf(p, 1)[0] + 10} y={handOf(p, 1)[1] + 10} s={1.1} rot={-20} col="#3f8fb0" />
            <Bowl x={bx} y={by} s={0.7} open={1} water={1} t={t} />
          </Svg>
          <Dog x={dx} y={dy} s={ds} phase={0} walk={0} look={JUNO} mood="happy" headUp={-3} tailWag={t * 10} />
          <Svg>
            <ellipse cx={dx + SNOUT_DOWN[0] * ds + 10} cy={dy + SNOUT_DOWN[1] * ds + 22 + lap * 8} rx={10} ry={7 + lap * 8} fill="#d9667a" />
          </Svg>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#2f3a3a" side="right" />
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.28} col="255,226,180" />
      <Particles seed={2544} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,226,180" vignette={0.5} />
      <Chip text="The rule" t={t} t0={7.15} x={60} y={170} icon="none" big />
      <Chip text="Its own bowl" t={t} t0={8.6} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 CLOSE-UP: the bowl folds flat and clips onto the pack strap (9.0 - 10.66) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.02, 1.08, lt / 1.66), rot: hh.rot };
  const open = at(t, [9.05, 9.4], [1, 0], outExpo);
  const on = at(t, [9.4, 9.9], [0, 1], outExpo);
  const bx = mix(560, 380, on);
  const by = mix(1080, 760, on);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="e" treeY={1300} blur={14} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={6} col="rgba(255,214,150,0.9)">
          <Svg>
            <path d="M120,-200 Q200,700 160,2100" stroke={MARK.packShade} strokeWidth={190} fill="none" />
            <path d="M120,-200 Q200,700 160,2100" stroke={MARK.pack} strokeWidth={160} fill="none" />
            <rect x={110} y={560} width={110} height={40} rx={10} fill="#2a2a2a" />
            <Bowl x={bx} y={by} s={1.9} open={open} t={t} />
            {on < 1 && (
              <g opacity={at(t, [9.9, 10.2], [1, 0])}>
                <path d={`M${bx + 520},${by + 260} L1400,${by + 520}`} stroke={MARK.jacket} strokeWidth={160} strokeLinecap="round" />
                <ellipse cx={bx + 430} cy={by + 180 - open * 120} rx={80} ry={64} fill={MARK.skin} />
              </g>
            )}
          </Svg>
        </Subject>
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1] - 200} strength={0.28} col="255,214,150" />
      <Particles seed={2545} n={12} col="#fff3d6" fall={4} bokeh />
      <LowScrim />
      <Grade sunX={760} sunY={600} warm="255,214,170" vignette={0.5} />
      <Chip text="Clipped to the pack" t={t} t0={9.1} x={60} y={170} icon="check" big />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/collapsible-dog-bowl-cut.png"
      cutoutH={460}
      spec="SILICONE · 350 ML · WITH CARABINER"
      name={
        <>
          Collapsible
          <br />
          Dog Bowl
        </>
      }
      nameSize={108}
      price="$12.99"
      save="Save this before your next hike"
    />
  );
};

export const V254: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.08} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.0} to={5.13} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.0} />
    </Scene>
    <Scene from={5.05} to={7.18} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.05} />
    </Scene>
    <Scene from={7.1} to={9.08} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={7.1} />
    </Scene>
    <Scene from={9.0} to={10.76} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={9.0} />
    </Scene>
    <Scene from={10.66} to={15.2} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.0, 1600],
        [3.0, 5.05, 1600],
        [5.05, 7.1, 1600],
        [7.1, 9.0, 1600],
        [9.0, 10.66, 1600],
      ]}
    />
  </AbsoluteFill>
);
