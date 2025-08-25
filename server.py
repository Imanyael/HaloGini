import os
import time
import json
import requests
from typing import Optional
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, JSONResponse
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Vapi Voice Assistant State Monitor", version="0.1.1")

# CORS (use environment to restrict in production)
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "*")
allowed_origins_list = [o.strip() for o in ALLOWED_ORIGINS.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins_list,
    allow_credentials=False if allowed_origins_list == ["*"] else True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)

class UserState(BaseModel):
    state: str  # "speaking" | "listening"
    call_id: Optional[str] = None

current_state = {
    "state": "listening",
    "last_updated": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
    "call_id": None,
}

EXTERNAL_WEBHOOK = os.getenv("EXTERNAL_WEBHOOK")

@app.get("/", response_class=HTMLResponse)
async def root():
    # Minimal web UI that polls /current_state
    html = """
    <!doctype html>
    <html>
    <head>
      <meta charset="utf-8"/>
      <meta name="viewport" content="width=device-width, initial-scale=1"/>
      <title>Vapi Voice State</title>
      <style>
        body { font-family: system-ui, sans-serif; background:#0b0b0f; color:#e6e6ef; display:flex; align-items:center; justify-content:center; height:100vh; margin:0; }
        .card { background:#141420; padding:24px; border-radius:16px; box-shadow: 0 10px 30px rgba(0,0,0,0.4); width: min(92vw, 560px); }
        .state { font-size:48px; font-weight:800; margin: 8px 0 0; }
        .pill { display:inline-block; padding:6px 12px; border-radius:999px; font-weight:600; }
        .speaking { background:#2a8cff33; color:#9bc5ff; border:1px solid #2a8cff66; }
        .listening { background:#7cda5a33; color:#b7ff9c; border:1px solid #7cda5a66; }
        .meta { opacity:.7; font-size:14px; margin-top: 12px; }
        .footer { opacity:.6; font-size:12px; margin-top: 16px; }
      </style>
    </head>
    <body>
      <div class="card">
        <div>Vapi Voice Assistant State</div>
        <div id="state" class="state">—</div>
        <div id="pill" class="pill listening">loading…</div>
        <div id="meta" class="meta"></div>
        <div class="footer">Polling <code>/current_state</code> every 1s</div>
      </div>
      <script>
        async function tick(){
          try{
            const res = await fetch('/current_state');
            const data = await res.json();
            const stateEl = document.getElementById('state');
            const pillEl = document.getElementById('pill');
            const metaEl = document.getElementById('meta');
            stateEl.textContent = data.state.toUpperCase();
            pillEl.textContent = data.state;
            pillEl.className = 'pill ' + (data.state === 'speaking' ? 'speaking' : 'listening');
            metaEl.textContent = 'last updated: ' + data.last_updated + (data.call_id ? ' • call_id: ' + data.call_id : '');
          }catch(e){
            console.error(e);
          }
        }
        tick();
        setInterval(tick, 1000);
      </script>
    </body>
    </html>
    """
    return HTMLResponse(html)

@app.post("/user_state")
async def update_user_state(user_state: UserState):
    global current_state
    # basic sanitization
    state = user_state.state.lower().strip()
    if state not in ("speaking", "listening"):
        return JSONResponse({"error": "invalid state"}, status_code=400)

    current_state["state"] = state
    current_state["last_updated"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    if user_state.call_id:
        current_state["call_id"] = user_state.call_id

    # Optional forwarding
    if EXTERNAL_WEBHOOK:
        try:
            requests.post(EXTERNAL_WEBHOOK, json={"vapi_state": state, "call_id": current_state.get("call_id")}, timeout=3)
        except Exception as e:
            # Non-fatal
            print(f"[forward] failed: {e}")

    return {"status": "success", "state": current_state}

@app.get("/current_state")
async def get_current_state():
    return current_state

@app.post("/vapi/events")
async def vapi_events(req: Request):
    \"\"\"Optional endpoint: point your Vapi webhook here.
    Adjust field extraction below once you confirm Vapi's event schema.
    \"\"\"
    try:
        payload = await req.json()
    except Exception:
        return JSONResponse({"error": "invalid json"}, status_code=400)

    # Heuristic mapping: customize this for your Vapi event schema
    # Example shapes (replace with real ones):
    #  - {"event":"agent_speaking_start"} -> "listening"
    #  - {"event":"user_speaking_start"}  -> "speaking"
    event = (payload.get("event") or "").lower()
    call_id = payload.get("call_id") or payload.get("id")
    mapped: Optional[str] = None
    if "user_speaking" in event:
        mapped = "speaking"
    elif "agent_speaking" in event:
        mapped = "listening"

    if mapped:
        # reuse the same update path
        await update_user_state(UserState(state=mapped, call_id=call_id))

    return {"status": "ok"}
