// V250: "Salted path. Sore paws." Short format (16.6 s, 40 words), cinematic C01 style, a salted winter path to the trailhead.
// Product: Hiking With Your Dog — Trail Guide & Checklists (Printable), $5.99 (live Shopify, 20 pages). End card = real cover (boxed photo card).
// Advice (simple, conservative): road salt can sting a dog's paws; walk on snow when you can and wipe the paws with a damp cloth
// after every walk. No numbers, no medical claims. Paw close-up and towel from V190.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Svg } from "../cine";
import { Subject } from "../fall";
import { Dog, dogCollar, DogLook } from "../dog";
import { WINTER, WGOLD, WinterBackdrop, FrostTrail } from "../winter";
import vo from "../vo/v250.json";

const words = vo.words as unknown as Word[];

const LEASH = "#C8463A";
const BEAR: DogLook = { coat: "#9a5a32", shade: "#7a4426", belly: "#d9a878", ear: "#6a3a20", collar: "#2F7F86", nose: "#2a1d14" };

const JEN: Outfit = {
  ...GUIDE,
  skin: "#E7B996",
  skinShade: "#C99A76",
  hair: "#7a4a2a",
  ponytail: "#7a4a2a",
  beard: null,
  cap: "#B8453A",
  capShade: "#93362d",
  jacket: "#2F5D6E",
  jacketShade: "#234755",
  pants: "#3a3f46",
  pantsShade: "#2b2f35",
  boot: "#5a3e2c",
  sole: "#231d19",
  glove: "#4a4f57",
};

const toScreen = (p: HikerProps, q: readonly number[]): [number, number] => {
  const s = p.scale ?? 1;
  return [p.x + q[0] * s, p.y + (q[1] - 182) * s];
};
const handOf = (p: HikerProps) => toScreen(p, hikerGeometry(p).arms[1].hand);

const Leash: React.FC<{ a: [number, number]; b: [number, number]; w?: number; sag?: number }> = ({ a, b, w = 6, sag = 60 }) => (
  <path d={`M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${Math.max(a[1], b[1]) + sag} ${b[0]},${b[1]}`} stroke={LEASH} strokeWidth={w} fill="none" strokeLinecap="round" />
);

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Ice balls packed between the pads, in paw-local units (paw centred at 0,0).
const ICE: [number, number, number][] = [
  [-100, -128, 26], [0, -168, 26], [100, -128, 26], [-150, -6, 22], [-92, -46, 26],
  [0, -80, 28], [92, -46, 26], [150, -6, 22], [-46, -112, 18], [46, -112, 18],
];

