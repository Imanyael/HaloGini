#!/usr/bin/env python3
"""Test script for VAPI-Convex router with mock Convex server"""

import requests
import json
import time
import sys
from http.server import HTTPServer, BaseHTTPRequestHandler
import threading
import urllib.parse

ROUTER_BASE_URL = "http://localhost:8002"
MOCK_CONVEX_PORT = 8003

class MockConvexHandler(BaseHTTPRequestHandler):
    def do_POST(self):
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length)
        
        try:
            data = json.loads(post_data.decode('utf-8'))
            
            if self.path == '/api/store_user_state':
                response = {
                    "success": True,
                    "id": "mock_id_123",
                    "error": None
                }
                print(f"[MOCK] Received store request: {data}")
                
            elif self.path == '/api/get_user_states':
                response = {
                    "success": True,
                    "states": [
                        {
                            "_id": "mock_id_123",
                            "state": "speaking",
                            "call_id": data.get("call_id", "unknown"),
                            "timestamp": "2025-08-23T10:00:00.000Z",
                            "source": "vapi",
                            "request_id": "mock_request_123"
                        }
                    ],
                    "count": 1
                }
                print(f"[MOCK] Received query request for call_id: {data.get('call_id')}")
            else:
                response = {"success": False, "error": "Unknown endpoint"}
                
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(response).encode())
            
        except Exception as e:
            print(f"[MOCK] Error: {e}")
            self.send_response(500)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"success": False, "error": str(e)}).encode())
    
    def log_message(self, format, *args):
        pass

def start_mock_convex_server():
    server = HTTPServer(('localhost', MOCK_CONVEX_PORT), MockConvexHandler)
    print(f"[MOCK] Starting mock Convex server on port {MOCK_CONVEX_PORT}")
    server.serve_forever()

def test_health():
    try:
        response = requests.get(f"{ROUTER_BASE_URL}/health")
        if response.status_code == 200:
            print("[PASS] Health check passed")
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
    print("Testing VAPI-Convex Router with Mock Server")
    print("=" * 50)
    
    mock_thread = threading.Thread(target=start_mock_convex_server, daemon=True)
    mock_thread.start()
    time.sleep(1)
    
    print(f"Update your router .env file with:")
    print(f"CONVEX_URL=http://localhost:{MOCK_CONVEX_PORT}")
    print(f"CONVEX_API_KEY=mock-key")
    print()
    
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
    
    print("\nAll tests passed with mock server!")
    print("Now configure real Convex deployment for production.")

if __name__ == "__main__":
    main()