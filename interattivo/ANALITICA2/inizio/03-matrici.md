---
title: Le matrici per il Capitolo 5
---

I primi quattro capitoli non usano le matrici: puoi leggere questa parte quando arrivi al quinto. Gli enunciati sono qui senza dimostrazione, perché vengono da volumi universitari. Per una matrice $2 \times 2$ si controllano con un calcolo.

## Prodotti e trasposta

Un punto $(x, y)$ si scrive in colonna. La **trasposta** $A^{\mathsf T}$ di una matrice $A$ si ottiene scambiando righe e colonne, e $A$ è **simmetrica** se $A^{\mathsf T} = A$. La trasposta di una colonna è una riga: $\mathbf{x}^{\mathsf T}\mathbf{y}$ è il prodotto scalare di $\mathbf{x}$ e $\mathbf{y}$. Vale $(AB)^{\mathsf T} = B^{\mathsf T}A^{\mathsf T}$.

Una matrice $Q$ è **ortogonale** se $Q^{\mathsf T}Q = I$, cioè se le sue colonne hanno lunghezza $1$ e sono perpendicolari a due a due. Nel piano le matrici ortogonali sono le rotazioni attorno all'origine e le riflessioni rispetto a una retta per l'origine. Un'isometria del piano è $\mathbf{x} \mapsto Q\mathbf{x} + \mathbf{t}$ con $Q$ ortogonale.

## Forme quadratiche

::: definition def:quadratic-form (Forma quadratica)
Una **forma quadratica** su $\mathbb{R}^n$ è una funzione
$$ q(\mathbf{x}) = \mathbf{x}^{\mathsf T}A\mathbf{x} = \sum_{i=1}^n \sum_{j=1}^n a_{ij}x_ix_j $$
con una matrice simmetrica $A$ di tipo $n \times n$, la matrice della forma.
:::

Per esempio $5x^2 + 4xy + 8y^2$ ha la matrice $\begin{bmatrix} 5 & 2 \\ 2 & 8 \end{bmatrix}$: sulla diagonale stanno i coefficienti dei quadrati, fuori dalla diagonale la metà del coefficiente di $xy$.

## Autovalori e assi

Un numero $\lambda$ è un **autovalore** di $A$ se esiste un vettore $\mathbf{v}$ diverso da $\mathbf{0}$ con $A\mathbf{v} = \lambda\mathbf{v}$; il vettore $\mathbf{v}$ è un **autovettore**. Gli autovalori sono le soluzioni dell'equazione $\det(A - \lambda I) = 0$. Per una matrice $2 \times 2$ l'equazione è $\lambda^2 - (\operatorname{tr} A)\lambda + \det A = 0$, dove la **traccia** $\operatorname{tr} A$ è la somma degli elementi sulla diagonale.

Per la matrice dell'esempio l'equazione è $\lambda^2 - 13\lambda + 36 = 0$, con soluzioni $4$ e $9$. Gli autovettori sono $(2, -1)$ per $4$ e $(1, 2)$ per $9$: sono perpendicolari, e non è un caso.

::: theorem thm:spectral-real (Teorema spettrale)
Una matrice quadrata reale $A$ ha una decomposizione spettrale $A = Q\Lambda Q^{\mathsf T}$, con $Q$ ortogonale e $\Lambda$ diagonale, tutte e due reali, se e solo se $A$ è simmetrica.
:::

Le colonne di $Q$ sono autovettori di $A$, e sulla diagonale di $\Lambda$ ci sono gli autovalori.

::: corollary cor:principal-axes (Assi principali)
Sia $A = Q\Lambda Q^{\mathsf T}$ una decomposizione spettrale della matrice simmetrica $A$, e dai a ogni $\mathbf{x}$ le nuove coordinate $\mathbf{y} = Q^{\mathsf T}\mathbf{x}$, cioè $y_k = \mathbf{q}_k \cdot \mathbf{x}$. Allora
$$ \mathbf{x}^{\mathsf T}A\mathbf{x} = \lambda_1y_1^2 + \lambda_2y_2^2 + \dots + \lambda_ny_n^2 . $$ {#eq:principal-axes}
Le rette di $\mathbf{q}_1, \dots, \mathbf{q}_n$ sono gli **assi principali** della forma.
:::

Nelle nuove coordinate il termine in $xy$ è sparito: la forma dell'esempio diventa $4y_1^2 + 9y_2^2$.

## Cambiare coordinate

::: definition def:form-congruent (Matrici congruenti)
Due matrici $A$ e $A'$ di tipo $n \times n$ sono **congruenti** quando $A' = P^{\mathsf T}AP$ per una matrice invertibile $P$.
:::

Se in $\mathbf{x}^{\mathsf T}A\mathbf{x}$ si sostituisce $\mathbf{x} = P\mathbf{x}'$, si ottiene la forma di matrice $P^{\mathsf T}AP$. Due matrici congruenti descrivono quindi la stessa forma quadratica in due sistemi di coordinate.

::: definition def:form-signature (Segnatura)
Sia $P^{\mathsf T}AP$ una matrice diagonale congruente alla matrice simmetrica $A$. Indica con $n_+$, $n_-$ e $n_0$ quanti dei suoi elementi diagonali sono positivi, negativi e nulli. La coppia $(n_+, n_-)$ è la **segnatura** di $A$ e della sua forma quadratica.
:::

::: theorem thm:form-sylvester (Legge d'inerzia di Sylvester)
I tre numeri $n_+$, $n_-$ e $n_0$ non dipendono dalla matrice diagonale scelta: tutte le matrici diagonali congruenti ad $A$ hanno gli stessi.
:::

Con la decomposizione spettrale si vede che $n_+$ è il numero degli autovalori positivi e $n_-$ quello degli autovalori negativi, contati con la loro molteplicità. La matrice dell'esempio ha segnatura $(2, 0)$.

## Trasformazioni affini

::: definition def:afg-affine-map (Trasformazione affine)
Una **trasformazione affine** del piano è un'applicazione $\mathbf{x} \mapsto M\mathbf{x} + \mathbf{t}$, dove $M$ è una matrice $2 \times 2$ e $\mathbf{t}$ è un vettore. In questo libro $M$ è invertibile. La trasformazione lineare $\mathbf{x} \mapsto M\mathbf{x}$ è la sua **parte lineare**.
:::

Una trasformazione affine manda rette in rette, rette parallele in rette parallele e punti medi in punti medi, e moltiplica tutte le aree per $\lvert \det M \rvert$. Non conserva invece lunghezze e angoli: una circonferenza può diventare un'ellisse.
