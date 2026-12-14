import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line: string =
  "Pocket Lint Festival: empty one pocket, crown its tiniest treasure, and display it on a bottle cap like museum art.";

mkdirSync(outputDir, { recursive: true });

const outputPath: string = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${line}\n`, { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);
