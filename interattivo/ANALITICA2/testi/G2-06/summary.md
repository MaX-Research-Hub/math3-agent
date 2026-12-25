---
title: Riepilogo
source: content/G2-classical-geometry/06-conics-quadrics/summary.md
source_hash: "6356315a"
translator: agent
reviewed_by: ""
---

- Una conica con fuoco $F$, direttrice $d$ ed eccentricità $e$ è l'insieme dei punti tali che $|PF| = e \operatorname{dist}(P, d)$. È un'ellisse, una parabola o un'iperbole a seconda che $e < 1$, $e = 1$ oppure $e > 1$ (@def:cnq-conic-focus, @def:cnq-eccentricity), e l'ellisse e l'iperbole hanno due fuochi (@thm:cnq-two-foci).
- Le sfere di Dandelin dimostrano che un piano taglia un cono di rotazione secondo una conica (@thm:cnq-dandelin). La tangente a un'ellisse forma angoli uguali con le rette condotte ai fuochi (@prop:cnq-reflective).
- Una conica $q = x^{\mathsf T} A x + 2 b^{\mathsf T} x + c$ ha la matrice $3 \times 3$ $\hat A$ (@def:cnq-conic-matrix). Una trasformazione affine trasforma $\hat A$ per congruenza (@eq:cnq-change), e $q$ è prodotto di due rette esattamente quando $\det \hat A = 0$ (@prop:cnq-degenerate-det).
- Un'isometria trasforma ogni conica in una delle nove forme normali euclidee (@thm:cnq-euclidean-normal-form), determinate da $\operatorname{tr} A$, $\det A$ e $\det \hat A$ (@prop:cnq-invariants).
- A meno di trasformazioni affini, una conica è di uno di nove tipi, determinati dalle segnature di $A$ e $\hat A$ (@thm:cnq-affine-classification). Ogni ellisse è l'immagine di una circonferenza (@cor:cnq-ellipse-image-circle).
- Un punto $P$ di una conica non degenere ha retta tangente $\hat P^{\mathsf T} \hat A \hat x = 0$ (@prop:cnq-tangent). Cinque punti, non quattro su una retta, stanno su una sola conica (@thm:cnq-five-points), e le coniche per quattro punti a tre a tre non allineati formano un fascio con tre coppie di rette (@prop:cnq-pencil).
- L'@alg:cnq-classify determina il tipo di una conica con l'eliminazione simmetrica esatta, e l'@alg:cnq-five-points determina la conica per cinque punti come nucleo di una matrice $5 \times 6$.

## Simboli

| Simbolo | Significato | Sezione |
| --- | --- | --- |
| $e$ | l'eccentricità di una conica | @sec:cnq-conics |
| $\hat x$ | il punto $x$ con la coordinata $1$ aggiunta | @sec:cnq-matrices |
| $\hat A$ | la matrice di una conica | @sec:cnq-matrices |
| $Z(q)$ | l'insieme dei punti di una conica $q$ | @sec:cnq-matrices |
| $(n_+, n_-)$ | la segnatura di una matrice simmetrica | @sec:cnq-affine |
| $s q_1 + t q_2$ | un elemento del fascio generato da $q_1$ e $q_2$ | @sec:cnq-five-points |
