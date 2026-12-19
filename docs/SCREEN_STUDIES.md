# Screen actions on robot and instrument interfaces

The December 2026 evaluation uses six model identifiers and two API services. Each call gets one current screenshot and action feedback. The task score comes from the simulator or workbench. No model gets the evaluator's state. These tests concern the complete setup, including the action parser, response constraints and service latency.

## Check the released results locally

Run `python3 scripts/verify_screen_studies.py` from this repository. This offline check needs only the Python standard library. It recomputes the model rows, button hits, dispatched actions, reported usage and submitted grades from the exported fields. The original cameras and instruments remain necessary to generate new evidence.

Data are under [dist/research/screen-20261220](../dist/research/screen-20261220). Turn numbers in the extracts start at 1. Cell and PNG numbers start at 0. Hashes refer to the original bytes. The release omits raw provider responses, browser profiles and local configuration.

| File | Unit | Comparison |
| --- | --- | --- |
| api-robots.json | 48 runs | Two tasks, seeds 211 and 212, point or letter dispatch |
| api-procedure.json | 24 runs | Cap removal with the full sequence stated in words |
| api-paired.json | 48 planned slots | Four instrument workflows with a goal or goal plus notes |
| release-controls.json | 10 reference trajectories | Contact at lowering, release and withdrawal |
| study-summary.json | Derived counts | Per-model denominators, requests and outcomes |

## Robots

The model returns a letter and a center point for the same button. The methods share the prompt, require both fields to parse and execute only one. For normalized coordinates multiply x by 1023/1000 and y by 639/1000, then round to the nearest integer with ties to even. The stored button boxes include their boundary pixels. Each run allows 14 decisions and 180 seconds for dispatch. An in-flight skill may finish. Controller skills have privileged pose access. The task tests selection among these operations.

The ID and XY runs have the same seed and button layout. Order alternates. The two histories may diverge. The six models share layouts and each seed also fixes the initial scene. The cap follow-up was added after inspecting interim failures. It gives the solution order without coordinates or button IDs. Match its baseline field to the original cell. The initial menu pixels were verified. Small rendering differences in the camera region are recorded in max_initial_pixel_delta.

In the first four runs the adapter could conflate an execution exception with invalid JSON. This affected cells 0 and 1 after repeated transfer commands. We kept both runs and flagged affected turns. Later runs identify rejected skills separately. The initial plan preserves the earlier hash. For the paired examples, see robot cells 2 and 3, robot cell 34 and procedure cells 2 and 3.

## Instruments

A run allows up to 40 requests or 180 seconds. The instrument screenshot is 1280 by 900. The model sees at most sixteen recent actions or errors. Both prompts allow the original interface hints. The frozen notes are in [research/guidance](../research/guidance). The shared EDS note recommends starting with point analysis, which conflicts with area mapping.

The 48 slots include 44 starts. Nine submitted, 27 stopped without submitting, eight were interrupted and four failed preflight before any request. Only the 36 scored runs enter the pass denominator. Fifteen pairs have both grades. Only two pairs have two submissions. A partial fraction counts passed checks on a submission. It never counts as a completed task unless all required checks pass. None completed. Unknowns remain visible. Three timeouts affected screen capture or input, two contexts lost their runner and three calls ended with transport or response errors.

## Code and scope

`screen_matrix.py`, `robot_binding.py` and `cap_procedure.py` define the runs. `audit_release_contact.py` measures contact during scripted transfers. These live runners use local AutoBio assets, a configured display and provider credentials. They can consume paid quota on another account. The quotas in the saved plans describe this run. For earlier CLI comparisons and Skydive demonstrations, use the separate [evidence archive](https://haochengwang23.github.io/SkydivetoLab/evidence.html).

