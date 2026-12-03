"""Measure the supplied decoded soundtrack for frame-accurate visual timing."""

from __future__ import annotations

import json
import math
import wave
from pathlib import Path

import numpy as np


ROOT = Path(__file__).resolve().parents[1]
AUDIO = ROOT / "audio" / "original-soundtrack-48k.wav"
OUT = ROOT / "analysis" / "music-analysis.json"
SVG = ROOT / "analysis" / "music-waveform.svg"
FPS = 30


def signed_pcm24(raw: bytes) -> np.ndarray:
    bytes_ = np.frombuffer(raw, dtype=np.uint8).reshape(-1, 3).astype(np.int32)
    values = bytes_[:, 0] | (bytes_[:, 1] << 8) | (bytes_[:, 2] << 16)
    values = (values ^ 0x800000) - 0x800000
    return values.astype(np.float64) / 8388608.0


def local_peaks(values: np.ndarray, threshold: float, spacing: int = 5) -> list[int]:
    candidates = np.flatnonzero(
        (values[1:-1] >= values[:-2]) & (values[1:-1] > values[2:])
    ) + 1
    candidates = [int(i) for i in candidates if values[i] >= threshold]
    selected: list[int] = []
    for index in sorted(candidates, key=lambda i: values[i], reverse=True):
        if all(abs(index - kept) >= spacing for kept in selected):
            selected.append(index)
    return sorted(selected)


