"""Summarize the public repositories' result files for the static site."""
import csv
import json
from pathlib import Path

SITE = Path(__file__).resolve().parent
ROOT = SITE.parent


def rows(name):
    with (ROOT / name).open(newline='', encoding='utf-8') as f:
        return list(csv.DictReader(f))


def data(name):
    return json.loads((ROOT / name).read_text(encoding='utf-8'))


def reaches():
    cases = rows('motorbrain/reaches.csv')
    out = []
    for scene in ('all', 'open', 'midpoint', 'arc', 'wide'):
        group = [r for r in cases if scene == 'all' or r['scene'] == scene]
        by_policy = [{(r['scene'], r['radius_mm'], r['angle_deg']): r['outcome'] == 'reached'
                      for r in group if r['policy'] == p} for p in ('fixed', 'fine')]
        assert by_policy[0].keys() == by_policy[1].keys()
        assert len(by_policy[0]) == (96 if scene == 'all' else 24)
        out.append([sum(p.values()) for p in by_policy] + [len(by_policy[0])])
    return out


def alarms():
    runs = rows('heating-fault-lab/stress.csv')
    out = []
    for pair in [('coil_offset', 'offset_recentered'), ('late_offset', 'late_recentered'),
                 ('coil_with_command', 'normal_recentered')]:
        counts = []
        for scenario in pair:
            group = [r for r in runs if r['scenario'] == scenario]
            assert len(group) == len(set(r['seed'] for r in group)) == 100
            assert sum(float(r['hours']) for r in group) == 30125
            counts.append([sum(int(r[k]) for r in group) for k in ('starts', 'hits')])
        out.append(counts)
    return out


def vision():
    stats = data('vision-shortcuts/ablation.json')['means']['fresh']
    return [[[round(100 * stats[scene][policy][key], 2) for key in ('flip', 'all_correct')]
             for policy in ('shuffle', 'paired')] for scene in ('seen', 'new', 'checker')]


def matches():
    results = rows('arena-lab/pairs.csv')
    blocks = []
    for target in (None, '0', '1', '2', '4'):
        group = [r for r in results if (r['opponent'] != '4' if target is None else r['opponent'] == target)]
        total = len(group)
        assert total == (3000 if target is None else 1000)
        assert total == len({tuple(r[k] for k in ('clone_seed', 'search_seed', 'opponent', 'side', 'seed')) for r in group})
        blocks.append([round(sum(r[key] == '1' for r in group) * 100 / total, 2) for key in ('clone', 'search')])
    return blocks


def compile_results():
    edit = data('edit-strength/allocation.json')
    hist = [edit['distribution'][str(i)] for i in range(len(edit['distribution']))]
    assert sum(hist) == edit['allocations']
    return dict(arm=reaches(), heat=alarms(), shift=vision(), edit=hist, arena=matches())


if __name__ == '__main__':
    (SITE / 'evidence.js').write_text('const EVIDENCE = ' + json.dumps(compile_results()) + ';\n', encoding='utf-8')
