// V239: "His pant cuffs froze solid." Short format (17.0 s, 41 words), cinematic C01 style, fresh snow on a winter trail.
// Product: Hiking Leg Gaiters — 17 in (44 cm), Pair, $19.99 (live Shopify). End card: real store photo, cut out (as in V82).
// Advice (plain, conservative): in snow, wear gaiters over your boots so snow stays off your pants and out of your boots.
// No waterproof claim, no temperatures or numbers beyond the product height.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HikerProps, hikerGeometry, hikerTransform } from "../Hiker";
import { Person, JAKE, Outfit } from "../Person";
import { at, mix, outExpo } from "../lib";
import { Captions, Word } from "../Type";
import { Chip, EndCard, Readout, Scene, Title, useT } from "../kit";
import { Cam, FrameLeaves, Grade, handheld, Particles, Plane, Rays, rim, Svg } from "../cine";
import { FrostTrail, SNOW, SNOW2, STORM, WGOLD, WINTER, WinterBackdrop } from "../winter";
import { Breath } from "../fall";
import vo from "../vo/v239.json";

const words = vo.words as unknown as Word[];

const MARK: Outfit = {
  ...JAKE,
  skin: "#E0B08E",
  skinShade: "#C28E6C",
  hair: "#6b4a2e",
  beard: "#6b4a2e",
  cap: "#2F7F86",
  capShade: "#236167",
  jacket: "#B5452F",
  jacketShade: "#8E3524",
  pants: "#5b6470",
  pantsShade: "#454d57",
  pack: "#3E5A3A",
  packShade: "#2e432b",
  glove: "#2C3B2E",
};

const GAITER = "#1d2023";
const GAITER2 = "#2a2e32";
const ICEC = "#cfe6f2";

const Subject: React.FC<{ children: React.ReactNode; rimX?: number; col?: string }> = ({ children, rimX = 4, col }) => (
  <AbsoluteFill style={{ filter: rim(rimX, col) }}>
    <Svg>{children}</Svg>
  </AbsoluteFill>
);

const LowScrim: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1380, height: 420, background: "linear-gradient(180deg, rgba(12,22,28,0) 0%, rgba(12,22,28,0.45) 45%, rgba(12,22,28,0.45) 70%, rgba(12,22,28,0) 100%)" }} />
);

// Snow caked on the pant hems of a full Person (no gaiters).
const SnowHems: React.FC<{ p: HikerProps; k: number }> = ({ p, k }) => {
  const g = hikerGeometry(p);
  return (
    <g transform={hikerTransform(p)} opacity={k}>
      {[0, 1].map((i) => {
        const f = g.legs[i].foot;
        return (
          <g key={i}>
            <ellipse cx={f[0] + 2} cy={f[1] - 26} rx={22} ry={10} fill={SNOW} />
            <ellipse cx={f[0] + 14} cy={f[1] - 14} rx={16} ry={7} fill={SNOW} />
          </g>
        );
      })}
    </g>
  );
};

