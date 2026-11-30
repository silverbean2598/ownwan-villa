import type { Sport } from "../../../shared/sports";
import { furnitureUrl, type FurnitureRes } from "../furniture";
import { FURNITURE_IMG } from "../furniture/art";
import { Art } from "../art";

// 종목별 운동 기구. 캐릭터 발 위치를 (0,0)으로, 캐릭터 키 ≈ 58 단위 기준으로 그린다.
const INK = "#5B4640";
/** 러닝머신 벨트 점선 [시작 x, 끝 x, y] (그림 속 벨트 윗면에 맞춘 값) */
const BELT = [-20, 20, -1.4] as const;
const line = { stroke: INK, strokeWidth: 1.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** 기구 발밑 옅은 그림자 */
const Shadow = ({ w, x = 0 }: { w: number; x?: number }) => <ellipse cx={x} cy="2.6" rx={w / 2} ry="2.4" fill={INK} opacity="0.14" />;
export function Equipment({ sport, lit, res = "full" }: { sport: Sport; lit: boolean; res?: FurnitureRes }) {
  switch (sport) {
    case "gym":
      // 검은 고무 바닥판. 운동 중이면 원판 두 장을 옆에 세워 두고, 잘 때는 바벨을 판 위에 내려 둔다
      return (
        <g data-equip="gym">
          <Shadow w={62} />
          <Art name="equip-gym-platform" y={4} w={60} res={res} />
          {lit ? <Art name="equip-gym-plates" x={36} y={1} w={14} res={res} /> : <Art name="equip-gym-barbell" y={0} w={52} res={res} />}
        </g>
      );
    case "running":
      // 옆에서 본 러닝머신. 벨트 위 점선이 흘러가 달리는 느낌을 준다
      return (
        <g data-equip="running">
          <Shadow w={66} />
          <Art name="equip-treadmill" x={7} y={10} w={72} res={res} />
          <line className="belt" x1={BELT[0]} y1={BELT[2]} x2={BELT[1]} y2={BELT[2]} stroke="#8E9198" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.8" />
        </g>
      );
    case "pilates":
      // 켜진 방은 캐릭터 그림에 리포머가 들어 있어 그리지 않는다. 잘 때는 가구 "리포머" 그림이 옆에 놓여 있다
      return (
        <g data-equip="pilates">
          <FurnitureImg id="reformer" res={res} />
        </g>
      );
    case "yoga":
      // 켜진 방은 캐릭터 그림에 매트가 있다. 잘 때는 돌돌 말아 세워 둔 라벤더 매트 + 요가 블록 (자는 캐릭터 발끝 오른쪽)
      return (
        <g data-equip="yoga">
          <Shadow w={10} x={3} />
          <rect x="-1" y="-25" width="8" height="25" rx="1.5" fill="#C8B2EE" {...line} />
          <path d="M-1 -18 H7 M-1 -6 H7" stroke="#A98FD8" strokeWidth="0.9" />
          <ellipse cx="3" cy="-25" rx="4" ry="1.8" fill="#D9C8F4" {...line} strokeWidth={1} />
          <path d="M3 -25.6 a1.3 0.6 0 1 1 -0.1 0" fill="none" stroke="#A98FD8" strokeWidth="0.7" />
          <line x1="0.6" y1="-22" x2="0.6" y2="-3" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" opacity="0.5" />
          <FurnitureImg id="yoga-blocks" res={res} x={15} k={0.65} />
        </g>
      );
    case "hometraining":
      // 켜진 방은 캐릭터 그림에 매트 · 휴대폰이 있다. 잘 때는 가구 "스텝박스" 그림
      return (
        <g data-equip="hometraining">
          <FurnitureImg id="step-box" res={res} />
        </g>
      );
    case "climbing":
      return (
        <g data-equip="climbing">
          <Shadow w={78} />
          <Art name="equip-climbing-wall" y={3} w={62} res={res} />
        </g>
      );
    case "jiujitsu":
      // 회색 매트. 잘 때(가드 자세가 아닐 때)는 더미가 매트 위에 서 있다
      return (
        <g data-equip="jiujitsu">
          <Shadow w={96} />
          <Art name="equip-jiujitsu-mat" y={5} w={94} res={res} />
          {!lit && <Dummy x={-20} y={-1} res={res} />}
        </g>
      );
    case "taekwondo":
      // 파랑 · 빨강 겨루기 매트 + 스탠드 킥 미트
      return (
        <g data-equip="taekwondo">
          <Shadow w={84} />
          <Art name="equip-taekwondo-mat" y={5} w={84} res={res} />
          <Art name="equip-kick-target" x={34} y={1} w={10.5} res={res} />
        </g>
      );
  }
  // 종목을 더하면 여기서 타입 오류가 난다: 위에 기구를 그려 넣을 것
  const missing: never = sport;
  return missing;
}

/** 가구 그림(webp)을 기구로 그린다: 가구와 같은 크기(× k), 발밑 그림자. (x,0) = 바닥 가운데 */
function FurnitureImg({ id, res, x = 0, k = 1 }: { id: string; res: FurnitureRes; x?: number; k?: number }) {
  const [w0, h0] = FURNITURE_IMG[id];
  const [w, h] = [w0 * k, h0 * k];
  return (
    <g data-part={id}>
      <ellipse cx={x} cy="-0.6" rx={w * 0.42} ry={Math.max(1.6, w * 0.06)} fill={INK} opacity="0.16" />
      <image href={furnitureUrl(id, res)} x={x - w / 2} y={-h} width={w} height={h} preserveAspectRatio="none" />
    </g>
  );
}

/** 주짓수 그래플링 더미 (잘 때 매트 옆에 둔다). 가구 "그래플링 더미" 그림을 같이 쓴다. (x,y) = 바닥 가운데 */
function Dummy({ x, y, res }: { x: number; y: number; res: FurnitureRes }) {
  const h = 44;
  const w = h * (241 / 272);
  return (
    <g data-part="dummy">
      <ellipse cx={x} cy={y - 0.6} rx={w * 0.42} ry="2.2" fill={INK} opacity="0.16" />
      <image href={furnitureUrl("grappling-dummy", res)} x={x - w / 2} y={y - h} width={w} height={h} preserveAspectRatio="none" />
    </g>
  );
}
