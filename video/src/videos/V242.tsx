// V242: "The cactus 'jumped' onto her." Short format (16.5 s, 42 words), cinematic C01 style, Joshua Tree, sunny winter day.
// Product: Joshua Tree National Park — Trip Planning Guide, $9.99 (live Shopify). End card = the real cover (boxed photo card, like V222).
// Advice (plain, safe, NPS-style): cholla segments detach at a touch and stick. Keep your distance; carry a comb to flick
// pieces off; never use bare hands. No numbers, no medical claims.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, freeHand, Scene, Title, useT } from "../kit";
import { Cam, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { Boulders, DesertBackdrop, JTree, Sand } from "./V218";
import vo from "../vo/v242.json";

const words = vo.words as unknown as Word[];

const MOJAVE: Sky = { top: "#2f6aa6", mid: "#9cc4e2", low: "#f6e2c4", sun: [800, 470], sunR: 50, sunCol: "#fffbea", glow: "#ffe6b8" };

const NINA: Outfit = {
  ...GUIDE,
  skin: "#E0A986",
  skinShade: "#C2896A",
  hair: "#3a2418",
  ponytail: "#3a2418",
  beard: null,
  cap: "#E8DCC2",
  capShade: "#C9BB9C",
  jacket: "#4F7FA0",
  jacketShade: "#3C6481",
  pants: "#7d7466",
  pantsShade: "#625a4e",
  boot: "#6b4a2e",
  sole: "#2a211a",
  pack: "#B5553A",
  packShade: "#8E3F2A",
  glove: null,
};

const SPINE = "#f3e6b0";
const SPINE2 = "#cdb878";
const CORE = "#8f8a4e";

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(30,20,12,0) 0%, rgba(30,20,12,0.45) 45%, rgba(30,20,12,0.45) 70%, rgba(30,20,12,0) 100%)" }} />
);

// One fuzzy cholla segment (screen or local coords): a pale-gold spiny joint, backlit.
const Seg: React.FC<{ x: number; y: number; r: number; rot?: number; glow?: number }> = ({ x, y, r, rot = 0, glow = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <ellipse cx={0} cy={0} rx={r * 1.28} ry={r * 1.75} fill="#fff6d0" opacity={0.28 * glow} />
    <ellipse cx={0} cy={0} rx={r} ry={r * 1.45} fill={SPINE2} />
    <ellipse cx={-r * 0.15} cy={-r * 0.1} rx={r * 0.62} ry={r * 1.05} fill={CORE} opacity={0.55} />
    {Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2;
      const x1 = Math.cos(a) * r * 0.7;
      const y1 = Math.sin(a) * r * 1.0;
      const x2 = Math.cos(a) * r * 1.22;
      const y2 = Math.sin(a) * r * 1.7;
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={SPINE} strokeWidth={Math.max(1, r * 0.07)} strokeLinecap="round" />;
    })}
    <ellipse cx={-r * 0.35} cy={-r * 0.55} rx={r * 0.3} ry={r * 0.45} fill="#fffbe6" opacity={0.55} />
  </g>
);

// A whole teddy-bear cholla: dark trunk, short arms of stacked spiny joints. Base at x,y.
const Cholla: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const arms = [
    [-0.9, 3],
    [-0.35, 3],
    [0.15, 4],
    [0.7, 3],
    [1.1, 2],
  ];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={90} ry={14} fill="rgba(60,40,20,0.25)" />
      <path d="M-14,0 L-10,-120 L10,-120 L14,0 Z" fill="#4e3f30" />
      <Seg x={0} y={-140} r={22} glow={1} />
      {arms.map(([a, n], i) => {
        const aa = a + Math.sin(seed * 3 + i) * 0.15;
        return (
          <g key={i}>
            {Array.from({ length: n }, (_, k) => {
              const d = 34 + k * 36;
              const bend = aa * (1 - k * 0.18);
              return <Seg key={k} x={Math.sin(bend) * d} y={-150 - Math.cos(bend) * d} r={19 - k * 1.5} rot={(bend * 180) / Math.PI} />;
            })}
          </g>
        );
      })}
      <Seg x={-34} y={-90} r={16} rot={-60} />
      <Seg x={36} y={-84} r={15} rot={55} />
    </g>
  );
};

