import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const res = join(root, "android/app/src/main/res");
await mkdir(res, { recursive: true });
await cp(join(root, "android-res"), res, { recursive: true });
const manifestPath = join(root, "android/app/src/main/AndroidManifest.xml");
let manifest = await readFile(manifestPath, "utf8");
manifest = manifest.replace(/<application\b[^>]*>/, tag => {
  const clean = tag.replace(/\s+android:(?:icon|roundIcon)\s*=\s*("[^"]*"|'[^']*')/g, "");
  return clean.replace("<application", '<application android:icon="@mipmap/ic_launcher" android:roundIcon="@mipmap/ic_launcher_round"');
});
await writeFile(manifestPath, manifest);
console.log("TimeStamp Android icon installed.");
