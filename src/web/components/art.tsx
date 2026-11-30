import type { SVGProps } from "react";

// 방 운동 기구 · 도시 지도 소품 · 축하 장면 소품 그림 (public/art/<이름>.webp).
// Higgsfield 로 가구와 같은 그림체(파스텔 + 갈색 테두리)로 만들어 투명 배경으로 잘라 냈다: 원본 긴 변 256px, sm/ 128px.
// 값은 그림의 폭 ÷ 높이. 그릴 때 폭만 정하면 높이는 이 비율로 맞춘다.
export const ART_RATIO = {
  "equip-gym-platform": 5.133,
  "equip-gym-plates": 1.349,
  "equip-gym-barbell": 3.232,
  "equip-treadmill": 1.475,
  "equip-climbing-wall": 0.844,
  "equip-jiujitsu-mat": 4.831,
  "equip-taekwondo-mat": 5.196,
  "equip-kick-target": 0.232,
  "city-tree": 0.811,
  "city-bush": 1.233,
  "city-planter": 0.881,
  "city-lamp": 0.244,
  "city-bench": 1.523,
  "city-bus-stop": 1.56,
  "city-vending": 0.67,
  "city-store": 1.772,
  "city-moon": 0.934,
  "city-cloud": 1.799,
  "city-medal": 0.743,
  "city-flag": 1.101,
  "trophy-gold": 0.919,
  "trophy-silver": 0.996,
  "trophy-bronze": 0.947,
  "cel-box": 1.278,
  "cel-plant": 0.858,
  "cel-crown": 1.255,
  "cel-heart": 1.184,
  "cel-key": 2.525,
  "cel-letter": 1.494,
  "cel-mini-villa-3f": 0.608,
  "cel-mini-villa-2f": 0.869,
  "cel-mini-apartment": 0.265,
  "cel-plus-one": 1.292,
  "cel-up-arrow": 1.356,
} as const;

export type ArtName = keyof typeof ART_RATIO;
export type ArtRes = "full" | "sm";

export const ART_BASE = "/art";
export const artUrl = (name: ArtName, res: ArtRes = "full") => `${ART_BASE}/${res === "sm" ? "sm/" : ""}${name}.webp`;

/** 그림 높이 (폭 w 기준) */
export const artH = (name: ArtName, w: number) => w / ART_RATIO[name];

type Anchor = "bottom" | "center" | "top";

/**
 * 그림 한 장을 SVG 안에 그린다. (x, y) 는 anchor 에 따라
 * bottom = 바닥 가운데(기본), center = 한가운데, top = 위 가운데.
 * w 만 주면 높이는 그림 비율로 맞춘다.
 */
export function Art({
  name,
  x = 0,
  y = 0,
  w,
  h,
  anchor = "bottom",
  res = "full",
  ...rest
}: { name: ArtName; x?: number; y?: number; w: number; h?: number; anchor?: Anchor; res?: ArtRes } & Omit<
  SVGProps<SVGImageElement>,
  "x" | "y" | "width" | "height" | "href" | "name"
>) {
  const hh = h ?? artH(name, w);
  const top = anchor === "bottom" ? y - hh : anchor === "center" ? y - hh / 2 : y;
  return (
    <image
      data-art={name}
      href={artUrl(name, res)}
      x={x - w / 2}
      y={top}
      width={w}
      height={hh}
      preserveAspectRatio="none"
      {...rest}
    />
  );
}