// Point on the near shin of a Person, in hiker-local coords.
const shin = (p: HikerProps, k = 0.5): [number, number] => {
  const l = hikerGeometry(p).legs[0];
  return [mix(l.knee[0], l.foot[0], k) + 10, mix(l.knee[1], l.foot[1], k)];
};

// A bare hand seen from above (screen coords), fingers pointing left-down. grip 0 open, 1 closed.
const Hand: React.FC<{ x: number; y: number; s?: number; rot?: number; grip?: number; skin: string; shade: string; sleeve: string }> = ({ x, y, s = 1, rot = 0, grip = 0, skin, shade, sleeve }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={60} y={-58} width={520} height={116} rx={50} fill={sleeve} />
    <rect x={40} y={-46} width={60} height={92} rx={26} fill={shade} />
    <ellipse cx={0} cy={0} rx={78} ry={62} fill={skin} />
    {[-36, -12, 12, 36].map((dy, i) => (
      <rect key={i} x={-150 + grip * 50 + Math.abs(dy) * 0.6} y={dy - 12} width={110 - grip * 40} height={26} rx={13} fill={i % 2 ? skin : shade} />
    ))}
    <rect x={-60} y={-86} width={80} height={30} rx={15} fill={skin} transform="rotate(-25 -20 -70)" />
  </g>
);

