---
title: Che cosa serve sapere
---

Qui trovi le nozioni sui vettori che i tre capitoli usano. Per i primi due bastano le operazioni con i vettori e le equazioni di rette e piani; il resto serve nel Capitolo 7.

## Vettori

Un vettore di $\mathbb{R}^n$ è un elenco ordinato di $n$ numeri, le sue componenti. Si scrive in riga, $(1, 2, 3)$, o in colonna: è lo stesso vettore. Nel piano e nello spazio si disegna come una freccia che parte dall'origine.

- I vettori si sommano componente per componente, $(1, 2) + (3, -1) = (4, 1)$, e si moltiplicano per un numero nello stesso modo, $3 \, (1, 2) = (3, 6)$.
- Una **combinazione lineare** di $\mathbf{u}$ e $\mathbf{v}$ è un vettore $c\mathbf{u} + d\mathbf{v}$, con $c$ e $d$ numeri. Lo stesso vale per tre o più vettori.
- I vettori $\mathbf{e}_1 = (1, 0)$ e $\mathbf{e}_2 = (0, 1)$ sono la base canonica del piano: $(x, y) = x\mathbf{e}_1 + y\mathbf{e}_2$. Nello spazio si aggiunge il terzo vettore $\mathbf{e}_3 = (0, 0, 1)$ e gli altri due hanno uno zero in più.

## Prodotto scalare

Il **prodotto scalare** di $\mathbf{u}$ e $\mathbf{v}$ è il numero $\mathbf{u} \cdot \mathbf{v} = u_1 v_1 + u_2 v_2 + \cdots + u_n v_n$. La **lunghezza** di $\mathbf{u}$ è $\lVert \mathbf{u} \rVert = \sqrt{\mathbf{u} \cdot \mathbf{u}}$. Se $\theta$ è l'angolo tra due vettori non nulli, allora $\mathbf{u} \cdot \mathbf{v} = \lVert \mathbf{u} \rVert \, \lVert \mathbf{v} \rVert \cos\theta$: il prodotto scalare è 0 esattamente quando i due vettori sono perpendicolari.

L'equazione $ax + by = c$, con $a$ e $b$ non entrambi nulli, descrive una retta del piano perpendicolare al vettore $(a, b)$. Nello spazio, $ax + by + cz = d$ descrive un piano perpendicolare al vettore $(a, b, c)$, che si chiama **vettore normale** del piano.

## Prodotto vettoriale e prodotto misto

Il **prodotto vettoriale** di due vettori dello spazio è il vettore

$$ \mathbf{u} \times \mathbf{v} = (u_2 v_3 - u_3 v_2, \ u_3 v_1 - u_1 v_3, \ u_1 v_2 - u_2 v_1) . $$

::: proposition prop:cross-orthogonal (Il prodotto vettoriale è ortogonale e misura un'area)
Siano $\mathbf{u}$ e $\mathbf{v}$ vettori di $\mathbb{R}^3$. Allora:

1. $(\mathbf{u} \times \mathbf{v}) \cdot \mathbf{u} = 0$ e $(\mathbf{u} \times \mathbf{v}) \cdot \mathbf{v} = 0$;
2. $\lVert \mathbf{u} \times \mathbf{v} \rVert^2 = \lVert \mathbf{u} \rVert^2 \lVert \mathbf{v} \rVert^2 - (\mathbf{u} \cdot \mathbf{v})^2$.

Se $\mathbf{u}$ e $\mathbf{v}$ sono diversi da $\mathbf{0}$ e $\theta$ è l'angolo che formano, allora $\lVert \mathbf{u} \times \mathbf{v} \rVert = \lVert \mathbf{u} \rVert \, \lVert \mathbf{v} \rVert \sin\theta$, che è l'area del parallelogramma su $\mathbf{u}$ e $\mathbf{v}$.
:::

::: remark rem:right-hand (La regola della mano destra)
Punta le dita della mano destra lungo $\mathbf{u}$ e piegale verso $\mathbf{v}$. Se $\mathbf{u} \times \mathbf{v} \neq \mathbf{0}$, il pollice indica il verso di $\mathbf{u} \times \mathbf{v}$. Per esempio $\mathbf{e}_1 \times \mathbf{e}_2 = \mathbf{e}_3$.
:::

::: proposition prop:triple-product (Il prodotto misto)
Siano $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$ vettori di $\mathbb{R}^3$. Allora
$$ \mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = u_1 v_2 w_3 + u_2 v_3 w_1 + u_3 v_1 w_2 - u_1 v_3 w_2 - u_2 v_1 w_3 - u_3 v_2 w_1 , $$
e $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = \mathbf{v} \cdot (\mathbf{w} \times \mathbf{u}) = \mathbf{w} \cdot (\mathbf{u} \times \mathbf{v})$.
:::

Il valore assoluto del prodotto misto è il volume della scatola che ha per spigoli $\mathbf{u}$, $\mathbf{v}$ e $\mathbf{w}$.

## Due teoremi che vengono dopo

Il Capitolo 7 nomina due risultati del Capitolo 6. Servono solo per i commenti alla regola del prodotto, e si possono leggere quando ci arrivi.

Dei vettori sono **linearmente indipendenti** se l'unica loro combinazione lineare uguale al vettore nullo è quella con tutti i coefficienti uguali a 0. **Generano** $\mathbb{R}^n$ se ogni vettore di $\mathbb{R}^n$ è una loro combinazione lineare. Una **base** è un insieme di vettori che ha le due proprietà.

::: theorem thm:invertible-matrix (Teorema della matrice invertibile)
Per una matrice $A$ di tipo $n \times n$ queste affermazioni sono equivalenti:

1. $A$ è invertibile;
2. il sistema $A\mathbf{x} = \mathbf{0}$ ha solo la soluzione $\mathbf{x} = \mathbf{0}$;
3. le colonne di $A$ sono linearmente indipendenti;
4. le colonne di $A$ generano $\mathbb{R}^n$;
5. il rango di $A$ è $n$;
6. la forma a scala ridotta di $A$ è $I$;
7. $A$ è un prodotto di matrici elementari.
:::

::: theorem thm:change-of-basis (Cambio di base)
Sia $P$ la matrice del cambio di base da $\mathcal{B}$ a $\mathcal{B}'$, le cui colonne sono i vettori della nuova base $\mathcal{B}'$ scritti nella base $\mathcal{B}$, e sia $T$ un'applicazione lineare con matrice $[T]_{\mathcal{B}}$ nella vecchia base. Allora la sua matrice nella nuova base è
$$ [T]_{\mathcal{B}'} = P^{-1}\,[T]_{\mathcal{B}}\,P . $$
:::
