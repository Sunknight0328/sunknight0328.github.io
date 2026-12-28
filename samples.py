"""Optional regeneration of the small decision and alert examples used on the site.

Place motorbrain/ and heating-fault-lab/ checkouts next to this repository, install
their NumPy requirement and run 'python samples.py' with Python 3.10+.
"""
import json
from pathlib import Path
import sys

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE.parent / folder) for folder in ('motorbrain', 'heating-fault-lab')]
from arm import COMMANDS, norm2, path_cost, choose
from benchmark import scenes
from heating import simulate, detector, evaluate


def commands():
    table = {}
    for (name, batch), row in zip(scenes(512, 123), [0, 0, 5, 319]):
        exhaustive = choose(batch, conditional=False)
        bounded = choose(batch, conditional=True)
        valid = np.all(norm2(batch.xy[row] - batch.obstacle[row]) > batch.radius[row]**2, axis=1)
        low = norm2(batch.xy[row, :, -1] - batch.target[row]) + .0005 * norm2(COMMANDS)
        low[~valid] = np.inf
        first = low.argmin()
        score = low[first] + path_cost(batch, np.array([row]), np.array([first]))[0]
        scored = valid & (low <= score)
        winner = int(exhaustive.action[row])
        assert scored.sum() == bounded.scored[row]
        assert valid.sum() == exhaustive.scored[row]
        assert winner == bounded.action[row] and scored[winner]
        assert exhaustive.cost[row] == bounded.cost[row]
        table[name] = dict(row=row, winner=winner, command=COMMANDS[winner].tolist(),
                           legal=np.flatnonzero(valid).tolist(), scored=np.flatnonzero(scored).tolist())
    return table


def alarms():
    signals, events = simulate()
    table = {}
    for q in (95, 97, 99):
        outcomes = {}
        for name, (x, y) in signals.items():
            _, limit, active = detector(x, y, q/100)
            onset = active & ~np.r_[False, active[:-1]]
            events_hit = [bool(onset[a:b].any()) for a, b in events]
            result = evaluate(active, events)
            assert sum(events_hit) == result.hits
            outcomes[name] = dict(events=events_hit, starts=result.reference_starts,
                                  threshold=round(float(limit), 3), hours=result.reference_hours)
        table[q] = outcomes
    return table


if __name__ == '__main__':
    data = dict(arm=commands(), heat=alarms())
    (HERE / 'samples.js').write_text('const SAMPLES = ' + json.dumps(data, indent=2) + ';\n', encoding='utf-8')
