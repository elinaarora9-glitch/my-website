#!/usr/bin/env python3
"""
Backend API Testing for Elina Arora Portfolio
Tests all endpoints using REACT_APP_BACKEND_URL from frontend/.env
"""

import requests
import json
import sys
from pathlib import Path
from dotenv import dotenv_values

# Load REACT_APP_BACKEND_URL from frontend/.env
env_path = Path(__file__).parent / "frontend" / ".env"
env_vars = dotenv_values(env_path)
BASE_URL = env_vars.get("REACT_APP_BACKEND_URL", "")

if not BASE_URL:
    print("❌ ERROR: REACT_APP_BACKEND_URL not found in /app/frontend/.env")
    sys.exit(1)

API_URL = f"{BASE_URL}/api"
print(f"🔗 Testing API at: {API_URL}\n")

# Test results tracking
test_results = {
    "passed": 0,
    "failed": 0,
    "errors": []
}

def log_test(name, passed, details=""):
    """Log test result"""
    if passed:
        print(f"✅ {name}")
        test_results["passed"] += 1
    else:
        print(f"❌ {name}")
        if details:
            print(f"   Details: {details}")
        test_results["failed"] += 1
        test_results["errors"].append(f"{name}: {details}")

def test_contact_valid():
    """Test POST /api/contact with valid payload"""
    payload = {
        "name": "Rajesh Kumar",
        "email": "rajesh.kumar@example.com",
        "message": "Hello from automated test! Love the vintage aesthetic of your portfolio."
    }
    
    try:
        response = requests.post(f"{API_URL}/contact", json=payload, timeout=10)
        
        if response.status_code != 200:
            log_test("POST /api/contact (valid payload)", False, 
                    f"Expected 200, got {response.status_code}. Response: {response.text}")
            return None
        
        data = response.json()
        
        # Validate response structure
        required_fields = ["id", "name", "email", "message", "created_at"]
        missing_fields = [f for f in required_fields if f not in data]
        
        if missing_fields:
            log_test("POST /api/contact (valid payload)", False, 
                    f"Missing fields in response: {missing_fields}")
            return None
        
        # Validate field values
        if data["name"] != payload["name"]:
            log_test("POST /api/contact (valid payload)", False, 
                    f"Name mismatch: expected '{payload['name']}', got '{data['name']}'")
            return None
        
        if data["email"] != payload["email"]:
            log_test("POST /api/contact (valid payload)", False, 
                    f"Email mismatch: expected '{payload['email']}', got '{data['email']}'")
            return None
        
        if data["message"] != payload["message"]:
            log_test("POST /api/contact (valid payload)", False, 
                    f"Message mismatch")
            return None
        
        # Validate UUID format (basic check)
        if not data["id"] or len(data["id"]) < 32:
            log_test("POST /api/contact (valid payload)", False, 
                    f"Invalid UUID format: {data['id']}")
            return None
        
        # Validate ISO datetime format
        if "T" not in data["created_at"] or "Z" not in data["created_at"] and "+" not in data["created_at"]:
            log_test("POST /api/contact (valid payload)", False, 
                    f"Invalid ISO datetime format: {data['created_at']}")
            return None
        
        log_test("POST /api/contact (valid payload)", True)
        return data["id"]
        
    except Exception as e:
        log_test("POST /api/contact (valid payload)", False, str(e))
        return None

def test_contact_missing_field():
    """Test POST /api/contact with missing message field"""
    payload = {
        "name": "Test User",
        "email": "test@example.com"
        # message is missing
    }
    
    try:
        response = requests.post(f"{API_URL}/contact", json=payload, timeout=10)
        
        if response.status_code == 422:
            log_test("POST /api/contact (missing message field)", True)
        else:
            log_test("POST /api/contact (missing message field)", False, 
                    f"Expected 422, got {response.status_code}")
    except Exception as e:
        log_test("POST /api/contact (missing message field)", False, str(e))

