import { INK } from "../ink";
import { ART_RATIO, Art } from "../art";

// 축하 장면 소품. 그림은 Higgsfield 로 만든 webp (public/art/cel-*.webp, trophy-*.webp). 반짝이 · 색종이 · 계단 · 선은 코드로 그린다 (계단은 카드 폭에 맞춰 늘어나야 해서)
const line = { stroke: INK, strokeWidth: 1.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const GOLD = "#F6C445";
const GOLD_DARK = "#D9A12A";
const GOLD_HI = "#FCE59A";

/** 반짝이 (네 갈래 별). cx, cy 중심, r 크기 */
export function Sparkle({ cx, cy, r = 6, color = "#F8CE4E", className = "cel-twinkle" }: { cx: number; cy: number; r?: number; color?: string; className?: string }) {
  const k = r * 0.28;
  return (
    <path
      className={className}
      style={{ transformOrigin: `${cx}px ${cy}px` }}
      d={`M${cx} ${cy - r} Q${cx + k} ${cy - k} ${cx + r} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + r} Q${cx - k} ${cy + k} ${cx - r} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - r} Z`}
      fill={color}
    />
  );
}

const CONFETTI = ["#B7A1EA", "#7FC4F0", "#F9A3B5", "#F8CE4E", "#8FDCB2", "#FDB07A"];

/** 색종이: [x, y, 회전] 목록 */
export function Confetti({ pieces }: { pieces: [number, number, number][] }) {
  return (
    <g data-part="confetti">
      {pieces.map(([x, y, rot], i) => (
        // 회전은 바깥 g 속성, 흔들림은 안쪽 rect 의 CSS (CSS transform 이 속성 transform 을 덮어쓰므로 나눈다)
        <g key={i} transform={`rotate(${rot} ${x} ${y})`}>
          <rect
            className="cel-confetti"
            style={{ animationDelay: `${(i % 5) * 0.35}s`, transformOrigin: `${x}px ${y}px` }}
            x={x - 3.5}
            y={y - 2}
            width="7"
            height="4"
            rx="1"
            fill={CONFETTI[i % CONFETTI.length]}
          />
        </g>
      ))}
    </g>
  );
}

/** 리그 1 · 2 · 3위 컵 색 (금 · 은 · 동) */
export const METALS = {
  gold: { fill: GOLD, dark: GOLD_DARK, hi: GOLD_HI },
  silver: { fill: "#CBD3DE", dark: "#9AA6B6", hi: "#EEF2F7" },
  bronze: { fill: "#E2A472", dark: "#B97847", hi: "#F6D2B2" },
} as const;
export type Metal = keyof typeof METALS;

/** 우승컵. (x, y) = 손잡이를 쥔 손 위치(받침 아래 가운데). metal: 금 · 은 · 동 (기본 금). 높이 50 */
export function Trophy({ x, y, metal = "gold" }: { x: number; y: number; metal?: Metal }) {
  const name = `trophy-${metal}` as const;
  const h = 50;
  return (
    <g data-part="trophy" data-metal={metal}>
      <Art name={name} x={x} y={y + 0.5} w={h * ART_RATIO[name]} h={h} />
    </g>
  );
}

/** 이삿짐 상자. (x, y) 가운데, w × h (바닥 = y + h/2 에 놓는다) */
export function Box({ x, y, w = 36, h = 30 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g data-part="box">
      <Art name="cel-box" x={x + 2.5} y={y + h / 2 + 0.5} w={w + 6} />
    </g>
  );
}

/** 화분. (x, y) = 화분 윗면 가운데 (화분 바닥 = y + 17) */
export function Plant({ x, y }: { x: number; y: number }) {
  return (
    <g data-part="plant">
      <Art name="cel-plant" x={x} y={y + 17.5} w={42} />
    </g>
  );
}

/** 계단: 왼쪽 위에서 오른쪽 아래로 내려간다. (x, y) = 맨 위 계단 왼쪽 끝, step 수 */
export function Stairs({ x, y, steps = 5, run = 34, rise = 16, bottom }: { x: number; y: number; steps?: number; run?: number; rise?: number; bottom?: number }) {
  let d = `M${x} ${y}`;
  for (let i = 0; i < steps; i++) d += ` h${run} v${rise}`;
  d += ` V${bottom ?? y + steps * rise + 40} H${x} Z`;
  return (
    <g data-part="stairs">
      <path d={d} fill="#DEDAD8" {...line} />
      {Array.from({ length: steps }, (_, i) => (
        <path key={i} d={`M${x + i * run} ${y + i * rise + 3.5} h${run}`} stroke="#F1EEEC" strokeWidth="3" strokeLinecap="round" />
      ))}
    </g>
  );
}

/** 위로 휘어 오르는 화살표. (x, y) = 화살촉 끝 (오른쪽 위) */
export function UpArrow({ x, y }: { x: number; y: number }) {
  return (
    <g data-part="arrow">
      <Art name="cel-up-arrow" anchor="top" x={x - 15} y={y - 3} w={40} />
    </g>
  );
}

/** "+1" 그림. (x, y) = 옛 글자 기준점(왼쪽 아래) */
export function PlusOne({ x, y }: { x: number; y: number }) {
  return (
    <g data-part="plus-one">
      <Art name="cel-plus-one" anchor="center" x={x + 13} y={y - 8} w={32} />
    </g>
  );
}

/** 놀람 · 깨달음 선 (머리 옆 세 줄). (x, y) 기준, dir 1 = 오른쪽 위로 뻗음, -1 = 왼쪽 위 */
export function Burst({ x, y, dir = 1, color = INK }: { x: number; y: number; dir?: 1 | -1; color?: string }) {
  return (
    <path
      data-part="burst"
      d={`M${x} ${y} l${dir * 7} -5 M${x + dir * 2} ${y - 9} l${dir * 5} -8 M${x - dir * 7} ${y - 12} l${dir * 1.5} -9`}
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  );
}

/** 하이파이브 손뼉 선 (위로 퍼지는 세 줄) */
export function ClapLines({ x, y }: { x: number; y: number }) {
  return <path data-part="clap" d={`M${x} ${y} v-7 M${x - 7} ${y + 2} l-4 -5 M${x + 7} ${y + 2} l4 -5`} stroke={GOLD_DARK} strokeWidth="1.8" strokeLinecap="round" />;
}

/** 펜트하우스 왕관 */
export function Crown({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g data-part="crown" transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Art name="cel-crown" anchor="center" y={-1} w={32} />
    </g>
  );
}

/** 하트. color 를 바꾸면(예: 회색) 그림을 그 느낌으로 물들인다 */
export function Heart({ x, y, s = 1, color = "#F9A3B5" }: { x: number; y: number; s?: number; color?: string }) {
  const grey = color !== "#F9A3B5";
  return (
    <g className="cel-twinkle" data-part="heart" style={{ transformOrigin: `${x}px ${y}px` }}>
      <Art name="cel-heart" anchor="center" x={x} y={y} w={20 * s} res={s < 1.5 ? "sm" : "full"} style={grey ? { filter: "grayscale(1) brightness(1.2)", opacity: 0.85 } : undefined} />
    </g>
  );
}

/** 초승달 (밤 알림) */
export function Moon({ x, y, r = 7 }: { x: number; y: number; r?: number }) {
  return (
    <g data-part="moon">
      <Art name="city-moon" anchor="center" x={x + r * 0.15} y={y} w={r * 2.2} res="sm" />
    </g>
  );
}

/** 하품 입김 동그라미 */
export function Bubbles({ x, y }: { x: number; y: number }) {
  return (
    <g fill="none" stroke="#B9B1AF" strokeWidth="1.1">
      <circle cx={x} cy={y} r="2.6" />
      <circle cx={x - 3} cy={y + 6} r="1.6" />
    </g>
  );
}

/** 발밑 그림자 */
export function Shadow({ x, y, rx = 30, className }: { x: number; y: number; rx?: number; className?: string }) {
  return <ellipse className={className} style={{ transformOrigin: `${x}px ${y}px` }} cx={x} cy={y} rx={rx} ry="4.5" fill="#000" opacity="0.08" />;
}

/** 방장 열쇠 (방장이 됐어요). (x, y) = 고리 가운데, rot 기울기 */
export function Key({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g data-part="key" transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Art name="cel-key" anchor="center" x={11} w={38} />
    </g>
  );
}

/** 불 꺼진 작은 아파트 (해체 · 떠남). (x, y) = 바닥 가운데, floors 2 · 3층 */
export function MiniVilla({ x, y, w = 56, floors = 3 }: { x: number; y: number; w?: number; floors?: number }) {
  return (
    <g data-part="mini-villa">
      <Art name={floors <= 2 ? "cel-mini-villa-2f" : "cel-mini-villa-3f"} x={x} y={y + 0.5} w={w * 0.95} />
    </g>
  );
}

/** 편지 봉투 (입주 신청). (x, y) = 가운데, 하트 봉인 */
export function Letter({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g data-part="letter" transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Art name="cel-letter" anchor="center" w={32} res={s < 1 ? "sm" : "full"} />
    </g>
  );
}

/** 타워팰리스 (타워팰리스 승격 카드): 금색 돔 · 노란 불 켜진 아치 창 · 아치 현관 · 화분. (x, y) = 바닥 가운데, 높이 = 옛 그림과 같게(층 × 13 + 38) */
export function MiniApartment({ x, y, floors = 8 }: { x: number; y: number; w?: number; floors?: number }) {
  const h = 38 + 13 * floors;
  return (
    <g data-part="mini-apartment">
      <Art name="cel-mini-apartment" x={x} y={y + 0.5} w={h * ART_RATIO["cel-mini-apartment"]} h={h} />
    </g>
  );
}