// ============ S1 HOOK WIDE: Nina walks the trail past a cholla, brushes it (0 - 3.26) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.04, 1.11, t / 3.26), rot: hh.rot };
  const g = 1500;
  const ph = t * 3.3;
  const p: HikerProps = { x: 300 + t * 70, y: g + 20, scale: 2.3, phase: ph, walk: 0.6, lean: 0.05, poles: false, handOverride: freeHand(ph, 0.6), breathe: 0 };
  return (
    <AbsoluteFill>
      <DesertBackdrop cam={cam} sky={MOJAVE} uid="a" y={g - 100} t={t} />
      <Plane cam={cam} depth={1}>
        <Sand y={g} />
        <Subject rimX={5}>
          <JTree x={160} y={g - 30} s={1.1} seed={3} />
          <Cholla x={900} y={g - 10} s={1.3} seed={1} />
          <Cholla x={1040} y={g + 30} s={1.0} seed={2} />
          <Person {...p} outfit={NINA} expression="happy" />
          <Cholla x={640} y={g + 70} s={1.15} seed={4} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <Svg>
          <Boulders x={-60} y={2080} s={1.6} col="#9c7556" shade="#7d5b42" />
        </Svg>
      </Plane>
      <Rays x={800} y={470} strength={0.18} spin={t * 2} />
      <Particles seed={2421} n={14} col="#fff1d6" fall={-3} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={470} warm="255,214,160" cool="40,40,80" vignette={0.5} />
      <Title text={"The cactus\n'jumped'\nonto her."} t={t} t0={0} top={110} size={128} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: a spiny piece on her shin, then her bare hand grabs it and it sticks there too (3.26 - 6.7) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35, t > 3.9 && t < 4.1 ? 1 : t > 5.85 && t < 6.05 ? 1 : 0);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.5], [1.08, 1.02], outExpo), rot: hh.rot };
  const g = 1440;
  const p: HikerProps = { x: 470, y: g + 20, scale: 4.4, phase: 0.6, walk: 0.25, lean: 0.05, poles: false, handOverride: [18, 30], breathe: 0 };
  const stick = at(t, [3.5, 3.75], [0, 1], outExpo);
  const [sx, sy] = shin(p, 0.42);
  // the hand comes in from the right, grabs at ~5.85, pulls away with the piece now on its fingers
  const reach = at(t, [5.0, 5.8], [0, 1], outExpo);
  const pull = at(t, [6.0, 6.5], [0, 1], outExpo);
  const segScreen: [number, number] = [p.x + sx * 4.4, p.y + (sy - 182) * 4.4];
  const hx = mix(1300, segScreen[0] + 150, reach) + pull * 220;
  const hy = mix(700, segScreen[1] - 20, reach) - pull * 220;
  const onHand = t > 5.95;
  return (
    <AbsoluteFill>
      <DesertBackdrop cam={cam} sky={MOJAVE} uid="b" y={1150} blur={12} t={t} />
      <Plane cam={cam} depth={1}>
        <Sand y={g + 30} />
        <Subject rimX={5}>
          <Cholla x={130} y={g + 40} s={2.0} seed={5} />
          <Person {...p} outfit={NINA} expression="neutral" />
          {!onHand && (
            <g transform={hikerTransform(p)} opacity={stick}>
              <Seg x={sx} y={sy} r={14} rot={-20} />
            </g>
          )}
          <Svg>
            {reach > 0 && (
              <Hand x={hx} y={hy} s={1.1} rot={-28} grip={onHand ? 1 : 0.2} skin={NINA.skin} shade={NINA.skinShade} sleeve={NINA.jacket} />
            )}
            {onHand && <Seg x={hx - 110} y={hy + 40} r={62} rot={-40} />}
          </Svg>
        </Subject>
      </Plane>
      <Rays x={800} y={470} strength={0.2} spin={t * 3} />
      <Particles seed={2422} n={10} col="#fff1d6" fall={-2} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={470} warm="255,214,160" cool="40,40,80" vignette={0.52} />
      <Chip text="Stuck to her leg" t={t} t0={4.0} x={60} y={170} icon="x" big />
      <Chip text="Then her hand" t={t} t0={5.25} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// Dashed double arrow (screen coords) showing the gap to keep.
const Gap: React.FC<{ x1: number; x2: number; y: number; k: number }> = ({ x1, x2, y, k }) => {
  const m = (x1 + x2) / 2;
  const a = mix(m, x1, k);
  const b = mix(m, x2, k);
  return (
    <g opacity={k} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none">
      <line x1={a} y1={y} x2={b} y2={y} strokeDasharray="26 20" />
      <path d={`M${a + 34},${y - 28} L${a},${y} L${a + 34},${y + 28}`} />
      <path d={`M${b - 34},${y - 28} L${b},${y} L${b - 34},${y + 28}`} />
    </g>
  );
};

// ============ S3 MEDIUM: the rule, Nina keeps to the middle of the trail, a clear gap to the cholla (6.7 - 8.4) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + lt * 12, y: hh.y, zoom: mix(1.02, 1.07, lt / 1.7), rot: hh.rot };
  const g = 1520;
  const ph = t * 3.3;
  const p: HikerProps = { x: 700 + lt * 30, y: g + 20, scale: 2.4, phase: ph, walk: 0.6, lean: 0.05, poles: false, handOverride: freeHand(ph, 0.6), breathe: 0 };
  const k = at(t, [7.35, 7.9], [0, 1], outExpo);
  return (
    <AbsoluteFill>
      <DesertBackdrop cam={cam} sky={MOJAVE} uid="c" y={g - 100} t={t} />
      <Plane cam={cam} depth={1}>
        <Sand y={g} />
        <Subject rimX={5}>
          <JTree x={980} y={g - 40} s={1.2} seed={6} />
          <Cholla x={200} y={g + 20} s={1.5} seed={7} />
          <Person {...p} outfit={NINA} expression="happy" />
        </Subject>
        <Svg>
          <Gap x1={330} x2={640 + lt * 30} y={g - 230} k={k} />
        </Svg>
      </Plane>
      <Rays x={800} y={470} strength={0.18} spin={t * 2} />
      <Particles seed={2423} n={12} col="#fff1d6" fall={-3} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={470} warm="255,214,160" cool="40,40,80" vignette={0.5} />
      <Chip text="The rule" t={t} t0={6.8} x={60} y={170} icon="none" big />
      <Chip text="Keep your distance" t={t} t0={7.4} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// A wide-tooth pocket comb (screen coords), teeth pointing down.
const Comb: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-170} y={-40} width={340} height={46} rx={14} fill="#2b2b2b" />
    <rect x={-170} y={-40} width={340} height={12} rx={6} fill="#4a4a4a" />
    {Array.from({ length: 13 }, (_, i) => (
      <rect key={i} x={-160 + i * 25.5} y={2} width={13} height={78} rx={5} fill="#2b2b2b" />
    ))}
  </g>
);

