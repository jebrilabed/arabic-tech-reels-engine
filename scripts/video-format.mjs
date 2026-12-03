export function formatTimestamp(seconds, separator = ",") {
  if (!Number.isFinite(seconds) || seconds < 0) throw new Error("Subtitle timestamp must be a finite nonnegative number.");
  const total = Math.round(seconds * 1000);
  const hours = Math.floor(total / 3_600_000);
  const minutes = Math.floor((total % 3_600_000) / 60_000);
  const wholeSeconds = Math.floor((total % 60_000) / 1000);
  const milliseconds = total % 1000;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(wholeSeconds).padStart(2, "0")}${separator}${String(milliseconds).padStart(3, "0")}`;
}

export function makeCaptionCues(transcript, wordsPerCaption = 5) {
  if (!Number.isInteger(wordsPerCaption) || wordsPerCaption < 1 || wordsPerCaption > 12) throw new Error("wordsPerCaption must be an integer from 1 to 12.");
  const words = transcript.segments.flatMap((segment) => segment.words);
  if (words.length === 0) return transcript.segments.filter((segment) => segment.text.trim());
  const cues = [];
  for (let start = 0; start < words.length; start += wordsPerCaption) {
    const group = words.slice(start, start + wordsPerCaption);
    cues.push({ startSec: group[0].startSec, endSec: group.at(-1).endSec, text: group.map((word) => word.text).join(" "), words: group });
  }
  return cues;
}

export function formatSrt(segments) {
  return segments.filter((segment) => segment.text.trim()).map((segment, index) => `${index + 1}\n${formatTimestamp(segment.startSec)} --> ${formatTimestamp(segment.endSec)}\n${segment.text.trim()}`).join("\n\n") + "\n";
}

export function formatVtt(segments) {
  return "WEBVTT\n\n" + segments.filter((segment) => segment.text.trim()).map((segment) => `${formatTimestamp(segment.startSec, ".")} --> ${formatTimestamp(segment.endSec, ".")}\n${segment.text.trim()}`).join("\n\n") + "\n";
}
