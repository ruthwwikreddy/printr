import math
import os
import random
import struct
import wave

SAMPLE_RATE = 44100
OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "public", "audio")
os.makedirs(OUT_DIR, exist_ok=True)


def write_wav(filename, samples_l, samples_r=None):
    if samples_r is None:
        samples_r = samples_l
    path = os.path.join(OUT_DIR, filename)
    with wave.open(path, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for l, r in zip(samples_l, samples_r):
            cl = max(-0.98, min(0.98, l))
            cr = max(-0.98, min(0.98, r))
            frames += struct.pack("<hh", int(cl * 32767), int(cr * 32767))
        wf.writeframes(bytes(frames))
    print(f"Wrote {path} ({len(samples_l) / SAMPLE_RATE:.2f}s)")


def midi_to_hz(midi):
    return 440.0 * (2.0 ** ((midi - 69) / 12.0))


def generate_bgm(duration_sec=30.5, bpm=126.0):
    n = int(duration_sec * SAMPLE_RATE)
    buf_l = [0.0] * n
    buf_r = [0.0] * n

    beat_sec = 60.0 / bpm
    sixteenth_sec = beat_sec / 4.0
    total_sixteenths = int(duration_sec / sixteenth_sec)

    # Chord progression (4 chords x 4 beats = 16 beats = 4 bars, repeated)
    # Fmaj9 -> Dm9 -> Bbmaj7 -> C6/9
    chords = [
        [53, 57, 60, 64, 67],  # Fmaj9
        [50, 53, 57, 60, 64],  # Dm9
        [46, 50, 53, 57, 62],  # Bbmaj7
        [48, 52, 55, 60, 62],  # C6/9
    ]
    arp_pattern = [0, 2, 3, 4, 2, 3, 4, 2]

    rng = random.Random(42)

    # 1. Warm Rhodes pad per bar
    bar_sec = beat_sec * 4.0
    num_bars = int(duration_sec / bar_sec) + 1
    for bar in range(num_bars):
        chord = chords[bar % len(chords)]
        start_s = int(bar * bar_sec * SAMPLE_RATE)
        dur_s = int(bar_sec * SAMPLE_RATE)
        for note in chord:
            hz = midi_to_hz(note)
            for i in range(dur_s):
                idx = start_s + i
                if idx >= n:
                    break
                t = i / SAMPLE_RATE
                env = min(1.0, t / 0.06) * math.exp(-t * 1.1)
                val = (math.sin(2 * math.pi * hz * t) + 0.25 * math.sin(4 * math.pi * hz * t)) * 0.045 * env
                buf_l[idx] += val
                buf_r[idx] += val

    # 2. Pluck synth arp + Kick + Hat + Rim groove
    for step in range(total_sixteenths):
        t0 = step * sixteenth_sec
        start_idx = int(t0 * SAMPLE_RATE)
        bar = (step // 16) % len(chords)
        step_in_bar = step % 16
        chord = chords[bar]

        # Build intensity curve (intro light -> drop at bar 2 -> full -> outro resolve)
        full_groove = step >= 16 and t0 < (duration_sec - 2.0)

        # Kick on quarter notes (0, 4, 8, 12)
        if step_in_bar % 4 == 0 and t0 < duration_sec - 1.5:
            kick_len = int(0.18 * SAMPLE_RATE)
            for i in range(kick_len):
                idx = start_idx + i
                if idx >= n:
                    break
                t = i / SAMPLE_RATE
                freq = 44.0 + 95.0 * math.exp(-t * 36.0)
                amp = math.exp(-t * 14.0) * (0.42 if full_groove else 0.26)
                s = math.sin(2 * math.pi * freq * t) * amp
                buf_l[idx] += s
                buf_r[idx] += s

        # Soft Rim / Snap on beats 2 & 4 (step 4 and 12)
        if full_groove and step_in_bar in (4, 12):
            rim_len = int(0.08 * SAMPLE_RATE)
            for i in range(rim_len):
                idx = start_idx + i
                if idx >= n:
                    break
                t = i / SAMPLE_RATE
                tone = math.sin(2 * math.pi * 820.0 * t) * math.exp(-t * 65.0) * 0.12
                noise = (rng.random() * 2 - 1) * math.exp(-t * 50.0) * 0.08
                buf_l[idx] += tone + noise * 0.9
                buf_r[idx] += tone + noise * 1.1

        # Crisp off-beat hi-hat on 2, 6, 10, 14 and subtle 16ths
        if step_in_bar % 2 == 0 and t0 < duration_sec - 1.8:
            is_open_tick = step_in_bar % 4 == 2
            hat_len = int((0.055 if is_open_tick else 0.025) * SAMPLE_RATE)
            hat_amp = 0.065 if is_open_tick else 0.025
            prev = 0.0
            for i in range(hat_len):
                idx = start_idx + i
                if idx >= n:
                    break
                t = i / SAMPLE_RATE
                w = rng.random() * 2 - 1
                hp = w - prev  # simple 1-pole highpass
                prev = w
                env = math.exp(-t * (45.0 if is_open_tick else 90.0))
                s = hp * hat_amp * env
                buf_l[idx] += s * 0.85
                buf_r[idx] += s * 1.15

        # Crisp SaaS marimba/pluck on 8th notes
        if step % 2 == 0 and t0 < duration_sec - 1.6:
            note_idx = arp_pattern[(step // 2) % len(arp_pattern)]
            midi = chord[note_idx % len(chord)] + (12 if (step // 2) % 4 == 3 else 0)
            hz = midi_to_hz(midi)
            pluck_len = int(0.24 * SAMPLE_RATE)
            pan = 0.35 if ((step // 2) % 2 == 0) else 0.65
            for i in range(pluck_len):
                idx = start_idx + i
                if idx >= n:
                    break
                t = i / SAMPLE_RATE
                env = min(1.0, t / 0.004) * math.exp(-t * 14.0)
                s = (
                    math.sin(2 * math.pi * hz * t)
                    + 0.35 * math.sin(4 * math.pi * hz * t) * math.exp(-t * 25.0)
                ) * 0.11 * env
                buf_l[idx] += s * (1.0 - pan * 0.4)
                buf_r[idx] += s * (0.6 + pan * 0.4)

    # Final warm resolve chord near end
    resolve_start = int((duration_sec - 1.8) * SAMPLE_RATE)
    for note in [53, 60, 64, 69, 72]:
        hz = midi_to_hz(note)
        for i in range(int(1.7 * SAMPLE_RATE)):
            idx = resolve_start + i
            if idx >= n:
                break
            t = i / SAMPLE_RATE
            env = min(1.0, t / 0.03) * math.exp(-t * 1.8)
            s = math.sin(2 * math.pi * hz * t) * 0.055 * env
            buf_l[idx] += s
            buf_r[idx] += s

    # Soft master limiter + fade out
    fade_len = int(0.8 * SAMPLE_RATE)
    for i in range(n):
        fade = 1.0
        if i < int(0.15 * SAMPLE_RATE):
            fade = i / (0.15 * SAMPLE_RATE)
        elif i > n - fade_len:
            fade = max(0.0, (n - i) / fade_len)
        buf_l[i] = math.tanh(buf_l[i] * 1.1) * fade
        buf_r[i] = math.tanh(buf_r[i] * 1.1) * fade

    write_wav("bgm.wav", buf_l, buf_r)


def generate_sfx():
    rng = random.Random(99)

    # 1. Whoosh (0.32s)
    n = int(0.32 * SAMPLE_RATE)
    l_buf, r_buf = [], []
    lp = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.sin(math.pi * (t / 0.32)) ** 1.4
        alpha = 0.05 + 0.35 * math.sin(math.pi * (t / 0.32))
        noise = rng.random() * 2 - 1
        lp = lp + alpha * (noise - lp)
        sub = math.sin(2 * math.pi * (140 - 70 * (t / 0.32)) * t) * 0.15 * env
        val = (lp * 0.42 * env) + sub
        l_buf.append(val * 0.92)
        r_buf.append(val * 1.08)
    write_wav("sfx_whoosh.wav", l_buf, r_buf)

    # 2. Pop (0.10s)
    n = int(0.10 * SAMPLE_RATE)
    pop = []
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 360.0 + 480.0 * math.exp(-t * 45.0)
        env = math.exp(-t * 38.0)
        pop.append(math.sin(2 * math.pi * freq * t) * 0.35 * env)
    write_wav("sfx_pop.wav", pop)

    # 3. Click (0.05s)
    n = int(0.05 * SAMPLE_RATE)
    click = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 95.0)
        s = (math.sin(2 * math.pi * 1400.0 * t) * 0.25 + (rng.random() * 2 - 1) * 0.15) * env
        click.append(s)
    write_wav("sfx_click.wav", click)

    # 4. UPI Payment Success Chime (0.65s)
    n = int(0.65 * SAMPLE_RATE)
    chime = []
    for i in range(n):
        t = i / SAMPLE_RATE
        # Two crisp bell notes: C6 (1046.5Hz) at t=0, G6 (1567.98Hz) at t=0.09
        s1 = math.sin(2 * math.pi * 1046.5 * t) * math.exp(-t * 8.0) * 0.28
        s2 = 0.0
        if t >= 0.09:
            t2 = t - 0.09
            s2 = (
                math.sin(2 * math.pi * 1567.98 * t2) + 0.25 * math.sin(2 * math.pi * 3135.96 * t2)
            ) * math.exp(-t2 * 6.5) * 0.30
        chime.append(s1 + s2)
    write_wav("sfx_chime.wav", chime)

    # 5. Box / Printer Latch Snap (0.25s)
    n = int(0.25 * SAMPLE_RATE)
    snap = []
    for i in range(n):
        t = i / SAMPLE_RATE
        thud = math.sin(2 * math.pi * (180.0 * math.exp(-t * 20.0) + 65.0) * t) * math.exp(-t * 22.0) * 0.45
        latch = math.sin(2 * math.pi * 2100.0 * t) * math.exp(-t * 90.0) * 0.18
        snap.append(thud + latch)
    write_wav("sfx_snap.wav", snap)


if __name__ == "__main__":
    generate_bgm()
    generate_sfx()
