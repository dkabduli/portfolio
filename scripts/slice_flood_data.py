"""Builds src/data/sliceFlood.json from the capstone's raw ping recordings.

Usage: python3 scripts/slice_flood_data.py <NET4901-Capstone>/docs/results
"""
import json
import math
import sys
from pathlib import Path

results = Path(sys.argv[1])
RUNS = {
    'idle': results / 'evidence/idle-tail',
    'flat': results / 'evidence/urllc-tail-50mbit-3mode',
    'fqc': results / 'evidence/urllc-tail-50mbit-3mode',
    'htb': results / 'evidence/urllc-tail-50mbit-3mode',
}


def percentile(values, p):
    """Nearest rank, the same method as the capstone's tail_stats.py."""
    ordered = sorted(values)
    return ordered[max(0, math.ceil(p * len(ordered)) - 1)]


out = {}
for mode, folder in RUNS.items():
    stats = {}
    for s in 'abc':
        name = f'{s}.txt' if mode == 'idle' else f'{mode}-{s}.txt'
        values = [float(line.split()[-1]) for line in (folder / name).read_text().splitlines() if line.strip()]
        stats[s] = {'n': len(values), 'p50': percentile(values, 0.5), 'p95': percentile(values, 0.95), 'p99': percentile(values, 0.99)}
        if s == 'b':
            pings = values[:500]
    out[mode] = {'stats': stats, 'pings': pings}

target = Path(__file__).resolve().parent.parent / 'src/data/sliceFlood.json'
target.write_text(json.dumps(out, separators=(',', ':')) + '\n')
print({m: d['stats'] for m, d in out.items()})
