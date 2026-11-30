import { useId } from "react";
import type { ThemeId } from "../../../shared/premium";
import { furnitureUrl, type FurnitureRes } from "../furniture";
import { floorPt, type Geom } from "./Box";

// 크리스마스 테마(프리미엄): 눈꽃 · 호랑가시 벽지, 가랜드, 리스, 벽난로, 선물 더미, 눈사람, 러그.
// 그림은 가구와 같은 그림체로 Higgsfield 에서 만든 것(public/furniture/xmas-*.webp, 작은 방 칸은 sm/).
// 장식은 테마에 딸려 있어 가구 5칸(벽 2 · 바닥 3)을 비켜 놓는다.
//   보통 방: 벽난로 = 뒷벽 가운데 · 리스 = 창문 · 선물 = 앞 왼쪽 구석 · 눈사람 = 앞 가운데 오른쪽
//   펜트하우스: 벽난로 = 뒷벽 왼쪽 가운데 · 리스 = 야경 창 · 선물 = 소파 왼쪽 · 눈사람 = 앞 오른쪽

/** 그림 가로:세로 (잘라 낸 원본 기준) */
export const XMAS_RATIO = { wreath: 877 / 901, garland: 1281 / 228, fireplace: 792 / 963, gifts: 779 / 818, snowman: 640 / 869, rug: 1204 / 379 };

const img = (name: string, res: FurnitureRes) => furnitureUrl(`xmas-${name}`, res);

/** 벽지 무늬(SVG pattern, 이음매 없는 그림 한 장을 깐다). Box 의 defs 안에 넣고 벽면을 url(#id) 로 덮는다. u = 뒷벽 높이 / 54 */
export function ThemePaper({ id, theme, lit, u, x, y, res = "full" }: { id: string; theme: ThemeId; lit: boolean; u: number; x: number; y: number; res?: FurnitureRes }) {
  if (theme !== "xmas") return null;
  // 그림 한 장에 무늬가 4 × 4. 무늬 하나가 뒷벽 높이의 약 1/4.5
  const P = 48 * u;
  return (
    <pattern id={id} data-part="wallpaper-pattern" patternUnits="userSpaceOnUse" width={P} height={P} patternTransform={`translate(${x} ${y})`}>
      <image href={img(lit ? "paper" : "paper-night", res)} width={P} height={P} preserveAspectRatio="none" />
    </pattern>
  );
}

/** 테마가 켜진 보통 방의 징두리 · 걸레받이 색(옅은 산타 빨강). 펜트하우스는 원래 나무색 그대로 */
export const XMAS_TRIM = {
  lit: { wain: "#F4D3CA", base: "#C9806F" },
  unlit: { wain: "#2E3563", base: "#4A3E58" },
};

/** 가랜드 자리: 뒷벽 위끝을 따라 벽 폭 가득 */
function garlandBox(g: Geom, u: number) {
  const bw = g.bx1 - g.bx0;
  const w = bw * 0.98;
  const h = w / XMAS_RATIO.garland;
  return { x: g.bx0 + (bw - w) / 2, y: g.by0 + 0.6 * u, w, h };
}

const BULB_COLORS = ["#FFD166", "#FFB86B", "#FFE9A0"];

/** 가랜드 위 전구 자리 (밤에 빛나는 점). 그림의 처진 곡선을 따라 고르게 */
export function garlandBulbs(g: Geom, u: number) {
  const { x, y, w, h } = garlandBox(g, u);
  const swags = 3;
  const out: { x: number; y: number; color: string }[] = [];
  const n = 18;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const local = (t * swags) % 1;
    out.push({ x: x + w * t, y: y + h * (0.35 + 0.42 * 4 * local * (1 - local)), color: BULB_COLORS[i % BULB_COLORS.length] });
  }
  return out;
}

/** 뒷벽 위끝을 따라 늘어진 초록 가랜드 */
export function Garland({ g, u, res = "full" }: { g: Geom; u: number; res?: FurnitureRes }) {
  const b = garlandBox(g, u);
  return <image data-part="xmas-garland" href={img("garland", res)} x={b.x} y={b.y} width={b.w} height={b.h} preserveAspectRatio="none" />;
}

/** 리스. (cx, cy) = 가운데, r = 반지름(그림 폭의 반) */
export function Wreath({ cx, cy, r, res = "full" }: { cx: number; cy: number; r: number; res?: FurnitureRes }) {
  const w = r * 2;
  const h = w / XMAS_RATIO.wreath;
  return <image data-part="xmas-wreath" href={img("wreath", res)} x={cx - w / 2} y={cy - h / 2} width={w} height={h} preserveAspectRatio="none" />;
}

/** 바닥 장식 그림 (가구 좌표: 바닥 가운데가 (0,0)). 발밑에 옅은 그림자 */
function FloorPic({ name, w, part, res }: { name: keyof typeof XMAS_RATIO; w: number; part: string; res: FurnitureRes }) {
  const h = w / XMAS_RATIO[name];
  return (
    <g data-part={part}>
      <ellipse cx={0} cy={-0.3} rx={w * 0.46} ry={1.4} fill="#3A2420" opacity="0.18" />
      <image href={img(name, res)} x={-w / 2} y={-h} width={w} height={h} preserveAspectRatio="none" />
    </g>
  );
}

