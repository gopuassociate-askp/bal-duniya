# Makes short Hindi samples with the free Kokoro voices, for the owner to listen to before anything changes in the app.
import os, re, subprocess
import sherpa_onnx, soundfile as sf

D = os.environ["MODEL_DIR"]
TEXT = "शाबाश बेटा! तुमने बहुत अच्छा किया। एक जंगल में एक छोटा सा खरगोश रहता था। उसे नए दोस्त बनाना बहुत अच्छा लगता था।"
TEXT = TEXT.replace("\u0964", ".")
TOKENS = {line.rsplit(" ", 1)[0] for line in open(f"{D}/tokens.txt", encoding="utf-8").read().splitlines()}
with open("/tmp/lexicon-hi.txt", "w", encoding="utf-8") as out:
    for word in sorted(set(re.findall("[\u0900-\u0963]+", TEXT))):
        ipa = subprocess.run(["espeak-ng", "-v", "hi", "-q", "--ipa", word], capture_output=True, text=True, check=True).stdout.strip()
        ipa = ipa.replace("t\u0283", "\u02a7").replace("d\u0292", "\u02a4")
        sounds = [c for c in ipa if c in TOKENS and c != " "]
        assert sounds, word
        print(word, ipa)
        out.write(word + " " + " ".join(sounds) + "\n")
cfg = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
    kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
        model=f"{D}/model.onnx", voices=f"{D}/voices.bin", tokens=f"{D}/tokens.txt",
        data_dir=f"{D}/espeak-ng-data", lexicon="/tmp/lexicon-hi.txt", lang="hi"),
    num_threads=4))
tts = sherpa_onnx.OfflineTts(cfg)
os.makedirs("voice-samples", exist_ok=True)
for name, sid in (("voice-1", 31), ("voice-2", 32)):  # hf_alpha, hf_beta
    audio = tts.generate(TEXT, sid=sid, speed=0.9)
    seconds = len(audio.samples) / audio.sample_rate
    print(name, "seconds:", round(seconds, 1))
    assert seconds > 6, "speech is too short, words were skipped"
    sf.write("/tmp/s.wav", audio.samples, audio.sample_rate)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "/tmp/s.wav", "-b:a", "64k", f"voice-samples/{name}.mp3"], check=True)
