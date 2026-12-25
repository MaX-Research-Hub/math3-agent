---
title: Che cosa serve sapere
---

Qui trovi gli enunciati che i tre capitoli usano. Tocca un nome per leggere l'enunciato completo.

## Continuità e derivate

- Una funzione continua su un intervallo chiuso è limitata, ha un massimo e un minimo (@thm:extreme-value) e assume tutti i valori intermedi (@thm:intermediate-value).
- Su un intervallo chiuso una funzione continua è uniformemente continua (@thm:heine-cantor): è il motivo per cui le funzioni continue sono integrabili.
- La derivata di un prodotto (@thm:derivative-rules) e di una funzione composta (@thm:chain-rule): lette al contrario danno l'integrazione per parti e per sostituzione.
- Il teorema di Lagrange (@thm:mean-value). Una funzione con derivata nulla su un intervallo è costante (@prop:zero-derivative-constant).

## Numeri reali

::: definition def:reals-supremum (Estremo superiore)
Sia $A$ un insieme di numeri reali. Un numero $s$ è l'**estremo superiore** di $A$ se $s$ è un maggiorante di $A$, e $s \le b$ per ogni maggiorante $b$ di $A$. Scriviamo $s = \sup A$. L'**estremo inferiore** $\inf A$ è il più grande dei minoranti.
:::

::: proposition prop:reals-sup-approx (Proprietà di approssimazione)
Sia $A$ un sottoinsieme non vuoto di $\mathbb{R}$ e sia $s$ un maggiorante di $A$. Allora $s = \sup A$ se e solo se per ogni $\varepsilon > 0$ esiste un $a \in A$ con $a > s - \varepsilon$.
:::

::: theorem thm:reals-triangle (Disuguaglianza triangolare)
Per tutti gli $x$ e $y$ reali, $\lvert x + y \rvert \le \lvert x \rvert + \lvert y \rvert$.
:::

::: theorem thm:reals-archimedean (Proprietà archimedea)
Per ogni numero reale $x$ esiste un numero naturale $n$ tale che $n > x$.
:::

::: corollary cor:reals-one-over-n (Reciproci piccoli)
Per ogni $\varepsilon > 0$ esiste un numero naturale $n \ge 1$ tale che $1/n < \varepsilon$. Allora $1/m < \varepsilon$ per ogni $m \ge n$.
:::

::: theorem thm:reals-rationals-dense (Densità dei razionali)
Per ogni coppia di reali $x < y$ esiste un razionale $q$ con $x < q < y$.
:::

## Successioni e serie

::: theorem thm:monotone-convergence (Convergenza delle successioni monotone)
1. Una successione crescente e limitata superiormente converge, e il suo limite è $\sup \{ a_n : n \ge 1 \}$.
2. Una successione decrescente e limitata inferiormente converge, e il suo limite è $\inf \{ a_n : n \ge 1 \}$.
:::

::: theorem thm:bolzano-weierstrass (Teorema di Bolzano-Weierstrass)
Ogni successione limitata di numeri reali ha una sottosuccessione convergente.
:::

Una **serie** $\sum a_n$ converge quando le sue somme parziali $s_n = a_1 + \cdots + a_n$ hanno un limite finito.

::: proposition prop:ser-nonneg-bounded (Serie a termini non negativi)
Sia $a_n \ge 0$ per ogni $n$. Allora $\sum a_n$ converge se e solo se le sue somme parziali sono limitate superiormente. Se non lo sono, $\sum a_n = \infty$.
:::

::: proposition prop:p-series (La serie armonica generalizzata)
Sia $p$ un numero razionale. La serie $\sum_{n=1}^\infty \frac{1}{n^p}$ converge se $p > 1$ e diverge se $p \le 1$.
:::

::: proposition prop:absolute-implies-convergent (La convergenza assoluta implica la convergenza)
Se $\sum \lvert a_n \rvert$ converge, allora anche $\sum a_n$ converge, e $\bigl|\sum_{n=1}^\infty a_n\bigr| \le \sum_{n=1}^\infty |a_n|$.
:::

::: theorem thm:alternating-series-test (Criterio di Leibniz)
Sia $(a_n)$ una successione decrescente con $a_n \to 0$. Allora la serie a segni alterni $\sum_{n=1}^\infty (-1)^{n+1} a_n$ converge. La sua somma è compresa tra due somme parziali consecutive.
:::

## Seno, coseno e tangente

