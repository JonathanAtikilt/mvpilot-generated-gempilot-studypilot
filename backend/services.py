"""Business logic for the generated full-stack project."""

from __future__ import annotations

from hashlib import sha1
from typing import Any


PROJECT_TITLE = "StudyPilot"
PROJECT_IDEA = "A web app that helps students track study sessions, manage tasks, and visualize weekly progress. Users can log study time per subject, set daily goals, and see streaks and charts on a personal dashboard."
FEATURES = [
  "User authentication",
  "dashboard with study stats",
  "create/edit/delete tasks",
  "study session timer",
  "weekly progress charts",
  "dark mode",
  "Implement stage: database",
  "Implement stage: backend"
]
IS_STUDY_PROJECT = true


def _asset_id(value: str) -> str:
    return sha1(value.encode('utf-8')).hexdigest()[:12]


def parse_uploaded_notes(title: str, content: str) -> dict[str, Any]:
    words = [word.strip('.,:;!?').lower() for word in content.split() if len(word.strip('.,:;!?')) > 4]
    key_terms = sorted(dict.fromkeys(words))[:8]
    return {
        'id': _asset_id(title + content),
        'title': title,
        'kind': 'lecture_notes' if IS_STUDY_PROJECT else 'source_document',
        'summary': summarize_text(title, content)['summary'],
        'key_terms': key_terms,
        'next_actions': [
            'Generate summary',
            'Create quiz questions',
            'Schedule review tasks',
        ],
    }


def summarize_text(title: str, content: str) -> dict[str, Any]:
    sentences = [part.strip() for part in content.replace('\n', ' ').split('.') if part.strip()]
    summary = '. '.join(sentences[:2]) or content[:240]
    return {'title': title, 'summary': summary, 'source_length': len(content)}


def generate_quiz(content: str, *, study_mode: bool) -> dict[str, Any]:
    theme = 'spaced repetition' if study_mode else 'project workflow'
    questions = [
        {'id': 'q1', 'question': f'What is the key idea behind {theme}?', 'answer': 'Review important material at increasing intervals.'},
        {'id': 'q2', 'question': 'Which area should the user review next?', 'answer': (content[:80] or PROJECT_TITLE)},
    ]
    flashcards = [
        {'front': 'Core concept', 'back': questions[0]['answer'], 'due': 'today'},
        {'front': 'Next action', 'back': questions[1]['answer'], 'due': 'tomorrow'},
    ]
    return {'questions': questions, 'flashcards': flashcards, 'study_mode': study_mode}


def build_dashboard(idea: str, features: list[str], activity: list[dict[str, Any]]) -> dict[str, Any]:
    return {
        'idea': idea,
        'feature_count': len(features),
        'activity_count': len(activity),
        'readiness': 86 if activity else 72,
        'weak_topics': ['retrieval practice', 'review cadence'] if IS_STUDY_PROJECT else ['validation', 'handoff'],
        'next_actions': features[:4],
    }