// Gaiters over the lower legs of a full Person.
const GaiterLegs: React.FC<{ p: HikerProps; k?: number }> = ({ p, k = 1 }) => {
  const g = hikerGeometry(p);
  return (
    <g transform={hikerTransform(p)} opacity={k}>
      {[1, 0].map((i) => {
        const L = g.legs[i];
        const kn = L.knee;
        const f = [L.foot[0] - 2, L.foot[1] - 18];
        const a = [mix(kn[0], f[0], 0.14), mix(kn[1], f[1], 0.14)];
        return (
          <g key={i}>
            <line x1={a[0]} y1={a[1]} x2={f[0]} y2={f[1]} stroke={i === 1 ? "#141618" : GAITER2} strokeWidth={34} strokeLinecap="round" />
            <line x1={a[0] - 14} y1={a[1]} x2={a[0] + 14} y2={a[1]} stroke="#3a3f44" strokeWidth={8} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

// Close-up of one lower leg: regular pants down over a low boot.
// pack 0..1 snow builds on the cuff, melt 0..1 the hem darkens wet, ice 0..1 it glazes and stiffens, gaiter 0..1 wraps up from the laces.
const LX = 560;
const CuffClose: React.FC<{ t: number; pack?: number; melt?: number; ice?: number; gaiter?: number; sink?: number }> = ({ t, pack = 0, melt = 0, ice = 0, gaiter = 0, sink = 30 }) => {
  const snowY = 1330 - sink;
  const top = mix(1010, 380, gaiter);
  const hem = 1070;
  return (
    <g>
      {/* low hiking boot */}
      <path
        d={`M${LX - 130},1010 L${LX + 120},1010 L${LX + 130},1130 Q${LX + 230},1150 ${LX + 300},1200 Q${LX + 330},1225 ${LX + 320},1260 L${LX - 150},1260 Q${LX - 160},1140 ${LX - 130},1010 Z`}
        fill="#B88A5A"
        stroke="rgba(0,0,0,0.3)"
        strokeWidth={3}
      />
      <rect x={LX - 166} y={1250} width={500} height={40} rx={12} fill="#2A2421" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${LX + 70 + i * 34},${1080 + i * 30} l52,-14`} stroke="#e8d8b8" strokeWidth={9} strokeLinecap="round" />
      ))}
      {/* pants leg down over the boot top, slightly flared hem */}
      <path d={`M${LX - 120},-200 L${LX + 110},-200 L${LX + 136},${hem} L${LX - 146},${hem} Z`} fill={MARK.pants} />
      <path d={`M${LX - 120},-200 L${LX - 60},-200 L${LX - 76},${hem} L${LX - 146},${hem} Z`} fill={MARK.pantsShade} />
      {/* wet band soaking up the hem */}
      <path d={`M${LX - 140},${hem - 260 * melt} L${LX + 130},${hem - 260 * melt} L${LX + 136},${hem} L${LX - 146},${hem} Z`} fill="#2b3440" opacity={0.55 * melt} />
      {/* ice glaze, stiff creases and icicles */}
      {ice > 0.01 && (
        <g opacity={ice}>
          <path d={`M${LX - 142},${hem - 230} L${LX + 132},${hem - 230} L${LX + 138},${hem} L${LX - 148},${hem} Z`} fill={ICEC} opacity={0.45} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${LX - 120 + i * 60},${hem - 220} L${LX - 104 + i * 60},${hem - 20}`} stroke="#eef8fc" strokeWidth={6} opacity={0.8} />
          ))}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={`c${i}`} d={`M${LX - 136 + i * 44},${hem - 4} l14,${34 + (i % 3) * 18} l14,${-34 - (i % 3) * 18} Z`} fill="#e6f4fa" stroke="#a9cfe0" strokeWidth={2} />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <circle key={`g${i}`} cx={LX - 120 + ((i * 67) % 250)} cy={hem - 40 - ((i * 53) % 180)} r={5} fill="#ffffff" opacity={0.6 + 0.4 * Math.sin(t * 5 + i)} />
          ))}
        </g>
      )}
      {/* snow packed on the cuff */}
      {pack > 0.01 &&
        Array.from({ length: 9 }, (_, i) => (
          <ellipse
            key={i}
            cx={LX - 130 + i * 32}
            cy={hem - 14 - (i % 3) * 22}
            rx={26 + (i % 3) * 6}
            ry={14 + (i % 2) * 4}
            fill={melt > 0.5 ? "#e3ecf0" : SNOW}
            stroke="#c9d6de"
            strokeWidth={2}
            opacity={at(pack, [i / 11, i / 11 + 0.2], [0, 1]) * (1 - 0.6 * melt) * (1 - ice * 0.5)}
          />
        ))}
      {/* gaiter over everything */}
      {gaiter > 0.01 && (
        <g opacity={at(gaiter, [0, 0.12], [0, 1])}>
          <path d={`M${LX - 150},${top} L${LX + 140},${top} L${LX + 160},1090 Q${LX + 210},1130 ${LX + 230},1170 L${LX - 160},1170 Z`} fill={GAITER} />
          <path d={`M${LX - 150},${top} L${LX - 70},${top} L${LX - 80},1170 L${LX - 160},1170 Z`} fill={GAITER2} />
          <path d={`M${LX + 20},${top + 20} L${LX + 30},1150`} stroke="#3a3f44" strokeWidth={6} strokeDasharray="22 14" />
          <rect x={LX - 150} y={top - 6} width={290} height={16} rx={6} fill="#33383d" />
          <rect x={LX + 132} y={top - 14} width={22} height={34} rx={8} fill="#555" />
        </g>
      )}
      {/* snow surface */}
      <path d={`M-200,${snowY} Q${LX - 200},${snowY - 30} ${LX},${snowY - 10} Q${LX + 300},${snowY + 10} 1300,${snowY - 20} L1300,2200 L-200,2200 Z`} fill={SNOW} />
      <path d={`M-200,${snowY + 40} Q540,${snowY + 10} 1300,${snowY + 30}`} stroke={SNOW2} strokeWidth={16} fill="none" />
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={(i * 131 + 40) % 1100} cy={snowY + 120 + ((i * 61) % 260)} r={6} fill="#ffffff" opacity={0.5 + 0.3 * Math.sin(t * 3 + i)} />
      ))}
    </g>
  );
};

