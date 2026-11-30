# Claims and evidence

| Claim | Evidence and scope |
| --- | --- |
| A deterministic f(k) poly(n) bit-time algorithm counts labeled simple graphs on [n] that become cographs after at most k vertex deletions. Each eligible graph contributes once. | Full argument in the [paper](paper/main.tex). |
| 6 unrestricted counts, 5 full k=1 counts and 9 additional constrained instances, exhaustively checked through six labels | [Finite replay receipt](receipts/finite.txt). The replay is a diagnostic. |
| Single reinsertion detects nonminimality for an upward-closed deletion property, and a four-vertex pattern meeting the core uses at most three residual vertices | [Supporting Lean source](formalization/Supporting.lean) and [axioms receipt](receipts/lean-axioms.txt). These are local lemmas. |
| Source and closest prior art | [Literature review](audits/) and [provenance](PROVENANCE.md). Priority beyond the scoped search remains unverified. |
