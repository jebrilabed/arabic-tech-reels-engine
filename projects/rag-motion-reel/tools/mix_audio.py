#!/usr/bin/env python3
"""Mix only this project's generated instrumental stems and mux AAC into the Remotion master."""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[1]
PUBLIC_AUDIO = PROJECT / "public" / "audio"
VISUAL = PROJECT / "renders" / "visual-master-v2.mp4"
MIXED_WAV = PROJECT / "audio" / "final-mix.wav"
FINAL_MP4 = PROJECT / "exports" / "rag-motion-reel-final.mp4"
QC_JSON = PROJECT / "reports" / "final-qc.json"
DURATION = 38.0
FPS = 30

STEMS = [
    ("music-bed.wav", "bed", 0.74),
    ("sfx-whoosh-stem.wav", "whoosh", 0.42),
    ("sfx-click-stem.wav", "click", 0.48),
    ("sfx-pop-stem.wav", "pop", 0.42),
    ("sfx-beep-stem.wav", "beep", 0.40),
    ("sfx-impact-stem.wav", "impact", 0.46),
]


def run(args: list[str]) -> str:
    result = subprocess.run(args, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if result.returncode:
        raise RuntimeError("Command failed: " + subprocess.list2cmdline(args) + "\n" + result.stderr[-4000:])
    return result.stdout + result.stderr


def probe(path: Path) -> dict:
    output = run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)])
    return json.loads(output)


def duration_of(media: dict) -> float:
    return float(media.get("format", {}).get("duration", 0))


def rate_of(stream: dict, key: str = "avg_frame_rate") -> float:
    value = str(stream.get(key, "0/1"))
    numerator, _, denominator = value.partition("/")
    return float(numerator) / float(denominator or 1)


def require_fresh(paths: list[Path]) -> None:
    collisions = [str(path) for path in paths if path.exists()]
    if collisions:
        raise SystemExit("Refusing to overwrite existing outputs: " + ", ".join(collisions))


