"""Backend API tests for NN Consulting Australia enquiries endpoint."""
import os
import requests
import pytest

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    # Fallback: read from frontend/.env
    with open("/app/frontend/.env") as f:
        for line in f:
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().rstrip("/")
                break

API = f"{BASE_URL}/api"


VALID_PAYLOAD = {
    "full_name": "TEST_Jane Doe",
    "company": "TEST_Acme Pty Ltd",
    "email": "test_jane@example.com",
    "phone": "+61 400 000 000",
    "priority": "General Enquiry",
    "message": "Hello, we are interested in a discovery chat about process improvement.",
}


class TestRoot:
    def test_api_root(self):
        r = requests.get(f"{API}/")
        assert r.status_code == 200
        assert r.json().get("message")


class TestEnquiries:
    def test_valid_enquiry_returns_ok(self):
        r = requests.post(f"{API}/enquiries", json=VALID_PAYLOAD)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data.get("ok") is True
        assert isinstance(data.get("id"), str) and len(data["id"]) > 0

    def test_invalid_email_422(self):
        p = dict(VALID_PAYLOAD, email="not-an-email")
        r = requests.post(f"{API}/enquiries", json=p)
        assert r.status_code == 422

    def test_missing_fields_422(self):
        r = requests.post(f"{API}/enquiries", json={})
        assert r.status_code == 422

    def test_invalid_priority_422(self):
        p = dict(VALID_PAYLOAD, priority="Bogus Priority")
        r = requests.post(f"{API}/enquiries", json=p)
        assert r.status_code == 422

    def test_short_message_422(self):
        p = dict(VALID_PAYLOAD, message="hi")
        r = requests.post(f"{API}/enquiries", json=p)
        assert r.status_code == 422

    def test_short_name_422(self):
        p = dict(VALID_PAYLOAD, full_name="A")
        r = requests.post(f"{API}/enquiries", json=p)
        assert r.status_code == 422


class TestStaticFiles:
    def test_robots_txt(self):
        r = requests.get(f"{BASE_URL}/robots.txt")
        assert r.status_code == 200
        assert len(r.text) > 0

    def test_sitemap_xml(self):
        r = requests.get(f"{BASE_URL}/sitemap.xml")
        assert r.status_code == 200
        assert "<" in r.text

    def test_llms_txt(self):
        r = requests.get(f"{BASE_URL}/llms.txt")
        assert r.status_code == 200
        assert len(r.text) > 0

    def test_index_has_jsonld_and_meta(self):
        r = requests.get(f"{BASE_URL}/")
        assert r.status_code == 200
        html = r.text
        assert "ProfessionalService" in html
        assert "FAQPage" in html
        assert "<title>" in html
        assert 'property="og:title"' in html
        assert 'name="description"' in html