def main() -> None:
    with wave.open(str(AUDIO), "rb") as wav:
        sample_rate = wav.getframerate()
        channels = wav.getnchannels()
        sample_width = wav.getsampwidth()
        frame_count = wav.getnframes()
        pcm = signed_pcm24(wav.readframes(frame_count)).reshape(-1, channels)

    mono = pcm.mean(axis=1)
    duration = len(mono) / sample_rate

    # 10 ms waveform/envelope; preserve actual stereo peak and combined RMS.
    window = 480
    usable = len(mono) // window * window
    blocks = pcm[:usable].reshape(-1, window, channels)
    rms = np.sqrt(np.mean(blocks**2, axis=(1, 2)))
    peak = np.max(np.abs(blocks), axis=(1, 2))

    # 2048-sample Hann STFT at 10 ms hops; positive spectral flux is a
    # deterministic onset-strength estimate, not a real-time render effect.
    n_fft = 2048
    hop = 480
    padded = np.pad(mono, (n_fft // 2, n_fft // 2))
    starts = np.arange(0, len(mono), hop)
    frames = np.stack([padded[i : i + n_fft] for i in starts])
    spectrum = np.abs(np.fft.rfft(frames * np.hanning(n_fft), axis=1))
    normalized = spectrum / np.maximum(spectrum.sum(axis=1, keepdims=True), 1e-12)
    flux = np.maximum(np.diff(normalized, axis=0), 0).sum(axis=1)
    flux = np.pad(flux, (1, 0))
    if flux.max() > 0:
        flux = flux / flux.max()

    flux_peaks = local_peaks(flux, max(0.20, float(np.quantile(flux, 0.78))), spacing=8)
    # Estimate pulse rate over 45–180 BPM; audio is short, so report confidence
    # and alternative half/double-time candidates instead of presenting BPM as
    # certain when the evidence is ambiguous.
    centered = flux - flux.mean()
    corr = np.correlate(centered, centered, mode="full")[len(centered) - 1 :]
    bpm_rows = []
    for bpm in np.arange(45.0, 181.0, 0.1):
        lag = round((60.0 / bpm) * sample_rate / hop)
        if lag < len(corr):
            bpm_rows.append((float(corr[lag]), float(bpm), int(lag)))
    bpm_rows.sort(reverse=True)
    best = bpm_rows[0] if bpm_rows else (0.0, 0.0, 0)
    alternatives = []
    for score, bpm, _ in bpm_rows:
        if all(abs(bpm - prior["bpm"]) > 3 for prior in alternatives):
            alternatives.append({"bpm": round(bpm, 1), "relativeStrength": round(score / max(best[0], 1e-12), 3)})
        if len(alternatives) == 4:
            break

    # Local audio intensity and accents, quantized to 30 fps for editorial use.
    onset_events = []
    for index in flux_peaks:
        seconds = index * hop / sample_rate
        frame = round(seconds * FPS)
        rms_at_event = float(np.interp(seconds, (np.arange(len(rms)) + 0.5) * 0.01, rms))
        if rms_at_event < 0.06:
            continue
        onset_events.append({
            "timeSeconds": round(seconds, 4),
            "videoFrame": frame,
            "strength": round(float(flux[index]), 3),
            "rmsAtEvent": round(rms_at_event, 4),
        })

    # Broad energy curve and envelope samples keep the analysis reviewable.
    macro = []
    bins_per_block = 10
    for start in range(0, len(rms), bins_per_block):
        stop = min(start + bins_per_block, len(rms))
        value = float(np.sqrt(np.mean(rms[start:stop] ** 2)))
        t = (start + stop) * 0.005
        macro.append({"timeSeconds": round(t, 3), "rms": round(value, 5), "dbfs": round(20 * math.log10(max(value, 1e-9)), 2)})

    result = {
        "source": "audio/original-soundtrack-48k.wav",
        "method": {
            "decodedPcm": f"{sample_width * 8}-bit, {sample_rate} Hz, {channels} channels",
            "durationSeconds": round(duration, 6),
            "waveformWindowMs": 10,
            "onsetMethod": "positive spectral flux from a Hann-windowed 2048-sample STFT with 480-sample hops",
            "onsetRmsGate": 0.06,
            "tempoMethod": "autocorrelation of normalized onset strength, searched from 45 to 180 BPM",
            "tempoConfidenceCaveat": "The clip is only about 11.1 seconds; BPM is an estimate and may be ambiguous at half/double time.",
        },
        "levels": {
            "meanDbfs": round(20 * math.log10(max(float(np.sqrt(np.mean(pcm**2))), 1e-9)), 2),
            "peakDbfs": round(20 * math.log10(max(float(np.max(np.abs(pcm))), 1e-9)), 2),
            "macroRmsEvery100Ms": macro,
            "waveformEvery10Ms": [
                {"timeSeconds": round(i * 0.01, 3), "rms": round(float(rms[i]), 5), "peak": round(float(peak[i]), 5)}
                for i in range(len(rms))
            ],
        },
        "tempo": {
            "estimatedBpm": round(best[1], 1),
            "relativeAutocorrelationStrength": round(best[0] / max(float(corr[0]), 1e-12), 4),
            "candidates": alternatives,
        },
        "detectedOnsets": onset_events,
    }
    OUT.write_text(json.dumps(result, indent=2), encoding="utf-8")

    # Standalone waveform plate with 10 ms RMS envelope and detected accents.
    width, height = 2200, 460
    mid = height // 2
    x_scale = width / duration
    amp = height * 0.38
    coords = []
    for i, value in enumerate(peak):
        x = (i * 0.01) * x_scale
        y = mid - value * amp
        coords.append(f"{x:.1f},{y:.1f}")
    lower = []
    for i in range(len(peak) - 1, -1, -1):
        x = (i * 0.01) * x_scale
        y = mid + peak[i] * amp
        lower.append(f"{x:.1f},{y:.1f}")
    marks = []
    for event in onset_events:
        x = event["timeSeconds"] * x_scale
        marks.append(f'<line x1="{x:.1f}" y1="40" x2="{x:.1f}" y2="420" stroke="#FFAD24" stroke-opacity="{0.25 + 0.65 * event["strength"]:.2f}" stroke-width="2"/>')
        marks.append(f'<text x="{x + 4:.1f}" y="30" fill="#F4F4F8" font-size="14">{event["timeSeconds"]:.2f}s</text>')
    tick_lines = []
    for second in range(math.ceil(duration) + 1):
        x = second * x_scale
        tick_lines.append(f'<line x1="{x:.1f}" y1="40" x2="{x:.1f}" y2="420" stroke="#9299AA" stroke-opacity=".23" stroke-width="1"/>')
        tick_lines.append(f'<text x="{x + 6:.1f}" y="446" fill="#9299AA" font-size="16">{second:.0f}s</text>')
    polygon = " ".join(coords + lower)
    SVG.write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" width="2200" height="460" viewBox="0 0 2200 460">'
        '<rect width="2200" height="460" fill="#0B1020"/>'
        '<text x="30" y="30" fill="#F4F4F8" font-family="Arial" font-size="20">Original soundtrack · stereo sample peak · amber = detected onset</text>'
        + "".join(tick_lines) + "".join(marks)
        + f'<polygon points="{polygon}" fill="#29DDE0" fill-opacity=".48" stroke="#29DDE0" stroke-width="1"/>'
        + f'<line x1="0" y1="{mid}" x2="2200" y2="{mid}" stroke="#9299AA" stroke-opacity=".4"/>'
        + '</svg>',
        encoding="utf-8",
    )
    print(json.dumps({
        "durationSeconds": result["method"]["durationSeconds"],
        "meanDbfs": result["levels"]["meanDbfs"],
        "peakDbfs": result["levels"]["peakDbfs"],
        "tempo": result["tempo"],
        "onsets": result["detectedOnsets"],
        "energy": result["levels"]["macroRmsEvery100Ms"],
        "outputs": [str(OUT), str(SVG)],
    }, indent=2))


if __name__ == "__main__":
    main()
