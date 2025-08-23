import os
import requests
from dotenv import load_dotenv

load_dotenv()

VAPI_API_KEY = os.getenv("VAPI_API_KEY", "").strip()
VAPI_API_BASE = os.getenv("VAPI_API_BASE", "https://api.vapi.ai").rstrip("/")
VAPI_ASSISTANT_ID = os.getenv("VAPI_ASSISTANT_ID", "").strip()

HEADERS = {
    "Authorization": f"Bearer {VAPI_API_KEY}" if VAPI_API_KEY else "",
    "Content-Type": "application/json",
}

def main():
    if not VAPI_API_KEY or not VAPI_ASSISTANT_ID:
        print("Set VAPI_API_KEY and VAPI_ASSISTANT_ID in .env")
        return
    url = f"{VAPI_API_BASE}/v1/assistants/{VAPI_ASSISTANT_ID}"
    try:
        r = requests.get(url, headers=HEADERS, timeout=10)
        print("status:", r.status_code)
        try:
            print("body:", r.json())
        except Exception:
            print("body(raw):", r.text[:400])
    except Exception as e:
        print("request failed:", e)

if __name__ == "__main__":
    main()
