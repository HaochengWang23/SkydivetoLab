"""Reconstruct button dispatch and outcomes from the public GPT trial ledgers."""
from collections import Counter
from itertools import product
from compare_systems import read, select


def check_group(panel, tasks):
    runs = panel["attempts"]
    reference = read("screen-20261220/api-robots")["attempts"]
    expected = product(("gpt-5.6-sol", "gpt-5.6-terra"), tasks,
                       (211, 212), ("point", "label"))
    keys = [(r["model"], r["task"], r["seed"], r["method"]) for r in runs]
    assert Counter(keys) == Counter(expected)
    totals = Counter()
    decisions = 0
    for r in runs:
        controls = select(reference, task=r["task"], seed=r["seed"], method=r["method"])
        assert len(controls) == 6
        assert all((c["source_sha256"], c["layout"]) == (r["source_sha256"], r["layout"])
                   for c in controls)
        assert 1 <= len(r["turns"]) <= 14
        accepted = []
        for t in r["turns"]:
            assert "submit" not in accepted
            decisions += 1
            assert all(type(t[k]) is int and 0 <= t[k] <= 1000 for k in ("x", "y"))
            x, y = round(t["x"] * 1023 / 1000), round(t["y"] * 639 / 1000)
            hits = [k for k, (_, (l, top, right, b)) in r["layout"].items()
                    if l <= x <= right and top <= y <= b]
            assert len(hits) <= 1 and t["label"] in r["layout"]
            hit = hits[0] if hits else None
            assert t["hit"] == hit
            button = t["label"] if r["method"] == "label" else hit
            action = r["layout"][button][0] if button else None
            assert action == t["action"]
            if action is None:
                assert t["feedback"] == "missed all buttons"
            elif t["feedback"] == action:
                accepted.append(action)
            else:
                assert t["feedback"] == "rejected " + action
        assert accepted == r["executed"] and accepted[-1] == "submit"
        assert r["status"] == "submitted" and r["success"] is r["native_success"]
        totals[r["task"], r["method"]] += int(r["success"])
    print(len(runs), "submissions,", decisions, "replies, successes per four trials", dict(totals))
    return decisions, totals


def verify():
    panel = read("gpt-panel-20261220")
    runs = panel["attempts"]
    decisions, totals = check_group(panel, ("transfer", "unscrew"))
    assert decisions == 117
    assert totals == {("transfer", "point"): 3, ("transfer", "label"): 4,
                      ("unscrew", "point"): 0, ("unscrew", "label"): 0}
    early, = select(runs, task="transfer", model="gpt-5.6-terra", method="point", seed=211)
    assert early["executed"] == ["approach_tube", "submit"]
    assert early["layout"][early["turns"][-1]["label"]][0] == "grip_tube"
    guide = read("gpt-guided-20261220")
    assert guide["baseline_sha256"] == panel["plan_sha256"]
    assert guide["prompt"] == read("screen-20261220/api-procedure")["plan"]["prompt"]
    decisions, totals = check_group(guide, ("unscrew",))
    assert decisions == 68
    assert totals == {("unscrew", "point"): 3, ("unscrew", "label"): 4}


if __name__ == "__main__":
    verify()