/** 가구 좌표의 장식 폭 */
export const XMAS_W = { fireplace: 30, gifts: 24, snowman: 19 };

/** 벽난로(바닥 가운데가 (0,0)). 불은 늘 타고, 선반에 양말 두 짝 · 초 */
export const Fireplace = ({ res = "full" }: { res?: FurnitureRes }) => <FloorPic name="fireplace" w={XMAS_W.fireplace} part="xmas-fireplace" res={res} />;
/** 선물 더미 */
export const Gifts = ({ res = "full" }: { res?: FurnitureRes }) => <FloorPic name="gifts" w={XMAS_W.gifts} part="xmas-gifts" res={res} />;
/** 눈사람 인형 */
export const Snowman = ({ res = "full" }: { res?: FurnitureRes }) => <FloorPic name="snowman" w={XMAS_W.snowman} part="xmas-snowman" res={res} />;

/** 크리스마스 러그: 캐릭터 발밑 바닥에 납작하게 깐다. (cx, cy) = 가운데, rx = 가로 반지름 */
export function XmasRug({ cx, cy, rx, res = "full" }: { cx: number; cy: number; rx: number; res?: FurnitureRes }) {
  const w = rx * 2;
  // 방 바닥 원근에 맞춰 그림보다 조금 더 납작하게
  const h = (w / XMAS_RATIO.rug) * 0.8;
  return <image data-part="xmas-rug" href={img("rug", res)} x={cx - rx} y={cy - h / 2} width={w} height={h} preserveAspectRatio="none" />;
}

/** 밤에 빛나는 것: 벽난로 불빛(바닥까지 번짐) · 가랜드 전구 */
export function XmasGlow({ g, u, bulbs, fire }: { g: Geom; u: number; bulbs: boolean; fire: { x: number; y: number; s: number } | null }) {
  const id = useId().replace(/:/g, "");
  // 벽난로 그림에서 불 아궁이 가운데: 바닥에서 그림 높이의 약 22%
  const fh = XMAS_W.fireplace / XMAS_RATIO.fireplace;
  return (
    <g data-part="xmas-glow">
      <defs>
        <radialGradient id={`${id}f`}>
          <stop offset="0" stopColor="#FFC46B" stopOpacity="0.6" />
          <stop offset="0.5" stopColor="#FFB04F" stopOpacity="0.22" />
          <stop offset="1" stopColor="#FFB04F" stopOpacity="0" />
        </radialGradient>
      </defs>
      {fire && (
        <>
          <ellipse cx={fire.x} cy={fire.y - fh * 0.22 * fire.s} rx={24 * fire.s} ry={16 * fire.s} fill={`url(#${id}f)`} />
          <ellipse cx={fire.x} cy={fire.y + 4 * fire.s} rx={30 * fire.s} ry={7 * fire.s} fill={`url(#${id}f)`} />
        </>
      )}
      {bulbs &&
        garlandBulbs(g, u).map((b, i) => (
          <g key={i}>
            <circle cx={b.x} cy={b.y} r={2.2 * u} fill={b.color} opacity="0.3" />
            <circle cx={b.x} cy={b.y} r={0.55 * u} fill="#FFF6D6" opacity="0.9" />
          </g>
        ))}
    </g>
  );
}

/** 바닥 장식 자리(가로 a, 깊이 f). hug 이면 그쪽 옆벽에 붙인다 */
export type DecorSpot = { a: number; f: number; hug?: "left" };

/** 테마 장식 배치: 보통 방 / 펜트하우스 */
export function xmasLayout(penthouse: boolean) {
  return penthouse
    ? { fireA: 0.42, gifts: { a: 0.66, f: 0.2 } as DecorSpot, snowman: { a: 0.74, f: 0.94 } as DecorSpot }
    : { fireA: 0.5, gifts: { a: 0, f: 0.88, hug: "left" } as DecorSpot, snowman: { a: 0.63, f: 0.95 } as DecorSpot };
}

/** 바닥 자리(a, f)에 폭 w(가구 좌표) 장식을 놓을 방 좌표 x, y. 상자 테두리 안쪽으로 */
export function decorPoint(g: Geom, spot: DecorSpot, w: number, s: number, margin: number) {
  const [px, y] = floorPt(g, spot.a, spot.f);
  const x0 = g.bx0 * (1 - spot.f) + margin;
  const x1 = g.bx1 + (g.W - g.bx1) * spot.f - margin;
  const half = (w / 2) * s;
  const x = spot.hug === "left" ? x0 + half : Math.min(Math.max(px, x0 + half), x1 - half);
  return { x, y };
}

/** 창문 위 리스 자리 (보통 방 창문 / 펜트하우스 야경 창) */
export function wreathSpot(g: Geom, penthouse: boolean) {
  const bw = g.bx1 - g.bx0;
  const bh = g.by1 - g.by0;
  if (penthouse) {
    const wx = g.bx1 - bw * 0.3;
    const ww = bw * 0.24;
    return { cx: wx + ww / 2, cy: g.by0 + bh * 0.34, r: Math.min(ww * 0.28, bh * 0.15) };
  }
  const w = bw * 0.2;
  const x = g.bx0 + bw * 0.66;
  const y = g.by0 + bh * 0.18;
  const h = bh * 0.34;
  return { cx: x + w / 2, cy: y + h * 0.46, r: Math.min(w * 0.36, h * 0.42) };
}