// ============ S4 CLOSE-UP: a comb slides behind the piece and flicks it off; never bare hands (8.4 - 12.05) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 3.65), rot: hh.rot };
  const g = 1440;
  const p: HikerProps = { x: 470, y: g + 20, scale: 4.4, phase: 0.6, walk: 0.25, lean: 0.05, poles: false, handOverride: [18, 30], breathe: 0 };
  const [sx, sy] = shin(p, 0.42);
  const seg: [number, number] = [p.x + sx * 4.4, p.y + (sy - 182) * 4.4];
  const inK = at(t, [8.9, 9.4], [0, 1], outExpo);
  const flick = at(t, [9.6, 10.1], [0, 1], outExpo);
  const cx = mix(1250, seg[0] + 40, inK) + flick * 90;
  const cy = mix(seg[1] + 260, seg[1] + 40, inK) - flick * 60;
  const crot = mix(-20, -70, inK) - flick * 25;
  // the piece flies off to the left and drops
  const fx = seg[0] - flick * 520;
  const fy = seg[1] - Math.sin(flick * Math.PI) * 260 + flick * 260;
  return (
    <AbsoluteFill>
      <DesertBackdrop cam={cam} sky={MOJAVE} uid="d" y={1150} blur={12} t={t} />
      <Plane cam={cam} depth={1}>
        <Sand y={g + 30} />
        <Subject rimX={5}>
          <Person {...p} outfit={NINA} expression="neutral" />
          <Svg>
            <g opacity={1 - at(t, [10.6, 10.9], [0, 1])}>
              <Seg x={fx} y={fy} r={62} rot={-20 - flick * 220} />
            </g>
            {inK > 0 && <Comb x={cx} y={cy} s={1.25} rot={crot} />}
          </Svg>
        </Subject>
      </Plane>
      <Rays x={800} y={470} strength={0.2} spin={t * 3} />
      <Particles seed={2424} n={10} col="#fff1d6" fall={-2} bokeh />
      <LowScrim />
      <Grade sunX={800} sunY={470} warm="255,214,160" cool="40,40,80" vignette={0.52} />
      <Chip text="Carry a comb" t={t} t0={9.2} x={60} y={170} icon="check" big />
      <Chip text="Flick it off" t={t} t0={9.65} x={60} y={300} icon="check" big />
      <Chip text="Never bare hands" t={t} t0={10.7} x={60} y={430} icon="x" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/joshua-tree-trip-planning-guide.jpg"
      photoH={800}
      spec="30 PAGES · 12 HIKES · PRINTABLE PDF"
      name={
        <>
          Joshua Tree
          <br />
          Trip Guide
        </>
      }
      nameSize={104}
      price="$9.99"
      save="Save this for your trip"
    />
  );
};

export const V242: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.34} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.26} to={6.78} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.26} />
    </Scene>
    <Scene from={6.7} to={8.48} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={6.7} />
    </Scene>
    <Scene from={8.4} to={12.13} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={8.4} />
    </Scene>
    <Scene from={12.05} to={16.5} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.26, 1600],
        [3.26, 6.7, 1600],
        [6.7, 8.4, 1600],
        [8.4, 12.05, 1600],
      ]}
    />
  </AbsoluteFill>
);
