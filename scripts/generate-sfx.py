#!/usr/bin/env python3
"""
Synthesizes clean, studio-grade, zero-clipping WAV sound effects for
public/audio/sfx/ using pure Python DSP (48 kHz, 16-bit mono PCM).
No external dependencies or paid APIs required.
"""
import math
import os
import random
import struct
import wave

SAMPLE_RATE = 48000
OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "public", "audio", "sfx")
os.makedirs(OUT_DIR, exist_ok=True)


def write_wav(filename: str, samples: list[float], target_peak: float = 0.65) -> None:
    """Normalize safely to target_peak (never clipping) and write 16-bit PCM WAV."""
    peak = max((abs(s) for s in samples), default=1e-9)
    scale = min(1.0, target_peak / peak) if peak > 0 else 1.0
    path = os.path.join(OUT_DIR, filename)
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in samples:
            v = max(-1.0, min(1.0, s * scale))
            frames.extend(struct.pack("<h", int(v * 32767)))
        wf.writeframes(bytes(frames))
    print(f"Generated {path} ({len(samples)/SAMPLE_RATE:.2f}s, peak={target_peak:.2f})")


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


def one_pole_hp(samples: list[float], cutoff_hz: float) -> list[float]:
    rc = 1.0 / (2.0 * math.pi * cutoff_hz)
    dt = 1.0 / SAMPLE_RATE
    alpha = rc / (rc + dt)
    out = []
    y = 0.0
    prev_x = 0.0
    for x in samples:
        y = alpha * (y + x - prev_x)
        prev_x = x
        out.append(y)
    return out


def apply_fade(samples: list[float], fade_in_s: float = 0.008, fade_out_s: float = 0.025) -> list[float]:
    n = len(samples)
    fi = min(n, int(fade_in_s * SAMPLE_RATE))
    fo = min(n, int(fade_out_s * SAMPLE_RATE))
    out = list(samples)
    for i in range(fi):
        out[i] *= math.sin((i / max(1, fi)) * (math.pi / 2))
    for i in range(fo):
        idx = n - 1 - i
        out[idx] *= math.sin((i / max(1, fo)) * (math.pi / 2))
    return out


def gen_whoosh() -> None:
    """Soft cinematic air whoosh (~0.42s) with swept low-pass noise + warm sub breath."""
    rng = random.Random(42)
    dur = 0.42
    n = int(dur * SAMPLE_RATE)
    raw_noise = [rng.uniform(-1.0, 1.0) for _ in range(n)]
    # Smooth pink-like noise via cascading lowpass
    air = one_pole_hp(one_pole_lp(raw_noise, 1400), 180)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        u = t / dur
        env = math.sin(u * math.pi) ** 1.6
        sub = 0.25 * math.sin(2 * math.pi * (95 + 45 * math.sin(u * math.pi)) * t)
        out.append((air[i] * 0.85 + sub) * env)
    write_wav("whoosh.wav", apply_fade(out, 0.02, 0.05), target_peak=0.50)


def gen_click() -> None:
    """Subtle, crisp UI cursor click (~0.065s)."""
    dur = 0.065
    n = int(dur * SAMPLE_RATE)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 95.0)
        freq = 1500.0 * math.exp(-t * 45.0) + 420.0
        tone = math.sin(2 * math.pi * freq * t) + 0.35 * math.sin(2 * math.pi * freq * 2.1 * t)
        out.append(tone * env)
    write_wav("click.wav", apply_fade(out, 0.001, 0.012), target_peak=0.55)


def gen_pop() -> None:
    """Soft digital pop for text/card/pill reveals (~0.11s)."""
    dur = 0.11
    n = int(dur * SAMPLE_RATE)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        u = t / dur
        freq = 560.0 - 300.0 * (u ** 0.7)
        phase += 2 * math.pi * freq / SAMPLE_RATE
        env = math.sin(min(1.0, u * 4.5) * math.pi / 2) * math.exp(-t * 32.0)
        out.append((math.sin(phase) + 0.2 * math.sin(phase * 2.0)) * env)
    write_wav("pop.wav", apply_fade(out, 0.003, 0.02), target_peak=0.48)