// Snow kicked up by the step. blocked: it slides off the gaiter.
const Kick: React.FC<{ t: number; t0: number; blocked: boolean; n?: number }> = ({ t, t0, blocked, n = 10 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const s = t0 + i * 0.2;
      const k = (t - s) / 1.0;
      if (k < 0 || k > 1) return null;
      const x0 = LX - 120 + ((i * 53) % 250);
      const peak = blocked ? 600 + ((i * 71) % 300) : 960 + ((i * 37) % 80);
      const y = k < 0.5 ? mix(1300, peak, Math.sin((k / 0.5) * Math.PI * 0.5)) : blocked ? mix(peak, 1320, ((k - 0.5) / 0.5) ** 2) : peak + 10;
      const x = x0 + (blocked && k > 0.5 ? (i % 2 ? 1 : -1) * (k - 0.5) * 300 : 0);
      return <ellipse key={i} cx={x} cy={y} rx={24 + (i % 3) * 8} ry={16 + (i % 2) * 5} fill={SNOW} stroke="#c9d6de" strokeWidth={3} opacity={blocked ? 1 : at(k, [0.5, 1], [1, 0.0])} />;
    })}
  </g>
);

// ============ S1 HOOK MEDIUM: Mark in fresh snow, regular pants (0 - 2.9) ============
const S1: React.FC = () => {
  const t = useT();
  const hh = handheld(t, 0.5);
  const cam: Cam = { x: hh.x + t * 14, y: hh.y, zoom: mix(1.04, 1.1, t / 2.9), rot: hh.rot };
  const g = 1400;
  const p: HikerProps = { x: 500 + t * 26, y: g + 182 * 2.3 - 130, scale: 2.3, phase: t * 3.4, walk: 0.55, lean: 0.12, poles: true, breathe: 0 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="a" treeY={g + 10} blur={2} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g + 60} snow={1} />
        <Subject rimX={5} col="rgba(230,240,255,0.8)">
          <Person {...p} outfit={MARK} expression="neutral" />
          <SnowHems p={p} k={at(t, [0.6, 2.4], [0.3, 1])} />
          <Breath p={p} t={t} />
        </Subject>
        <Svg>
          <path d={`M-200,${g + 150} Q300,${g + 110} 700,${g + 140} Q1000,${g + 160} 1300,${g + 130} L1300,2400 L-200,2400 Z`} fill={SNOW} opacity={0.95} />
        </Svg>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#1e3a32" side="right" />
      </Plane>
      <Particles seed={2391} n={26} col="#ffffff" fall={40} />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="236,236,236" cool="20,40,70" vignette={0.55} />
      <Title text={"His pant cuffs\nfroze solid."} t={t} t0={0} top={110} size={124} />
      <Chip text="Fresh snow, regular pants" t={t} t0={1.4} x={60} y={400} icon="none" big />
    </AbsoluteFill>
  );
};

// ============ S2 CLOSE-UP: snow packs onto the cuff, then melts in (2.9 - 5.15) ============
const S2: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.5);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: at(lt, [0, 0.7], [1.14, 1.05], outExpo), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="b" treeY={1000} blur={12} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-5}>
          <g transform="translate(540,1180) scale(1.35) translate(-540,-1000)">
            <CuffClose t={t} sink={at(t, [2.9, 3.6], [40, 150], outExpo)} pack={at(t, [3.0, 4.3], [0, 1])} melt={at(t, [4.5, 5.15], [0, 0.8])} />
            <Kick t={t} t0={3.0} blocked={false} n={8} />
          </g>
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.6} blur={14}>
        <FrameLeaves col="#1e3a32" side="left" />
      </Plane>
      <Particles seed={2392} n={24} col="#ffffff" fall={40} />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="236,236,236" cool="20,40,70" vignette={0.6} />
      <Chip text="Snow packs on" t={t} t0={3.2} x={60} y={170} icon="x" big />
      <Chip text="Then it melts" t={t} t0={4.55} x={60} y={300} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S3 CLOSE-UP: the wet hem freezes stiff around his ankle (5.15 - 7.4) ============
const S3: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const crack = at(t, [5.45, 5.55, 5.7], [0, 1, 0]);
  const hh = handheld(t, 0.35, crack * 3);
  const cam: Cam = { x: hh.x - 60, y: hh.y - 40, zoom: mix(1.18, 1.26, lt / 2.25), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={STORM} uid="c" treeY={1000} blur={14} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-5} col="rgba(220,236,250,0.8)">
          <CuffClose t={t} sink={40} pack={1} melt={0.8} ice={at(t, [5.3, 6.4], [0, 1], outExpo)} />
        </Subject>
      </Plane>
      <Particles seed={2393} n={30} col="#ffffff" fall={50} />
      <LowScrim />
      <Grade sunX={820} sunY={520} warm="226,232,240" cool="20,40,80" vignette={0.65} />
      <Readout label="PANT CUFFS" value="FROZEN STIFF" ok={false} t={t} t0={5.45} x={60} y={170} />
      <Chip text="Around his ankles" t={t} t0={6.1} x={60} y={420} icon="x" big />
    </AbsoluteFill>
  );
};

