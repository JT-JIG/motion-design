// Remotion staticFile() only serves public/. Copy pack assets there before dev/render.
import {cpSync, existsSync} from "node:fs";
for (const dir of ["materials", "references"]) {
  if (existsSync(dir)) cpSync(dir, `public/${dir}`, {recursive: true});
}
console.log("assets copied to public/ — use staticFile('materials/...') / staticFile('references/...')");
