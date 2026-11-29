// V240: "He said 'back late.' How late?" Short format (16.0 s, 42 words), cinematic C01 style, winter solo hike and a dark home at midnight.
// Product: Solo Hiking Guide, $7.99 (live Shopify). End card: the real store card image (boxed photo card, as in V25).
// Advice (plain, conservative): before a solo hike leave your trail, your car and a clear time to call for help if you
// haven't checked in. The trail name and times on the note are an example, not a real place or a rule. Phone like V234.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, GUIDE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, HEAD, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, Sky, Svg } from "../cine";
import { Subject } from "../fall";
import { FrostTrail, WinterBackdrop } from "../winter";
import { SnowCar } from "../icy";
import { PlanPage, Room, WindowView } from "../home";
import { INK } from "../trip";
import vo from "../vo/v240.json";

const words = vo.words as unknown as Word[];

const MORN: Sky = { top: "#3f6e9c", mid: "#b3c9dc", low: "#f2e6d6", sun: [820, 600], sunR: 46, sunCol: "#fffdf2", glow: "#f6e2c6" };
const EVE: Sky = { top: "#2c3f63", mid: "#8a8fae", low: "#e8b894", sun: [300, 780], sunR: 40, sunCol: "#fff0d8", glow: "#ffc89a" };
const MIDNIGHT: Sky = { top: "#070b18", mid: "#111a30", low: "#1f2a44", sun: [800, 300], sunR: 20, sunCol: "#e8eeff", glow: "#3a4868" };

const BEN: Outfit = {
  ...GUIDE,
  skin: "#C78F68",
  skinShade: "#A8724D",
  hair: "#231812",
  ponytail: null,
  beard: "#231812",
  cap: "#3E5A3A",
  capShade: "#2e432b",
  jacket: "#C2662E",
  jacketShade: "#9B4E20",
  pants: "#3a3f47",
  pantsShade: "#2a2e34",
  boot: "#5a3e2c",
  sole: "#231d19",
  pack: "#2F5D8A",
  packShade: "#234868",
  glove: "#2a2a2a",
};
const SWEATER = "#6b5a8e";
const SIS_SKIN = "#C78F68";
const SIS_SHADE = "#A8724D";

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.42) 45%, rgba(12,22,28,0.42) 70%, rgba(12,22,28,0) 100%)" }} />
);

const Breath: React.FC<{ p: HikerProps; t: number }> = ({ p, t }) => {
  const [hx, hy] = hikerGeometry(p).head;
  const k = (t * 0.5) % 1;
  return (
    <g transform={hikerTransform(p)}>
      <circle cx={hx + 55 + k * 70} cy={hy + 10 - k * 24} r={8 + k * 22} fill="#ffffff" opacity={0.35 * (1 - k)} />
    </g>
  );
};

// Text bubble (screen coords), pops in at t0.
const Bubble: React.FC<{ x: number; y: number; text: string; t: number; t0: number; tail?: "left" | "right"; col?: string; ink?: string }> = ({ x, y, text, t, t0, tail = "left", col = "#ffffff", ink = INK }) => {
  const k = at(t, [t0, t0 + 0.35], [0, 1], outExpo);
  if (k <= 0) return null;
  const w = text.length * 30 + 80;
  return (
    <g transform={`translate(${x},${y}) scale(${k})`}>
      <rect x={-w / 2 + 8} y={-50} width={w} height={108} rx={40} fill="rgba(0,0,0,0.25)" />
      <rect x={-w / 2} y={-60} width={w} height={108} rx={40} fill={col} />
      <path d={tail === "left" ? `M${-w / 2 + 40},40 l-30,42 l70,-30 Z` : `M${w / 2 - 40},40 l30,42 l-70,-30 Z`} fill={col} />
      <text x={0} y={14} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={50} fill={ink}>
        {text}
      </text>
    </g>
  );
};

const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; children: React.ReactNode; uid: string }> = ({ x, y, s = 1, rot = 0, children, uid }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <defs>
      <clipPath id={`pc${uid}`}>
        <rect x={-170} y={-350} width={340} height={700} rx={30} />
      </clipPath>
    </defs>
    <rect x={-190} y={-380} width={380} height={760} rx={50} fill="#1d2126" />
    <g clipPath={`url(#pc${uid})`}>
      <g transform="translate(-170,-350)">{children}</g>
    </g>
    <rect x={-50} y={330} width={100} height={8} rx={4} fill="rgba(255,255,255,0.7)" />
  </g>
);

