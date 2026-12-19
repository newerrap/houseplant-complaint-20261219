import { mkdirSync, writeFileSync } from "fs";

const text =
  "NOTICE OF NON-COMPLIANCE: seven (7) days unwatered. Two (2) leaves have filed for relocation. One (1) has moved in with the radiator. Respond by Friday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf-8");
console.log(`character count: ${text.length}`);
