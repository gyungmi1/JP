
import { copyFileSync, existsSync } from "node:fs";

const indexFile = "dist/index.html";
const errorFile = "dist/404.html";

if (!existsSync(indexFile)) {
  throw new Error("dist/index.html 파일을 찾을 수 없습니다.");
}

copyFileSync(indexFile, errorFile);

console.log("GitHub Pages용 404.html 생성 완료!");
