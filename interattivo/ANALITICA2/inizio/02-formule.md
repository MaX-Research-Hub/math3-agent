---
title: Le formule in una pagina
---

Un riassunto da tenere aperto mentre fai gli esercizi. Ogni formula è spiegata e dimostrata nel capitolo indicato.

## Le tre curve in posizione normale

Per l'ellisse e l'iperbole il centro è l'origine e i fuochi $F_1$ e $F_2$ sono i punti $(\pm c, 0)$ (Capitoli 1 e 2).

**Ellisse**: l'insieme dei punti $P$ con $PF_1 + PF_2 = 2a$.

- Equazione: $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$, con $a > b$ e $c^2 = a^2 - b^2$.
- Vertici: $(\pm a, 0)$ e $(0, \pm b)$.
- Eccentricità: $e = \dfrac{c}{a}$, compresa tra $0$ e $1$.
- Direttrici: $x = \pm \dfrac{a}{e}$.

Se $a = b$, i due fuochi coincidono con il centro e la curva è una circonferenza, con $e = 0$ e senza direttrici. Se il denominatore più grande è quello di $y^2$, i fuochi stanno sull'asse $y$.

**Iperbole**: l'insieme dei punti $P$ con $\lvert PF_1 - PF_2 \rvert = 2a$.

- Equazione: $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$, con $c^2 = a^2 + b^2$.
- Vertici: $(\pm a, 0)$.
- Asintoti: $y = \pm \dfrac{b}{a} x$.
- Eccentricità: $e = \dfrac{c}{a}$, maggiore di $1$.
- Direttrici: $x = \pm \dfrac{a}{e}$.
- Iperbole equilatera riferita agli asintoti: $xy = k$, con $k \ne 0$. Se $k > 0$ i vertici sono $(\sqrt{k}, \sqrt{k})$ e $(-\sqrt{k}, -\sqrt{k})$.

## La parabola

La parabola è l'insieme dei punti $P$ che hanno la stessa distanza dal fuoco $F$ e dalla direttrice $\ell$; ha $e = 1$ (Capitolo 2).

- $x^2 = 4fy$: vertice nell'origine, fuoco $(0, f)$, direttrice $y = -f$.
- $y^2 = 4fx$: vertice nell'origine, fuoco $(f, 0)$, direttrice $x = -f$.
- $y = a(x - h)^2 + k$: vertice $(h, k)$, asse $x = h$, fuoco $\left( h, k + \dfrac{1}{4a} \right)$, direttrice $y = k - \dfrac{1}{4a}$.
- $y = ax^2 + bx + c$: è la forma precedente con $h = -\dfrac{b}{2a}$ e $k = c - \dfrac{b^2}{4a}$.

## Curve traslate

Se il centro è $(h, k)$ invece dell'origine, si mette $x - h$ al posto di $x$ e $y - k$ al posto di $y$. Per tornare da un'equazione sviluppata alla forma normale si completano i quadrati (Capitolo 1).

## Che curva è

L'equazione $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$, con $A$, $B$ e $C$ non tutti nulli, è:

- un'ellisse se $4AC - B^2 > 0$;
- una parabola se $4AC - B^2 = 0$;
- un'iperbole se $4AC - B^2 < 0$;

oppure, in ciascun caso, una curva degenere: un punto, una o due rette, nessun punto. Se $B = 0$ basta il segno di $AC$ (Capitolo 1). Il caso degenere si riconosce da un determinante $3 \times 3$ uguale a $0$ (Capitolo 5).

## Tangenti

La tangente nel punto $(x_0, y_0)$ della curva si trova con una sostituzione: $x^2$ diventa $x_0 x$, $y^2$ diventa $y_0 y$, $xy$ diventa $\dfrac{x_0 y + y_0 x}{2}$, $x$ diventa $\dfrac{x + x_0}{2}$ e $y$ diventa $\dfrac{y + y_0}{2}$ (Capitolo 5). A scuola si chiama **formula di sdoppiamento**.

- Ellisse: $\dfrac{x_0 x}{a^2} + \dfrac{y_0 y}{b^2} = 1$.
- Iperbole: $\dfrac{x_0 x}{a^2} - \dfrac{y_0 y}{b^2} = 1$.
- Parabola $y = ax^2 + bx + c$: $\dfrac{y + y_0}{2} = a x_0 x + b \, \dfrac{x + x_0}{2} + c$.

## Altre descrizioni

- Ellisse in forma parametrica: $x = a \cos t$, $y = b \sin t$ (Capitolo 3).
- Conica in coordinate polari, con il fuoco nel polo e la direttrice $x = -p$: $r = \dfrac{ep}{1 - e \cos \theta}$ (Capitolo 4).
