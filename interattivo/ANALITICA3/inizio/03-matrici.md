---
title: Le matrici per il Capitolo 3
---

I primi due capitoli non usano le matrici: puoi leggere questa parte quando arrivi al terzo. Nel libro *Coniche* le stesse idee sono usate con calma per le curve del piano.

Una quadrica è l'insieme dei punti in cui si annulla un polinomio di secondo grado in $x$, $y$ e $z$. I termini di secondo grado formano una **forma quadratica**, che si scrive $\mathbf{x}^{\mathsf T}A\mathbf{x}$ con una matrice simmetrica $A$. Per esempio
$$ x^2 + 2y^2 + 2yz + 2z^2 \quad\text{ha la matrice}\quad A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 1 \\ 0 & 1 & 2 \end{bmatrix} : $$
sulla diagonale stanno i coefficienti dei quadrati, fuori dalla diagonale la metà dei coefficienti di $xy$, $xz$ e $yz$. La matrice $4 \times 4$ indicata con $\hat A$ contiene anche i termini di primo grado e il termine noto.

- Il numero $\lambda$ è un **autovalore** di $A$ se esiste un vettore $\mathbf{v}$ diverso da $\mathbf{0}$ con $A\mathbf{v} = \lambda\mathbf{v}$. La matrice dell'esempio ha autovalori $1$, $1$ e $3$.
- Per il **teorema spettrale** ogni matrice simmetrica si può rendere diagonale con una rotazione degli assi. Sulla diagonale restano gli autovalori, e i termini misti $xy$, $xz$ e $yz$ spariscono.
- La **segnatura** di $A$ è la coppia $(n_+, n_-)$: quanti autovalori sono positivi e quanti sono negativi. La matrice dell'esempio ha segnatura $(3, 0)$.
- La **legge d'inerzia di Sylvester** dice che la segnatura non cambia quando si cambiano le coordinate con una matrice invertibile. Per questo si può usare per distinguere i tipi di superficie.
- Il **rango** di $A$ è $n_+ + n_-$, il numero degli autovalori diversi da $0$.
- Una **trasformazione affine** dello spazio è $\mathbf{x} \mapsto M\mathbf{x} + \mathbf{t}$ con $M$ invertibile. Può allungare, inclinare e spostare una figura: trasforma per esempio una sfera in un ellissoide.
