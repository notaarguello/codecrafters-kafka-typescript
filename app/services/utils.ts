import * as fs from "fs";

export const loadToBuffer = (filePath: string) => {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath) : Buffer.alloc(0);
};

// Hex dump helper
export function hexDump(buffer: Buffer, label: string = "Buffer"): void {
  console.log(`\n=== ${label} (${buffer.length} bytes) ===`);
  for (let i = 0; i < buffer.length; i += 16) {
    const slice = buffer.subarray(i, Math.min(i + 16, buffer.length));
    const hex = Array.from(slice)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join(" ");
    const ascii = Array.from(slice)
      .map((b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : "."))
      .join("");
    console.log(
      `${i.toString(16).padStart(4, "0")} | ${hex.padEnd(48)} | ${ascii}`,
    );
  }
  console.log("");
}