def main() -> None:
    if not VISUAL.is_file():
        raise SystemExit("Render the Remotion visual master first: " + str(VISUAL))
    sources = [PUBLIC_AUDIO / item[0] for item in STEMS]
    missing = [str(path) for path in sources if not path.is_file()]
    if missing:
        raise SystemExit("Missing locally generated audio assets: " + ", ".join(missing))
    require_fresh([MIXED_WAV, FINAL_MP4, QC_JSON])
    MIXED_WAV.parent.mkdir(parents=True, exist_ok=True)
    FINAL_MP4.parent.mkdir(parents=True, exist_ok=True)
    QC_JSON.parent.mkdir(parents=True, exist_ok=True)

    visual_probe = probe(VISUAL)
    video_streams = [stream for stream in visual_probe["streams"] if stream.get("codec_type") == "video"]
    if len(video_streams) != 1:
        raise SystemExit("Remotion master must contain exactly one video stream.")
    video = video_streams[0]
    visual_duration = duration_of(visual_probe)
    if (int(video.get("width", 0)) != 1080 or int(video.get("height", 0)) != 1920
            or abs(rate_of(video) - FPS) > 0.01 or abs(visual_duration - DURATION) > 0.04):
        raise SystemExit("Visual master failed the 1080x1920 / 30 FPS / 38 s check: " + json.dumps({
            "width": video.get("width"),
            "height": video.get("height"),
            "fps": rate_of(video),
            "duration": visual_duration,
        }))

    filter_parts = []
    labels = []
    for input_index, (filename, label, gain) in enumerate(STEMS):
        index = input_index
        if label == "bed":
            filter_parts.append("[{0}:a]volume={1},afade=t=in:st=0:d=0.85,afade=t=out:st=36.45:d=1.55[{2}]".format(index, gain, label))
        else:
            filter_parts.append("[{0}:a]volume={1}[{2}]".format(index, gain, label))
        labels.append("[" + label + "]")
    filter_parts.append("".join(labels) + "amix=inputs={}:duration=longest:dropout_transition=0:normalize=0,loudnorm=I=-18:TP=-1.5:LRA=8,alimiter=limit=0.92:level=0,afade=t=out:st=37.45:d=0.45[aout]".format(len(STEMS)))
    mix_args = ["ffmpeg", "-nostdin", "-hide_banner", "-n"]
    for source in sources:
        mix_args.extend(["-i", str(source)])
    mix_args.extend(["-filter_complex", ";".join(filter_parts), "-map", "[aout]", "-t", str(DURATION), "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le", str(MIXED_WAV)])
    run(mix_args)

    mux_args = [
        "ffmpeg", "-nostdin", "-hide_banner", "-n",
        "-i", str(VISUAL), "-i", str(MIXED_WAV),
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
        "-ar", "48000", "-ac", "2", "-t", str(DURATION),
        "-movflags", "+faststart", str(FINAL_MP4),
    ]
    run(mux_args)

    final_probe = probe(FINAL_MP4)
    final_videos = [stream for stream in final_probe["streams"] if stream.get("codec_type") == "video"]
    final_audios = [stream for stream in final_probe["streams"] if stream.get("codec_type") == "audio"]
    final_duration = duration_of(final_probe)
    if len(final_videos) != 1 or len(final_audios) != 1:
        raise SystemExit("Final must contain exactly one video stream and one audio stream.")
    final_video, final_audio = final_videos[0], final_audios[0]
    if final_video.get("codec_name") != "h264" or final_audio.get("codec_name") != "aac":
        raise SystemExit("Final stream codecs are not H.264 + AAC.")
    if (int(final_video.get("width", 0)) != 1080 or int(final_video.get("height", 0)) != 1920
            or abs(rate_of(final_video) - FPS) > 0.01 or abs(final_duration - DURATION) > 0.04):
        raise SystemExit("Final media properties are outside the delivery specification.")

    stats = run(["ffmpeg", "-nostdin", "-hide_banner", "-i", str(FINAL_MP4), "-vn", "-af", "volumedetect,silencedetect=noise=-48dB:d=0.75", "-f", "null", os.devnull])
    peak_match = re.search(r"max_volume:\s*(-?[\d.]+) dB", stats)
    mean_match = re.search(r"mean_volume:\s*(-?[\d.]+) dB", stats)
    silences = re.findall(r"silence_start:\s*([\d.]+)", stats)
    max_peak_db = float(peak_match.group(1)) if peak_match else None
    if max_peak_db is None or max_peak_db >= 0:
        raise SystemExit("Audio peak could not be measured below 0 dBFS.")
    if silences:
        raise SystemExit("Detected unexpected audio silence at: " + ", ".join(silences))

    report = {
        "checkedAt": datetime.now(timezone.utc).isoformat(),
        "status": "passed",
        "finalFile": str(FINAL_MP4),
        "video": {
            "codec": final_video["codec_name"],
            "width": int(final_video["width"]),
            "height": int(final_video["height"]),
            "fps": rate_of(final_video),
            "durationSeconds": final_duration,
            "frames": int(final_video.get("nb_frames", 0)) or None,
        },
        "audio": {
            "codec": final_audio["codec_name"],
            "sampleRateHz": int(final_audio["sample_rate"]),
            "channels": int(final_audio["channels"]),
            "durationSeconds": float(final_audio.get("duration", final_duration)),
            "meanVolumeDbfs": float(mean_match.group(1)) if mean_match else None,
            "maxPeakDbfs": max_peak_db,
            "silenceDetected": False,
            "voiceoverSources": [],
            "spokenDialogue": False,
            "sources": [str(path) for path in sources],
        },
        "checks": {
            "oneVideoStream": len(final_videos) == 1,
            "oneAudioStream": len(final_audios) == 1,
            "h264Aac": final_video["codec_name"] == "h264" and final_audio["codec_name"] == "aac",
            "vertical1080x1920": int(final_video["width"]) == 1080 and int(final_video["height"]) == 1920,
            "thirtyFps": abs(rate_of(final_video) - FPS) <= 0.01,
            "durationThirtyToFortyFiveSeconds": 30 <= final_duration <= 45,
            "noVoiceoverOrDialogue": True,
            "noClipping": max_peak_db < 0,
            "noUnexpectedSilence": not silences,
        },
        "notes": [
            "Video is a muted Remotion render; only six local, original synthesized WAV files were mixed into the final.",
            "Music fades from 36.45 s and the complete master mix fades out over the final 0.45 s.",
            "Audio stems and event times are recorded in audio/audio-plan.json.",
        ],
    }
    QC_JSON.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Final MP4: " + str(FINAL_MP4))
    print("Duration: {:.3f} seconds; 1080x1920; {:.3f} FPS; H.264 + AAC.".format(final_duration, rate_of(final_video)))
    print("Audio peak: {:.2f} dBFS; mean: {} dBFS; no silence detected; no voice sources used.".format(max_peak_db, report["audio"]["meanVolumeDbfs"]))
    print("QC report: " + str(QC_JSON))


if __name__ == "__main__":
    try:
        main()
    except (RuntimeError, OSError) as error:
        print(str(error), file=sys.stderr)
        raise SystemExit(1)
