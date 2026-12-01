// Shared pieces for the dog-in-the-car videos (V255 muddy dog in the front seat, V256 dog bolted at the trailhead).
// Big side-view car (facing right) with front and rear doors that open toward the camera, the padded harness from V226,
// the seat belt tether (our Dog Car Seat Belt: black webbing, bungee section, silver snap hook, buckle tongue) and mud on a dog.
import React from "react";

// ---------- car (local units: 1000 long, ground at y = 0, front at +x) ----------
const BODY = "M-505,-70 L-508,-200 Q-505,-236 -462,-242 L-424,-248 L-366,-378 Q-356,-396 -332,-396 L150,-396 Q176,-396 192,-380 L306,-262 L452,-242 Q506,-232 508,-182 L508,-70 Z";
const REAR_DOOR = { x0: -196, x1: 26 };
const FRONT_DOOR = { x0: 26, x1: 292 };
const REAR_OPEN = "M-196,-372 L26,-372 L26,-84 L-196,-84 Z";
const FRONT_OPEN = "M26,-372 L150,-372 Q166,-372 176,-360 L270,-262 L292,-252 L292,-84 L26,-84 Z";

// Seat points in local car units (where a dog stands / a buckle sits).
export const REAR_SEAT_Y = -168; // top of the rear cushion
export const FRONT_SEAT_Y = -172;
export const REAR_BUCKLE: [number, number] = [-150, -176];

export const carPt = (x: number, y: number, s: number, q: [number, number]): [number, number] => [x + q[0] * s, y + q[1] * s];

const Interior: React.FC<{ front?: boolean }> = ({ front }) =>
  front ? (
    <g>
      <path d={FRONT_OPEN} fill="#24282d" />
      {/* through the far window */}
      <path d="M40,-360 L148,-360 Q160,-360 168,-350 L246,-272 L40,-272 Z" fill="#b8c7d2" opacity={0.55} />
      {/* dashboard + steering wheel */}
      <path d="M200,-262 L292,-250 L292,-200 L210,-214 Z" fill="#1a1d20" />
      <ellipse cx={236} cy={-246} rx={14} ry={46} fill="none" stroke="#111315" strokeWidth={12} transform="rotate(-22 236 -246)" />
      {/* driver seat: back + cushion */}
      <path d="M44,-176 L30,-330 Q34,-352 56,-352 L84,-350 Q100,-346 100,-328 L96,-180 Z" fill="#4a5058" />
      <path d="M40,-186 L224,-186 Q238,-184 238,-170 L238,-152 L40,-152 Z" fill="#555c64" />
      <path d="M40,-152 L238,-152 L238,-140 L40,-140 Z" fill="#2c3035" />
    </g>
  ) : (
    <g>
      <path d={REAR_OPEN} fill="#24282d" />
      <path d="M-186,-360 L16,-360 L16,-272 L-186,-272 Z" fill="#b8c7d2" opacity={0.5} />
      {/* rear bench: back + cushion */}
      <path d="M-196,-170 L-196,-322 Q-192,-340 -172,-338 L-130,-332 Q-116,-328 -118,-312 L-128,-176 Z" fill="#4a5058" />
      <path d="M-196,-182 L10,-182 Q24,-180 24,-166 L24,-148 L-196,-148 Z" fill="#555c64" />
      <path d="M-196,-148 L24,-148 L24,-136 L-196,-136 Z" fill="#2c3035" />
      {/* seat belt buckle with its red button */}
      <rect x={REAR_BUCKLE[0] - 12} y={REAR_BUCKLE[1] - 16} width={24} height={30} rx={5} fill="#16181a" />
      <rect x={REAR_BUCKLE[0] - 6} y={REAR_BUCKLE[1] - 13} width={12} height={7} rx={2} fill="#c8322b" />
    </g>
  );

// A door panel drawn compressed toward its front hinge (open 0..1).
const DoorPanel: React.FC<{ x0: number; x1: number; open: number; body: string; shade: string; front?: boolean }> = ({ x0, x1, open, body, shade, front }) => {
  if (open <= 0) return null;
  const k = 1 - 0.72 * open;
  const top = front ? `M${x0},-372 L150,-372 Q166,-372 176,-360 L270,-262 L${x1},-252` : `M${x0},-372 L${x1},-372`;
  return (
    <g transform={`translate(${x1},0) scale(${k},${1 + 0.07 * open}) translate(${-x1},0)`}>
      <path d={`${top} L${x1},-74 L${x0},-74 Z`} fill={body} stroke="rgba(0,0,0,0.35)" strokeWidth={3} />
      <path d={front ? `M${x0 + 12},-360 L148,-360 Q160,-360 168,-350 L246,-272 L${x0 + 12},-272 Z` : `M${x0 + 12},-360 L${x1 - 12},-360 L${x1 - 12},-272 L${x0 + 12},-272 Z`} fill="#9fb8c8" />
      <path d={`M${x0},-130 L${x1},-130 L${x1},-74 L${x0},-74 Z`} fill={shade} />
      <rect x={x0 + 20} y={-236} width={46} height={10} rx={4} fill={shade} />
    </g>
  );
};

