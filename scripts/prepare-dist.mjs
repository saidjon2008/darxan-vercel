import { copyFile, mkdir } from "node:fs/promises";

await mkdir("public", { recursive: true });
await copyFile("darxan.html", "public/darxan.html");
await copyFile("darxan-korish.html", "public/darxan-korish.html");
