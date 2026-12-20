"""Print goal-only outcomes and paired follow-ups from the released records."""
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "dist" / "research"


def read(name):
    return json.loads((ROOT / (name + ".json")).read_text())


def select(rows, **fields):
    return [r for r in rows if all(r[k] == v for k, v in fields.items())]


def scored(rows):
    return [r for r in rows if r["status"] in ("submitted", "unsubmitted")]


def fraction(rows):
    valid = scored(rows)
    if not valid:
        return "no score" if rows else "untested"
    return f"{sum(r['success'] for r in valid)}/{len(valid)}"


def report():
    base, guide, lab = [read("screen-20261220/api-" + k)["attempts"]
                        for k in ("robots", "procedure", "paired")]
    tasks = ["eds-point", "eds-area-maps", "sem-scan", "xrd-scan"]
    arms = ["transfer", "unscrew"]
    print("System | Move tube | Remove cap | Point | Map | Microscope | Diffraction")
    for m in read("screen-20261220/study-summary")["models"]:
        clicks = [fraction(select(base, model=m["id"], method="point", task=t)) for t in arms]
        goal = [fraction(select(lab, model=m["id"], task=t, notes=False)) for t in tasks]
        print(" | ".join([m["name"], *clicks, *goal]))
    for group in read("curated-results")["primary"]:
        values = []
        for task in tasks:
            entry, = select(group["tasks"], task_id=task)
            values.append(f"{entry['successes']}/{entry['scored_attempts']}")
        clicks = ["untested", "untested"]
        if group["system"] == "skydive":
            clicks = []
            for task in ("autobio-tube_transfer", "autobio-screw_loosen"):
                runs = select(read("results")["robot_attempts"], task_id=task)
                assert len(runs) == 5
                clicks.append(f"{sum(bool(r['outcome']) for r in runs)}/{len(runs)}")
        print(" | ".join([group["system"], *clicks, *values]))

    def outcomes(rows):
        return len(select(rows, status="submitted")), sum(r["success"] for r in rows)

    for group, name in [(select(base, task="transfer"), "transfer"),
                        (select(base, task="unscrew"), "cap"), (guide, "cap with steps")]:
        counts = Counter()
        for point in select(group, method="point"):
            letter, = select(group, method="label", seed=point["seed"], model=point["model"])
            assert point["layout"] == letter["layout"]
            counts[bool(point["success"]), bool(letter["success"])] += 1
        print(name, "submitted and passed counts", outcomes(group),
              "outcome pairs (click, letter)", dict(counts))

    def named_open(rows):
        return sum((r["layout"].get(r["turns"][0]["label"]) or [None])[0] == "open_grippers"
                   for r in rows)

    cap = select(base, task="unscrew")
    assert (outcomes(cap), outcomes(guide)) == ((22, 0), (20, 16))
    assert (named_open(cap), named_open(guide)) == (2, 24)
    print("First reply names Open without / with instructions", named_open(cap), named_open(guide))
    disagreements = Counter(r["model"] for r in base for t in r["turns"]
                            if t["label"] and t["hit"] != t["label"])
    assert sum(disagreements.values()) == 110
    print("Letter and point disagreements", dict(disagreements))
    for notes in (False, True):
        for t in tasks:
            print(t, "with notes" if notes else "goal", dict(Counter(
                r["status"] for r in select(lab, notes=notes, task=t))))
    paired = Counter((a["status"], b["status"]) for a in scored(select(lab, notes=False))
                     for b in scored(select(lab, model=a["model"], task=a["task"], notes=True)))
    assert len(scored(lab)) == 36 and outcomes(scored(lab)) == (9, 0)
    assert sum(paired.values()) == 15 and paired["unsubmitted", "unsubmitted"] == 11
    print("Instrument pairs (goal, with notes)", dict(paired))


if __name__ == "__main__":
    report()
