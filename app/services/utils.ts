import * as fs from "fs";

export const loadToBuffer = (filePath: string) => {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath) : Buffer.alloc(0);
};
