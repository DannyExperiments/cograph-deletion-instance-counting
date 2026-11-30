# Q4003: exact fixed-parameter counting of graphs close to cographs

Úrsula Hébert-Johnson, *Efficient Algorithms for Graph Counting and Sampling from a Parameterized Perspective*, UCSB dissertation (2025), [§5.3, printed p. 223, PDF p. 234](https://escholarship.org/content/qt9646w20k/qt9646w20k.pdf#page=234), asks:

> Are there FPT algorithms for counting yes-instances of other vertex deletion problems, such as Cograph Vertex Deletion or Feedback Vertex Set in general graphs?

The preceding page specifies labeled graphs. The cograph half is Q4003. **Theorem:** For every n≥1 and 0≤k≤n, the number of simple graphs on [n] that become P4-free after at most k vertex deletions can be computed deterministically in f(k)n^{O(1)} bit operations. Each graph counts once. This does not resolve the forest/feedback vertex set half.

## Proof

Let E_S be the event that S is an inclusion-minimal set whose deletion makes a simple graph on [n] a cograph, where |S|≤k. Branch on the four vertices of any remaining induced P4. Stop at a cograph or at depth k. Every minimal S is attained by a leaf because one can always choose a vertex in S and minimality forces the process to reach exactly S. There are at most 4^k leaves, so a graph lies in at most 4^k events. Inclusion-exclusion for their union truncates there.

Group families of events by their union. For u≤min(n,k4^k), enumerate all nonempty families F of at most 4^k distinct subsets of [u] of size at most k whose union is [u]. Let I(n,F) count graphs satisfying all their events. Add (-1)^(|F|+1) binom(n,u) I(n,F). The factor chooses the actual union U, which can be relabeled in increasing order. Every labeled family occurs exactly once in this sum. For u=0 use the family {∅}. The number of normalized families depends only on k.

For fixed F put U=[u] and B=[n]∖U. A valid G has G[B] a cograph by heredity. Enumerate the 2^binom(u,2) adjacency patterns on U. Color every vertex of B by its neighborhood in U. This uses 2^u colors and specifies all edges between the two parts. Each colored residual and core pattern defines one labeled graph.

A signature records the colored isomorphism types of all induced subgraphs on one, two or three vertices of G[B]. For T⊆U, any induced P4 in G[B∪T] must use at least one vertex in T. To detect it, take a realized colored type on r≤3 vertices of B (with the empty type at r=0) and any 4−r distinct vertices of T. The type, colors and U pattern determine every edge. This detects P4 exactly because each type is realized on distinct vertices. For S∈F require absence at T=U∖S and presence at T∪{s} for every s∈S. By heredity these reinsertions test inclusion-minimality.

Count the signatures using the canonical cotree with colored, labeled leaves. Every internal node has at least two unordered children. Union and join alternate along internal edges. Uniqueness follows because the union children of a disconnected cograph are its connected components, and the join children of a connected cograph of size at least two are the components of its complement. A signature merge for union or join retains the types from each factor and adds every type of size at most three obtained from a nonempty type in each factor with all cross edges absent or present respectively.

For j∈{union,join}, let R_j(m) count signatures of cotrees with root j, B_j(m) count unordered collections of j-admissible children by signature, and C_j(m) count a single admissible child. A child is a colored leaf at size one or an opposite-root tree at size ≥2. Use one empty signature for B_j(0). To construct R_j(m), choose the size t∈[1,m−1] of the child containing the smallest label, choose its other labels in binom(m−1,t−1) ways and merge a signature from C_j(t) with one from B_j(m−t), multiplying counts. Each collection is counted once. For each m compute both root tables before setting B_j(m)=C_j(m)+R_j(m). The full residual count uses both root tables at size ≥2, colored leaves at size one and the empty state at size zero. Sum counts of passing signatures over core patterns.

The type universe, signature space, family count and core patterns depend only on k. The recurrence takes O(n²) size splits with exact integer arithmetic. All counts have polynomial bit length in n up to an additive function of k, since the colored residual has at most binom(n,2)+un edge and color bits and the family factors depend on k. This gives f(k)n^{O(1)} bit time.

The inclusion-exclusion identity can also be checked pointwise: a graph with a positive number r≤4^k of minimal witnesses contributes the alternating sum over its nonempty witness subfamilies, which is 1. A graph with no witnesses contributes 0. All bit complexity bounds apply also to signed partial sums: the number of normalized families is a function of k and binom(n,u)≤2^n.

In the cotree recurrence, C_j(t), B_j(t), and R_j(t) are tables on a fixed t-element label set, and addition means entrywise addition of counts. The distinguished smallest label makes the split between the first child and the remaining collection unique; no symmetry denominators are needed. At fixed n, graph signatures need distinguish only types of size at most three because a P4 not wholly in the cograph residual must use at least one core vertex.

## Replay and literature

The supplied Node.js script is an exact small-instance diagnostic; it is not a general-(n) implementation. It checks 6 unrestricted rows, 5 full k=1 rows (including constrained counts used to form those rows), and 9 additional fixed families, exhaustively on up to six vertices. Its numeric values in this test range are safely below the exact integer range limit; the theorem's algorithm uses exact bit arithmetic.

- The [official UCSB thesis](https://escholarship.org/uc/item/9646w20k), §§4.3 and 5.3, sets out the bounded-family inclusion-exclusion framework and explicitly leaves the cograph fixed-family subroutine as the missing ingredient. It does not supply that count.
- [Bassino et al., canonical labeled cotrees](https://onlinelibrary.wiley.com/doi/full/10.1002/rsa.21002) give the decomposition and ordinary counting framework; unrestricted enumeration is not the joint count with the required deletion constraints. Finite type recognition is a standard idea; the explicit signature merge and smallest-label rule give the constrained labeled count here.
- [Vertex-deletion decision work](https://doi.org/10.1016/j.jcss.2025.103730) concerns a supplied input graph, not counting the labeled yes-instances on [n]. Scoped searches for the exact result and the Chapter 4 paper title did not locate an earlier solution or a superseding source version. No priority or peer-review certification.

