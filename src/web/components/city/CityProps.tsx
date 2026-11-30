// 도시 지도의 거리 소품 · 하늘 그림. 모두 (0, 0) = 땅에 닿는 가운데 기준으로 그린다
import { Art } from "../art";

export const NIGHT = {
  sky: "#1E2B57",
  skyLow: "#2A3D72",
  road: "#4A5379",
  roadLine: "#9AA3C4",
  walk: "#9592AE",
  grass: "#4E7B56",
  grassHi: "#5A8A61",
  leaf: "#5E9B5A",
  leafHi: "#76B26A",
  trunk: "#8A5A3C",
  glow: "#FFE08A",
  lamp: "#3A4468",
  river: "#2E4F8F",
} as const;

// 소품 그림은 Higgsfield 로 만든 webp (public/art/city-*.webp). 별은 작고 반짝이는 애니메이션이라 코드로 둔다.
// 지도에서 작게 보이는 소품은 sm(긴 변 128px) 그림을 쓴다.
const Shadow = ({ rx, ry = 2.4, y = 0 }: { rx: number; ry?: number; y?: number }) => <ellipse cx="0" cy={y} rx={rx} ry={ry} fill="#000" opacity=".18" />;

export function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g data-prop="tree" transform={`translate(${x} ${y}) scale(${s})`}>
      <Shadow rx={11} ry={3} />
      <Art name="city-tree" y={1} w={31} res="sm" />
    </g>
  );
}

export function Lamp({ x, y }: { x: number; y: number }) {
  return (
    <g data-prop="lamp" transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="-30" r="13" fill={NIGHT.glow} opacity=".16" />
      <circle cx="0" cy="-30" r="7" fill={NIGHT.glow} opacity=".28" />
      <Art name="city-lamp" y={1} w={9} res="sm" />
    </g>
  );
}

export function Bench({ x, y }: { x: number; y: number }) {
  return (
    <g data-prop="bench" transform={`translate(${x} ${y})`}>
      <Art name="city-bench" y={0.5} w={24} res="sm" />
    </g>
  );
}

export function Bush({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g data-prop="bush" transform={`translate(${x} ${y}) scale(${s})`}>
      <Art name="city-bush" y={0.5} w={19} res="sm" />
    </g>
  );
}

export function Planter({ x, y }: { x: number; y: number }) {
  return (
    <g data-prop="planter" transform={`translate(${x} ${y})`}>
      <Art name="city-planter" y={0.5} w={11} res="sm" />
    </g>
  );
}

export function BusStop({ x, y }: { x: number; y: number }) {
  return (
    <g data-prop="bus-stop" transform={`translate(${x} ${y})`}>
      <Art name="city-bus-stop" x={2} y={0.5} w={52} />
    </g>
  );
}

export function Vending({ x, y }: { x: number; y: number }) {
  return (
    <g data-prop="vending" transform={`translate(${x} ${y})`}>
      <Art name="city-vending" y={0.5} w={16} res="sm" />
    </g>
  );
}

export function Store({ x, y }: { x: number; y: number }) {
  return (
    <g data-prop="store" transform={`translate(${x} ${y})`}>
      <Shadow rx={34} ry={3} y={1} />
      <Art name="city-store" y={1} w={70} />
      <rect x="-26" y="-26" width="52" height="22" fill={NIGHT.glow} opacity=".12" />
    </g>
  );
}

/** 초승달 (r = 옛 원 반지름, 그림 폭 ≈ 2.1r) */
export function Moon({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return (
    <g data-prop="moon" transform={`translate(${x} ${y})`}>
      <circle r={r * 1.6} fill="#FFF3C4" opacity=".06" />
      <circle r={r * 1.25} fill="#FFF3C4" opacity=".08" />
      <Art name="city-moon" anchor="center" w={r * 2.1} res={r < 12 ? "sm" : "full"} />
    </g>
  );
}

export function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g data-prop="cloud" transform={`translate(${x} ${y}) scale(${s})`} opacity=".9">
      <Art name="city-cloud" x={-3} y={1} w={54} />
    </g>
  );
}

export function Star({ x, y, s = 1, i }: { x: number; y: number; s?: number; i: number }) {
  return (
    <path
      className="city-star"
      style={{ animationDelay: `${(i % 7) * 0.45}s` }}
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -3 L.8 -.8 L3 0 L.8 .8 L0 3 L-.8 .8 L-3 0 L-.8 -.8 Z"
      fill="#FFF6D6"
    />
  );
}
