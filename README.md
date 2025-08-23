# Vapi Voice Assistant State Monitor

A real-time monitoring system that tracks when users are **speaking** vs **listening** during Vapi voice assistant calls. Perfect for triggering external APIs or automations based on conversation state.

> ⚠️ This repo ships a working local server + test harness. The Vapi integration is scaffolded with sensible defaults and can run in **simulation mode** if your Vapi credentials aren’t configured yet.

---

## Setup

### 1) Clone and install
```bash
git clone <this-repo>
cd vapiskeleton  # or the cloned folder name
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```
If you prefer explicit install instead of requirements:
```bash
pip install fastapi uvicorn requests python-dotenv pydantic daily-python
```

### 2) Set up environment variables
Create an `.env` file at the project root (a template is provided as `.env.example`):
```bash
echo "VAPI_API_KEY=your_vapi_api_key_here" > .env
echo "VAPI_ASSISTANT_ID=assistant_xxx" >> .env
echo "LOCAL_SERVER=http://localhost:8002" >> .env
# Optional: forward updates to an external webhook you own
# echo "EXTERNAL_WEBHOOK=https://your-api.com/webhook" >> .env
```

### 3) Get your Vapi credentials
- Go to **Vapi Dashboard**
- Copy your **API key** and **Assistant ID**
- Update the `VAPI_ASSISTANT_ID` in `.env` **or** edit `backend/vapi_monitor.py`

---

## Usage

### A) Basic Monitoring (local UI)
Start the web interface:
```bash
cd backend
python3 server.py
```
Open **http://localhost:8002** to see the live state display.

### B) Start Vapi call monitoring
In a new terminal (same `venv`):
```bash
cd backend
python3 vapi_monitor.py
```
This will attempt to create a Vapi **web call** and monitor speaking/listening states.  
If Vapi isn’t configured, it will fall back to **simulation mode** that alternates states so you can test your automations.

---

## Hooking Up External APIs

The system sends HTTP `POST` requests to `http://localhost:8002/user_state` with this payload:
```json
{"state": "speaking"}
```
or
```json
{"state": "listening"}
```

To integrate with your own API, you have three options:

**1) Change the local forwarding URL via `.env`:**
```env
EXTERNAL_WEBHOOK=https://your-api.com/webhook
```
The server will forward each state change to this URL automatically.

**2) Modify the forwarding code in `backend/server.py`:**
```python
# Inside update_user_state()
requests.post("https://your-api.com/webhook", json={"vapi_state": user_state.state})
```

**3) Poll the local state directly**
Fetch `GET http://localhost:8002/current_state` to read the latest state value.

---

## Integration Examples

**Trigger Slack notifications:**
```python
if user_state.state == "speaking":
    slack_webhook("User is speaking to the AI assistant")
```

**Control smart home devices (indicator light):**
```python
if user_state.state == "listening":
    turn_on_indicator_light()  # Show AI is listening
else:
    turn_off_indicator_light()  # User is talking
```

**Log conversation analytics:**
```python
analytics.track("conversation_state", {
    "state": user_state.state,
    "timestamp": datetime.now().isoformat(),
    "call_id": call_id
})
```

---

## Testing

- **Test the frontend without Vapi:**
  ```bash
  python3 backend/test_states.py  # Simulates state changes
  ```

- **Test your assistant configuration:**
  ```bash
  python3 backend/test_assistant.py  # Verifies assistant ID is reachable
  ```

---

## How It Works

- **Vapi Integration** — (optional) Create web calls via Vapi’s REST API and (optionally) poll the call for status.
- **State Detection** — Either parse Vapi events (when available) or simulate speaking/listening transitions if real events are unavailable.
- **Real-time Updates** — When the state changes, the monitor posts to the local server.
- **Web Interface** — A tiny HTML page shows the current state and last-updated time.
- **API Integration** — Local server can forward updates to your webhook if `EXTERNAL_WEBHOOK` is set.

> Because Vapi event payloads can differ by account/config, we’ve isolated mapping logic in `VapiMonitor._extract_state_from_payload()`—adjust as needed once you confirm your event fields.

---

## Files

- `backend/server.py` — FastAPI server with web UI and webhook endpoints
- `backend/vapi_monitor.py` — Vapi integration and state monitoring (with simulation fallback)
- `backend/test_states.py` — Simulate state changes without Vapi
- `backend/test_assistant.py` — Validate Vapi assistant configuration
- `requirements.txt` — Python deps

---

## Troubleshooting

- **“Call ends immediately”** — Check your assistant ID & Vapi dashboard configuration.
- **“No state updates”** — Ensure `server.py` is running on port **8002** and `LOCAL_SERVER` is correct.
- **“Assistant not found”** — Verify your API key and assistant ID in `.env`.
- **CORS issues** — The server enables permissive CORS by default; tighten as needed.

---

## API Reference (local server)

**`POST /user_state`**
```json
{"state": "speaking|listening"}
```

**`GET /current_state`**
```json
{
  "state": "listening",
  "last_updated": "2025-08-23T12:34:56.000Z",
  "call_id": "call_123"
}
```

**`POST /vapi/events`** (optional Vapi webhook ingress)  
Accepts raw JSON; if it contains recognizable fields, the server will update local state.

---

## About

Skeleton for YC hackathon / internal prototyping.

**Resources**  
- Readme • Activity  
- Stars: 0 • Watchers: 0 • Forks: 0  
- Releases: none • Packages: none

---

## License

MIT
