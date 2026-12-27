# Makes the app's spoken lines once, in the chosen Sarvam voice. Lines already made are not paid for again.
import base64, hashlib, json, os, subprocess, sys, time, unicodedata, urllib.request, urllib.error

KEY = os.environ.get("SARVAM_API_KEY", "").strip()
if not KEY:
    sys.exit("SARVAM_API_KEY is empty")
lines = json.load(open("scripts/voice_lines.json", encoding="utf-8"))
os.makedirs("voice", exist_ok=True)
made = json.load(open("voice/list.json")) if os.path.exists("voice/list.json") else {}
new = 0
for text in lines:
    key = "".join(c for c in text if unicodedata.category(c)[0] in "LMN")
    name = hashlib.sha1(("ishita|" + text).encode()).hexdigest()[:10]
    if made.get(key) == name and os.path.exists(f"voice/{name}.mp3"):
        continue
    body = {"text": text, "language_code": "hi-IN", "model": "bulbul:v4-flash", "speaker": "ishita_enhi_companion",
            "pace": 0.95, "output_audio_codec": "mp3"}
    request = urllib.request.Request("https://api.sarvam.ai/text-to-speech", data=json.dumps(body).encode(),
                                     headers={"api-subscription-key": KEY, "Content-Type": "application/json"})
    audio = None
    for attempt in range(4):
        try:
            with urllib.request.urlopen(request, timeout=90) as answer:
                audio = base64.b64decode(json.load(answer)["audios"][0])
            break
        except urllib.error.HTTPError as error:
            print("failed", error.code, error.read().decode(errors="replace")[:300])
            if error.code in (401, 402, 403):
                break
            time.sleep(20 if error.code == 429 else 3)
        except OSError as error:
            print("network", error)
            time.sleep(5)
    if not audio:
        print("STOPPED at", len(made), "lines")
        break
    with open("/tmp/a.mp3", "wb") as out:
        out.write(audio)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "/tmp/a.mp3", "-ac", "1", "-b:a", "40k", f"voice/{name}.mp3"], check=True)
    made[key] = name
    new += 1
    if new % 25 == 0:
        json.dump(made, open("voice/list.json", "w"), ensure_ascii=False)
    time.sleep(1.05)
json.dump(made, open("voice/list.json", "w"), ensure_ascii=False)
print("TOTAL", len(made), "of", len(lines), "new", new)
