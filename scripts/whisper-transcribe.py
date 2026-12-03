import argparse
import hashlib
import json
import sys
from pathlib import Path


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def main() -> int:
    parser = argparse.ArgumentParser(description="Local Arabic Whisper transcription (transcription only; no translation).")
    parser.add_argument("--input", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--model", default="small")
    parser.add_argument("--language", default="ar")
    parser.add_argument("--cache", required=True)
    args = parser.parse_args()
    source = Path(args.input).resolve()
    output = Path(args.output).resolve()
    cache = Path(args.cache).resolve()
    if not source.is_file():
        raise SystemExit(f"Input recording not found: {source}")
    model_path = cache / f"{args.model}.pt"
    if not model_path.is_file():
        raise SystemExit(f"Local Whisper model is not cached at {model_path}; this workflow will not download a model automatically.")

    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    import torch
    import whisper

    device = "cuda" if torch.cuda.is_available() else "cpu"
    model = whisper.load_model(str(model_path), device=device)
    result = model.transcribe(
        str(source),
        language=args.language,
        task="transcribe",
        word_timestamps=True,
        fp16=(device == "cuda"),
        verbose=False,
    )
    flat_index = 0
    segments = []
    for segment_index, segment in enumerate(result.get("segments", []), start=1):
        words = []
        for word in segment.get("words", []):
            start = max(0.0, float(word.get("start", segment.get("start", 0.0))))
            end = max(start + 0.001, float(word.get("end", segment.get("end", start + 0.001))))
            flat_index += 1
            words.append({
                "id": f"w-{flat_index:04d}",
                "text": str(word.get("word", "")).strip(),
                "startSec": start,
                "endSec": end,
                "timing": "whisper-dtw-estimated",
            })
        start = max(0.0, float(segment.get("start", 0.0)))
        end = max(start + 0.001, float(segment.get("end", start + 0.001)))
        segments.append({
            "id": f"segment-{segment_index:03d}",
            "startSec": start,
            "endSec": end,
            "text": str(segment.get("text", "")).strip(),
            "words": words,
        })
    document = {
        "schemaVersion": 1,
        "text": str(result.get("text", "")).strip(),
        "language": args.language,
        "detectedLanguage": result.get("language"),
        "task": "transcribe",
        "source": {
            "engine": "openai-whisper-local",
            "model": args.model,
            "wordTiming": "whisper-dtw-estimated",
            "translated": False,
            "recordingSha256": sha256(source),
            "device": device,
        },
        "segments": segments,
    }
    output.parent.mkdir(parents=True, exist_ok=True)
    if output.exists():
        raise SystemExit(f"Refusing to overwrite transcript: {output}")
    output.write_text(json.dumps(document, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"language": document["language"], "segments": len(segments), "words": flat_index, "recordingSha256": document["source"]["recordingSha256"]}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