// His sister's hands holding the phone in the dark, sweater sleeves (screen units).
const SisHands: React.FC = () => (
  <g>
    <rect x={180} y={1660} width={300} height={500} rx={120} fill={SWEATER} transform="rotate(14 330 1900)" />
    <rect x={620} y={1660} width={300} height={500} rx={120} fill={SWEATER} transform="rotate(-14 770 1900)" />
    <ellipse cx={300} cy={1400} rx={64} ry={36} fill={SIS_SKIN} transform="rotate(-30 300 1400)" />
    <ellipse cx={780} cy={1420} rx={64} ry={36} fill={SIS_SHADE} transform="rotate(30 780 1420)" />
    <g transform="translate(830,1760)">
      <rect x={-60} y={-80} width={120} height={300} rx={58} fill={SIS_SKIN} />
    </g>
    <g transform="translate(250,1760)">
      <rect x={-60} y={-80} width={120} height={300} rx={58} fill={SIS_SHADE} />
    </g>
  </g>
);

// ============ S1 HOOK MEDIUM: Ben at the snowy trailhead, texts "Back late!" (0 - 3.4) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x + t * 12, y: hh.y, zoom: mix(1.03, 1.09, t / 3.4), rot: hh.rot };
  const g = 1440;
  const p: HikerProps = { x: 640, y: g + 270, scale: 2.4, walk: 0, lean: 0.02, poles: false, handOverride: [40, -40], breathe: Math.sin(t * 2) * 1.4 };
  const [hx, hy] = hikerGeometry(p).arms[0].hand;
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={MORN} uid="a" treeY={g - 80} t={t} snow={0.8} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g + 60} snow={0.8} />
        <Svg>
          <SnowCar x={250} y={g + 250} s={2.0} body="#7a8a94" shade="#5d6c75" />
        </Svg>
        <Subject rimX={6} col="rgba(255,240,215,0.85)">
          <Person {...p} outfit={BEN} expression="happy" />
          <g transform={hikerTransform(p)}>
            <rect x={hx - 6} y={hy - 34} width={22} height={38} rx={4} fill="#1d2126" />
            <rect x={hx - 3} y={hy - 31} width={16} height={30} rx={2} fill="#9fd0ff" />
          </g>
          <Breath p={p} t={t} />
        </Subject>
        <Svg>
          <Bubble x={720} y={800} text="Back late!" t={t} t0={1.3} tail="left" />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#1e3a32" side="right" />
      </Plane>
      <Rays x={MORN.sun[0]} y={MORN.sun[1]} strength={0.22} col="255,246,225" />
      <Particles seed={2401} n={16} col="#ffffff" fall={10} />
      <LowScrim />
      <Grade sunX={820} sunY={600} warm="255,240,222" cool="40,60,90" />
      <Title text={"He said\n'back late.'\nHow late?"} t={t} t0={0} top={110} size={124} />
      <Chip text="Solo hike" t={t} t0={2.3} x={60} y={520} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: midnight, his sister holds the phone, nothing since "Back late!" (3.4 - 5.85) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.8], [1.12, 1.03], outExpo) + lt * 0.01, rot: hh.rot };
  return (
    <AbsoluteFill style={{ background: "#05070d" }}>
      <Plane cam={cam} depth={0.6} blur={10}>
        <WindowView x={560} y={180} w={480} h={560} sky={MIDNIGHT} uid="b" />
        <Room floorY={2000} win={[560, 180, 480, 560]} wall="#2a2c38" floor="#1e1a1a" />
      </Plane>
      <Plane cam={cam} depth={1}>
        <Subject rimX={-5} col="rgba(160,200,255,0.55)">
          <Svg>
            <circle cx={540} cy={1040} r={520} fill="#9fd0ff" opacity={0.08} />
            <Phone x={540} y={1040} s={1.3} rot={3} uid="b">
              <rect x={0} y={0} width={340} height={700} fill="#18202e" />
              <text x={170} y={150} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={110} fill="#ffffff">
                12:04
              </text>
              <text x={170} y={196} textAnchor="middle" fontFamily="Inter" fontWeight={500} fontSize={22} fill="#b9c3d6">
                Sunday night
              </text>
              <g opacity={at(t, [3.6, 3.9], [0, 1])}>
                <rect x={20} y={250} width={300} height={110} rx={20} fill="#2c3648" />
                <text x={40} y={290} fontFamily="Inter" fontWeight={700} fontSize={22} fill="#ffffff">
                  Ben
                </text>
                <text x={300} y={290} textAnchor="end" fontFamily="Inter" fontWeight={500} fontSize={18} fill="#b9c3d6">
                  7:12 AM
                </text>
                <text x={40} y={334} fontFamily="Inter" fontWeight={500} fontSize={24} fill="#e6ebf3">
                  Back late!
                </text>
              </g>
              <g opacity={at(t, [4.5, 4.8], [0, 1])}>
                <text x={170} y={430} textAnchor="middle" fontFamily="Inter" fontWeight={500} fontSize={22} fill="#8d97ab">
                  No new messages
                </text>
              </g>
            </Phone>
            <SisHands />
          </Svg>
        </Subject>
      </Plane>
      <Particles seed={2402} n={8} col="#c8d8ff" fall={2} bokeh />
      <Grade sunX={540} sunY={1000} warm="200,215,240" cool="10,15,40" vignette={0.7} />
      <Chip text="Midnight" t={t} t0={3.5} x={60} y={170} icon="none" big />
      <Chip text="When to worry?" t={t} t0={4.6} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the rule, a clear trip note on the kitchen table (5.85 - 8.85) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.3);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.05, lt / 3.0), rot: hh.rot };
  return (
    <AbsoluteFill>
      <Plane cam={cam} depth={0.6} blur={8}>
        <WindowView x={520} y={220} w={600} h={640} sky={MORN} uid="c" />
        <Room floorY={2000} win={[520, 220, 600, 640]} lamp={[160, 420]} />
      </Plane>
      <Plane cam={cam} depth={1}>
        <Svg>
          <rect x={-200} y={1300} width={1480} height={800} fill="#7a573c" />
          <rect x={-200} y={1300} width={1480} height={16} fill="#8e6849" />
        </Svg>
        <Subject rimX={4} col="rgba(255,226,180,0.7)">
          <Svg>
            <g transform="translate(150,440) rotate(-2) scale(1.3)">
              <PlanPage title="TRIP NOTE" x={0} y={0} w={600} rows={[["Trail", "Ridge Loop"], ["Car", "Silver hatchback"], ["No word by 8 PM?", "Call for help"]]} t={t} t0={6.55} gap={0.8} />
            </g>
          </Svg>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.6} blur={12}>
        <Svg>
          <rect x={780} y={1500} width={300} height={500} rx={40} fill={BEN.jacket} transform="rotate(-18 900 1700)" />
        </Svg>
      </Plane>
      <Particles seed={2403} n={10} col="#ffe2c8" fall={3} bokeh />
      <LowScrim />
      <Grade sunX={300} sunY={600} warm="255,226,190" cool="30,40,70" vignette={0.55} />
      <Chip text="The rule" t={t} t0={5.95} x={60} y={170} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S4 WIDE: dusk, Ben back at the car, he checks in (8.85 - 11.5) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x - lt * 14, y: hh.y, zoom: at(lt, [0, 1.2], [1.1, 1.04], outExpo), rot: hh.rot };
  const g = 1440;
  const ph = t * 2.8;
  const walking = at(t, [8.85, 9.9], [1, 0]);
  const p: HikerProps = { x: mix(860, 640, at(t, [8.85, 9.9], [0, 1])), y: g + 270, scale: 2.3, phase: ph, walk: 0.45 * walking, lean: 0.04, poles: false, handOverride: walking < 0.5 ? [40, -40] : null, breathe: Math.sin(t * 2) * 1.4 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={EVE} uid="d" treeY={g - 80} t={t} snow={0.8} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g + 60} snow={0.8} />
        <Svg>
          <SnowCar x={260} y={g + 250} s={2.0} body="#9aa4aa" shade="#7b858b" />
        </Svg>
        <Subject rimX={-6} col="rgba(255,200,140,0.9)">
          <Person {...p} outfit={BEN} expression="happy" flip />
        </Subject>
        <Svg>
          <Bubble x={600} y={820} text="Back at the car" t={t} t0={9.6} tail="right" col="#e3f0e6" />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#1e3a32" side="left" />
      </Plane>
      <Rays x={EVE.sun[0]} y={EVE.sun[1]} strength={0.3} col="255,214,150" />
      <Particles seed={2404} n={18} col="#ffe7b8" />
      <LowScrim />
      <Grade sunX={300} sunY={780} warm="255,190,120" cool="30,40,70" />
      <Chip text="He checks in" t={t} t0={9.7} x={60} y={170} icon="check" big />
      <Chip text="No check-in? She calls" t={t} t0={10.6} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      photo="products/solo-hiking-guide-card.jpg"
      spec="DIGITAL GUIDE · INSTANT PDF DOWNLOAD"
      name={
        <>
          Solo Hiking
          <br />
          Guide
        </>
      }
      nameSize={110}
      price="$7.99"
      save="Save this before your solo hike"
    />
  );
};

export const V240: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={3.48} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={3.4} to={5.93} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={3.4} />
    </Scene>
    <Scene from={5.85} to={8.93} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.85} />
    </Scene>
    <Scene from={8.85} to={11.6} fadeIn={0.06} fadeOut={0.1}>
      <S4 off={8.85} />
    </Scene>
    <Scene from={11.5} to={16.0} fadeOut={0}>
      <S5 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 3.4, 1600],
        [3.4, 5.85, 1600],
        [5.85, 8.85, 1600],
        [8.85, 11.5, 1600],
      ]}
    />
  </AbsoluteFill>
);
