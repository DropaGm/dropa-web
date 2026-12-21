import { readFile } from "node:fs/promises";
import { join } from "node:path";

/*
 * Brand font for images generated with `ImageResponse` (OG image, Apple icon).
 *
 * Read at module level, not inside the image functions: with Cache Components,
 * file I/O inside the handler counts as uncached work and makes the image
 * render on every request (and read this file at runtime on the host).
 * At module level the images are prerendered once at build time.
 */
const data = await readFile(join(process.cwd(), "assets/fonts/PlusJakartaSans-ExtraBold.ttf"));

export const brandFonts = [{ name: "Plus Jakarta Sans", data, weight: 800 as const, style: "normal" as const }];