// Big paw close-up, pads facing the camera (dog's foot lifted). Screen position cx,cy, scale s.
// clear 0..1 removes the ice balls one after another; salt 0..1 = white salt grains in the fur.
const PawClose: React.FC<{ cx: number; cy: number; s: number; clear?: number; salt?: number; t: number }> = ({ cx, cy, s, clear = 0, salt = 0, t }) => {
  const L = BEAR;
  return (
    <g transform={`translate(${cx},${cy}) scale(${s})`}>
      {/* leg and furry foot */}
      <path d="M-110,40 L-120,640 L120,640 L110,40 Z" fill={L.coat} />
      <path d="M-60,140 Q-70,380 -50,620" stroke={L.shade} strokeWidth={12} fill="none" opacity={0.7} />
      <ellipse cx={0} cy={10} rx={180} ry={160} fill={L.coat} />
      {[[-140, -80], [-55, -160], [55, -160], [140, -80]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={78} fill={L.coat} />
      ))}
      {Array.from({ length: 14 }, (_, i) => {
        const a = Math.PI * (0.05 + (i / 13) * 0.9);
        return <path key={i} d={`M${Math.cos(a) * 165},${Math.sin(a) * 140 + 20} l${Math.cos(a) * 18},${Math.sin(a) * 18}`} stroke={L.shade} strokeWidth={8} strokeLinecap="round" opacity={0.7} />;
      })}
      {/* metacarpal pad */}
      <path d="M-100,50 Q-115,-15 -50,-28 Q0,-12 50,-28 Q115,-15 100,50 Q90,135 0,145 Q-90,135 -100,50 Z" fill="#3a2a28" />
      <path d="M-70,36 Q-50,0 0,4" stroke="#6b5550" strokeWidth={10} fill="none" strokeLinecap="round" />
      {/* toe pads */}
      {[[-140, -80, -0.5], [-55, -160, -0.15], [55, -160, 0.15], [140, -80, 0.5]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x},${y}) rotate(${r * 57})`}>
          <ellipse cx={0} cy={0} rx={44} ry={54} fill="#3a2a28" />
          <ellipse cx={-10} cy={-16} rx={14} ry={18} fill="#6b5550" />
        </g>
      ))}
      {/* packed ice balls */}
      {ICE.map(([x, y, r], i) => {
        const gone = at(clear, [i / ICE.length, (i + 0.8) / ICE.length], [0, 1]);
        if (gone >= 1) return null;
        const sh = 1 + 0.03 * Math.sin(t * 3 + i);
        return (
          <g key={i} opacity={1 - gone} transform={`translate(${x + gone * 160},${y - gone * 120}) scale(${sh * (1 - gone * 0.4)})`}>
            <circle cx={0} cy={0} r={r} fill="#dbe9f1" />
            <circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.45} fill="#ffffff" />
            <circle cx={r * 0.35} cy={r * 0.25} r={r * 0.3} fill="#b5ccd9" />
          </g>
        );
      })}
      {/* road salt grains */}
      {salt > 0 &&
        Array.from({ length: 26 }, (_, i) => {
          const x = -170 + ((i * 71) % 340);
          const y = -160 + ((i * 113) % 300);
          return <rect key={i} x={x} y={y} width={12} height={12} rx={2} transform={`rotate(${i * 37} ${x} ${y})`} fill="#f4f6f8" opacity={salt} />;
        })}
    </g>
  );
};

// Salt grains on a cleared winter road edge (screen units).
const SaltRoad: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={-400} y={y} width={1900} height={500} fill="#5d6268" />
    <rect x={-400} y={y} width={1900} height={16} fill="#e9eef1" />
    {Array.from({ length: 70 }, (_, i) => (
      <rect key={i} x={-200 + ((i * 97) % 1500)} y={y + 30 + ((i * 53) % 400)} width={10} height={10} rx={2} fill="#eef2f5" opacity={0.75} />
    ))}
  </g>
);

// Damp cloth (blue-grey, darker wet patches, a drip) sweeping over the paw. k 0..1 = sweep position.
const DampCloth: React.FC<{ x: number; y: number; k: number; t: number }> = ({ x, y, k, t }) => {
  const d = (t * 1.3) % 1;
  return (
    <g transform={`translate(${x + Math.sin(k * Math.PI * 4) * 120},${y}) rotate(${-8 + Math.sin(k * 9) * 6})`}>
      <path d="M-180,-110 Q-60,-150 160,-120 Q210,0 170,120 Q-40,150 -190,110 Q-220,0 -180,-110 Z" fill="#8fb0c2" />
      <ellipse cx={-40} cy={10} rx={110} ry={70} fill="#6f93a8" opacity={0.7} />
      <ellipse cx={90} cy={-50} rx={50} ry={30} fill="#6f93a8" opacity={0.6} />
      {[-120, -60, 0, 60, 120].map((xx) => (
        <line key={xx} x1={xx} y1={-120} x2={xx + 10} y2={120} stroke="#7a9db0" strokeWidth={8} />
      ))}
      <ellipse cx={-20} cy={130 + d * 90} rx={9} ry={13} fill="#cfe6f2" opacity={1 - d} />
    </g>
  );
};

// ============ S1 HOOK MEDIUM: Jen and her dog on the salted path, the dog starts to limp (0 - 2.97) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.45);
  const cam: Cam = { x: hh.x + t * 10, y: hh.y, zoom: mix(1.04, 1.1, t / 2.97), rot: hh.rot };
  const g = 1500;
  const slow = at(t, [1.0, 2.0], [1, 0.25]);
  const p: HikerProps = { x: 300 + t * 26 * slow, y: g + 20, scale: 2.3, phase: t * 3.0, walk: 0.55 * slow, lean: 0.06, poles: false, handOverride: [40, 22] };
  const dx = 660 + t * 30 * slow;
  const limp = at(t, [1.0, 1.4], [0, 1]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={g - 220} t={t} snow={0.8} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <SaltRoad y={g - 20} />
        </Svg>
        <Subject rimX={5} col="rgba(255,248,232,0.85)">
          <Person {...p} outfit={JEN} expression={t > 1.4 ? "tired" : "neutral"} noPack />
          <g transform={`translate(0,${limp * Math.abs(Math.sin(t * 6)) * 8})`}>
            <Dog x={dx} y={g + 26} s={1.25} look={BEAR} phase={t * 5} walk={0.8 * slow} mood={t > 1.3 ? "sad" : "happy"} tailWag={t * 10 * slow} />
          </g>
          <Leash a={handOf(p)} b={dogCollar(dx, g + 26, 1.25)} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24403a" side="right" />
      </Plane>
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.2} col="255,248,232" />
      <Particles seed={2501} n={14} col="#ffffff" fall={10} />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="252,240,220" cool="30,45,80" />
      <Title text={"Salted path.\nSore paws."} t={t} t0={0} top={110} size={140} />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: the lifted paw, white road salt in the fur (2.97 - 6.02) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 3.05], [1.0, 1.1]), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="b" treeY={1150} blur={14} t={t} snow={0.8} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <SaltRoad y={1380} />
        </Svg>
        <Subject rimX={6} col="rgba(255,248,232,0.85)">
          <Svg>
            <PawClose cx={540} cy={860} s={1.7} clear={1} salt={at(t, [3.2, 3.8], [0.3, 1])} t={t} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2502} n={12} col="#ffffff" fall={8} />
      <Grade sunX={800} sunY={560} warm="250,240,225" cool="30,45,90" vignette={0.55} />
      <Chip text="Road salt" t={t} t0={5.3} x={60} y={200} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 MEDIUM: the fix, Jen and the dog step off the salt onto the snow (6.02 - 8.25) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.35);
  const cam: Cam = { x: hh.x - lt * 10, y: hh.y, zoom: at(lt, [0, 0.6], [1.1, 1.04], outExpo) + lt * 0.01, rot: hh.rot };
  const g = 1560;
  const p: HikerProps = { x: 260 + lt * 40, y: g + 20, scale: 2.4, phase: t * 3.0, walk: 0.6, lean: 0.06, poles: false, handOverride: [40, 22] };
  const dx = 640 + lt * 44;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="c" treeY={g - 300} t={t} snow={0.9} />
      <Plane cam={cam} depth={1}>
        <Svg>
          {/* salted road behind, the snowy verge where they walk */}
          <rect x={-400} y={g - 150} width={1900} height={90} fill="#5d6268" />
          {Array.from({ length: 30 }, (_, i) => (
            <rect key={i} x={-200 + ((i * 97) % 1500)} y={g - 140 + ((i * 29) % 70)} width={8} height={8} rx={2} fill="#eef2f5" opacity={0.7} />
          ))}
        </Svg>
        <FrostTrail y={g - 60} snow={1} />
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Person {...p} outfit={JEN} expression="happy" noPack />
          <Dog x={dx} y={g + 26} s={1.3} look={BEAR} phase={t * 5} walk={0.9} mood="happy" tailWag={t * 12} />
          <Leash a={handOf(p)} b={dogCollar(dx, g + 26, 1.3)} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#24403a" side="left" />
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1] - 100} strength={0.3} col="255,236,200" />
      <Particles seed={2503} n={14} col="#fff3d6" fall={6} />
      <LowScrim />
      <Grade sunX={760} sunY={560} warm="255,226,180" vignette={0.5} />
      <Chip text="The fix" t={t} t0={6.1} x={60} y={170} icon="none" big />
      <Chip text="Walk on snow" t={t} t0={6.7} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S4 CLOSE-UP: back home, a damp cloth wipes the salt off the paw (8.25 - 12.14) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x + lt * 6, y: hh.y, zoom: mix(1.1, 1.03, lt / 3.9), rot: hh.rot };
  const salt = at(t, [8.8, 10.6], [1, 0]);
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="d" treeY={1150} blur={14} t={t} snow={0.8} />
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1380} width={1500} height={700} fill="#f1ece4" />
        </Svg>
        <Subject rimX={6} col="rgba(255,226,170,0.9)">
          <Svg>
            <PawClose cx={540} cy={860} s={1.5} clear={1} salt={salt} t={t} />
            <DampCloth x={560} y={860} k={at(t, [8.5, 11.2], [0, 1])} t={t} />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2504} n={10} col="#fff3d6" fall={4} bokeh />
      <Grade sunX={760} sunY={560} warm="255,226,180" vignette={0.5} />
      <Chip text="Damp cloth" t={t} t0={9.9} x={60} y={170} icon="check" big />
      <Chip text="After every walk" t={t} t0={10.6} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/hiking-with-your-dog-trail-guide.jpg"
      spec="20 PAGES · PRINTABLE GUIDE & CHECKLISTS"
      name={
        <>
          Hiking With
          <br />
          Your Dog
        </>
      }
      nameSize={96}
      price="$5.99"
      save="Save this for winter dog walks"
    />
  );
};

export const V250: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.05} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.97} to={6.1} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.97} />
    </Scene>
    <Scene from={6.02} to={8.33} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={6.02} />
    </Scene>
    <Scene from={8.25} to={12.24} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={8.25} />
    </Scene>
    <Scene from={12.14} to={16.6} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.97, 1600],
        [2.97, 6.02, 1600],
        [6.02, 8.25, 1600],
        [8.25, 12.14, 1600],
      ]}
    />
  </AbsoluteFill>
);
