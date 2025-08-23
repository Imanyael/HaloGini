import time
import requests

LOCAL_SERVER = "http://localhost:8002"

def push(state: str):
    r = requests.post(f"{LOCAL_SERVER}/user_state", json={"state": state})
    print(state, r.status_code, r.json())

if __name__ == "__main__":
    for _ in range(5):
        push("speaking")
        time.sleep(1.5)
        push("listening")
        time.sleep(1.5)
    print("done")
