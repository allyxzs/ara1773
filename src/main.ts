
import { readFileSync, writeFileSync } from "node:fs";
import { DEMO, reportText, scoreGame, validateRolls } from "./bowling.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const [cmd, arg] = process.argv.slice(2);
if (cmd === "--version" || cmd === "version") console.log("ara1773 1.0.0");
else if (cmd === "demo") process.stdout.write(reportText(scoreGame(DEMO)));
else if (cmd === "score") {
  if (!arg) { console.error("usage: ara1773 score <file.json>"); process.exit(1); }
  const input = JSON.parse(readFileSync(arg, "utf8"));
  const err = validateRolls(input.rolls);
  if (err) { console.error(err); process.exit(1); }
  process.stdout.write(reportText(scoreGame(input)));
} else if (cmd === "grafico") {
  if (arg) { writeFileSync(arg, graficoSvg()); console.log("wrote " + arg); }
  else process.stdout.write(graficoSvg());
} else if (cmd === "serve") serve();
else { console.error("usage: ara1773 <demo|score <file.json>|grafico [out.svg]|serve|--version>"); process.exit(1); }
