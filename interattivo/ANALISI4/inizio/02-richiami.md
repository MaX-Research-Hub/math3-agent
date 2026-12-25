---
title: Che cosa serve sapere
---

Qui trovi gli enunciati che i due capitoli usano. Tocca un nome per leggere l'enunciato completo.

## Derivate e integrali

- La derivata di una funzione composta (@thm:chain-rule) e di una funzione inversa (@thm:inverse-derivative).
- Una funzione con derivata nulla su un intervallo è costante (@prop:zero-derivative-constant): quasi tutte le dimostrazioni di unicità si riducono a questo. Il segno della derivata dice se la funzione cresce o decresce (@prop:derivative-sign-monotone).
- Una funzione con derivata limitata non può variare troppo in fretta (@prop:mvt-lipschitz).
- Una funzione continua è integrabile (@thm:continuous-integrable). Le due forme del teorema fondamentale del calcolo (@thm:ftc-first, @thm:ftc-second) trasformano un'equazione differenziale in un'equazione con un integrale.

::: theorem thm:taylor-lagrange (Formula di Taylor con il resto di Lagrange)
Sia $f$ derivabile $n + 1$ volte su un intervallo aperto $I$, e siano $a, x \in I$ con $x \ne a$. Allora esiste un $\xi$ strettamente compreso tra $a$ e $x$ con
$$ f(x) = f(a) + f'(a)(x - a) + \cdots + \frac{f^{(n)}(a)}{n!} (x - a)^n + \frac{f^{(n+1)}(\xi)}{(n+1)!} (x - a)^{n+1} . $$
:::

## Esponenziale, seno e coseno

::: definition def:euler-number (Il numero di Nepero)
Il **numero di Nepero** è il limite $e = \lim_{n \to \infty} \Bigl( 1 + \dfrac{1}{n} \Bigr)^n$.
:::

