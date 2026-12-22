import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copies the bundled picture — a blissful corgi astronaut slurping
// instant ramen with chopsticks in zero gravity, noodles and broth
// droplets floating beside a window over Earth, 1024x1024 JPEG
// content in entry.png — to the output directory for judging.
// Deterministic: same bytes out on every run.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
