# Exact fixed-parameter counting for Cograph Vertex Deletion

[![Exact diagnostic](https://github.com/DannyExperiments/cograph-deletion-instance-counting/actions/workflows/diagnostics.yml/badge.svg)](https://github.com/DannyExperiments/cograph-deletion-instance-counting/actions/workflows/diagnostics.yml) [![Partial Lean verification](https://github.com/DannyExperiments/cograph-deletion-instance-counting/actions/workflows/lean.yml/badge.svg)](https://github.com/DannyExperiments/cograph-deletion-instance-counting/actions/workflows/lean.yml) [![PDF build](https://github.com/DannyExperiments/cograph-deletion-instance-counting/actions/workflows/pdf.yml/badge.svg)](https://github.com/DannyExperiments/cograph-deletion-instance-counting/actions/workflows/pdf.yml) [![Repository verification](https://github.com/DannyExperiments/cograph-deletion-instance-counting/actions/workflows/verify.yml/badge.svg)](https://github.com/DannyExperiments/cograph-deletion-instance-counting/actions/workflows/verify.yml) [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24666171-blue)](https://doi.org/10.5281/zenodo.24666171)

A deterministic f(k) poly(n) bit-time algorithm counts labeled simple graphs on [n] that become cographs after at most k vertex deletions. Each eligible graph contributes once.

This answers the cograph clause of dissertation §5.3. Counting yes-instances of general-graph Feedback Vertex Set is outside its scope.

The source is Úrsula Hébert-Johnson's dissertation, §5.3, p. 223. [Institutional source](https://escholarship.org/content/qt9646w20k/qt9646w20k.pdf#page=234)

![A colored residual and its core reconstruct an induced four-vertex path.](figures/core-signature.svg)

## Explore the example in 3D

![Animated proof example](figures/guide.gif)

[Download the offline guide](figures/guide.html) and open it locally to rotate the diagram.

The diagram lifts core vertex 1 above residual vertices 2, 3 and 4. Its orange edge restores the induced four-vertex path.

- [Manuscript PDF](paper/main.pdf) and [LaTeX source](paper/main.tex)
- [Original proof text](proof/PROOF.md) and [catalog provenance](PROVENANCE.md)
- [Reproducibility](REPRODUCIBILITY.md) and [claims and evidence](CLAIMS_EVIDENCE_MATRIX.md)
- [Literature audits](audits/) and [AI disclosure](AI_DISCLOSURE.md)

Catalog entries 129-Q4003. The citation identity is DannyExperiments. Current verification status is recorded in [STATUS.md](STATUS.md).
