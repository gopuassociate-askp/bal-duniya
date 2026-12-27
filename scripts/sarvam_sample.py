# Makes short Hindi samples with Sarvam's voices. The key comes only from the GitHub secret SARVAM_API_KEY.
import base64, json, os, sys, urllib.request, urllib.error

KEY = os.environ.get("SARVAM_API_KEY", "").strip()
if not KEY:
    sys.exit("SARVAM_API_KEY is empty: check the secret's name")
TEXT = "शाबाश बेटा! तुमने बहुत अच्छा किया। एक जंगल में एक छोटा सा खरगोश रहता था। उसे नए दोस्त बनाना बहुत अच्छा लगता था।"
made = 0
os.makedirs("voice-samples", exist_ok=True)
for name, speaker in (("sarvam-1", "roopa_hi_companion"), ("sarvam-2", "ishita_enhi_companion"), ("sarvam-3", "aparna_hi_customer")):
    body = {"text": TEXT, "language_code": "hi-IN", "model": "bulbul:v4-flash", "speaker": speaker, "pace": 0.95, "output_audio_codec": "mp3"}
    request = urllib.request.Request("https://api.sarvam.ai/text-to-speech", data=json.dumps(body).encode(),
                                     headers={"api-subscription-key": KEY, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=90) as answer:
            audio = base64.b64decode(json.load(answer)["audios"][0])
    except urllib.error.HTTPError as error:
        print(speaker, "failed:", error.code, error.read().decode(errors="replace")[:400])
        continue
    with open(f"voice-samples/{name}.mp3", "wb") as out:
        out.write(audio)
    print(name, speaker, len(audio), "bytes")
    made += 1
sys.exit(0 if made else 1)