export const BigCar: React.FC<{
  x: number;
  y: number;
  s?: number;
  body?: string;
  shade?: string;
  front?: number;
  rear?: number;
  frontIn?: React.ReactNode; // screen-space content drawn inside the open front door (behind the door panel)
  rearIn?: React.ReactNode;
  snow?: number;
  mud?: number;
}> = ({ x, y, s = 1, body = "#5d7488", shade = "#465a6c", front = 0, rear = 0, frontIn, rearIn, snow = 1, mud = 0 }) => {
  const T = `translate(${x},${y}) scale(${s})`;
  return (
    <g>
      <g transform={T}>
        <ellipse cx={0} cy={4} rx={560} ry={22} fill="rgba(0,0,0,0.28)" />
        <path d={BODY} fill={body} />
        <path d="M-508,-70 L508,-70 L508,-128 L-508,-128 Z" fill={shade} />
        {/* windows */}
        <path d="M-346,-372 L-208,-372 L-208,-270 L-396,-270 Z" fill="#9fb8c8" />
        <path d="M-186,-372 L16,-372 L16,-270 L-186,-270 Z" fill="#9fb8c8" />
        <path d="M38,-372 L148,-372 Q162,-372 172,-360 L262,-270 L38,-270 Z" fill="#9fb8c8" />
        <path d="M-330,-366 L-300,-366 L-360,-276 L-380,-276 Z" fill="#ffffff" opacity={0.35} />
        <path d="M60,-366 L84,-366 L44,-300 L40,-320 Z" fill="#ffffff" opacity={0.3} />
        {/* pillars and door seams */}
        <rect x={-206} y={-380} width={20} height={300} fill={body} />
        <rect x={16} y={-380} width={22} height={300} fill={body} />
        <path d={`M${REAR_DOOR.x0},-380 L${REAR_DOOR.x0},-76 M${REAR_DOOR.x1},-380 L${REAR_DOOR.x1},-76 M${FRONT_DOOR.x1},-250 L${FRONT_DOOR.x1},-76`} stroke="rgba(0,0,0,0.35)" strokeWidth={3} />
        <rect x={-176} y={-232} width={46} height={10} rx={4} fill={shade} />
        <rect x={46} y={-232} width={46} height={10} rx={4} fill={shade} />
        {/* lights */}
        <rect x={488} y={-226} width={20} height={26} rx={6} fill="#fff4cc" />
        <rect x={-508} y={-230} width={18} height={36} rx={5} fill="#c8322b" />
        {/* roof snow */}
        {snow > 0 && <path d="M-356,-392 Q-100,-420 170,-394 L150,-388 L-330,-386 Z" fill="#f3f6f8" opacity={snow} />}
        {/* mud splash along the sills */}
        {mud > 0 && (
          <g opacity={mud} fill="#6b5236">
            {[-420, -360, -250, -120, 60, 200, 380].map((mx, i) => (
              <ellipse key={i} cx={mx} cy={-92 - (i % 3) * 8} rx={40 + (i % 2) * 18} ry={10} />
            ))}
          </g>
        )}
        {rear > 0 && <path d={REAR_OPEN} fill="#24282d" />}
        {front > 0 && <path d={FRONT_OPEN} fill="#24282d" />}
        {rear > 0 && <Interior />}
        {front > 0 && <Interior front />}
        {/* wheels */}
        {[-330, 332].map((wx) => (
          <g key={wx}>
            <circle cx={wx} cy={-76} r={80} fill="#1b1d1f" />
            <circle cx={wx} cy={-76} r={40} fill="#9aa3a6" />
            <circle cx={wx} cy={-76} r={14} fill="#5d6468" />
          </g>
        ))}
      </g>
      {rear > 0 && rearIn}
      {front > 0 && frontIn}
      <g transform={T}>
        <DoorPanel {...REAR_DOOR} open={rear} body={body} shade={shade} />
        <DoorPanel {...FRONT_DOOR} open={front} body={body} shade={shade} front />
      </g>
    </g>
  );
};

// ---------- dog extras (dog local units, same transform as Dog) ----------
export const HARN = "#1d1f22";
const TRIM = "#b9bfc4";

// Harness back ring in screen units.
export const dogRing = (x: number, y: number, s: number, flip = false): [number, number] => [x + (flip ? -1 : 1) * 54 * s, y - 150 * s];

