import os
import time
import random
import requests
from typing import Optional, Dict, Any
from dotenv import load_dotenv


load_dotenv()

VAPI_API_KEY = os.getenv("VAPI_API_KEY", "").strip()
VAPI_API_BASE = os.getenv("VAPI_API_BASE", "https://api.vapi.ai").rstrip("/")
VAPI_ASSISTANT_ID = os.getenv("VAPI_ASSISTANT_ID", "").strip()
LOCAL_SERVER = os.getenv("LOCAL_SERVER", "http://localhost:8002").rstrip("/")

HEADERS = {
    "Authorization": f"Bearer {VAPI_API_KEY}" if VAPI_API_KEY else "",
    "Content-Type": "application/json",
}

class VapiMonitor:
    def __init__(self):
        self.call_id: Optional[str] = None
        self.simulation_mode = not bool(VAPI_API_KEY and VAPI_ASSISTANT_ID)

    def _post_local_state(self, state: str):
        try:
            requests.post(f"{LOCAL_SERVER}/user_state", json={"state": state, "call_id": self.call_id}, timeout=3)
            print(f"[local] -> {state}")
        except Exception as e:
            print(f"[local] post failed: {e}")

    def create_call(self) -> Optional[str]:
        """Attempt to create a Vapi web call. If this fails, we switch to simulation."""
        url = f"{VAPI_API_BASE}/v1/calls"
        payload = {
            "assistant_id": VAPI_ASSISTANT_ID,
            "type": "web",        # adjust if you use phone/PSTN/etc
            "metadata": {"source": "state-monitor"},
        }
        try:
            resp = requests.post(url, headers=HEADERS, json=payload, timeout=10)
            if resp.status_code >= 400:
                print(f"[vapi] create_call error {resp.status_code}: {resp.text}")
                return None
            data = resp.json()
            call_id = data.get("id") or data.get("call_id")
            print(f"[vapi] created call: {call_id}")
            return call_id
        except Exception as e:
            print(f"[vapi] create_call failed: {e}")
            return None

    def _extract_state_from_payload(self, payload: Dict[str, Any]) -> Optional[str]:
        """Map Vapi poll result to 'speaking' or 'listening'.
        You MUST customize this once you confirm the fields Vapi returns.
        """
        # Example guesses — replace with your real schema.
        agent_talking = payload.get("agent_is_speaking")
        user_talking = payload.get("user_is_speaking")
        if isinstance(user_talking, bool) and user_talking:
            return "speaking"
        if isinstance(agent_talking, bool) and agent_talking:
            return "listening"
        return None

    def poll_call(self, interval_sec: float = 2.0):
        """Poll the call and update state. Falls back to simulation if unknown schema."""
        if not self.call_id:
            print("[poll] no call_id, switching to simulation")
            self.simulation_mode = True
            return self.simulate_states()

        url = f"{VAPI_API_BASE}/v1/calls/{self.call_id}"
        last_state: Optional[str] = None
        while True:
            try:
                resp = requests.get(url, headers=HEADERS, timeout=10)
                if resp.status_code == 404:
                    print("[vapi] call not found (ended). Stopping poll.")
                    break
                data = resp.json()
                state = self._extract_state_from_payload(data)
                if not state:
                    # If we cannot infer, keep previous; if none, simulate to show activity
                    if last_state is None:
                        print("[poll] unknown schema; simulating locally.")
                        return self.simulate_states()
                elif state != last_state:
                    last_state = state
                    self._post_local_state(state)
            except Exception as e:
                print(f"[vapi] poll error: {e} (continuing)")
            time.sleep(interval_sec)

    def simulate_states(self):
        """Alternate between 'speaking' and 'listening' to exercise your integrations."""
        state = "listening"
        while True:
            state = "speaking" if state == "listening" else "listening"
            self._post_local_state(state)
            time.sleep(random.uniform(2.0, 4.5))

def main():
    mon = VapiMonitor()
    if not mon.simulation_mode:
        mon.call_id = mon.create_call()
        if not mon.call_id:
            print("[main] falling back to simulation mode")
            mon.simulation_mode = True

    if mon.simulation_mode:
        print(">>> Simulation mode ON (no/invalid Vapi credentials).")
        print("    Run `python backend/test_assistant.py` to verify your keys/assistant.")
        mon.simulate_states()
    else:
        print(f">>> Monitoring call_id={mon.call_id}")
        mon._post_local_state("listening")  # initial assumption
        mon.poll_call()

if __name__ == "__main__":
    main()
