#!/usr/bin/env python3
"""
Synthesizes an 18.0-second minimal cinematic electronic/tech background track
locally at public/audio/music/tech-cinematic-ambient.wav (48 kHz, 16-bit PCM).

Musical structure (110 BPM, D minor / Dorian, 18.0s = 540 frames @ 30fps):
  - 0.0s - 2.8s (Hook):     Warm filtered pad + deep sub root (D2), gentle fade-in
  - 2.8s - 10.5s (Middle):  Minimal plucked electronic pulse + soft harmonic shimmer
  - 10.5s - 15.5s (Diagram/Compare): Subtle lift with fifths & soft hi-hat air pulse
  - 15.5s - 18.0s (Outro):  Clean resolution to D minor pad + smooth fade-out

Zero clipping, peak normalized to -6 dBFS (0.48), EBU-friendly dynamics.
"""
import math
import os
import random
import struct
import wave

SAMPLE_RATE = 48000
DURATION_S = 18.0
OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "public", "audio", "music")
os.makedirs(OUT_DIR, exist_ok=True)


def one_pole_lp(samples: list[float], cutoff_hz: float) -> list[float]:
    rc = 1.0 / (2.0 * math.pi * cutoff_hz)
    dt = 1.0 / SAMPLE_RATE
    alpha = dt / (rc + dt)
    out = []
    y = 0.0
    for x in samples:
        y = y + alpha * (x - y)
        out.append(y)
    return out


def generate_track() -> list[float]:
    n = int(DURATION_S * SAMPLE_RATE)
    out = [0.0] * n
    rng = random.Random(2026)

    # 110 BPM -> 1 beat = 0.54545s, 8th note = 0.27273s
    beat_s = 60.0 / 110.0
    eighth_s = beat_s / 2.0

    # Chord progression (4-bar loop, D minor -> Bb major -> C major -> A minor)
    chords = [
        (73.42, 146.83, 220.00, 261.63),  # Dm7
        (58.27, 116.54, 174.61, 220.00),  # Bbmaj7
        (65.41, 130.81, 196.00, 246.94),  # Cmaj7
        (55.00, 110.00, 164.81, 261.63),  # Am7
    ]
    bar_s = beat_s * 4.0  # ~2.18s per bar

    # 1. Warm cinematic pad + sub-bass
    for i in range(n):
        t = i / SAMPLE_RATE
        chord_idx = int(t / bar_s) % len(chords)
        sub_f, root_f, fifth_f, seventh_f = chords[chord_idx]

        # Gentle breathing LFO
        lfo = 0.85 + 0.15 * math.sin(2 * math.pi * 0.25 * t)
        # Pad build: slightly fuller in middle scenes (3s..15.5s)
        energy = 0.72
        if 2.8 <= t < 15.5:
            energy = 0.95
        elif t >= 15.5:
            energy = 0.78

        sub = math.sin(2 * math.pi * sub_f * t) * 0.34
        pad = (
            math.sin(2 * math.pi * root_f * t) * 0.24
            + math.sin(2 * math.pi * fifth_f * t) * 0.18
            + math.sin(2 * math.pi * seventh_f * t) * 0.12
            + math.sin(2 * math.pi * (root_f * 1.003) * t) * 0.10
        ) * lfo
        out[i] += (sub + pad) * energy

    # 2. Minimal electronic tech pluck (starts softly at 2.2s, rests at 15.5s)
    arp_notes = [293.66, 349.23, 440.00, 523.25, 440.00, 349.23, 392.00, 440.00]
    step_idx = 0
    t_step = 2.18
    while t_step < 15.6:
        freq = arp_notes[step_idx % len(arp_notes)]
        start_i = int(t_step * SAMPLE_RATE)
        pluck_len = int(0.32 * SAMPLE_RATE)
        amp = 0.16 if t_step < 9.5 else 0.20
        # Slight accent on downbeats
        if step_idx % 4 == 0:
            amp *= 1.25
        for j in range(pluck_len):
            idx = start_i + j
            if idx >= n:
                break
            lt = j / SAMPLE_RATE
            env = (1.0 - math.exp(-lt * 180.0)) * math.exp(-lt * 11.5)
            tone = math.sin(2 * math.pi * freq * lt) + 0.22 * math.sin(2 * math.pi * freq * 2.0 * lt) * math.exp(-lt * 18.0)
            out[idx] += tone * env * amp
        t_step += eighth_s
        step_idx += 1

    # 3. Soft minimal kick-pulse on beats (3.2s..15.2s) for subtle forward momentum
    t_beat = 3.27
    while t_beat < 15.3:
        start_i = int(t_beat * SAMPLE_RATE)
        kick_len = int(0.18 * SAMPLE_RATE)
        phase = 0.0
        for j in range(kick_len):
            idx = start_i + j
            if idx >= n:
                break
            lt = j / SAMPLE_RATE
            f = 95.0 * math.exp(-lt * 22.0) + 45.0
            phase += 2 * math.pi * f / SAMPLE_RATE
            env = math.exp(-lt * 16.0)
            out[idx] += math.sin(phase) * env * 0.22
        t_beat += beat_s

    # 4. Subtle airy hi-hat shimmer on off-beats (5.4s..15.2s)
    hat_noise = one_pole_lp([rng.uniform(-1.0, 1.0) for _ in range(int(0.06 * SAMPLE_RATE))], 6500)
    t_hat = 5.45 + eighth_s
    while t_hat < 15.2:
        start_i = int(t_hat * SAMPLE_RATE)
        for j, hn in enumerate(hat_noise):
            idx = start_i + j
            if idx >= n:
                break
            lt = j / SAMPLE_RATE
            out[idx] += hn * math.exp(-lt * 65.0) * 0.045
        t_hat += beat_s

    # Master gentle low-pass warmth & smooth fade-in (0.8s) / fade-out (1.4s)
    out = one_pole_lp(out, 4200)
    fi = int(0.8 * SAMPLE_RATE)
    fo = int(1.4 * SAMPLE_RATE)
    for i in range(fi):
        out[i] *= math.sin((i / fi) * (math.pi / 2))
    for i in range(fo):
        idx = n - 1 - i
        out[idx] *= math.sin((i / fo) * (math.pi / 2))

    return out


def main() -> None:
    samples = generate_track()
    peak = max((abs(s) for s in samples), default=1e-9)
    target_peak = 0.48
    scale = min(1.0, target_peak / peak) if peak > 0 else 1.0

    path = os.path.join(OUT_DIR, "tech-cinematic-ambient.wav")
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in samples:
            v = max(-1.0, min(1.0, s * scale))
            frames.extend(struct.pack("<h", int(v * 32767)))
        wf.writeframes(bytes(frames))
    print(f"Generated {path} ({DURATION_S:.2f}s, peak={target_peak:.2f})")


if __name__ == "__main__":
    main()
