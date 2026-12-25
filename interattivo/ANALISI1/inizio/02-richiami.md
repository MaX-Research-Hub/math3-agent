---
title: Che cosa serve sapere
---

Questi enunciati vengono dai Capitoli 1 e 3 dell'opera completa, e i capitoli che seguono li usano. Qui sono riportati senza dimostrazione.

## Valore assoluto

La disuguaglianza $\lvert x - c \rvert < r$ dice che $x$ dista da $c$ meno di $r$, cioè:

$$ \lvert x - c \rvert < r \quad \Longleftrightarrow \quad c - r < x < c + r . $$ {#eq:reals-abs-interval}

::: theorem thm:reals-triangle (Disuguaglianza triangolare)
Per ogni $x$ e $y$ reali, $\lvert x + y \rvert \le \lvert x \rvert + \lvert y \rvert$.
:::

## Insiemi limitati ed estremo superiore

::: definition def:reals-bounded (Insiemi limitati)
Sia $A$ un insieme di numeri reali. Un numero $b$ è un **maggiorante** di $A$ se $a \le b$ per ogni $a \in A$, e un **minorante** di $A$ se $a \ge b$ per ogni $a \in A$. L'insieme $A$ è **limitato superiormente** se ha un maggiorante, **limitato inferiormente** se ha un minorante, e **limitato** se ha entrambi.
:::

::: definition def:reals-supremum (Estremo superiore)
Un numero $s$ è l'**estremo superiore** di $A$ se è un maggiorante di $A$ e se $s \le b$ per ogni maggiorante $b$ di $A$: è il più piccolo dei maggioranti. Si scrive $s = \sup A$. Allo stesso modo l'**estremo inferiore** $\inf A$ è il più grande dei minoranti.
:::

La **completezza** dei numeri reali è questa proprietà: ogni insieme non vuoto e limitato superiormente ha un estremo superiore in $\mathbb{R}$. Nei numeri razionali non vale: i razionali con quadrato minore di 2 non hanno un estremo superiore razionale.

::: proposition prop:reals-sup-approx (Proprietà di approssimazione)
Sia $A$ un insieme non vuoto di numeri reali e sia $s$ un suo maggiorante. Allora $s = \sup A$ se e solo se per ogni $\varepsilon > 0$ esiste un $a \in A$ con $a > s - \varepsilon$.
:::

## Numeri piccoli, interi e razionali

::: corollary cor:reals-one-over-n (Reciproci piccoli)
Per ogni $\varepsilon > 0$ esiste un numero naturale $n \ge 1$ tale che $1/n < \varepsilon$. Allora $1/m < \varepsilon$ per ogni $m \ge n$.
:::

::: definition def:reals-integer-part (Parte intera)
La **parte intera** $\lfloor x \rfloor$ di un numero reale $x$ è il più grande intero $k$ tale che $k \le x$.
:::

::: theorem thm:reals-rationals-dense (Densità dei razionali)
Tra due numeri reali diversi c'è sempre un numero razionale: se $x < y$, esiste un razionale $q$ con $x < q < y$.
:::

::: theorem thm:reals-nth-root (Esistenza delle radici $n$-esime)
Sia $x > 0$ un numero reale e sia $n \ge 1$ un intero. Esiste uno e un solo numero reale $y > 0$ con $y^n = x$.
:::

## Intervalli

::: definition def:reals-interval (Intervalli)
Siano $a \le b$ numeri reali. Gli intervalli limitati di estremi $a$ e $b$ sono
$$ \begin{gathered} [a, b] = \{ x : a \le x \le b \}, \quad (a, b) = \{ x : a < x < b \}, \\[4pt] [a, b) = \{ x : a \le x < b \}, \quad (a, b] = \{ x : a < x \le b \} . \end{gathered} $$
Il primo è chiuso, il secondo è aperto. Gli intervalli non limitati sono le semirette, come $[a, \infty) = \{ x : x \ge a \}$, e tutta la retta $\mathbb{R}$.
:::

::: proposition prop:reals-nested-intervals (Proprietà degli intervalli incassati)
Siano $I_1 \supseteq I_2 \supseteq I_3 \supseteq \dots$ intervalli chiusi e limitati, ciascuno contenuto nel precedente. Allora esiste almeno un punto che appartiene a tutti. Se le lunghezze diventano minori di ogni $\varepsilon > 0$, il punto è uno solo.
:::

## Successioni

Questi enunciati usano il limite di una successione, che è l'argomento del Capitolo 2. Conviene leggerli quando il testo li richiama.

::: theorem thm:monotone-convergence (Teorema di convergenza monotona)
1. Una successione crescente e limitata superiormente converge, e il suo limite è l'estremo superiore dei suoi termini.
2. Una successione decrescente e limitata inferiormente converge, e il suo limite è l'estremo inferiore dei suoi termini.
:::

Una **sottosuccessione** si ottiene scegliendo infiniti termini di una successione, nell'ordine in cui compaiono: $a_{n_1}, a_{n_2}, a_{n_3}, \dots$ con $n_1 < n_2 < n_3 < \dots$

::: theorem thm:bolzano-weierstrass (Teorema di Bolzano-Weierstrass)
Ogni successione limitata di numeri reali ha una sottosuccessione convergente.
:::

Una successione $(a_n)$ è una **successione di Cauchy** se per ogni $\varepsilon > 0$ esiste un $N$ tale che $\lvert a_m - a_n \rvert < \varepsilon$ per ogni $m, n \ge N$: da un certo punto in poi i termini sono tutti vicini tra loro.

::: theorem thm:cauchy-criterion (Criterio di Cauchy)
Una successione di numeri reali converge se e solo se è una successione di Cauchy.
:::
