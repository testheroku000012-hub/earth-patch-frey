import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Fixed: Wi-Fi now disconnects only when you are presenting; random dropouts were removed for being inconsistent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