export const Harness: React.FC<{ x: number; y: number; s: number; flip?: boolean }> = ({ x, y, s, flip }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    <rect x={2} y={-136} width={20} height={76} rx={8} fill={HARN} />
    <path d="M12,-132 L12,-64" stroke={TRIM} strokeWidth={2.4} strokeDasharray="5 4" />
    <path d="M36,-134 Q96,-134 100,-100 Q100,-70 66,-64" stroke={HARN} strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d="M36,-134 Q96,-134 100,-100 Q100,-70 66,-64" stroke={TRIM} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.9} />
    <rect x={-10} y={-146} width={74} height={20} rx={9} fill={HARN} stroke={TRIM} strokeWidth={2.4} />
    <path d="M8,-146 Q28,-172 48,-146" stroke={HARN} strokeWidth={7} fill="none" strokeLinecap="round" />
    <rect x={4} y={-96} width={16} height={12} rx={2} fill="#3a3d40" />
    <circle cx={54} cy={-150} r={5.5} fill="none" stroke="#c9ced2" strokeWidth={3} />
  </g>
);

// Mud on a standing dog: lower legs, belly and a few splashes (amount 0..1).
export const Mud: React.FC<{ x: number; y: number; s: number; flip?: boolean; k?: number }> = ({ x, y, s, flip, k = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={k}>
    {[62, -52].map((hx) => (
      <g key={hx} fill="#5e4630">
        <path d={`M${hx - 12},-42 Q${hx},-50 ${hx + 12},-40 L${hx + 13},-2 L${hx - 13},-2 Z`} />
        <ellipse cx={hx + 6} cy={-2} rx={15} ry={8} />
      </g>
    ))}
    <path d="M-60,-70 Q-20,-58 30,-66 Q60,-62 70,-72 Q40,-56 0,-58 Q-40,-56 -60,-70 Z" fill="#5e4630" opacity={0.85} />
    {[[-30, -84, 6], [20, -88, 5], [80, -96, 4], [-70, -94, 5], [110, -150, 4]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill="#5e4630" opacity={0.8} />
    ))}
  </g>
);

// Muddy paw print (screen units).
export const Paw: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number }> = ({ x, y, s = 1, rot = 0, o = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} fill="#5e4630" opacity={o}>
    <ellipse cx={0} cy={8} rx={16} ry={13} />
    <ellipse cx={-17} cy={-10} rx={6} ry={8} />
    <ellipse cx={-6} cy={-18} rx={6} ry={8} />
    <ellipse cx={6} cy={-18} rx={6} ry={8} />
    <ellipse cx={17} cy={-10} rx={6} ry={8} />
  </g>
);

// ---------- the product: seat belt tether ----------
export const TETHER = "#17191b";
export const METAL = "#c9ced2";

// Strap from a to b with a bungee (scrunched) middle section. w = strap width in screen px.
export const Tether: React.FC<{ a: [number, number]; b: [number, number]; w?: number; sag?: number }> = ({ a, b, w = 10, sag = 30 }) => {
  const cx = (a[0] + b[0]) / 2;
  const cy = Math.max(a[1], b[1]) + sag;
  const P = (k: number): [number, number] => [(1 - k) ** 2 * a[0] + 2 * (1 - k) * k * cx + k * k * b[0], (1 - k) ** 2 * a[1] + 2 * (1 - k) * k * cy + k * k * b[1]];
  const pts = Array.from({ length: 13 }, (_, i) => P(0.3 + i * 0.035));
  const mid = "M" + pts.map((q) => `${q[0]},${q[1]}`).join(" L");
  return (
    <g>
      <path d={`M${a[0]},${a[1]} Q${cx},${cy} ${b[0]},${b[1]}`} stroke={TETHER} strokeWidth={w} fill="none" strokeLinecap="round" />
      <path d={`M${a[0]},${a[1]} Q${cx},${cy} ${b[0]},${b[1]}`} stroke="#dfe3e6" strokeWidth={w * 0.14} strokeDasharray={`${w * 0.5} ${w * 0.6}`} fill="none" opacity={0.75} />
      {/* bungee: thicker, ribbed section */}
      <path d={mid} stroke={TETHER} strokeWidth={w * 1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={mid} stroke="#3a3e44" strokeWidth={w * 1.6} strokeDasharray={`${w * 0.22} ${w * 0.38}`} fill="none" />
      <path d={mid} stroke="#dfe3e6" strokeWidth={w * 0.14} strokeDasharray={`${w * 0.3} ${w * 0.5}`} fill="none" opacity={0.6} />
    </g>
  );
};

// Swivel snap hook (screen units), hook pointing down from (x, y). open 0..1 = gate pressed open.
export const SnapHook: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: number }> = ({ x, y, s = 1, rot = 0, open = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-14} y={-28} width={28} height={18} rx={4} fill="none" stroke={METAL} strokeWidth={6} />
    <circle cx={0} cy={-4} r={6} fill={METAL} />
    <path d="M0,2 L0,40 Q0,62 18,62 Q36,62 36,44 L36,30" stroke={METAL} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d={`M6,10 L${30 - open * 18},${30 + open * 6}`} stroke="#9aa1a6" strokeWidth={6} strokeLinecap="round" />
    <path d="M-4,4 L-4,36" stroke="#ffffff" strokeWidth={2} opacity={0.6} />
  </g>
);
