import json, os, re, smtplib
from email.message import EmailMessage
from pathlib import Path
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024
CORS(app, origins=os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(","))
EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
DATA_FILE = Path(__file__).with_name("portfolio_data.json")

@app.post("/api/contact")
def contact():
    d = request.get_json(silent=True) or {}
    name, email, subject, msg = (str(d.get(k, "")).strip() for k in ("name", "email", "subject", "message"))
    if len(name) < 2 or not EMAIL_RE.match(email) or len(subject) < 3 or len(msg) < 10:
        return jsonify(error="Please fill in all fields correctly."), 400
    if len(msg) > 5000 or len(subject) > 200 or len(name) > 100:
        return jsonify(error="One of the fields is too long."), 400
    host, user, pwd, to = (os.getenv(k) for k in ("SMTP_HOST", "SMTP_USER", "SMTP_PASS", "CONTACT_TO"))
    if not all([host, user, pwd, to]):
        return jsonify(error="Email service is not configured on the server."), 503
    m = EmailMessage()
    m["Subject"] = f"[Portfolio] {subject}".replace("\n", " ")
    m["From"], m["To"], m["Reply-To"] = user, to, email
    m.set_content(f"From: {name} <{email}>\n\n{msg}")
    try:
        with smtplib.SMTP(host, int(os.getenv("SMTP_PORT", 587)), timeout=15) as s:
            s.starttls(); s.login(user, pwd); s.send_message(m)
    except Exception as e:
        app.logger.error("SMTP failure: %s", e)
        return jsonify(error="The message could not be sent. Please email me directly."), 502
    return jsonify(ok=True)

@app.get("/api/portfolio")
def get_portfolio():
    if not DATA_FILE.exists():
        return jsonify(data=None)
    try:
        return jsonify(data=json.loads(DATA_FILE.read_text(encoding="utf-8")))
    except Exception:
        return jsonify(data=None)

@app.post("/api/portfolio")
def save_portfolio():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify(error="Invalid portfolio payload."), 400
    DATA_FILE.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    return jsonify(ok=True)

@app.delete("/api/portfolio")
def reset_portfolio():
    if DATA_FILE.exists():
        DATA_FILE.unlink()
    return jsonify(ok=True)

@app.get("/api/health")
def health():
    return jsonify(ok=True)

if __name__ == "__main__":
    app.run(port=5000)
