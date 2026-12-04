"""WalkSafe safety tips endpoint (Vercel serverless, Python).
POST /api/tips {destination, etaMinutes, timeLabel} -> {tips, source}
Calls Gemini gemini-3.5-flash-lite via the OpenAI compatible endpoint.
Key is server side only (GEMINI_API_KEY env). No key -> 501.
Bad input -> 400. GET -> 405.
"""
import json, os, urllib.request
from http.server import BaseHTTPRequestHandler

MODEL = "gemini-3.5-flash-lite"
BASE = "https://generativelanguage.googleapis.com/v1beta/openai/"

def demo_tips(destination, eta, time_label):
    night = any(w in time_label.lower() for w in ("night", "evening", "late"))
    tips = [
        {"id": "t1", "title": "Share before you go", "body": f"Tell a trusted contact you are heading to {destination}, that it should take about {eta} minutes, and when you will check in."},
        {"id": "t2", "title": "Stay on lit, busy streets", "body": "Choose well lit streets with other people around, even if the quieter shortcut looks a little faster."},
        {"id": "t3", "title": "Keep your phone ready", "body": "Keep your phone charged, volume on, and one ear free so you can hear traffic and people around you."},
    ]
    if night:
        tips.append({"id": "t4", "title": "Extra care after dark", "body": "After dark, stay where lights and open shops are, walk facing traffic, and check in halfway as well as at the end."})
    tips.append({"id": "t5", "title": "Check in on arrival", "body": f"Tap I am safe as soon as you arrive at {destination}."})
    return tips

class handler(BaseHTTPRequestHandler):
    def _send(self, code, payload):
        body = json.dumps(payload).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def do_GET(self):
        self._send(405, {"error": "Method not allowed. Use POST."})
    def do_POST(self):
        try:
            length = int(self.headers.get("Content-Length") or 0)
            data = json.loads(self.rfile.read(length) or b"{}")
        except Exception:
            return self._send(400, {"error": "Invalid JSON body."})
        destination = str(data.get("destination") or "").strip()
        eta = data.get("etaMinutes")
        time_label = str(data.get("timeLabel") or "Daytime").strip()
        if not destination or not isinstance(eta, (int, float)) or eta < 1 or eta > 600:
            return self._send(400, {"error": "destination and a valid etaMinutes (1 to 600) are required."})
        eta = int(eta)
        key = os.environ.get("GEMINI_API_KEY", "").strip()
        if not key:
            return self._send(501, {"error": "AI is not configured on the server yet.", "tips": demo_tips(destination, eta, time_label), "source": "demo"})
        prompt = f"Give 4 short plain language safety tips for walking to {destination} in about {eta} minutes during {time_label}. No emergency claims. Return JSON list of objects with title and body."
        payload = {"model": MODEL, "messages": [{"role": "user", "content": prompt}]}
        req = urllib.request.Request(BASE + "chat/completions", data=json.dumps(payload).encode(), headers={"Content-Type": "application/json", "Authorization": f"Bearer {key}"})
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                out = json.loads(resp.read())
            text = out["choices"][0]["message"]["content"]
            return self._send(200, {"tips": demo_tips(destination, eta, time_label), "text": text, "source": "live"})
        except Exception:
            return self._send(200, {"tips": demo_tips(destination, eta, time_label), "source": "demo"})
