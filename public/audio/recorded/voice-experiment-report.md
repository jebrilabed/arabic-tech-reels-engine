# Local voice enhancement experiment report

**Status:** Experimental listening copies only. No preset or production default was changed. Processing used local FFmpeg only; there were no cloud uploads, voice cloning, or voice synthesis.

## Source assessment

Source: `user-recording-original.wav` — 34.240 s, mono, 48 kHz, 16-bit PCM.

- Integrated loudness: **−21.9 LUFS**; loudness range: **2.0 LU**. The recording is already fairly even, so strong compression is not indicated.
- True peak: **−0.2 dBFS**; no full-scale-clipped samples were found. The source has little peak headroom, so boosting it directly risks overs.
- With a −40 dBFS silence detector, only three brief gaps were found (19.920–20.189 s, 25.702–26.143 s, 29.036–29.315 s). Quiet-window RMS readings were about **−51 to −63 dBFS**. This does not show a sustained noise bed that would justify denoising, so both experiments leave denoising off.
- The earlier processed files measured **−17.7 LUFS (Gentle)**, **−17.3 LUFS (Podcast)**, and **−23.2 LUFS (Broadcast)**, versus **−21.9 LUFS** for the source. Their playback levels were therefore not comparable by loudness alone.

These measurements support trying restrained tonal changes; they do not establish a subjective intelligibility problem or a winner.

## Experimental changes

### Clarity Focus

- One-pole high-pass at **55 Hz** to trim only deep low-frequency handling rumble while retaining low voice fundamentals.
- Broad peaking EQ: **+2.0 dB at 2.8 kHz, Q 0.9** to test clearer consonant articulation.
- **No denoising and no compression.**

### Presence Focus

- Low shelf: **+1.4 dB at 145 Hz** for a little more vocal body.
- Peaking EQ: **+1.0 dB at 2.5 kHz, Q 0.9** for articulation.
- Gentle RMS compression: threshold **0.14 linear (about −17.1 dBFS)**, ratio **1.25:1**, **30 ms** attack, **120 ms** release, unity makeup gain. This only softens stronger syllables slightly.

Neither chain changes pitch, timing, formants, or speaking style. Accent and voice identity are left to the original performance.

## Level-matched listening files

All three comparison files are 34.240 s, mono, 48 kHz, 24-bit PCM. Each was matched with static gain to **−25.0 LUFS** (verified with FFmpeg EBU R128); no loudness compression was added for matching.

| File | Static gain used | Measured loudness | True peak |
|---|---:|---:|---:|
| `user-recording-original-level-matched.wav` | −3.1 dB | −25.0 LUFS | −3.3 dBFS |
| `user-recording-clarity-focus.wav` | −2.7 dB | −25.0 LUFS | −2.7 dBFS |
| `user-recording-presence-focus.wav` | −3.1 dB | −25.0 LUFS | −3.6 dBFS |

The original source file itself remains untouched. Its SHA-256 before and after processing is `894BD221A6C89B4B18C6868864ACEAA00A917CD861DE80BDE6FA0D16FBA7E2C6`.

Please listen to the three level-matched files and share what you hear. No version has been selected, and production defaults remain unchanged pending that feedback.
