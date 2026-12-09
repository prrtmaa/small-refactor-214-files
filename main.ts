import fs from "node:fs";
import path from "node:path";

const MESSAGE: string = "chore: small refactor, 214 files; spot-checked 3";

function validateMessage(message: string): void {
  if (message.includes("\n") || message.includes("\r")) {
    throw new Error("Output message must be a single line with no newlines.");
  }
  const byteLength: number = Buffer.byteLength(message, "utf8");
  if (byteLength !== 48) {
    throw new Error(`Expected 48 UTF-8 bytes, got ${byteLength}.`);
  }
}

function main(): void {
  validateMessage(MESSAGE);
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
  const outFile: string = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, MESSAGE, { encoding: "utf8", mode: 0o644 });
  fs.chmodSync(outFile, 0o644);
}

main();
