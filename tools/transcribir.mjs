// Arquitech · TRANSCRIPCIÓN LOCAL DIRECTA A DISCO (ahorro máximo de tokens)
// Uso:
//   npm run transcribir -- <slug>
//   npm run transcribir -- public/videos/<slug>/input/voz.wav <slug>
import { spawnSync } from "child_process";
import path from "path";
import fs from "fs";

const [arg1, arg2] = process.argv.slice(2);
if (!arg1) {
  console.error("Uso: npm run transcribir -- <slug> [ruta-audio]");
  process.exit(1);
}

const isFileArg = /\.(wav|mp3|m4a|ogg|flac)$/i.test(arg1);
const slug = isFileArg ? (arg2 ?? path.basename(arg1, path.extname(arg1))) : arg1;

let audioPath = isFileArg ? path.resolve(arg1) : "";
if (!audioPath) {
  const inputDir = path.resolve("public/videos", slug, "input");
  if (!fs.existsSync(inputDir)) {
    console.error(`No existe la carpeta de entrada: ${inputDir}`);
    process.exit(1);
  }
  const files = fs
    .readdirSync(inputDir)
    .filter((f) => /\.(wav|mp3|m4a|ogg|flac)$/i.test(f))
    .sort();
  if (files.length === 0) {
    console.error(`No se encontró ningún audio (.wav/.mp3/.m4a) en ${inputDir}`);
    process.exit(1);
  }
  audioPath = path.join(inputDir, files[0]);
}

if (!fs.existsSync(audioPath)) {
  console.error(`No existe el archivo de audio: ${audioPath}`);
  process.exit(1);
}

const outDir = path.resolve("src/data/videos", slug);
fs.mkdirSync(outDir, { recursive: true });
const outJson = path.join(outDir, "transcription.json");

// Convertir a WAV 16kHz mono temporal si no es WAV
let wavToRead = audioPath;
let tempWav = null;
if (!/\.wav$/i.test(audioPath)) {
  tempWav = path.join(outDir, "_tmp_16k.wav");
  const conv = spawnSync(
    `npx remotion ffmpeg -hide_banner -loglevel error -y -i "${audioPath}" -ac 1 -ar 16000 "${tempWav}"`,
    { shell: true, stdio: "inherit" },
  );
  if (conv.status !== 0) {
    console.error("No se pudo convertir el audio con remotion ffmpeg.");
    process.exit(conv.status ?? 1);
  }
  wavToRead = tempWav;
}

const pyScript = `
import json, sys, wave, numpy as np
wav, out_json, slug = sys.argv[1], sys.argv[2], sys.argv[3]
fps = 30

def load_wav_16k(ruta):
    with wave.open(ruta, "rb") as w:
        sr = w.getframerate()
        ch = w.getnchannels()
        sw = w.getsampwidth()
        nf = w.getnframes()
        raw = w.readframes(nf)
    dur_real = round(nf / sr, 2) if sr else 0.0
    if sw == 2:
        arr = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    elif sw == 4:
        arr = np.frombuffer(raw, dtype=np.int32).astype(np.float32) / 2147483648.0
    else:
        arr = (np.frombuffer(raw, dtype=np.uint8).astype(np.float32) - 128.0) / 128.0
    if ch > 1:
        arr = arr.reshape(-1, ch).mean(axis=1)
    if sr != 16000:
        n_out = int(round(len(arr) * 16000 / sr))
        arr = np.interp(np.linspace(0, len(arr) - 1, n_out), np.arange(len(arr)), arr).astype(np.float32)
    return arr, dur_real

words = []
dur = 0.0
try:
    from faster_whisper import WhisperModel
    m = WhisperModel("small", device="cpu", compute_type="int8")
    audio, dur = load_wav_16k(wav)
    segs, _ = m.transcribe(audio, language="es", word_timestamps=True)
    for s in segs:
        for w in (s.words or []):
            t = w.word.strip()
            if t:
                ws = round(float(w.start), 2)
                we = round(float(w.end), 2)
                words.append({
                    "word": t,
                    "start": ws,
                    "end": we,
                    "startFrame": int(round(ws * fps)),
                    "endFrame": max(int(round(ws * fps)) + 1, int(round(we * fps))),
                })
except ImportError:
    import whisper
    m = whisper.load_model("small")
    r = m.transcribe(wav, language="es", word_timestamps=True)
    for s in r.get("segments", []):
        for w in s.get("words", []):
            t = w["word"].strip()
            if t:
                ws = round(float(w["start"]), 2)
                we = round(float(w["end"]), 2)
                dur = max(dur, we)
                words.append({
                    "word": t,
                    "start": ws,
                    "end": we,
                    "startFrame": int(round(ws * fps)),
                    "endFrame": max(int(round(ws * fps)) + 1, int(round(we * fps))),
                })

phrases = []
cur = []
t0 = None
for item in words:
    if t0 is None:
        t0 = item["start"]
    cur.append(item["word"])
    if item["word"].endswith((".", "!", "?", ":", "…")) or len(cur) >= 12:
        t1 = item["end"]
        phrases.append({
            "text": " ".join(cur),
            "start": t0,
            "end": t1,
            "startFrame": int(round(t0 * fps)),
            "endFrame": int(round(t1 * fps)),
        })
        cur, t0 = [], None
if cur:
    t1 = words[-1]["end"]
    phrases.append({
        "text": " ".join(cur),
        "start": t0 or 0.0,
        "end": t1,
        "startFrame": int(round((t0 or 0.0) * fps)),
        "endFrame": int(round(t1 * fps)),
    })

total_sec = round(max(dur, words[-1]["end"] if words else 0.0) + 0.7, 2)
payload = {
    "slug": slug,
    "durationSec": total_sec,
    "durationInFrames": int(round(total_sec * fps)),
    "fps": fps,
    "words": words,
    "phrases": phrases,
}
with open(out_json, "w", encoding="utf-8") as f:
    json.dump(payload, f, ensure_ascii=False, indent=2)

print(f"✅ Transcripción guardada: {out_json} ({len(words)} palabras · {total_sec}s · {payload['durationInFrames']} frames)")
for p in phrases:
    print(f"  [{p['start']:5.2f}s - {p['end']:5.2f}s | f{p['startFrame']:4d}-f{p['endFrame']:4d}] {p['text']}")
`;

const buscarPython = () => {
  if (process.platform !== "win32") return "python3";
  const local = process.env.LOCALAPPDATA ?? "";
  const candidatos = [
    path.join(local, "Programs", "Python", "Python312", "python.exe"),
    path.join(local, "Programs", "Python", "Python311", "python.exe"),
    path.join(local, "Programs", "Python", "Python313", "python.exe"),
    "python",
    "py",
  ];
  for (const c of candidatos) {
    if (c.includes(path.sep) && !fs.existsSync(c)) continue;
    const probe = spawnSync(c, ["--version"], { encoding: "utf8" });
    if (probe.status === 0 && /Python 3\./i.test((probe.stdout ?? "") + (probe.stderr ?? ""))) return c;
  }
  return "python";
};

const pyCmd = buscarPython();
const res = spawnSync(pyCmd, ["-c", pyScript, wavToRead, outJson, slug], { stdio: "inherit" });
if (tempWav && fs.existsSync(tempWav)) fs.rmSync(tempWav, { force: true });

if (res.status !== 0) {
  console.error(`\n⚠️ Error ejecutando Whisper con ${pyCmd}.`);
  process.exit(res.status ?? 1);
}
