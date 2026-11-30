from textwrap import wrap

subtitle = "Cograph deletion and residual signatures"
title = "Reinserting one core vertex restores the obstruction"
formula = "Core {1}, residual {2, 3, 4}"
alt = (
    "Three residual vertices lie in a lower plane and form the path 2–3–4. "
    "The lifted core vertex 1 attaches only to vertex 2, forming the induced path 1–2–3–4."
)
notes = wrap(
    "Deleting the raised core vertex leaves the three-vertex path 2–3–4, a cograph. "
    "The core color of vertex 2 is {1}; vertices 3 and 4 have empty colors. "
    "Restoring the sole core vertex uses exactly that color edge and produces an "
    "induced four-vertex path. Thus {1} is an inclusion-minimal deletion witness.", 49,
)
core = (-.95,-.38,1.1)
residual = [(-.7,-.45,-.65), (.23,-.15,-.65), (1.03,.57,-.65)]
plane = [(-1.24,-.83,-.65), (1.23,-.83,-.65), (1.23,.84,-.65), (-1.24,.84,-.65)]
lines = [
    ("grid", plane + [plane[0]]),
    ("grid", [core, (core[0],core[1],-.65)]),
    ("curve", residual),
    ("tangent", [core,residual[0]]),
]
dots = [("focus", core)] + [("open", v) for v in residual]
labels = [("1 (core)", core, 6,-19)] + [(str(i), point, 6,7) for i,point in enumerate(residual,2)]
