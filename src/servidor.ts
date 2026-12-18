
import { createServer } from "node:http";
import { DEMO, scoreGame, validateRolls } from "./bowling.ts";
import { PAGINA } from "./pagina.ts";
export const PORT = 17730;
export function handle(method: string, path: string, body: string): { status: number; type: string; body: string } {
  if (method === "GET" && path === "/") return { status: 200, type: "text/html", body: PAGINA };
  if (method === "GET" && path === "/api/health") return { status: 200, type: "application/json", body: JSON.stringify({ ok: true, agente: "ara1773", porta: PORT }) };
  if (method === "GET" && path === "/api/demo") return { status: 200, type: "application/json", body: JSON.stringify(scoreGame(DEMO)) };
  if (method === "POST" && path === "/api/score") {
    try {
      const input = JSON.parse(body || "{}");
      const err = validateRolls(input.rolls);
      if (err) return { status: 400, type: "application/json", body: JSON.stringify({ ok: false, error: err }) };
      return { status: 200, type: "application/json", body: JSON.stringify(scoreGame(input)) };
    } catch (e) { return { status: 400, type: "application/json", body: JSON.stringify({ ok: false, error: String(e) }) }; }
  }
  return { status: 404, type: "application/json", body: JSON.stringify({ ok: false, error: "not found" }) };
}
export function serve(): void {
  createServer((req, res) => {
    let body = "";
    req.on("data", c => body += c);
    req.on("end", () => {
      const r = handle(req.method ?? "GET", (req.url ?? "/").split("?")[0], body);
      res.writeHead(r.status, { "content-type": r.type + "; charset=utf-8" });
      res.end(r.body);
    });
  }).listen(PORT, "127.0.0.1", () => console.log(`ARA 1773 Bowling Score Lab at http://127.0.0.1:${PORT}`));
}
