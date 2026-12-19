# Which robot outcomes depend on the click rule?

[Explore all 72 paths](https://haochengwang23.github.io/SkydivetoLab/results.html#dispatch). The [replay data](../dist/research/dispatch-20261220.json) link to the [original runs](../dist/research/screen-20261220/api-robots.json) and [procedure follow-up](../dist/research/screen-20261220/api-procedure.json) by source and cell. Run `python3 scripts/verify_dispatch.py` from this repository to recompute the selected buttons and verify the event and outcome summaries offline.

## What was held fixed

Each valid reply names a letter and gives a point on a 0–1000 grid. On a fresh AutoBio scene with the original seed we dispatched each recorded reply by one rule throughout.

- **XY** rounds the scaled coordinates to the nearest pixel on the 1024 × 640 screen. A point outside the buttons does nothing.
- **Fill gaps** gives each button the four nearest pixels of the eight-pixel gap to the neighboring row. The panel's outer boundary stays fixed.
- **ID** executes the operation assigned to the letter. Invalid replies remain invalid.

Replays stop when the controller receives Submit or exhausts the recorded replies. A pass requires both submission and the original simulator predicate. No model is queried after a path diverges. The new states can make later answers inappropriate. This measures sensitivity of recorded paths to the control rule. It cannot predict a live agent's response to a new screen.

We ran 125 MuJoCo 3.3.0 simulations, sharing identical schedules only within the same source trace. All 72 original-rule replays reproduce the accepted operations, simulated timestamps, intermediate predicates, submissions and results. The log retains controller exceptions. Twelve rejected operations in two early traces had been reported as invalid output. In replay all twelve raised AttributeError. Original scores are unchanged. Interrupted compute jobs resumed at the first missing output for each worker. The recorded protocol hash identifies the initial runner. The [serial runner](../scripts/replay_dispatch.py) uses the same dispatch and simulation logic with different worker recycling. In a configured AutoBio environment use `python3 scripts/replay_dispatch.py /tmp/dispatch-new` with an unused output directory for the primary simulation.

## Passes among 12 traces in each group

| Original condition | XY | Fill gaps | ID |
| --- | ---: | ---: | ---: |
| Transfer by XY | **6** | 6 | 7 |
| Transfer by ID | 5 | 5 | **11** |
| Cap removal by XY | **0** | 0 | 0 |
| Cap removal by ID | 0 | 0 | **0** |
| Cap removal with procedure by XY | **6** | 6 | 6 |
| Cap removal with procedure by ID | 5 | 5 | **10** |

Filling gaps changed 18 sequences without changing a single pass or failure. Switching ID traces to XY lost 11 of 21 successes. Going the other way rescued one XY trace. In transfer cell 34 the tube was already in the rack. Kimi named Submit but pointed at Approach.

## When only the cap moves

For transfer cell 10, Kimi named H (Lift) on turn three but the decoded point (879, 337) selected E (Transfer). The body was still in the source rack when the cap moved. The next Transfer was rejected. In the ID run the tube body ended 0.8 mm from the target horizontally. In the XY replay the cap ended 3.3 mm away while the tube body ended 333.3 mm away.

After inspecting that example, we repeated all 42 distinct transfer schedules and recorded positions after each dispatch. Under their original rules two of 24 transfer traces ended with the cap within 15 mm horizontally and the body more than 330 mm away (cells 0 and 1). Proximity of the cap is diagnostic only. AutoBio tests the body against a 15 mm horizontal tolerance and an 829–831 mm height window. The position arrays give the turn, horizontal body error, body height, horizontal cap error and distance between the two body origins in millimeters. Turn zero is initialization.

## Coordinate follow-up

We also read the original GLM-5.4 coordinates directly as pixels in 12 traces. Eleven schedules matched an existing replay of that trace. One new simulation was required for transfer cell 32. Three passed in total, one transfer and two cap removals with the procedure. This post hoc test is separate from the [new pixel prompts](COORDINATE_UNITS.md) and the three primary rules.
