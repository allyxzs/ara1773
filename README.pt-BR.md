# ARA 1773 — Bowling Score Lab

[English](README.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="ARA 1773 logo">

> Pontuação frame a frame, ritmo de strikes e spares e o próximo ajuste de pista.

## O que faz

Bowling frames, spares and lane adjustments lab. Edite o JSON do jogo: a sequência de arremessos e onde a bola errou o pocket.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (determinística, offline)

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

## Como rodar

```sh
./bin/ara1773 serve
# open http://127.0.0.1:17730
./bin/ara1773 demo
./bin/ara1773 score exemplo/game.json
./bin/ara1773 grafico assets/grafico.svg
```

TypeScript, standard library only, zero dependencies. Interface in English (default), Portuguese and Spanish — switch with the EN/PT/ES pills; the choice is saved in localStorage.

## API

`GET /api/health` → `{"ok":true,"agente":"ara1773","porta":17730}` · `GET /api/demo` · `POST /api/score` com o JSON de `exemplo/game.json`.

## Testes

```sh
node --test tests/*.test.ts
make check
```

## Privacidade

Local em primeiro lugar: o servidor escuta só em `127.0.0.1:17730`, sem telemetria, sem CDN e sem chamada externa. Seus dados ficam na sua máquina; o único armazenamento no navegador é a preferência de idioma.

## Limites honestos

O ajuste de pista é uma heurística inicial; o óleo da pista e a reação da bola no dia decidem.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