def test_contact_invalid_email():
    """Test POST /api/contact with invalid email"""
    payload = {
        "name": "Test User",
        "email": "notanemail",
        "message": "This should fail validation"
    }
    
    try:
        response = requests.post(f"{API_URL}/contact", json=payload, timeout=10)
        
        if response.status_code == 422:
            log_test("POST /api/contact (invalid email)", True)
        else:
            log_test("POST /api/contact (invalid email)", False, 
                    f"Expected 422, got {response.status_code}")
    except Exception as e:
        log_test("POST /api/contact (invalid email)", False, str(e))

def test_contact_empty_name():
    """Test POST /api/contact with empty name"""
    payload = {
        "name": "",
        "email": "test@example.com",
        "message": "This should fail validation"
    }
    
    try:
        response = requests.post(f"{API_URL}/contact", json=payload, timeout=10)
        
        if response.status_code == 422:
            log_test("POST /api/contact (empty name)", True)
        else:
            log_test("POST /api/contact (empty name)", False, 
                    f"Expected 422, got {response.status_code}")
    except Exception as e:
        log_test("POST /api/contact (empty name)", False, str(e))

def test_get_contact_messages(expected_message_id=None):
    """Test GET /api/contact/messages"""
    try:
        response = requests.get(f"{API_URL}/contact/messages", timeout=10)
        
        if response.status_code != 200:
            log_test("GET /api/contact/messages", False, 
                    f"Expected 200, got {response.status_code}")
            return
        
        data = response.json()
        
        # Should return a list
        if not isinstance(data, list):
            log_test("GET /api/contact/messages", False, 
                    f"Expected list, got {type(data)}")
            return
        
        # If we have messages, validate structure
        if len(data) > 0:
            first_msg = data[0]
            required_fields = ["id", "name", "email", "message", "created_at"]
            missing_fields = [f for f in required_fields if f not in first_msg]
            
            if missing_fields:
                log_test("GET /api/contact/messages", False, 
                        f"Missing fields in message: {missing_fields}")
                return
            
            # Check if messages are sorted by created_at desc (newest first)
            if len(data) > 1:
                for i in range(len(data) - 1):
                    if data[i]["created_at"] < data[i + 1]["created_at"]:
                        log_test("GET /api/contact/messages", False, 
                                "Messages not sorted by created_at desc")
                        return
            
            # If we have an expected message ID, check if it's present
            if expected_message_id:
                message_ids = [msg["id"] for msg in data]
                if expected_message_id not in message_ids:
                    log_test("GET /api/contact/messages", False, 
                            f"Expected message ID {expected_message_id} not found in list")
                    return
        
        log_test("GET /api/contact/messages", True)
        
    except Exception as e:
        log_test("GET /api/contact/messages", False, str(e))

def test_views_increment():
    """Test POST /api/views/increment (call twice and verify increment)"""
    try:
        # First increment
        response1 = requests.post(f"{API_URL}/views/increment", timeout=10)
        
        if response1.status_code != 200:
            log_test("POST /api/views/increment (first call)", False, 
                    f"Expected 200, got {response1.status_code}")
            return None
        
        data1 = response1.json()
        
        if "views" not in data1:
            log_test("POST /api/views/increment (first call)", False, 
                    "Response missing 'views' field")
            return None
        
        views1 = data1["views"]
        log_test("POST /api/views/increment (first call)", True)
        
        # Second increment
        response2 = requests.post(f"{API_URL}/views/increment", timeout=10)
        
        if response2.status_code != 200:
            log_test("POST /api/views/increment (second call)", False, 
                    f"Expected 200, got {response2.status_code}")
            return None
        
        data2 = response2.json()
        views2 = data2["views"]
        
        # Verify increment by exactly 1
        if views2 == views1 + 1:
            log_test("POST /api/views/increment (second call, +1 increment)", True)
            return views2
        else:
            log_test("POST /api/views/increment (second call, +1 increment)", False, 
                    f"Expected {views1 + 1}, got {views2}")
            return None
        
    except Exception as e:
        log_test("POST /api/views/increment", False, str(e))
        return None

