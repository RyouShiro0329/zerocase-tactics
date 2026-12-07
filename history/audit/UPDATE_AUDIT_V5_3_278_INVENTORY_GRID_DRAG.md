# v5.3.278 Safehouse bag grid / drag exchange audit

Mother: `ZeroCase_v5.3.277.zip`.

Scope is limited to the Android UI/drag defects reported after v5.3.277: make the 20-slot safehouse bag use the same five-column slot geometry as the 40-slot storage grid, reduce edge auto-scroll speed in both inventory and safehouse drag flows, and resolve the touched half of a multi-slot inventory item so either occupied cell can trigger the same exchange logic.

Save schema remains 9. No item counts, capacities, weapon footprints, combat rules, storage ownership, or map progression are changed.
