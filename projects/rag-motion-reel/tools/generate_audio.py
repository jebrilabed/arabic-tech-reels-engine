#!/usr/bin/env python3
"""Deterministically synthesize original, non-vocal music and SFX for this reel."""

from __future__ import annotations

import argparse
import array
import json
import math
import random
import wave
from datetime import datetime, timezone
from pathlib import Path

SAMPLE_RATE = 48_000
DURATION_SECONDS = 38.0
FRAME_RATE = 30
OUTPUT_DIR = Path(__file__).resolve().parents[1] / "public" / "audio"
REPORT_DIR = Path(__file__).resolve().parents[1] / "audio"

CHORDS = [
    (110.00, 164.81, 220.00, 261.63),
    (98.00, 146.83, 196.00, 246.94),
    (87.31, 130.81, 174.61, 220.00),
    (65.41, 98.00, 130.81, 164.81),
]

SFX_EVENTS = {
    "whoosh": [(7.50, 0.26), (15.00, 0.26), (22.50, 0.26), (30.00, 0.26)],
    "click": [(8.90, 0.20), (10.15, 0.20), (16.05, 0.18), (17.25, 0.18)],
    "pop": [(1.55, 0.24), (9.45, 0.22), (16.75, 0.20), (24.90, 0.22), (33.40, 0.24)],
    "beep": [(17.85, 0.20), (18.75, 0.20), (19.45, 0.20), (23.55, 0.18)],
    "impact": [(0.03, 0.34), (31.15, 0.30)],
}


def write_stereo_pcm16(path: Path, interleaved: array.array) -> None:
    if interleaved.typecode != "h":
        raise TypeError("Expected signed 16-bit PCM samples.")
    with wave.open(str(path), "wb") as output:
        output.setnchannels(2)
        output.setsampwidth(2)
        output.setframerate(SAMPLE_RATE)
        output.writeframes(interleaved.tobytes())


def clamp_sample(value: float) -> int:
    return max(-32767, min(32767, int(value * 32767)))


def synthesize_music(path: Path) -> None:
    total_frames = round(DURATION_SECONDS * SAMPLE_RATE)
    chord_duration = DURATION_SECONDS / len(CHORDS)
    beat_notes = (440.00, 523.25, 659.25, 523.25, 392.00, 493.88, 587.33, 493.88)
    with wave.open(str(path), "wb") as output:
        output.setnchannels(2)
        output.setsampwidth(2)
        output.setframerate(SAMPLE_RATE)
        chunk_frames = SAMPLE_RATE
        for start in range(0, total_frames, chunk_frames):
            buffer = array.array("h")
            end = min(total_frames, start + chunk_frames)
            for sample_index in range(start, end):
                time_sec = sample_index / SAMPLE_RATE
                chord_position = time_sec / chord_duration
                chord_index = min(len(CHORDS) - 1, int(chord_position))
                chord_progress = chord_position - chord_index
                chord_blend = max(0.0, min(1.0, (chord_progress - 0.87) / 0.13))
                next_index = (chord_index + 1) % len(CHORDS)
                phase_left = 0.0
                phase_right = 0.013
                pad_left = 0.0
                pad_right = 0.0
                for note_index, weight in ((chord_index, 1.0 - chord_blend), (next_index, chord_blend)):
                    chord = CHORDS[note_index]
                    for harmonic_index, frequency in enumerate(chord):
                        amplitude = (0.052, 0.024, 0.021, 0.015)[harmonic_index] * weight
                        harmonic = harmonic_index + 1
                        pad_left += math.sin(2 * math.pi * frequency * harmonic * time_sec + phase_left) * amplitude
                        pad_right += math.sin(2 * math.pi * frequency * harmonic * time_sec + phase_right) * amplitude
                beat_phase = (time_sec * 2.0) % 1.0
                beat_elapsed = beat_phase / 2.0
                low_sweep = math.sin(2 * math.pi * (61.0 - 19.0 * beat_elapsed) * beat_elapsed)
                pulse = low_sweep * math.exp(-beat_elapsed * 18.0) * 0.032
                arpeggio_phase = time_sec % 1.0
                arpeggio_index = int(time_sec) % len(beat_notes)
                pluck = math.sin(2 * math.pi * beat_notes[arpeggio_index] * arpeggio_phase)
                pluck *= math.exp(-arpeggio_phase * 12.0) * 0.018
                movement = 0.91 + 0.09 * math.sin(2 * math.pi * 0.12 * time_sec)
                fade_in = min(1.0, time_sec / 0.85)
                fade_out = min(1.0, max(0.0, (DURATION_SECONDS - time_sec) / 1.55))
                gain = movement * fade_in * fade_out
                left = (pad_left + pulse + pluck * 0.92) * gain * 0.88
                right = (pad_right + pulse + pluck * 0.76) * gain * 0.88
                buffer.append(clamp_sample(left))
                buffer.append(clamp_sample(right))
            output.writeframesraw(buffer.tobytes())


