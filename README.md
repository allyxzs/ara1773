# ARA 1773 — Bowling Score Lab

[Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="ARA 1773 logo">

> Frame-by-frame scoring, strike and spare rhythm, and the next lane move.

## What it does

Bowling frames, spares and lane adjustments lab. Edit the game JSON: the roll sequence and where the ball missed the pocket.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (deterministic, offline)

```text
frame  1 [10] strike cumulative 20
frame  2 [9,1] spare cumulative 40
frame  3 [10] strike cumulative 68
frame  4 [10] strike cumulative 88
frame  5 [8,2] spare cumulative 107
frame  6 [9,0] open cumulative 116
frame  7 [10] strike cumulative 136
frame  8 [7,3] spare cumulative 156
frame  9 [10] strike cumulative 176
frame 10 [9,1,10] tenth cumulative 196
score 196 | strikes 5 | spares 4 | opens 1 | first-ball avg 9.2
lane adjustment: Ball finishing left/high: move feet 2 boards left, keep the same target.
```

## Run it

```sh
./bin/ara1773 serve
# open http://127.0.0.1:17730
./bin/ara1773 demo
./bin/ara1773 score exemplo/game.json
./bin/ara1773 grafico assets/grafico.svg
```

TypeScript, standard library only, zero dependencies. Interface in English (default), Portuguese and Spanish — switch with the EN/PT/ES pills; the choice is saved in localStorage.

## API

`GET /api/health` → `{"ok":true,"agente":"ara1773","porta":17730}` · `GET /api/demo` · `POST /api/score` with the JSON shown in `exemplo/game.json`.

## Tests

```sh
node --test tests/*.test.ts
make check
```

## Privacy

Local-first: the server binds only to `127.0.0.1:17730`, there is no telemetry, no CDN and no external network call. Your notebook data stays on your machine; the only browser storage is the language preference.

## Honest limits

Lane advice is a starting heuristic; oil pattern and ball reaction on the day decide.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
