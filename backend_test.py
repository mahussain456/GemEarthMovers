#!/usr/bin/env python3
"""
Backend API Tests for GEM Earthmovers & Rentals
Tests all API endpoints defined in app/api/[[...path]]/route.js
"""

import requests
import json
import os
from datetime import datetime

# Load BASE_URL from environment
BASE_URL = "https://machinery-market-8.preview.emergentagent.com/api"

print("=" * 80)
print("GEM Earthmovers & Rentals - Backend API Tests")
print("=" * 80)
print(f"Testing against: {BASE_URL}")
print("=" * 80)

# Track test results
test_results = {
    "passed": 0,
    "failed": 0,
    "tests": []
}

def log_test(name, passed, details=""):
    """Log test result"""
    status = "✅ PASS" if passed else "❌ FAIL"
    print(f"\n{status}: {name}")
    if details:
        print(f"  Details: {details}")
    
    test_results["tests"].append({
        "name": name,
        "passed": passed,
        "details": details
    })
    
    if passed:
        test_results["passed"] += 1
    else:
        test_results["failed"] += 1

# Store quote ID for later verification
submitted_quote_id = None

print("\n" + "=" * 80)
print("TEST 1: GET /api/ - API Root Message")
print("=" * 80)
try:
    response = requests.get(f"{BASE_URL}/", timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        data = response.json()
        if data.get("message") == "GEM Earthmovers & Rentals API":
            log_test("GET /api/ returns correct message", True, f"Message: {data.get('message')}")
        else:
            log_test("GET /api/ returns correct message", False, f"Expected 'GEM Earthmovers & Rentals API', got: {data.get('message')}")
    else:
        log_test("GET /api/ returns 200", False, f"Got status {response.status_code}")
except Exception as e:
    log_test("GET /api/ - API Root", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 2: OPTIONS /api/quote - CORS Preflight")
print("=" * 80)
try:
    response = requests.options(f"{BASE_URL}/quote", timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Headers: {dict(response.headers)}")
    
    if response.status_code == 200:
        cors_header = response.headers.get('Access-Control-Allow-Origin')
        if cors_header:
            log_test("OPTIONS /api/quote returns CORS headers", True, f"Access-Control-Allow-Origin: {cors_header}")
        else:
            log_test("OPTIONS /api/quote returns CORS headers", False, "No Access-Control-Allow-Origin header found")
    else:
        log_test("OPTIONS /api/quote returns 200", False, f"Got status {response.status_code}")
except Exception as e:
    log_test("OPTIONS /api/quote - CORS", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 3: POST /api/quote - Happy Path (All Fields)")
print("=" * 80)
try:
    payload = {
        "name": "Rajesh Kumar",
        "phone": "+91-9876543210",
        "email": "rajesh.kumar@construction.com",
        "city": "Mumbai",
        "equipment": "Skid Steer Loader",
        "rentalType": "Weekly",
        "startDate": "2024-02-15",
        "message": "Need for construction project in Andheri"
    }
    
    print(f"Payload: {json.dumps(payload, indent=2)}")
    response = requests.post(f"{BASE_URL}/quote", json=payload, timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        data = response.json()
        if data.get("success") and "quote" in data:
            quote = data["quote"]
            submitted_quote_id = quote.get("id")
            
            # Verify UUID format (basic check)
            has_uuid = submitted_quote_id and len(submitted_quote_id) == 36 and submitted_quote_id.count('-') == 4
            has_no_mongo_id = "_id" not in quote
            has_name = quote.get("name") == payload["name"]
            has_phone = quote.get("phone") == payload["phone"]
            has_created_at = "createdAt" in quote
            
            details = f"ID: {submitted_quote_id}, UUID format: {has_uuid}, No _id leak: {has_no_mongo_id}"
            
            if has_uuid and has_no_mongo_id and has_name and has_phone and has_created_at:
                log_test("POST /api/quote - Happy Path", True, details)
            else:
                log_test("POST /api/quote - Happy Path", False, f"Missing fields or format issues. {details}")
        else:
            log_test("POST /api/quote - Happy Path", False, f"Response missing 'success' or 'quote': {data}")
    else:
        log_test("POST /api/quote - Happy Path", False, f"Expected 200, got {response.status_code}")
except Exception as e:
    log_test("POST /api/quote - Happy Path", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 4: POST /api/quote - Validation (Missing Name)")
print("=" * 80)
try:
    payload = {
        "phone": "+91-9876543210",
        "email": "test@example.com"
    }
    
    print(f"Payload: {json.dumps(payload, indent=2)}")
    response = requests.post(f"{BASE_URL}/quote", json=payload, timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 400:
        data = response.json()
        if "error" in data and "Name and phone are required" in data["error"]:
            log_test("POST /api/quote - Missing Name Validation", True, f"Error: {data['error']}")
        else:
            log_test("POST /api/quote - Missing Name Validation", False, f"Wrong error message: {data}")
    else:
        log_test("POST /api/quote - Missing Name Validation", False, f"Expected 400, got {response.status_code}")
except Exception as e:
    log_test("POST /api/quote - Missing Name Validation", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 5: POST /api/quote - Validation (Missing Phone)")
print("=" * 80)
try:
    payload = {
        "name": "Test User",
        "email": "test@example.com"
    }
    
    print(f"Payload: {json.dumps(payload, indent=2)}")
    response = requests.post(f"{BASE_URL}/quote", json=payload, timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 400:
        data = response.json()
        if "error" in data and "Name and phone are required" in data["error"]:
            log_test("POST /api/quote - Missing Phone Validation", True, f"Error: {data['error']}")
        else:
            log_test("POST /api/quote - Missing Phone Validation", False, f"Wrong error message: {data}")
    else:
        log_test("POST /api/quote - Missing Phone Validation", False, f"Expected 400, got {response.status_code}")
except Exception as e:
    log_test("POST /api/quote - Missing Phone Validation", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 6: GET /api/quote - List Quotes")
print("=" * 80)
try:
    response = requests.get(f"{BASE_URL}/quote", timeout=10)
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 200:
        data = response.json()
        print(f"Response Type: {type(data)}")
        print(f"Number of quotes: {len(data) if isinstance(data, list) else 'N/A'}")
        
        if isinstance(data, list):
            # Check for _id leak in any quote
            has_id_leak = any("_id" in quote for quote in data)
            
            # Check if our submitted quote is in the list
            found_our_quote = False
            if submitted_quote_id:
                found_our_quote = any(quote.get("id") == submitted_quote_id for quote in data)
                print(f"Found our submitted quote (ID: {submitted_quote_id}): {found_our_quote}")
            
            if len(data) > 0:
                print(f"Sample quote keys: {list(data[0].keys())}")
            
            if not has_id_leak:
                if submitted_quote_id and found_our_quote:
                    log_test("GET /api/quote - List Quotes", True, f"Returned {len(data)} quotes, no _id leak, found submitted quote")
                elif submitted_quote_id:
                    log_test("GET /api/quote - List Quotes", False, f"Returned {len(data)} quotes, no _id leak, but submitted quote not found")
                else:
                    log_test("GET /api/quote - List Quotes", True, f"Returned {len(data)} quotes, no _id leak")
            else:
                log_test("GET /api/quote - List Quotes", False, f"_id field leaked in response")
        else:
            log_test("GET /api/quote - List Quotes", False, f"Expected array, got {type(data)}")
    else:
        log_test("GET /api/quote - List Quotes", False, f"Expected 200, got {response.status_code}")
except Exception as e:
    log_test("GET /api/quote - List Quotes", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 7: POST /api/sell - Happy Path (All Fields)")
print("=" * 80)
try:
    payload = {
        "name": "Amit Sharma",
        "phone": "+91-9123456789",
        "email": "amit.sharma@equipment.com",
        "city": "Delhi",
        "equipmentDetails": "Bobcat S570 Skid Steer Loader, well maintained",
        "year": "2020",
        "condition": "Excellent",
        "expectedPrice": "₹25,00,000",
        "message": "Looking to sell quickly, all service records available"
    }
    
    print(f"Payload: {json.dumps(payload, indent=2)}")
    response = requests.post(f"{BASE_URL}/sell", json=payload, timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        data = response.json()
        if data.get("success") and "request" in data:
            sell_request = data["request"]
            sell_id = sell_request.get("id")
            
            # Verify UUID format
            has_uuid = sell_id and len(sell_id) == 36 and sell_id.count('-') == 4
            has_no_mongo_id = "_id" not in sell_request
            has_type = sell_request.get("type") == "sell"
            has_name = sell_request.get("name") == payload["name"]
            has_phone = sell_request.get("phone") == payload["phone"]
            
            details = f"ID: {sell_id}, UUID: {has_uuid}, No _id: {has_no_mongo_id}, Type: {sell_request.get('type')}"
            
            if has_uuid and has_no_mongo_id and has_type and has_name and has_phone:
                log_test("POST /api/sell - Happy Path", True, details)
            else:
                log_test("POST /api/sell - Happy Path", False, f"Missing fields or format issues. {details}")
        else:
            log_test("POST /api/sell - Happy Path", False, f"Response missing 'success' or 'request': {data}")
    else:
        log_test("POST /api/sell - Happy Path", False, f"Expected 200, got {response.status_code}")
except Exception as e:
    log_test("POST /api/sell - Happy Path", False, f"Exception: {str(e)}")

print("\n" + "=" * 80)
print("TEST 8: POST /api/sell - Validation (Missing Name)")
print("=" * 80)
try:
    payload = {
        "phone": "+91-9123456789",
        "equipmentDetails": "Some equipment"
    }
    
    print(f"Payload: {json.dumps(payload, indent=2)}")
    response = requests.post(f"{BASE_URL}/sell", json=payload, timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 400:
        data = response.json()
        if "error" in data and "Name and phone are required" in data["error"]:
            log_test("POST /api/sell - Missing Name Validation", True, f"Error: {data['error']}")
        else:
            log_test("POST /api/sell - Missing Name Validation", False, f"Wrong error message: {data}")
    else:
        log_test("POST /api/sell - Missing Name Validation", False, f"Expected 400, got {response.status_code}")
except Exception as e:
    log_test("POST /api/sell - Missing Name Validation", False, f"Exception: {str(e)}")

# Print Summary
print("\n" + "=" * 80)
print("TEST SUMMARY")
print("=" * 80)
print(f"Total Tests: {test_results['passed'] + test_results['failed']}")
print(f"✅ Passed: {test_results['passed']}")
print(f"❌ Failed: {test_results['failed']}")
print("=" * 80)

if test_results['failed'] > 0:
    print("\nFailed Tests:")
    for test in test_results['tests']:
        if not test['passed']:
            print(f"  ❌ {test['name']}")
            if test['details']:
                print(f"     {test['details']}")

print("\n" + "=" * 80)
print("Testing Complete")
print("=" * 80)

# Exit with appropriate code
exit(0 if test_results['failed'] == 0 else 1)
