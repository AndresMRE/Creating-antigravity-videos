# Arquitech · IDENTIDAD SONORA DEL CANAL (100% libre de Content ID)
# Genera música base tech/ambient y SFX de marca afinados en La menor / Do mayor (112 BPM)
# para que todos los videos mantengan una identidad sonora coherente sin chocar con la voz.
# Uso: npm run musica   (o: python tools/musica.py [segundos])
import math, os, struct, sys, wave

SR = 44100
DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 60.0
SFX_DIR = os.path.join("public", "sfx")
MUSIC_DIR = os.path.join(SFX_DIR, "music")
os.makedirs(MUSIC_DIR, exist_ok=True)


def write_wav(path, samples, peak=0.75):
    m = max(1e-9, max(abs(v) for v in samples))
    g = peak / m
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(
            b"".join(
                struct.pack("<h", int(max(-1.0, min(1.0, v * g)) * 32767))
                for v in samples
            )
        )


def lowpass(samples, cutoff_hz):
    a = 1.0 - math.exp(-2.0 * math.pi * cutoff_hz / SR)
    out = [0.0] * len(samples)
    s = 0.0
    for i, v in enumerate(samples):
        s += a * (v - s)
        out[i] = s
    return out


def mix_at(buf, start_sec, src, gain=1.0):
    o = int(start_sec * SR)
    for i, v in enumerate(src):
        idx = o + i
        if 0 <= idx < len(buf):
            buf[idx] += v * gain


def synth_tone(dur, freq, decay=0.25, attack=0.008, harm2=0.18, harm3=0.05):
    n = int(dur * SR)
    out = [0.0] * n
    for i in range(n):
        t = i / SR
        a = min(1.0, t / attack) if attack > 0 else 1.0
        env = a * math.exp(-t / decay) * max(0.0, 1.0 - (i / n) ** 4)
        ph = 2.0 * math.pi * freq * t
        val = math.sin(ph) + harm2 * math.sin(2.0 * ph) + harm3 * math.sin(3.0 * ph)
        out[i] = val * env
    return out


def synth_pad_chord(dur, freqs, cutoff=900):
    n = int(dur * SR)
    buf = [0.0] * n
    for f in freqs:
        for i in range(n):
            t = i / SR
            env = min(1.0, t / 0.25) * min(1.0, (dur - t) / 0.35)
            ph = 2.0 * math.pi * f * t
            val = math.sin(ph) + 0.25 * math.sin(2.0 * ph) + 0.1 * math.sin(0.5 * ph)
            buf[i] += val * env * 0.22
    return lowpass(buf, cutoff)


def synth_sub_kick(dur=0.18):
    n = int(dur * SR)
    out = [0.0] * n
    phase = 0.0
    for i in range(n):
        t = i / SR
        f = 115.0 * math.exp(-t * 18.0) + 42.0
        phase += 2.0 * math.pi * f / SR
        env = math.exp(-t * 16.0)
        out[i] = math.sin(phase) * env
    return out


def generate_tech_pulse(dur):
    bpm = 112.0
    beat = 60.0 / bpm
    bar = beat * 4.0
    n = int(dur * SR)
    buf = [0.0] * n

    # Am7 -> Fmaj7 -> Cmaj7 -> G6
    chords = [
        [220.00, 261.63, 329.63, 392.00],
        [174.61, 220.00, 261.63, 329.63],
        [130.81, 196.00, 246.94, 329.63],
        [196.00, 246.94, 293.66, 329.63],
    ]
    arps = [
        [440.00, 523.25, 659.25, 523.25],
        [349.23, 440.00, 523.25, 440.00],
        [392.00, 493.88, 659.25, 493.88],
        [392.00, 440.00, 587.33, 440.00],
    ]

    kick = synth_sub_kick(0.16)
    num_bars = int(math.ceil(dur / bar))
    for b in range(num_bars):
        t0 = b * bar
        ci = b % len(chords)
        mix_at(buf, t0, synth_pad_chord(bar, chords[ci], cutoff=850), gain=0.65)
        for step in range(8):
            ts = t0 + step * (beat * 0.5)
            f = arps[ci][step % 4]
            mix_at(buf, ts, synth_tone(0.28, f, decay=0.14, attack=0.005, harm2=0.1, harm3=0.0), gain=0.22)
        for kbeat in (0, 2):
            mix_at(buf, t0 + kbeat * beat, kick, gain=0.45)

    out = lowpass(buf, 2200)
    write_wav(os.path.join(MUSIC_DIR, "tech_pulse.wav"), out, peak=0.72)