def gen_notify() -> None:
    """Soft two-tone glass chime for success / completion (~0.55s)."""
    dur = 0.55
    n = int(dur * SAMPLE_RATE)
    out = [0.0] * n
    notes = [(0.0, 587.33, 0.35), (0.09, 880.0, 0.45)]  # D5 -> A5
    for start_t, f, amp in notes:
        start_i = int(start_t * SAMPLE_RATE)
        for i in range(start_i, n):
            lt = (i - start_i) / SAMPLE_RATE
            env = (1.0 - math.exp(-lt * 160.0)) * math.exp(-lt * 7.5)
            sig = math.sin(2 * math.pi * f * lt) + 0.25 * math.sin(2 * math.pi * f * 2.0 * lt) * math.exp(-lt * 14.0)
            out[i] += sig * env * amp
    write_wav("notify.wav", apply_fade(out, 0.004, 0.06), target_peak=0.52)


def gen_type() -> None:
    """Gentle muted mechanical keystroke (~0.055s)."""
    rng = random.Random(99)
    dur = 0.055
    n = int(dur * SAMPLE_RATE)
    noise = one_pole_lp([rng.uniform(-1.0, 1.0) for _ in range(n)], 1100)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 110.0)
        body = math.sin(2 * math.pi * 240.0 * t) * math.exp(-t * 85.0)
        out.append((noise[i] * 0.55 + body * 0.65) * env)
    write_wav("type.wav", apply_fade(out, 0.001, 0.01), target_peak=0.38)


def gen_dataflow() -> None:
    """Digital data-flow pulse shimmer for diagram connections (~0.38s)."""
    dur = 0.38
    n = int(dur * SAMPLE_RATE)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        u = t / dur
        freq = 520.0 + 680.0 * (u ** 1.2)
        phase += 2 * math.pi * freq / SAMPLE_RATE
        env = math.sin(u * math.pi) ** 1.3
        shimmer = math.sin(phase) * 0.7 + math.sin(phase * 1.5) * 0.3
        out.append(shimmer * env)
    write_wav("dataflow.wav", apply_fade(out, 0.015, 0.04), target_peak=0.42)


def gen_impact() -> None:
    """Short, warm low-mid title impact (~0.48s) without harsh distortion."""
    rng = random.Random(7)
    dur = 0.48
    n = int(dur * SAMPLE_RATE)
    air = one_pole_lp([rng.uniform(-1.0, 1.0) for _ in range(n)], 650)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 125.0 * math.exp(-t * 10.0) + 46.0
        phase += 2 * math.pi * freq / SAMPLE_RATE
        sub_env = math.exp(-t * 7.5)
        air_env = math.exp(-t * 22.0)
        out.append(math.sin(phase) * sub_env * 0.85 + air[i] * air_env * 0.35)
    write_wav("impact.wav", apply_fade(out, 0.004, 0.05), target_peak=0.62)


def gen_riser() -> None:
    """Subtle cinematic riser for Hook & Outro (~0.85s)."""
    rng = random.Random(123)
    dur = 0.85
    n = int(dur * SAMPLE_RATE)
    air = one_pole_hp(one_pole_lp([rng.uniform(-1.0, 1.0) for _ in range(n)], 1800), 260)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        u = t / dur
        freq = 180.0 + 260.0 * (u ** 1.8)
        phase += 2 * math.pi * freq / SAMPLE_RATE
        # Swell up smoothly, then gentle tail
        env = (u ** 1.6) * (1.0 - max(0.0, (u - 0.82) / 0.18))
        tone = math.sin(phase) * 0.5 + math.sin(phase * 1.5) * 0.2
        out.append((tone + air[i] * 0.45) * env)
    write_wav("riser.wav", apply_fade(out, 0.03, 0.06), target_peak=0.45)


if __name__ == "__main__":
    gen_whoosh()
    gen_click()
    gen_pop()
    gen_notify()
    gen_type()
    gen_dataflow()
    gen_impact()
    gen_riser()
    print("All 8 SFX assets generated cleanly.")
