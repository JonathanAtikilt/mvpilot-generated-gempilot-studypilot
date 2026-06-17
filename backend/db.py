"""SQLite adapter with a Postgres-ready boundary for generated project state."""

from __future__ import annotations

import json
import sqlite3
from pathlib import Path
from typing import Any


DB_PATH = Path(__file__).resolve().parent / 'data' / 'project.db'


def _connection() -> sqlite3.Connection:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute(
        'create table if not exists activity ('
        'id integer primary key autoincrement, type text not null, title text, status text, payload text)'
    )
    return conn


def save_activity(payload: dict[str, Any]) -> dict[str, Any]:
    with _connection() as conn:
        cursor = conn.execute(
            'insert into activity (type, title, status, payload) values (?, ?, ?, ?)',
            (payload.get('type', 'event'), payload.get('title'), payload.get('status', 'new'), json.dumps(payload)),
        )
        conn.commit()
    return {'id': cursor.lastrowid, **payload}


def list_activity() -> list[dict[str, Any]]:
    with _connection() as conn:
        rows = conn.execute('select id, type, title, status, payload from activity order by id desc').fetchall()
    return [{**json.loads(row['payload']), 'id': row['id']} for row in rows]


PROJECT_SCHEMA_PREFIX = "studypilot"