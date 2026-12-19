> **v0.1.14** · Six models on robot and instrument tasks. [Compare results and replay five traces](https://haochengwang23.github.io/SkydivetoLab/results.html) or [verify the trial records](docs/SCREEN_STUDIES.md). The cap follow-up provides a complete procedure. The earlier ScienceCUA study evaluates one component.

<div align="center">
  <img src="dist/mark.svg" width="48" alt="SkydivetoLab logo">
  <h1>SkydivetoLab</h1>
  <p><strong>Skydive in the science lab.</strong></p>
  <p>Scientific robot tasks, instrument workflows and recorded screen-agent trials.</p>
  <p><strong>English</strong> · <a href="README.zh-CN.md">简体中文</a></p>
  <p><a href="https://haochengwang23.github.io/SkydivetoLab/">Website</a> · <a href="https://haochengwang23.github.io/SkydivetoLab/demos.html">Demos</a> · <a href="docs/AGENT_QUICKSTART.md">Run an agent</a> · <a href="docs/SETUP.md">Setup guide</a></p>
  <p><sub>v0.1.12 · Open scientific task platform</sub></p>
</div>

[![Skydive dual-arm pipetting: hold the tube, aspirate and withdraw](dist/media/dual-arm-pipetting-preview.jpg)](dist/media/dual-arm-pipetting-preview.mp4)

SkydivetoLab lets screen-operating agents complete scientific tasks through the same visible controls a person uses. Choose a task, observe the cameras or instrument display, act, and export the result.

The platform currently offers **7 robot tasks**, **7 scientific instrument workflows** and **3 browser experiments**, with a shared task directory, Chinese/English interface, recorded demonstrations and a results dashboard.

The current release has **17 active task entries, 12 attempted active tasks and 55 retained Skydive attempts**. A single-page showcase groups instrument families and opens workbenches in place. Robot previews replay logged commands at 60 fps in 10–20 seconds, omitting agent waiting; original screen recordings remain available.

The new **beaker transport** trial completes pickup, transport, placement and withdrawal and passes all four checks. [Run record](evidence/skydive-beaker-transport-seed17.json) · [Original screen recording](dist/media/skydive-beaker-transport-seed17-1x.mp4).

## December 18–19 evaluation update

The platform has 17 active task entries and 55 retained Skydive attempts: six selected historical demonstrations, 39 prospective instrument attempts and ten original AutoBio robot attempts (five tube transfers and five cap removals). Seven instrument attempts used a subsequently retired task and are audit evidence only, excluded from agent comparisons. One recorder setup error is recorded separately.

| Task | Goal only | Static procedural notes |
| --- | ---: | ---: |
| EDS point analysis | 3/3 | 3/3 |
| SEM preparation | 1/3 | 3/3 |
| XRD preparation | 3/3 | 3/3 |
| Retired EDS mixed-branch maps | audit only | audit only |

The initial XRD and SEM acquisition attempts each missed one declared check. A second prespecified cohort uses a uniform 180-s budget and three repetitions per task: EDS point 3/3, audited Area composite 3/3, SEM acquisition 0/3 (one missing check each), and XRD acquisition 0/3 (angle-button interaction check S4 missing). These are checker outcomes, not independent scientific-output certification. One extra EDS mapping diagnostic preserves 26 clicks across 3 page-document sessions, exposing a Retake-induced checker reset. Old EDS map click counts are unavailable after reload; they are not evidence of zero agent actions. The new logger retains cross-document events. A subsequent [EDS task audit](docs/evaluation/EDS_AUDIT_20261219.md) found incompatible Point/Area requirements and an upstream Composite-classifier defect; the old task is retired. The separately versioned replacement preserves raw upstream output and adds a labeled local composite-output check, validated by empty and completed normal-UI controls. Tube transfer succeeds on 4/5 prespecified evaluation seeds (101–105); the unsubmitted fifth attempt counts as a failure. The initial guidance comparison and the separate Dec19 cohort are small batches on deterministic instrument scenes, not a model ranking or a faithful ScienceCUA reproduction.

[All results and attempt manifest](dist/research/results.json) · [Evaluation protocol and guidance](docs/EVALUATION_20261218.md) · [Tube transfer workbench](https://haochengwang23.github.io/SkydivetoLab/transfer.html)

## Watch Skydive operate a robot

Skydive has completed reagent-bottle pickup through the actual OpenAI Skydive service using the unofficial **Freefall v0.4.2** client. The direction-control run uses only XYZ movement, step-size and gripper controls. It adjusts its alignment after unsuccessful grasp attempts and submits the completed task without human intervention.

| Interface | Result | Robot commands | Reset → Submit | Bottle lift |
| --- | --- | ---: | ---: | ---: |
| Direction + gripper controls | Passed · 1 recorded trial | 68 | 121.97 s | 139.26 mm |
| Robot skill buttons | Passed · 1 recorded trial | 4 | 45.28 s | 168.61 mm |

[Full direction-control run · 1×](dist/media/skydive-direct-pick-seed17-1x.mp4) · [Preview · 3×](dist/media/skydive-direct-pick-seed17-3x.mp4) · [Run record](evidence/skydive-direct-pick-seed17.json) · [Goal prompt](dist/prompts/skydive-direct-bottle-pick.txt)

Each interface currently has one trial at seed 17. These are working demonstrations, not a stable success-rate or speed comparison. Both use proximity-gated grasp assistance and inverse kinematics; simulation pauses between commands. Wall time includes setup. See [the actual client and test conditions](docs/AGENT_OPTIONS.md).

The original **AutoBio dual-arm pipetting** task has also passed a Skydive trial: 8 robot skills, original checker passed, 14.23 simulated seconds. [Watch the original-speed run](dist/media/skydive-autobio-pipette-seed17-1x.mp4) · [Inspect the record](evidence/skydive-autobio-pipette-seed17.json). Its task wall time was not separately recorded and is left blank on the dashboard.

The original **LabOSBench EDS point-analysis** workflow also passed: all 4 selected task checks, 6 instrument clicks and 7.72 seconds from Start to Submit. [Watch the run](dist/media/skydive-eds-point-1x.mp4) · [Inspect the record](evidence/skydive-eds-point.json). This uses visible upstream tutorial hints and covers point analysis, rather than the full elemental-mapping workflow.

The original **AutoBio thermal-cycler lid-closure** task also passed: 7 robot skills plus Submit, original checker passed, 21.2 simulated seconds. [Watch the run](dist/media/skydive-autobio-thermal-seed17-1x.mp4) · [Inspect the record](evidence/skydive-autobio-thermal-seed17.json). Five featured scenes now include actual Skydive trials, with beaker transport covering pickup, placement and withdrawal.

## Explore the tasks

| Area | Available tasks | Implementation |
| --- | --- | --- |
| Robot manipulation | Dual-arm pipetting; thermal-cycler lid closure; tube rack transfer | Original AutoBio physics, controllers and task checks |
| Scientific robot manipulation | Reagent-bottle pickup; beaker transport | MuJoCo task ports using LabUtopia positional criteria |
| Weighing preparation | Balance door, weighing boat and tare | Labimus workflow subset; current reference incomplete |
| Scientific instruments | Seven SEM, XRD, EDS and SPM workflows | Original LabOSBench interfaces and frontend checks |
| Browser experiments | Unknown concentration; serial dilution; instrument recovery | Independent browser simulation |

The [project catalog](dist/catalog.json) tracks connected, planned and watched environments. A catalog entry alone does not mean a task has been integrated or tested.

## Start locally

The website requires **Node.js 20+** and has no npm dependencies.

```bash
git clone https://github.com/HaochengWang23/SkydivetoLab.git
cd SkydivetoLab
npm start
# http://127.0.0.1:8765
```

Recordings, task descriptions, results and browser experiments are available immediately. Live robot and instrument tasks require their local bridges.

For the direction-control robot workbench, use **Python 3.11**, a working EGL/OpenGL driver and `uv`:

```bash
uv venv --python 3.11
python3 scripts/setup_task_ports.py
uv pip install --python .venv/bin/python -r adapters/task-ports/requirements.txt
.venv/bin/python scripts/task_ports.py
# Keep npm start running in another terminal.
# http://127.0.0.1:8765/robots.html?task=labutopia-pick&control=direct&view=focus
```

Use the main and top cameras, choose 10/20/50 mm steps, operate the gripper, then submit and export. [Complete setup](docs/SETUP.md) covers original AutoBio tasks, scientific instruments and static hosting. [Agent quickstart](docs/AGENT_QUICKSTART.md) covers task URLs and prompts.

## Inspect the results

The results page separates agent trials, human trials and development checks. It records task checks, wall time, simulation time and robot or browser input counts. Different task versions and control interfaces stay in separate groups. Unavailable model-call, token and latency data remain blank.

```bash
npm test
npm run check:site
npm run report -- evidence/skydive-direct-pick-seed17.json
```

See [metric definitions](docs/METRICS.md), [trial protocol](docs/TRIAL_PROTOCOL.md) and [release checklist](docs/FIRST_RELEASE_CHECKLIST.md). Imported records stay in the browser unless explicitly exported or published.

## Task sources and contribution

Tasks and checks use [AutoBio](https://github.com/autobio-bench/AutoBio), [LabOSBench](https://github.com/Su-ISE-2001/LABOSBENCH), [LabUtopia](https://github.com/Rui-li023/LabUtopia) and the published [Labimus workflow](https://labimus.github.io/). Original environments, task ports and planned integrations are labeled separately.

Add tasks, adapters and recorded trials through [CONTRIBUTING.md](CONTRIBUTING.md). SkydivetoLab's original code is MIT-licensed; upstream software, assets and rendered depictions retain their own terms. See [third-party notices](THIRD_PARTY_NOTICES.md).

### Additional model interfaces

The release adds **26 actual CLI agent attempts** using requested Terra, Sol and Luna identifiers, alongside the separately frozen 12-run Skydive instrument cohort. Of the CLI attempts, 21 have scored outcomes and 5 are infrastructure errors; ten planned Luna cells remain unrun after rate limits. EDS point and Area tasks pass 3/3 in each scored system; SEM is Skydive 0/3, Terra 1/2 (+1 infra), Sol 3/3; XRD is 0/3, 0/1 (+2 infra), 0/3. These are small agent-system comparisons, not backbone rankings. [Protocol, limitations and full ledgers](docs/evaluation/CLI_COMPARISON_20261219.md).

A separate **six-trial static-note supplement** keeps requested Sol and the 180-s protocol fixed: SEM stays 3/3, while XRD changes from 0/3 goal-only to 3/3 with notes. Notes were authored after baseline inspection and frozen before the new trials; this is a task-aware sequential ablation, not held-out evidence or ScienceCUA. [Results, notes and full original recording](docs/evaluation/STATIC_NOTES_20261219.md). Three [scripted XRD controls](docs/evaluation/XRD_S4_AUDIT_20261219.md) show why S4 does not certify actual angle change. Instrument CLI attempts: 32, including 27 scored and 5 infrastructure errors.

A pixel-only Responses / compatible-chat runner is also implemented and mock-tested; API-backed model and ScienceCUA runs await funded access. No mock results enter scored tables. See [API setup](docs/evaluation/MODEL_API_SETUP.md). Static notes are not a ScienceCUA reproduction.


## Independent browser experiments (v0.1.7)

A separately frozen **18-attempt** cohort compares requested Sol and Terra CLI sessions on concentration estimation, dilution targets and reader recovery, using matched seeds 301–303 and 360 s / 80 policy requests. **17 attempts have scored outcomes and pass; one Terra concentration attempt has an unknown outcome after a request timeout.** No whole-trial retries. Eleven numerical submissions have a maximum relative concentration error of **0.463%** against simulator truth. All six dilution attempts finish at 40/20/10 µM with at least 100 µL per target. The unchanged task checks endpoints, not a required serial preparation route. Three runs use stock-to-target preparation only; three include inter-well transfers. A post-hoc replay audit finds no concentration mismatch between the last valid reading and the final well in these six attempts; separate development controls expose the historical-reading rule boundary.

The first prespecified Sol concentration run has a full 61.1 s original recording and a uniformly accelerated 4× preview, with policy waiting retained. This cohort is independent of the 180-s instrument study and is not a ScienceCUA reproduction or a real physical assay. Total retained CLI attempts across the three studies: **50 (44 scored, 6 infrastructure errors)**. [Protocol](docs/evaluation/BROWSER_EXPERIMENT_PROTOCOL.md), [task-scope audit](docs/evaluation/BROWSER_TASK_SCOPE_AUDIT.md), [all 18 attempt summaries](dist/research/browser-comparison.json), [recording provenance](dist/media/browser-recording.json).

### Serial procedure task (v2)

A separate browser task now requires the S1→A1→A2→A3 transfer chain and valid readings of the final well states. The original dilution-target task and recorded outcomes are retained. See [task rules and development controls](docs/evaluation/BROWSER_SERIAL_V2.md). New model comparisons require a separate frozen cohort; development controls are not agent results.

## Serial-v2 results (v0.1.8)

Six prespecified attempts: requested Sol 2/3 scored completions; Terra 2/2 plus one unknown request-timeout outcome. All four submissions meet route and final-state reading requirements. The first-response `done`/no-action failure is retained without retry. [Full attempt ledger](dist/research/browser-serial-cli-20261219-v2.json), [outcome audit](dist/research/browser-serial-outcome-audit.json), and [public-JSON state replay](https://haochengwang23.github.io/SkydivetoLab/replay.html) keep outcomes and timing scopes explicit. New original recordings remain local pending publication privacy review.


## Calibration direct/note comparison (v0.1.9)

Twelve prespecified attempts cross requested Sol/Terra, persistent-conversation direct/explicit-note methods, and seeds 501–503. All 12 submit and pass; no infrastructure outcomes or whole-trial retries. Four groups are each 3/3 (Wilson 95%: 43.9–100%). Maximum submitted concentration error: 0.774% against simulator truth. Both methods use built-in OLS and inverse prediction; the note condition adds a model-authored note of at most 1,200 characters. Both already retain conversation. This is not ScienceCUA, and three pairs per requested model do not establish a ranking. [Full comparison](dist/research/calibration-memory-comparison.json), [frozen protocol](docs/evaluation/CALIBRATION_MEMORY_COMPARISON.md), [task rules](docs/evaluation/CALIBRATION_TASK.md).

The first prespecified direct Sol attempt has an interactive public-JSON calibration replay, with policy waiting omitted; it is not original screen video. New raw recordings stay private. At v0.1.9, coverage was 19 task entries and 131 public indexed records including development records. CLI attempts totaled 68 (61 scored, 7 infrastructure), separate from 55 Skydive-service attempts. Older studies retain their own rules and budgets.

Post-v0.1.9 analysis update: [all six paired time/request differences](dist/research/calibration-paired-description.json) and [post-hoc scope](docs/evaluation/CALIBRATION_PAIRED_DESCRIPTION.md) are now available. Notes are slower in four pairs and faster in two; all twelve attempts pass. These are deterministic known-task descriptions, not a causal method effect or ranking. The original v0.1.9 archive remains unchanged.

## Shared-budget planning comparison (v0.1.10)

Twelve newly frozen serial-v2 attempts compare a persistent direct worker with a separate same-model screenshot planner and worker, using requested Sol/Terra identifiers and seeds 601–603. Every planner request counts toward the same 480-second/100-policy-request budget. All eleven scored attempts pass; one initial Sol planner request times out before any completed response or UI action and remains unknown, without retry. The remaining untouched cells continued only after a hash-bound evaluator audit. This is a project-defined planning baseline, not ScienceCUA.

- [All twelve attempts, paired outcomes and source bindings](dist/research/serial-planning-comparison.json), [frozen protocol](docs/evaluation/SERIAL_PLANNING_COMPARISON.md), and [continuation audit](docs/evaluation/serial-planning-continuation-20261219-1.json).
- All five observed pairs pass under both methods; planning uses one to six more total policy requests. Median paired submitted-time differences (planning minus direct) are +22.90 s for Sol (two pairs) and +48.67 s for Terra (three). These deterministic known-task repetitions do not establish a causal effect or ranking.
- The first submitted planning example (Terra/601) has a public-JSON state replay. Selection is post-hoc and availability-based; the earlier prespecified Sol/601 remains unknown. Raw plans and new original recordings stay private.

At v0.1.10, coverage was **19 task entries, 14 demo cards and 142 indexed public records including development**. Retained CLI attempts total **80 actual, 72 scored, eight infrastructure unknowns**, separate from **55 Skydive-service attempts**. The public verifier now dispatches v1/v2/v3 records to their original engines. Prior release archives and all original scores remain unchanged.

## Variable-initialization planning comparison (v0.1.11)

A separate adaptive serial task varies stock, target concentrations, ordered wells and optical noise. Each target retains at least 120 µL, with all three sequential sample links and valid final-state readings required. Eight profiles form one known generator, not eight task families or a held-out split.

All **12 actual attempts** from requested Sol/Terra × direct/planner-worker × seeds 701–703 are retained: **8/8 scored outcomes pass; 4 request-timeout outcomes remain unknown**. Both conditions share 480 seconds/100 total requests, including planning. No whole-trial retries or timeout increases. Deterministic order, very small samples and repeated timeout missingness limit inference; conditional success rates do not correct that missingness.

- [All attempts, pairs and source bindings](dist/research/serial-flex-planning-comparison.json), [frozen protocol and continuation audits](docs/evaluation/SERIAL_FLEX_COMPARISON.md), [task and grading controls](docs/evaluation/SERIAL_FLEX_TASK.md).
- The new demo reconstructs the prospectively selected first planning cell, Sol/701, from public scientific JSON. It is a state schematic with policy waiting omitted, not original screen video. New original recordings and plans remain private.
- Historical v0.1.11 snapshot: **20 task entries, 15 demo cards, 150 indexed public records including development**. CLI accounting at that release: **92 actual, 80 scored, 12 infrastructure unknowns**, separately from 55 Skydive-service attempts. Versioned v1/v2/v3/v4 records replay through their original engines.

This is a project-defined planning baseline, not ScienceCUA reproduction, a causal benefit or a model ranking. The experimental ScienceCUA CLI path passed one live protocol check. Two source-only construction attempts are retained: the first completed 14 requests but exported only an irrelevant licensing Skill; the second stopped after 14 completed and one failed request and also exported only a licensing Skill. Those two artifacts remain rejected. An offline category audit led to a third, predeclared source-format development run: 13 successful requests produced one source-cited operational Skill, now frozen for a separate component comparison. A declared development validation read it and submitted 8/9 original XRD interaction checks; this is not a formal comparison or a full ScienceCUA score. See the [diagnostic and scope](docs/evaluation/SCIENCECUA_CATEGORY_DIAGNOSTIC.md). [Construction reviews](dist/research/sciencecua-construction-20261219-1.json) and [second development attempt](dist/research/sciencecua-construction-20261219-2.json) remain separate from agent trials. Older scores and archives are preserved.


## Frozen source-derived skill comparison (v0.1.12)

The released Resource-to-Skill constructor now produced one reviewed operational XRD Skill after an explicitly documented source-chapter formatting adaptation. All seven original visible instructions and attribution were preserved; two earlier negative construction attempts remain retained. The third run completed 13 requests, and its six cited steps were frozen before evaluation. This is an adapted construction component plus a project-defined query consumer, not full ScienceCUA or online evolution.

- Twelve separately prespecified goal-only/query-enabled attempts crossed requested Sol/Terra and three repetitions under the same 180-second / 40-policy-request budget. Lookups share that budget. All original attempts and both audited continuations are retained; none was rerun.
- Nine submissions each pass 8/9 original checks and miss S4; three request-timeout outcomes remain unknown. All nine have consistent observed save-time power/configuration, a separate simulator-state proxy rather than independent scientific output certification. Original primary outcomes remain failures.
- Only one of six query-enabled trials read the Skill body. Query availability is not actual use, and no method gain or causal model ranking follows. All four observed submitted pairs take longer in the query-enabled condition; missing pairs and the small fixed-order design remain explicit.
- Current coverage: **20 task entries, 15 demo cards, 159 indexed public records including development**. Total CLI accounting: **104 actual / 89 scored / 15 infrastructure unknowns**, separate from **55 Skydive-service attempts**. Development validations and construction requests are not added to this formal count.

[All twelve outcomes and provenance](dist/research/xrd-resource-comparison.json) · [Frozen protocol and interpretation](docs/evaluation/XRD_RESOURCE_COMPARISON.md) · [Construction source-format diagnostic](docs/evaluation/SCIENCECUA_CATEGORY_DIAGNOSTIC.md). Older scores, release archives and report versions remain unchanged.
