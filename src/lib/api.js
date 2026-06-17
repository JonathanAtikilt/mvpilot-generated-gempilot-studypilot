const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export async function postAuthLogin(data) {
  const r = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!r.ok) throw new Error(`postAuthLogin failed: ${r.status}`);
  return r.json();
}

export async function postUploads(data) {
  const r = await fetch(`${BASE_URL}/api/uploads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!r.ok) throw new Error(`postUploads failed: ${r.status}`);
  return r.json();
}

export async function postFilesUpload(data) {
  const r = await fetch(`${BASE_URL}/api/files/upload`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!r.ok) throw new Error(`postFilesUpload failed: ${r.status}`);
  return r.json();
}

export async function getStudyPlan(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const url = qs ? `${BASE_URL}/api/study-plan?${qs}` : `${BASE_URL}/api/study-plan`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`getStudyPlan failed: ${r.status}`);
  return r.json();
}

export async function postStudyPlan(data) {
  const r = await fetch(`${BASE_URL}/api/study-plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!r.ok) throw new Error(`postStudyPlan failed: ${r.status}`);
  return r.json();
}

export async function postSummaries(data) {
  const r = await fetch(`${BASE_URL}/api/summaries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!r.ok) throw new Error(`postSummaries failed: ${r.status}`);
  return r.json();
}

export async function postQuizzes(data) {
  const r = await fetch(`${BASE_URL}/api/quizzes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!r.ok) throw new Error(`postQuizzes failed: ${r.status}`);
  return r.json();
}

export async function getFlashcardsReview(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const url = qs ? `${BASE_URL}/api/flashcards/review?${qs}` : `${BASE_URL}/api/flashcards/review`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`getFlashcardsReview failed: ${r.status}`);
  return r.json();
}