Il Capitolo 16 dell'opera completa definisce le funzioni elementari e ne dimostra le proprietà. Gli angoli si misurano in radianti.

::: proposition prop:sin-sq-add-cos-sq (Relazione fondamentale)
Per ogni $x$ reale, $\sin^2 x + \cos^2 x = 1$. In particolare $|\sin x| \le 1$ e $|\cos x| \le 1$.
:::

::: proposition prop:elem-addition (Formule di addizione)
Per ogni $x$ e $y$ reali,
$$ \sin(x + y) = \sin x \cos y + \cos x \sin y , \qquad \cos(x + y) = \cos x \cos y - \sin x \sin y . $$ {#eq:elem-addition}
:::

::: proposition prop:elem-periodic (Periodi e zeri)
$\sin$ e $\cos$ hanno periodo $2\pi$. Inoltre $\sin x = 0$ esattamente quando $x = k\pi$ con $k$ intero, e $\cos x = 0$ esattamente quando $x = \pi/2 + k\pi$.
:::

::: theorem thm:sin-cos-derivatives (Derivate di seno e coseno)
$\sin$ e $\cos$ sono derivabili su $\mathbb{R}$, con $\sin' = \cos$ e $\cos' = -\sin$.
:::

La **tangente** è $\tan x = \sin x / \cos x$, dove $\cos x \ne 0$. La sua inversa su $(-\pi/2, \pi/2)$ è l'**arcotangente**, e l'inversa del seno su $[-\pi/2, \pi/2]$ è l'**arcoseno**. Le loro derivate sono:

$$ \tan' x = \frac{1}{\cos^2 x} = 1 + \tan^2 x , $$ {#eq:elem-tan-derivative}

$$ \arctan' y = \frac{1}{1 + y^2} , $$ {#eq:elem-arctan-derivative}

e $\arcsin' y = 1/\sqrt{1 - y^2}$ per $-1 < y < 1$.

## Esponenziale, logaritmo e potenze

::: theorem thm:exp-derivative (La derivata dell'esponenziale)
$\exp x = e^x$ è derivabile su $\mathbb{R}$, e $\exp' = \exp$.
:::

::: proposition prop:elem-exp-positive (Segno e ordine)
1. $\exp x \cdot \exp(-x) = 1$, quindi $\exp(-x) = 1/\exp x$.
2. $\exp x > 0$ per ogni $x$, e $\exp x \ge 1 + x$ per ogni $x$.
3. $\exp$ è strettamente crescente su $\mathbb{R}$.
:::

::: definition def:log (Il logaritmo naturale)
Il **logaritmo naturale** $\ln : (0, \infty) \to \mathbb{R}$ è l'inversa di $\exp$: per $y > 0$, $\ln y$ è l'unico reale $x$ tale che $\exp x = y$.
:::

::: theorem thm:elem-log-derivative (La derivata del logaritmo)
$\ln$ è derivabile su $(0, \infty)$, e $\ln' x = 1/x$.
:::

Per $a > 0$ e $x$ reale, la potenza $a^x$ è $\exp(x \ln a)$. Con la regola della catena, per ogni $r$ reale e $x > 0$,

$$ (x^r)' = r x^{r-1} . $$ {#eq:elem-xr-derivative}

::: proposition prop:exp-dominates-polynomials (L'esponenziale vince su ogni potenza)
Per ogni intero $n \ge 0$, $\dfrac{x^n}{e^x} \to 0$ per $x \to \infty$.
:::

::: proposition prop:elem-log-slow (Il logaritmo perde contro ogni potenza)
Per ogni reale $a > 0$, $\dfrac{\ln x}{x^a} \to 0$ per $x \to \infty$, e $x^a \ln x \to 0$ per $x \to 0^+$.
:::

::: proposition prop:elem-hyperbolic (Seno e coseno iperbolici)
Siano $\sinh x = \dfrac{e^x - e^{-x}}{2}$ e $\cosh x = \dfrac{e^x + e^{-x}}{2}$. Per ogni $x$ e $y$ reali:

1. $\sinh' = \cosh$ e $\cosh' = \sinh$.
2. $\cosh^2 x - \sinh^2 x = 1$.
3. $\sinh(x + y) = \sinh x \cosh y + \cosh x \sinh y$ e $\cosh(x + y) = \cosh x \cosh y + \sinh x \sinh y$.
4. $\cosh x \ge 1$, e $\sinh$ è una bigezione strettamente crescente di $\mathbb{R}$ su $\mathbb{R}$.
:::
