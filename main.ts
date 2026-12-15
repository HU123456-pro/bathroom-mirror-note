import { mkdirSync, writeFileSync } from "node:fs";

// A sticky note for the bathroom mirror: warm, dry, and personal.
const entry =
  "You look like someone who survived yesterday on purpose. Brush, breathe, go be quietly unstoppable — coffee's already on.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
