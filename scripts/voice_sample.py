# Makes short Hindi samples with the free Kokoro voices, for the owner to listen to before anything changes in the app.
import os, subprocess
import sherpa_onnx, soundfile as sf

D = os.environ["MODEL_DIR"]
TEXT = "शाबाश बेटा! तुमने बहुत अच्छा किया। एक जंगल में एक छोटा सा खरगोश रहता था। उसे नए दोस्त बनाना बहुत अच्छा लगता था।"
cfg = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
    kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
        model=f"{D}/model.onnx", voices=f"{D}/voices.bin", tokens=f"{D}/tokens.txt",
        data_dir=f"{D}/espeak-ng-data", lang="hi"),  # no word lists: they make it skip Hindi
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