def synthesize_effect(kind: str, duration: float) -> list[tuple[float, float]]:
    random_source = random.Random(8400 + len(kind) * 37)
    total = round(duration * SAMPLE_RATE)
    samples = []
    lowpass = 0.0
    for index in range(total):
        time_sec = index / SAMPLE_RATE
        progress = index / max(1, total - 1)
        left = 0.0
        right = 0.0
        if kind == "whoosh":
            raw = random_source.uniform(-1.0, 1.0)
            cutoff = 0.035 + progress * 0.24
            lowpass += cutoff * (raw - lowpass)
            bright_noise = raw - lowpass
            envelope = math.sin(math.pi * progress) ** 1.7
            frequency = 980.0 - 690.0 * progress
            sweep = math.sin(2 * math.pi * frequency * time_sec) * 0.18
            tone = (bright_noise * 0.28 + sweep) * envelope
            left, right = tone * 0.78, tone
        elif kind == "click":
            envelope = math.exp(-time_sec * 95.0)
            click = math.sin(2 * math.pi * 1580.0 * time_sec) * 0.45
            click += random_source.uniform(-1.0, 1.0) * math.exp(-time_sec * 280.0) * 0.18
            left, right = click * envelope, click * envelope * 0.84
        elif kind == "pop":
            envelope = math.sin(math.pi * progress) ** 1.5
            frequency = 510.0 + 360.0 * progress
            tone = math.sin(2 * math.pi * frequency * time_sec) * envelope
            overtone = math.sin(2 * math.pi * frequency * 1.51 * time_sec) * envelope * 0.17
            left, right = tone * 0.34 + overtone, tone * 0.42 + overtone
        elif kind == "beep":
            envelope = math.sin(math.pi * progress) ** 1.2
            frequency = 620.0 if progress < 0.5 else 830.0
            tone = math.sin(2 * math.pi * frequency * time_sec) * envelope * 0.34
            left, right = tone, tone * 0.86
        elif kind == "impact":
            envelope = math.exp(-time_sec * 9.0)
            frequency = 104.0 - 62.0 * progress
            low = math.sin(2 * math.pi * frequency * time_sec) * envelope * 0.52
            transient = math.sin(2 * math.pi * 840.0 * time_sec) * math.exp(-time_sec * 75.0) * 0.12
            left, right = low + transient, low * 0.88 + transient * 0.72
        samples.append((left, right))
    return samples


def make_sfx_stem(kind: str, events: list[tuple[float, float]], path: Path) -> None:
    total_frames = round(DURATION_SECONDS * SAMPLE_RATE)
    stem = array.array("h", [0]) * (total_frames * 2)
    for start_sec, gain in events:
        duration = {"whoosh": 0.78, "click": 0.09, "pop": 0.18, "beep": 0.22, "impact": 0.48}[kind]
        effect = synthesize_effect(kind, duration)
        start_frame = round(start_sec * SAMPLE_RATE)
        for offset, (left, right) in enumerate(effect):
            frame = start_frame + offset
            if frame >= total_frames:
                break
            left_index = frame * 2
            stem[left_index] = max(-32767, min(32767, stem[left_index] + clamp_sample(left * gain)))
            stem[left_index + 1] = max(-32767, min(32767, stem[left_index + 1] + clamp_sample(right * gain)))
    write_stereo_pcm16(path, stem)


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate original instrumental music and sound effects locally.")
    parser.parse_args()
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    REPORT_DIR.mkdir(parents=True, exist_ok=True)
    files = {"music-bed.wav": "music"}
    for name in SFX_EVENTS:
        files["sfx-" + name + "-stem.wav"] = name
    collisions = [OUTPUT_DIR / name for name in files if (OUTPUT_DIR / name).exists()]
    if collisions:
        raise SystemExit("Refusing to overwrite existing audio assets: " + ", ".join(str(path) for path in collisions))

    synthesize_music(OUTPUT_DIR / "music-bed.wav")
    for name, events in SFX_EVENTS.items():
        make_sfx_stem(name, events, OUTPUT_DIR / ("sfx-" + name + "-stem.wav"))

    audio_plan = {
        "createdAt": datetime.now(timezone.utc).isoformat(),
        "generator": "Python standard library sine, filtered noise, and envelope synthesis",
        "source": "Original audio synthesized locally for this project; no external samples, services, voices, or downloads.",
        "voiceover": False,
        "spokenDialogue": False,
        "durationSeconds": DURATION_SECONDS,
        "sampleRateHz": SAMPLE_RATE,
        "channels": 2,
        "format": "PCM signed 16-bit WAV",
        "music": {"file": "public/audio/music-bed.wav", "description": "38-second ambient technology bed with soft pulse, arpeggio, crossfaded chord changes, and 1.55-second fade-out."},
        "soundEffects": {
            "sfx-" + name + "-stem.wav": [{"timeSeconds": start, "gain": gain} for start, gain in events]
            for name, events in SFX_EVENTS.items()
        },
        "rights": "Created from scratch with deterministic oscillator and noise code in this project. No third-party musical samples or recordings.",
    }
    report = REPORT_DIR / "audio-plan.json"
    report.write_text(json.dumps(audio_plan, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Generated original non-vocal music and five synchronized SFX stems:")
    for filename in files:
        print(" - " + str(OUTPUT_DIR / filename))
    print("Audio event and provenance report: " + str(report))


if __name__ == "__main__":
    main()
