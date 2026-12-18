# ARA 1773 — Bowling Score Lab

[English](README.md) · [Português](README.pt-BR.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="ARA 1773 logo">

> Puntuación frame a frame, ritmo de strikes y spares y el siguiente ajuste de pista.

## Qué hace

Bowling frames, spares and lane adjustments lab. Edita el JSON del juego: la secuencia de tiros y dónde la bola falló el pocket.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (determinista, sin conexión)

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

## Cómo ejecutarlo

```sh
./bin/ara1773 serve
# open http://127.0.0.1:17730
./bin/ara1773 demo
./bin/ara1773 score exemplo/game.json
./bin/ara1773 grafico assets/grafico.svg
```

TypeScript, standard library only, zero dependencies. Interface in English (default), Portuguese and Spanish — switch with the EN/PT/ES pills; the choice is saved in localStorage.

## API

`GET /api/health` → `{"ok":true,"agente":"ara1773","porta":17730}` · `GET /api/demo` · `POST /api/score` con el JSON de `exemplo/game.json`.

## Pruebas

```sh
node --test tests/*.test.ts
make check
```

## Privacidad

Local primero: el servidor escucha solo en `127.0.0.1:17730`, sin telemetría, sin CDN y sin llamadas externas. Tus datos quedan en tu máquina; el único almacenamiento del navegador es la preferencia de idioma.

## Límites honestos

El ajuste de pista es una heurística inicial; el aceite y la reacción de la bola ese día deciden.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
