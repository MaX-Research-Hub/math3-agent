---
title: Le formule in una pagina
---

Un riassunto da tenere aperto mentre fai gli esercizi. Ogni formula è spiegata nel capitolo indicato.

## Punti e distanze

Per $A = (x_1, y_1, z_1)$ e $B = (x_2, y_2, z_2)$ (Capitolo 1):

- vettore da $A$ a $B$: $\overrightarrow{AB} = (x_2 - x_1, y_2 - y_1, z_2 - z_1)$;
- distanza: $AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$;
- punto medio: $\left( \dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}, \dfrac{z_1 + z_2}{2} \right)$;
- sfera di centro $A$ e raggio $r$, cioè l'insieme dei punti a distanza $r$ da $A$: $(x - x_1)^2 + (y - y_1)^2 + (z - z_1)^2 = r^2$.

## Prodotti tra vettori

Per $\mathbf{u} = (u_1, u_2, u_3)$, $\mathbf{v} = (v_1, v_2, v_3)$ e $\mathbf{w}$, con $\theta$ l'angolo tra $\mathbf{u}$ e $\mathbf{v}$ (Capitolo 2):

- prodotto scalare: $\mathbf{u} \cdot \mathbf{v} = u_1 v_1 + u_2 v_2 + u_3 v_3 = \lVert \mathbf{u} \rVert \, \lVert \mathbf{v} \rVert \cos\theta$. È un numero, ed è $0$ quando i vettori sono perpendicolari;
- prodotto vettoriale: $\mathbf{u} \times \mathbf{v} = (u_2 v_3 - u_3 v_2, \ u_3 v_1 - u_1 v_3, \ u_1 v_2 - u_2 v_1)$. È un vettore perpendicolare a tutti e due, ed è nullo quando sono paralleli;
- area del parallelogramma su $\mathbf{u}$ e $\mathbf{v}$: $\lVert \mathbf{u} \times \mathbf{v} \rVert = \lVert \mathbf{u} \rVert \, \lVert \mathbf{v} \rVert \sin\theta$. L'area del triangolo è la metà;
- volume del parallelepipedo su $\mathbf{u}$, $\mathbf{v}$ e $\mathbf{w}$: $\lvert \mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) \rvert$. Il volume del tetraedro è un sesto.

## Rette

- Retta per $A$ con direzione $\mathbf{d}$: $\mathbf{r} = \mathbf{a} + t\mathbf{d}$. In componenti $x = x_1 + t d_1$, $y = y_1 + t d_2$, $z = z_1 + t d_3$ (Capitolo 1).
- Retta per $A$ e $B$: si prende $\mathbf{d} = \overrightarrow{AB}$.
- Due rette sono parallele quando le loro direzioni sono una multipla dell'altra. Se non sono parallele e non si incontrano, sono **sghembe** (Capitolo 1).

## Piani

- Piano di normale $\mathbf{n} = (a, b, c)$ per $A$: $a(x - x_1) + b(y - y_1) + c(z - z_1) = 0$, cioè $ax + by + cz = k$ con $k = \mathbf{n} \cdot \mathbf{a}$ (Capitolo 1).
- Piano per tre punti non allineati $A$, $B$ e $C$: la normale è $\overrightarrow{AB} \times \overrightarrow{AC}$ (Capitolo 2).
- Due piani sono paralleli quando le normali sono una multipla dell'altra, e perpendicolari quando le normali sono perpendicolari.
- Una retta di direzione $\mathbf{d}$ è parallela al piano, o contenuta in esso, quando $\mathbf{n} \cdot \mathbf{d} = 0$. È perpendicolare al piano quando $\mathbf{d}$ è un multiplo di $\mathbf{n}$ (Capitolo 1).
- Distanza del punto $(x_0, y_0, z_0)$ dal piano $ax + by + cz = k$: $\dfrac{\lvert a x_0 + b y_0 + c z_0 - k \rvert}{\sqrt{a^2 + b^2 + c^2}}$ (Capitoli 1 e 2).

## Superfici di secondo grado

In posizione normale, con $a$, $b$ e $c$ positivi (Capitolo 3):

- ellissoide: $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 1$;
- iperboloide a una falda: $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 1$;
- iperboloide a due falde: $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = -1$;
- cono: $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} - \dfrac{z^2}{c^2} = 0$;
- paraboloide ellittico: $z = \dfrac{x^2}{a^2} + \dfrac{y^2}{b^2}$;
- paraboloide iperbolico, o sella: $z = \dfrac{x^2}{a^2} - \dfrac{y^2}{b^2}$.
