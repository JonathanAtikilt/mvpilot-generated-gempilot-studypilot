from fastapi.testclient import TestClient

from backend.main import app


client = TestClient(app)


def test_health_reports_service():
    response = client.get('/health')
    assert response.status_code == 200
    assert response.json()['service'] == "You are the Backend Generator Agent for a full-stack hackathon projec..."


def test_post_post_api_auth_login():
    response = client.post('/api/auth/login', json={'title': 'sample'})
    assert response.status_code == 200
    assert response.json()['route'] == '/api/auth/login'


def test_post_post_api_uploads():
    response = client.post('/api/uploads', json={'title': 'sample'})
    assert response.status_code == 200
    assert response.json()['route'] == '/api/uploads'


def test_post_post_api_files_upload():
    response = client.post('/api/files/upload', json={'title': 'sample'})
    assert response.status_code == 200
    assert response.json()['route'] == '/api/files/upload'


def test_get_get_api_study_plan():
    response = client.get('/api/study-plan')
    assert response.status_code == 200
    assert response.json()['route'] == '/api/study-plan'