def generate_lofi_code(dur):
    bpm = 92.0
    beat = 60.0 / bpm
    bar = beat * 4.0
    n = int(dur * SR)
    buf = [0.0] * n

    # Warm Rhodes Am9 -> Dm9 -> G13 -> Cmaj9
    chords = [
        [220.00, 261.63, 329.63, 392.00, 493.88],
        [146.83, 261.63, 329.63, 349.23, 440.00],
        [196.00, 246.94, 329.63, 349.23, 440.00],
        [130.81, 246.94, 293.66, 329.63, 392.00],
    ]
    num_bars = int(math.ceil(dur / bar))
    for b in range(num_bars):
        t0 = b * bar
        ci = b % len(chords)
        mix_at(buf, t0, synth_pad_chord(bar, chords[ci], cutoff=720), gain=0.55)
        for f in chords[ci][:4]:
            mix_at(buf, t0 + 0.02, synth_tone(bar * 0.85, f, decay=0.9, attack=0.02, harm2=0.08, harm3=0.0), gain=0.16)
            mix_at(buf, t0 + 2 * beat, synth_tone(bar * 0.45, f, decay=0.55, attack=0.02, harm2=0.06, harm3=0.0), gain=0.11)

    out = lowpass(buf, 1800)
    write_wav(os.path.join(MUSIC_DIR, "lofi_code.wav"), out, peak=0.70)


def generate_brand_sfx():
    # 1. brand_intro.wav (A3 -> E4 -> A4 -> C5)
    intro = [0.0] * int(0.75 * SR)
    for i, f in enumerate([220.0, 329.63, 440.0, 523.25]):
        mix_at(intro, i * 0.075, synth_tone(0.45, f, decay=0.22, attack=0.004, harm2=0.15, harm3=0.04), gain=0.35)
    write_wav(os.path.join(SFX_DIR, "brand_intro.wav"), lowpass(intro, 3200), peak=0.82)

    # 2. data_pulse.wav (E5 -> A5 crisp digital blip)
    pulse = [0.0] * int(0.24 * SR)
    mix_at(pulse, 0.0, synth_tone(0.10, 659.25, decay=0.04, attack=0.002, harm2=0.1, harm3=0.0), gain=0.5)
    mix_at(pulse, 0.055, synth_tone(0.14, 880.00, decay=0.05, attack=0.002, harm2=0.08, harm3=0.0), gain=0.55)
    write_wav(os.path.join(SFX_DIR, "data_pulse.wav"), lowpass(pulse, 3600), peak=0.80)

    # 3. tech_chime.wav (C5 + E5 + G5 soft confirmation)
    chime = [0.0] * int(0.55 * SR)
    for i, f in enumerate([523.25, 659.25, 783.99]):
        mix_at(chime, i * 0.035, synth_tone(0.42, f, decay=0.18, attack=0.004, harm2=0.08, harm3=0.0), gain=0.4)
    write_wav(os.path.join(SFX_DIR, "tech_chime.wav"), lowpass(chime, 3400), peak=0.80)


generate_tech_pulse(DUR)
generate_lofi_code(DUR)
generate_brand_sfx()
print(f"✅ Música ({DUR:.0f}s: tech_pulse.wav, lofi_code.wav) y SFX de marca (brand_intro, data_pulse, tech_chime) generados.")
