import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Brand font for images generated with `ImageResponse` (OG image, Apple icon). Read once at build time. */
export async function brandFont() {
  const data = await readFile(join(process.cwd(), "assets/fonts/PlusJakartaSans-ExtraBold.ttf"));
  return [{ name: "Plus Jakarta Sans", data, weight: 800 as const, style: "normal" as const }];
}
