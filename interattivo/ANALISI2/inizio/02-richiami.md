---
title: Che cosa serve sapere
---

Qui trovi gli enunciati che i due capitoli usano. Tocca un nome per leggere l'enunciato completo.

## Limiti e continuità

- Il limite di una funzione in un punto (@def:function-limit), da destra e da sinistra (@def:one-sided-limit). Il limite esiste quando i due limiti laterali esistono e sono uguali (@prop:cont-two-sides).
- Il limite di una somma, di un prodotto e di un quoziente (@prop:cont-limit-algebra) e il teorema del confronto (@prop:cont-squeeze).
- Una funzione è continua in un punto quando il suo limite è il suo valore (@def:continuous-at). Lo stesso si può dire con le successioni (@thm:sequential-criterion).
- Una funzione continua su un intervallo chiuso ha un massimo e un minimo: è il teorema di Weierstrass (@thm:extreme-value). Una funzione continua su un intervallo assume tutti i valori intermedi (@thm:intermediate-value).
- L'inversa di una funzione continua e strettamente monotona è continua (@thm:continuous-inverse).

## Numeri reali e successioni

::: theorem thm:reals-nth-root (Esistenza delle radici $n$-esime)
Sia $x > 0$ un numero reale e sia $n \ge 1$ un intero. Esiste uno e un solo numero reale $y > 0$ con $y^n = x$.
:::

Una successione $(a_n)$ è una **successione di Cauchy** se per ogni $\varepsilon > 0$ esiste un $N$ tale che $\lvert a_m - a_n \rvert < \varepsilon$ per ogni $m, n \ge N$: da un certo punto in poi i termini sono tutti vicini tra loro.

::: theorem thm:cauchy-criterion (Criterio di Cauchy)
Una successione di numeri reali converge se e solo se è una successione di Cauchy.
:::

::: proposition prop:cpl-geometric-steps (Passi che si accorciano come una progressione geometrica)
Sia $0 \le q < 1$ e sia $C \ge 0$. Se $\lvert a_{n+1} - a_n \rvert \le C q^n$ per ogni $n$, allora $(a_n)$ è una successione di Cauchy.
:::

## Derivate che si dimostrano più avanti

Il Capitolo 16 dell'opera completa definisce le funzioni elementari e dimostra queste derivate:

| Funzione | $\sin x$ | $\cos x$ | $e^x$ | $\ln x$ | $\tan x$ | $\arctan x$ |
| --- | --- | --- | --- | --- | --- | --- |
| Derivata | $\cos x$ | $-\sin x$ | $e^x$ | $1/x$ | $1 + \tan^2 x$ | $1/(1 + x^2)$ |

Gli angoli si misurano in radianti, e $\ln x$ ha senso per $x > 0$.
