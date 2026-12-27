# Makes short Hindi samples with Sarvam's voices. The key comes only from the GitHub secret SARVAM_API_KEY.
import base64, json, os, re, sys, urllib.request, urllib.error

KEY = os.environ.get("SARVAM_API_KEY", "").strip()
if not KEY:
    sys.exit("SARVAM_API_KEY is empty: check the secret's name")
TEXT = "शाबाश बेटा! तुमने बहुत अच्छा किया। एक जंगल में एक छोटा सा खरगोश रहता था। उसे नए दोस्त बनाना बहुत अच्छा लगता था।"
FEMALE = "roopa ritu priya neha pooja simran kavya ishita shreya tanya shruti suhani kavitha rupali meera aparna aarti mansi shalini".split()
WARM = ("kids", "story", "stories", "storytelling", "narration", "narrator", "companion")


def ask(speaker):
    body = {"text": TEXT, "language_code": "hi-IN", "model": "bulbul:v4-flash", "speaker": speaker,
            "pace": 0.9, "temperature": 0.85, "output_audio_codec": "mp3"}
    request = urllib.request.Request("https://api.sarvam.ai/text-to-speech", data=json.dumps(body).encode(),
                                     headers={"api-subscription-key": KEY, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=90) as answer:
            return base64.b64decode(json.load(answer)["audios"][0]), ""
    except urllib.error.HTTPError as error:
        return None, f"{error.code} " + error.read().decode(errors="replace")


# a wrong name costs nothing; the refusal may list the real ones
refusal = ask("list_please")[1]
print("REFUSAL", refusal[:6000])
listed = sorted(set(re.findall(r"\b([a-z]+_hi_[a-z]+)\b", refusal)))
wanted = [v for v in listed if v.split("_")[0] in FEMALE and v.split("_")[2] in WARM]
if not wanted:
    wanted = [f"{n}_hi_{w}" for w in WARM for n in ("ritu", "roopa", "meera", "priya", "kavya", "suhani")]
wanted.sort(key=lambda v: WARM.index(v.split("_")[2]))
made, seen = 0, set()
os.makedirs("voice-samples", exist_ok=True)
for speaker in wanted:
    voice = speaker.split("_")[0]
    if voice in seen or made == 4:
        continue
    audio, problem = ask(speaker)
    if not audio:
        print(speaker, "refused:", problem[:120])
        continue
    made += 1
    seen.add(voice)
    with open(f"voice-samples/warm-{made}.mp3", "wb") as out:
        out.write(audio)
    print("MADE", f"warm-{made}", speaker)
sys.exit(0 if made else 1)
