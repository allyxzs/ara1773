
export interface GameInput { rolls: number[]; miss?: string }
export interface FrameReport { frame: number; rolls: number[]; cumulative: number | null; kind: string }
export interface Report {
  headline: string; score: number; frames: FrameReport[]; strikes: number;
  spares: number; opens: number; firstBallAvg: number; adjustment: string;
}
export const DEMO: GameInput = { rolls: [10, 9, 1, 10, 10, 8, 2, 9, 0, 10, 7, 3, 10, 9, 1, 10, 10, 9], miss: "left" };

export function validateRolls(rolls: number[]): string | null {
  if (!Array.isArray(rolls) || rolls.length === 0) return "rolls must be a non-empty array";
  for (const r of rolls) if (!Number.isInteger(r) || r < 0 || r > 10) return `invalid roll ${r}`;
  return null;
}

export function scoreGame(input: GameInput): Report {
  const rolls = input.rolls ?? [];
  const frames: FrameReport[] = [];
  let i = 0, total = 0, strikes = 0, spares = 0, opens = 0;
  const firstBalls: number[] = [];
  for (let f = 1; f <= 10; f++) {
    if (i >= rolls.length) { frames.push({ frame: f, rolls: [], cumulative: null, kind: "pending" }); continue; }
    if (f < 10) {
      firstBalls.push(rolls[i]);
      if (rolls[i] === 10) {
        strikes++;
        const bonus = (rolls[i + 1] ?? 0) + (rolls[i + 2] ?? 0);
        total += 10 + bonus;
        frames.push({ frame: f, rolls: [10], cumulative: total, kind: "strike" });
        i += 1;
      } else {
        const a = rolls[i], b = rolls[i + 1] ?? 0;
        if (a + b === 10) { spares++; total += 10 + (rolls[i + 2] ?? 0); frames.push({ frame: f, rolls: [a, b], cumulative: total, kind: "spare" }); }
        else { opens++; total += a + b; frames.push({ frame: f, rolls: [a, b], cumulative: total, kind: "open" }); }
        i += 2;
      }
    } else {
      const rest = rolls.slice(i, i + 3);
      firstBalls.push(rest[0] ?? 0);
      if (rest[0] === 10) strikes++;
      else if ((rest[0] ?? 0) + (rest[1] ?? 0) === 10) spares++;
      else opens++;
      total += rest.reduce((s, v) => s + v, 0);
      frames.push({ frame: 10, rolls: rest, cumulative: total, kind: rest[0] === 10 ? "strike" : "tenth" });
      i += rest.length;
    }
  }
  const miss = (input.miss ?? "pocket").toLowerCase();
  const adjustment =
    miss === "left" ? "Ball finishing left/high: move feet 2 boards left, keep the same target."
    : miss === "right" ? "Ball finishing right/light: move feet 2 boards right or slow the speed a touch."
    : "Pocket hits: hold the line, watch for transition and move 1 board when it starts finishing high.";
  const firstBallAvg = firstBalls.length ? Math.round(100 * firstBalls.reduce((s, v) => s + v, 0) / firstBalls.length) / 100 : 0;
  return { headline: `${total} · ${strikes} strikes · ${spares} spares`, score: total, frames,
    strikes, spares, opens, firstBallAvg, adjustment };
}

export function reportText(r: Report): string {
  const lines = r.frames.map(f => `frame ${String(f.frame).padStart(2)} [${f.rolls.join(",")}] ${f.kind} cumulative ${f.cumulative ?? "-"}`);
  lines.push(`score ${r.score} | strikes ${r.strikes} | spares ${r.spares} | opens ${r.opens} | first-ball avg ${r.firstBallAvg}`);
  lines.push(`lane adjustment: ${r.adjustment}`);
  return lines.join("\n") + "\n";
}
