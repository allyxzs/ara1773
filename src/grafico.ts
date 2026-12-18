
import { DEMO, scoreGame } from "./bowling.ts";
export function graficoSvg(): string {
  const r = scoreGame(DEMO);
  const max = Math.max(...r.frames.map(f => f.cumulative ?? 0), 1);
  let bars = "";
  r.frames.forEach((f, i) => {
    const v = f.cumulative ?? 0; const h = Math.round(v / max * 180);
    const x = 60 + i * 74, y = 240 - h;
    bars += `<rect x="${x}" y="${y}" width="48" height="${h}" rx="9" fill="#f472b6" opacity="${(0.55 + 0.45 * (i + 1) / 10).toFixed(2)}"/><text x="${x + 24}" y="${y - 8}" text-anchor="middle" fill="#eef2f7" font-size="16" font-weight="700" font-family="sans-serif">${v}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 300"><rect width="820" height="300" rx="24" fill="#070b14"/><text x="40" y="44" fill="#eef2f7" font-size="25" font-weight="800" font-family="sans-serif">Cumulative score by frame</text>${bars}<line x1="40" y1="240" x2="780" y2="240" stroke="#334155" stroke-width="2"/></svg>\n`;
}
