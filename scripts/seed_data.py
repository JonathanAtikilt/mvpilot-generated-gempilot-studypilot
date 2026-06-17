"""Load demo seed data into the local generated-project database."""

from __future__ import annotations

import json
from pathlib import Path

from backend.db import save_activity


ROOT = Path(__file__).resolve().parents[1]
SEED_PATH = ROOT / 'data' / 'seed.json'


def main() -> None:
    payload = json.loads(SEED_PATH.read_text(encoding='utf-8'))
    for item in payload.get('activity', []):
        save_activity(item)
    for item in payload.get('study_assets', []):
        save_activity({'type': item.get('type', 'study_asset'), 'title': item.get('title'), 'status': item.get('status', 'ready'), 'payload': item})
    print(f"Seeded demo data for {payload.get('project', 'generated project')}.")


if __name__ == '__main__':
    main()