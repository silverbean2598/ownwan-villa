// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { ART_RATIO, Art, artUrl, type ArtName } from "./art";
import { RoomScene } from "./RoomScene";
import { DEFAULT_AVATAR } from "../../shared/avatar";

const PUB = path.join(import.meta.dirname, "../../../public");
const NAMES = Object.keys(ART_RATIO) as ArtName[];

describe("소품 그림(webp)", () => {
  it("every_art_has_full_and_small_webp", () => {
    let total = 0;
    for (const n of NAMES) {
      for (const res of ["full", "sm"] as const) {
        const f = path.join(PUB, artUrl(n, res));
        expect(existsSync(f), f).toBe(true);
        total += statSync(f).size;
      }
      expect(ART_RATIO[n] > 0.1 && ART_RATIO[n] < 6, n).toBe(true);
    }
    expect(total).toBeLessThan(2 * 1024 * 1024);
  });

  it("no_stray_files_in_art_folder", () => {
    const files = readdirSync(path.join(PUB, "art")).filter((f) => f.endsWith(".webp"));
    expect(files.sort()).toEqual(NAMES.map((n) => `${n}.webp`).sort());
  });

  it("anchors_bottom_center_and_keeps_ratio", () => {
    const h = renderToStaticMarkup(
      <svg>
        <Art name="city-store" x={10} y={50} w={70} res="sm" />
      </svg>,
    );
    expect(h).toContain('href="/art/sm/city-store.webp"');
    const hh = 70 / ART_RATIO["city-store"];
    expect(h).toContain(`x="-25"`);
    expect(h).toContain(`y="${50 - hh}"`);
  });

  it("room_equipment_uses_art_images", () => {
    const want: Record<string, string[]> = {
      gym: ["equip-gym-platform", "equip-gym-barbell"],
      running: ["equip-treadmill"],
      climbing: ["equip-climbing-wall"],
      jiujitsu: ["equip-jiujitsu-mat"],
      taekwondo: ["equip-taekwondo-mat", "equip-kick-target"],
    };
    for (const [sport, names] of Object.entries(want)) {
      const h = renderToStaticMarkup(<RoomScene sport={sport as never} lit={false} avatar={DEFAULT_AVATAR} />);
      for (const n of names) expect(h, `${sport} ${n}`).toContain(`data-art="${n}"`);
    }
  });
});