def test_get_views(expected_count=None):
    """Test GET /api/views"""
    try:
        response = requests.get(f"{API_URL}/views", timeout=10)
        
        if response.status_code != 200:
            log_test("GET /api/views", False, 
                    f"Expected 200, got {response.status_code}")
            return
        
        data = response.json()
        
        if "views" not in data:
            log_test("GET /api/views", False, 
                    "Response missing 'views' field")
            return
        
        views = data["views"]
        
        # If we have an expected count, verify it
        if expected_count is not None:
            if views == expected_count:
                log_test("GET /api/views (matches last increment)", True)
            else:
                log_test("GET /api/views (matches last increment)", False, 
                        f"Expected {expected_count}, got {views}")
        else:
            log_test("GET /api/views", True)
        
    except Exception as e:
        log_test("GET /api/views", False, str(e))

def test_regression_root():
    """Test GET /api/ (regression)"""
    try:
        response = requests.get(f"{API_URL}/", timeout=10)
        
        if response.status_code != 200:
            log_test("GET /api/ (regression)", False, 
                    f"Expected 200, got {response.status_code}")
            return
        
        data = response.json()
        
        if data.get("message") == "Hello World":
            log_test("GET /api/ (regression)", True)
        else:
            log_test("GET /api/ (regression)", False, 
                    f"Expected {{'message': 'Hello World'}}, got {data}")
        
    except Exception as e:
        log_test("GET /api/ (regression)", False, str(e))

def test_regression_status():
    """Test POST /api/status and GET /api/status (regression)"""
    try:
        # POST status
        payload = {"client_name": "test_client_portfolio"}
        response = requests.post(f"{API_URL}/status", json=payload, timeout=10)
        
        if response.status_code != 200:
            log_test("POST /api/status (regression)", False, 
                    f"Expected 200, got {response.status_code}")
            return
        
        data = response.json()
        
        if "id" not in data or "client_name" not in data or "timestamp" not in data:
            log_test("POST /api/status (regression)", False, 
                    "Missing required fields in response")
            return
        
        log_test("POST /api/status (regression)", True)
        
        # GET status
        response = requests.get(f"{API_URL}/status", timeout=10)
        
        if response.status_code != 200:
            log_test("GET /api/status (regression)", False, 
                    f"Expected 200, got {response.status_code}")
            return
        
        data = response.json()
        
        if not isinstance(data, list):
            log_test("GET /api/status (regression)", False, 
                    f"Expected list, got {type(data)}")
            return
        
        log_test("GET /api/status (regression)", True)
        
    except Exception as e:
        log_test("POST/GET /api/status (regression)", False, str(e))

def main():
    """Run all tests"""
    print("=" * 60)
    print("BACKEND API TESTING - Elina Arora Portfolio")
    print("=" * 60)
    print()
    
    # Test 1: POST /api/contact with valid payload
    print("📝 Testing Contact Form Endpoints...")
    message_id = test_contact_valid()
    
    # Test 2: POST /api/contact validation errors
    test_contact_missing_field()
    test_contact_invalid_email()
    test_contact_empty_name()
    
    # Test 3: GET /api/contact/messages
    test_get_contact_messages(message_id)
    print()
    
    # Test 4 & 5: Views counter
    print("👁️  Testing Views Counter Endpoints...")
    final_count = test_views_increment()
    if final_count is not None:
        test_get_views(final_count)
    else:
        test_get_views()
    print()
    
    # Test 6: Regression tests
    print("🔄 Testing Regression Endpoints...")
    test_regression_root()
    test_regression_status()
    print()
    
    # Summary
    print("=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    print(f"✅ Passed: {test_results['passed']}")
    print(f"❌ Failed: {test_results['failed']}")
    print(f"📊 Total:  {test_results['passed'] + test_results['failed']}")
    print()
    
    if test_results["failed"] > 0:
        print("FAILED TESTS:")
        for error in test_results["errors"]:
            print(f"  • {error}")
        print()
        sys.exit(1)
    else:
        print("🎉 All tests passed!")
        sys.exit(0)

if __name__ == "__main__":
    main()
