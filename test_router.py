#!/usr/bin/env python3
"""Test script for VAPI-Convex router data transfer"""

import requests
import json
import time
import sys

ROUTER_BASE_URL = "http://localhost:8002"

def test_health():
    """Test the health endpoint"""
    try:
        response = requests.get(f"{ROUTER_BASE_URL}/health")
        if response.status_code == 200:
            print("[PASS] Health check passed")
            print(f"   Response: {response.json()}")
            return True
        else:
            print(f"[FAIL] Health check failed: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("[FAIL] Cannot connect to router. Is it running on port 8002?")
        return False
    except Exception as e:
        print(f"[FAIL] Health check error: {e}")
        return False

def test_store_user_state():
    """Test storing user state"""
    test_payload = {
        "state": "speaking",
        "call_id": "test_call_123"
    }
    
    try:
        response = requests.post(
            f"{ROUTER_BASE_URL}/user_state",
            json=test_payload,
            headers={"Content-Type": "application/json"}
        )
        
        if response.status_code == 200:
            result = response.json()
            print("[PASS] Store user state test passed")
            print(f"   Response: {result}")
            return True, result.get("convex_id")
        else:
            print(f"[FAIL] Store user state failed: {response.status_code}")
            print(f"   Response: {response.text}")
            return False, None
            
    except Exception as e:
        print(f"[FAIL] Store user state error: {e}")
        return False, None

def test_get_user_states(call_id="test_call_123"):
    """Test querying user states"""
    try:
        response = requests.get(f"{ROUTER_BASE_URL}/states/{call_id}")
        
        if response.status_code == 200:
            result = response.json()
            print("[PASS] Get user states test passed")
            print(f"   Response: {result}")
            return True
        else:
            print(f"[FAIL] Get user states failed: {response.status_code}")
            print(f"   Response: {response.text}")
            return False
            
    except Exception as e:
        print(f"[FAIL] Get user states error: {e}")
        return False

def main():
    print("Testing VAPI-Convex Router Data Transfer")
    print("=" * 50)
    
    if not test_health():
        print("\nRouter is not running. Please start it with:")
        print("   cd vapi-convex-router && cargo run")
        sys.exit(1)
    
    print()
    
    success, convex_id = test_store_user_state()
    if not success:
        print("\nFailed to store user state")
        sys.exit(1)
    
    print()
    
    if not test_get_user_states():
        print("\nFailed to query user states")
        sys.exit(1)
    
    print("\nAll tests passed! Data is flowing properly from router to Convex DB")

if __name__ == "__main__":
    main()