::: proposition prop:elem-exp-limit (L'esponenziale come limite)
Per ogni $x$ reale, $\lim_{n \to \infty} \Bigl( 1 + \dfrac{x}{n} \Bigr)^n = e^x$.
:::

::: theorem thm:exp-derivative (La derivata dell'esponenziale)
$\exp x = e^x$ è derivabile su $\mathbb{R}$, e $\exp' = \exp$.
:::

::: definition def:log (Il logaritmo naturale)
Il **logaritmo naturale** $\ln : (0, \infty) \to \mathbb{R}$ è l'inversa di $\exp$: per $y > 0$, $\ln y$ è l'unico reale $x$ tale che $\exp x = y$. La sua derivata è $1/x$.
:::

::: theorem thm:sin-cos-derivatives (Derivate di seno e coseno)
$\sin$ e $\cos$ sono derivabili su $\mathbb{R}$, con $\sin' = \cos$ e $\cos' = -\sin$.
:::

::: proposition prop:elem-addition (Formule di addizione)
Per ogni $x$ e $y$ reali,
$$ \sin(x + y) = \sin x \cos y + \cos x \sin y , \qquad \cos(x + y) = \cos x \cos y - \sin x \sin y . $$
:::

La derivata della tangente è

$$ \tan' x = \frac{1}{\cos^2 x} = 1 + \tan^2 x . $$ {#eq:elem-tan-derivative}

## Successioni di funzioni

Le funzioni $f_n$ **convergono uniformemente** a $f$ su un insieme $D$ se per ogni $\varepsilon > 0$ esiste un $N$ tale che $\lvert f_n(x) - f(x) \rvert < \varepsilon$ per ogni $n \ge N$ e per ogni $x \in D$: lo stesso $N$ va bene per tutti i punti. Serve solo per il teorema di esistenza e unicità.

::: theorem thm:uniform-limit-continuous (Limiti uniformi di funzioni continue)
Un limite uniforme su $D$ di funzioni continue su $D$ è una funzione continua su $D$.
:::

::: theorem thm:uniform-limit-integral (Integrali di limiti uniformi)
Siano $f_n$ continue su $[a, b]$, con $f_n \to f$ uniformemente su $[a, b]$. Allora $f$ è continua, e $\int_a^x f_n \to \int_a^x f$ uniformemente per $x \in [a, b]$.
:::

::: theorem thm:weierstrass-m-test (Criterio di Weierstrass)
Siano $u_k : D \to \mathbb{R}$ funzioni, e siano $M_k$ numeri con $|u_k(x)| \le M_k$ per ogni $x \in D$ e ogni $k$. Se $\sum M_k$ converge, allora $\sum u_k$ converge uniformemente su $D$.
:::

::: theorem thm:bolzano-weierstrass (Teorema di Bolzano-Weierstrass)
Ogni successione limitata di numeri reali ha una sottosuccessione convergente.
:::

::: theorem thm:simpson-error (L'errore della regola di Simpson)
Sia $f$ derivabile quattro volte su $[a, b]$, con $\lvert f^{(4)}(x) \rvert \le M_4$ per ogni $x$. La regola di Simpson con $n$ pezzi uguali di ampiezza $h$, $n$ pari, calcola $\int_a^b f$ con un errore al massimo $\dfrac{(b - a) h^4}{180} M_4$.
:::

## Funzioni di due variabili

Servono solo per le equazioni esatte, nel Capitolo 2. Una funzione $F(x, y)$ ha due **derivate parziali**: $F_x$ si calcola derivando rispetto a $x$ come se $y$ fosse una costante, e $F_y$ derivando rispetto a $y$ come se $x$ fosse una costante. Per esempio, se $F(x, y) = x^2 y + y^3$, allora $F_x = 2xy$ e $F_y = x^2 + 3y^2$. La funzione è di classe $C^1$ se le due derivate parziali esistono e sono continue, e di classe $C^2$ se lo sono anche le loro derivate parziali.

::: theorem thm:schwarz (Teorema di Schwarz)
Se $F$ è di classe $C^2$ su un insieme aperto del piano, l'ordine delle derivate non conta: $F_{xy} = F_{yx}$.
:::

::: theorem thm:implicit-function-two-variables (Teorema della funzione implicita in due variabili)
Sia $F$ di classe $C^1$ su un insieme aperto del piano, e sia $(a, b)$ un punto con $F(a, b) = 0$ e $F_y(a, b) \ne 0$. Allora vicino a $(a, b)$ la curva $F(x, y) = 0$ è il grafico di una funzione $y = \varphi(x)$ di classe $C^1$, e
$$ \varphi'(x) = -\frac{F_x\big(x, \varphi(x)\big)}{F_y\big(x, \varphi(x)\big)} . $$
:::

::: definition def:conservative-field (Campo conservativo)
Un campo vettoriale continuo $(P, Q)$ su un insieme aperto del piano è un **campo conservativo** se esiste una funzione $f$ di classe $C^1$ con $f_x = P$ e $f_y = Q$. La funzione $f$ è un **potenziale** del campo.
:::

::: definition def:closed-field (Campo chiuso)
Un campo vettoriale $(P, Q)$ di classe $C^1$ su un insieme aperto del piano è un **campo chiuso** se $\dfrac{\partial P}{\partial y} = \dfrac{\partial Q}{\partial x}$.
:::

::: theorem thm:poincare-lemma (Campi chiusi su insiemi stellati)
Un insieme è stellato rispetto a un suo punto $\mathbf{c}$ se contiene il segmento da $\mathbf{c}$ a ogni altro suo punto. Un campo chiuso su un insieme aperto e stellato è conservativo.
:::

::: definition def:angle-field (Campo angolare)
Il **campo angolare** è il campo vettoriale $\Big( \dfrac{-y}{x^2 + y^2}, \ \dfrac{x}{x^2 + y^2} \Big)$ sul piano senza l'origine. È chiuso ma non è conservativo.
:::