// ============ S4 FIX CLOSE-UP: a gaiter goes on over the boot (7.4 - 10.0) ============
const S4: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x, y: hh.y, zoom: mix(1.0, 1.06, lt / 2.6), rot: hh.rot };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WINTER} uid="d" treeY={1100} blur={12} t={t} />
      <Plane cam={cam} depth={1}>
        <Subject rimX={-5}>
          <CuffClose t={t} sink={30} gaiter={at(t, [8.1, 9.0], [0, 1], outExpo)} />
        </Subject>
      </Plane>
      <Particles seed={2394} n={14} col="#ffffff" fall={20} />
      <Rays x={WINTER.sun[0]} y={WINTER.sun[1]} strength={0.2} />
      <LowScrim />
      <Grade sunX={800} sunY={560} warm="255,226,190" vignette={0.55} />
      <Chip text="The fix" t={t} t0={7.5} x={60} y={170} icon="none" big />
      <Chip text="Gaiters over your boots" t={t} t0={8.2} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

// ============ S5 WIDE: deep snow, it stays off the pants and out of the boots (10.0 - 12.6) ============
const S5: React.FC<{ off: number }> = ({ off }) => {
  const lt = useT();
  const t = lt + off;
  const hh = handheld(t, 0.4);
  const cam: Cam = { x: hh.x - lt * 18, y: hh.y, zoom: at(lt, [0, 1.2], [1.12, 1.05], outExpo), rot: hh.rot };
  const g = 1400;
  const p: HikerProps = { x: 640 - lt * 30, y: g + 182 * 2.3 - 130, scale: 2.3, phase: t * 3.0, walk: 0.5, lean: 0.08, poles: true, breathe: Math.sin(t * 2) * 2 };
  return (
    <AbsoluteFill>
      <WinterBackdrop cam={cam} sky={WGOLD} uid="e" treeY={g + 10} t={t} snow={1} />
      <Plane cam={cam} depth={1}>
        <FrostTrail y={g + 60} snow={1} />
        <Subject rimX={6} col="rgba(255,190,120,0.9)">
          <Person {...p} outfit={MARK} expression="happy" flip />
          <GaiterLegs p={{ ...p }} />
        </Subject>
      </Plane>
      <Plane cam={cam} depth={1.7} blur={14}>
        <FrameLeaves col="#1e3a32" side="left" />
      </Plane>
      <Rays x={WGOLD.sun[0]} y={WGOLD.sun[1]} strength={0.3} col="255,214,150" />
      <Particles seed={2395} n={24} col="#ffe7b8" />
      <LowScrim />
      <Grade sunX={760} sunY={640} warm="255,180,100" />
      <Chip text="Snow stays off your pants" t={t} t0={10.15} x={60} y={170} icon="check" big />
      <Chip text="And out of your boots" t={t} t0={11.1} x={60} y={300} icon="check" big />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const lt = useT();
  return (
    <EndCard
      lt={lt}
      cutout="products/hiking-leg-gaiters-cut.png"
      cutoutH={760}
      spec="17 IN (44 CM) · SOLD AS A PAIR"
      name={
        <>
          Hiking Leg
          <br />
          Gaiters
        </>
      }
      nameSize={108}
      price="$19.99"
      save="Save this before the snow"
    />
  );
};

export const V239: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Scene from={0} to={2.98} fadeIn={0} fadeOut={0.08}>
      <S1 />
    </Scene>
    <Scene from={2.9} to={5.23} fadeIn={0.06} fadeOut={0.08}>
      <S2 off={2.9} />
    </Scene>
    <Scene from={5.15} to={7.48} fadeIn={0.06} fadeOut={0.08}>
      <S3 off={5.15} />
    </Scene>
    <Scene from={7.4} to={10.08} fadeIn={0.06} fadeOut={0.08}>
      <S4 off={7.4} />
    </Scene>
    <Scene from={10.0} to={12.7} fadeIn={0.06} fadeOut={0.1}>
      <S5 off={10.0} />
    </Scene>
    <Scene from={12.6} to={17.0} fadeOut={0}>
      <S6 />
    </Scene>
    <Captions
      words={words}
      windows={[
        [0.3, 2.9, 1600],
        [2.9, 5.15, 1600],
        [5.15, 7.4, 1600],
        [7.4, 10.0, 1600],
        [10.0, 12.6, 1600],
      ]}
    />
  </AbsoluteFill>
);
