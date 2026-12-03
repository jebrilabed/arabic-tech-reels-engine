#!/usr/bin/env node
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { buildScenePlan, createAssetsPlan } from "./video-director.mjs";
import { formatSrt, formatVtt, makeCaptionCues } from "./video-format.mjs";
import { scenePlanSchema, transcriptFileSchema } from "./video-schemas.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PROJECTS = path.join(ROOT, "projects");
const REFERENCES = path.join(ROOT, "references");
const FPS = 30;
const DEMO_TOPIC = "كيف تعمل تقنية RAG؟";
const DEMO_SCRIPT = "تخيل تسأل الذكاء الاصطناعي عن معلومة موجودة داخل 1000 ملف... كيف سيجد الإجابة الصحيحة؟ هنا تأتي تقنية RAG.";
const DEMO_VOICE = path.join(ROOT, "public", "audio", "recorded", "user-recording-original.wav");
const PYTHON = path.join(ROOT, ".venv-whisper", "Scripts", "python.exe");
const WHISPER_CACHE = path.join(os.homedir(), ".cache", "whisper");

const HELP = `Local-first Arabic reel production CLI

  npm run video -- create <id> --topic <text> --script <text> --voice <file> [--auto]
  npm run video -- create rag-intro --demo [--auto]
  npm run video -- inspect <id> | transcribe <id> | subtitles <id> | plan <id>
  npm run video -- storyboard <id> | approve <id> | preview <id> | render <id> [--preview]
  npm run video -- export <id> [--preview] | check <id> [--file <mp4>] | resume <id> [--auto]
  npm run video -- assets add <id> --kind audio|image|graphic --path <file>
  npm run video -- music <id> --path <file> | music <id> --clear
  npm run video -- sfx <id> --path <file> --at <seconds> [--volume 0.25]
  npm run video -- audio process <id> --denoise --normalize [--use-processed]
  npm run video -- hyperframes render <id> --project-dir <path> [--preview]
  npm run video -- hyperframes import <id> --path <alpha.mov|webm>
  npm run video -- reference <url> [--download]
  npm run video -- doctor | help

Local Whisper only. Gemini runs only when --provider gemini is explicitly selected and a key/model are configured.
Original recordings and references are never overwritten. Generated output collisions require --force, which backs up generated files.`;

function parseArgs(argv) {
  const positional = [];
  const options = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith("--")) { positional.push(arg); continue; }
    const [rawKey, inline] = arg.slice(2).split(/=(.*)/s, 2);
    const key = rawKey.replaceAll("_", "-").replace(/-([a-z])/gu, (_, character) => character.toUpperCase());
    if (inline !== undefined) options[key] = inline;
    else if (argv[i + 1] && !argv[i + 1].startsWith("--")) options[key] = argv[++i];
    else options[key] = true;
  }
  return { positional, options };
}

function slugOk(id) { return /^[a-z0-9][a-z0-9-]{0,63}$/.test(id); }
function projectPath(id) {
  if (!slugOk(id)) throw new Error(`Invalid project id "${id}". Use lowercase letters, digits, and hyphens.`);
  return path.join(PROJECTS, id);
}
function stamp() { return new Date().toISOString().replace(/[:.]/g, "-"); }
const asPosix = (value) => value.split(path.sep).join("/");
const exists = async (file) => { try { await fsp.access(file); return true; } catch { return false; } };

async function sha256(file) {
  const hash = crypto.createHash("sha256");
  const stream = fs.createReadStream(file);
  for await (const chunk of stream) hash.update(chunk);
  return hash.digest("hex");
}

async function readJson(file) { return JSON.parse(await fsp.readFile(file, "utf8")); }
async function writeJsonNew(file, value, { force = false, immutable = false, backup = true } = {}) {
  await fsp.mkdir(path.dirname(file), { recursive: true });
  if (await exists(file)) {
    if (immutable || !force) throw new Error(`Refusing to overwrite ${file}${immutable ? " (original/input files are immutable)" : ". Use --force to back up and replace generated output."}`);
    if (backup) {
      const backupPath = `${file}.backup-${stamp()}`;
      await fsp.copyFile(file, backupPath, fs.constants.COPYFILE_EXCL);
      console.log(`Backed up generated file: ${path.relative(ROOT, backupPath)}`);
    }
  }
  await fsp.writeFile(file, `${JSON.stringify(value, null, 2)}\n`, { encoding: "utf8", flag: force ? "w" : "wx" });
}

async function writeTextNew(file, value, { force = false, immutable = false, backup = true } = {}) {
  await fsp.mkdir(path.dirname(file), { recursive: true });
  if (await exists(file)) {
    if (immutable || !force) throw new Error(`Refusing to overwrite ${file}${immutable ? " (original/input files are immutable)" : ". Use --force to back up and replace generated output."}`);
    if (backup) {
      const backupPath = `${file}.backup-${stamp()}`;
      await fsp.copyFile(file, backupPath, fs.constants.COPYFILE_EXCL);
      console.log(`Backed up generated file: ${path.relative(ROOT, backupPath)}`);
    }
  }
  await fsp.writeFile(file, value, { encoding: "utf8", flag: force ? "w" : "wx" });
}

function run(command, args, { cwd = ROOT, env = process.env, live = true, maxOutput = 4000 } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, env, windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => { stdout += chunk; if (live) process.stdout.write(chunk); });
    child.stderr.on("data", (chunk) => { stderr += chunk; if (live) process.stderr.write(chunk); });
    child.on("error", reject);
    child.on("close", (code) => {
      const output = `${stdout}\n${stderr}`.slice(-maxOutput);
      if (code !== 0) reject(new Error(`${command} exited with status ${code}.\n${output}`));
      else resolve({ stdout, stderr });
    });
  });
}

async function loadEnvFile() {
  const file = path.join(ROOT, ".env");
  if (!(await exists(file))) return;
  for (const line of (await fsp.readFile(file, "utf8")).split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match || Object.hasOwn(process.env, match[1])) continue;
    process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/u, "$2");
  }
}

async function readProject(id) {
  const dir = projectPath(id);
  const file = path.join(dir, "input", "project.json");
  if (!(await exists(file))) throw new Error(`Project ${id} is not initialized. Use video create ${id} with --topic, --script, and --voice.`);
  return { dir, file, project: await readJson(file) };
}

async function readScript(dir) { return (await fsp.readFile(path.join(dir, "input", "script.txt"), "utf8")).trim(); }
async function readEditedTranscript(dir) {
  const file = path.join(dir, "transcript", "edited.json");
  const document = await readJson(file);
  const parsed = transcriptFileSchema.safeParse(document);
  if (!parsed.success) throw new Error(`Edited transcript is invalid: ${parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ")}`);
  return parsed.data;
}

async function readManifest(dir) {
  const file = path.join(dir, "manifest.json");
  return (await exists(file)) ? readJson(file) : { schemaVersion: 1, projectId: path.basename(dir), stages: {} };
}
async function updateStage(dir, name, inputFingerprint, outputs) {
  const manifest = await readManifest(dir);
  const outputHashes = {};
  for (const output of outputs) if (await exists(output)) outputHashes[path.relative(dir, output)] = await sha256(output);
  manifest.stages[name] = { status: "complete", completedAt: new Date().toISOString(), inputFingerprint, outputHashes };
  await writeJsonNew(path.join(dir, "manifest.json"), manifest, { force: true, backup: false });
}

async function stageIsCurrent(dir, name, inputFingerprint) {
  const manifest = await readManifest(dir);
  const stage = manifest.stages?.[name];
  if (stage?.status !== "complete" || stage.inputFingerprint !== inputFingerprint) return false;
  for (const [relative, hash] of Object.entries(stage.outputHashes ?? {})) {
    const file = path.join(dir, relative);
    if (!(await exists(file)) || (await sha256(file)) !== hash) return false;
  }
  return Object.keys(stage.outputHashes ?? {}).length > 0;
}

async function copyInput(source, dest) {
  if (!(await exists(source))) throw new Error(`Input file not found: ${source}`);
  await fsp.mkdir(path.dirname(dest), { recursive: true });
  await fsp.copyFile(source, dest, fs.constants.COPYFILE_EXCL);
  const [sourceHash, destHash] = await Promise.all([sha256(source), sha256(dest)]);
  if (sourceHash !== destHash) throw new Error("Input copy hash verification failed.");
  return destHash;
}

async function ffprobe(file) {
  const { stdout } = await run("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", file], { live: false });
  return JSON.parse(stdout);
}

async function inspectProject(id, options = {}) {
  const { dir, project } = await readProject(id);
  const audioPath = path.join(dir, project.voiceOriginal);
  if (!(await exists(audioPath))) throw new Error(`Original recording is missing: ${audioPath}`);
  const fingerprint = await sha256(audioPath);
  const output = path.join(dir, "input", "inspection.json");
  if (await stageIsCurrent(dir, "inspect", fingerprint)) {
    console.log("Inspection is current; keeping existing working audio.");
    return readJson(output);
  }
  const existingWork = path.join(dir, "audio", "working", "voice-working.wav");
  if (await exists(output) || await exists(existingWork)) {
    if (!options.force) throw new Error("An inspection or working-audio artifact already exists but its inputs changed. Use --force to back up generated outputs; original audio is never replaced.");
    for (const artifact of [output, existingWork]) if (await exists(artifact)) await fsp.copyFile(artifact, `${artifact}.backup-${stamp()}`, fs.constants.COPYFILE_EXCL);
  }
  if (options.dryRun) {
    console.log(`Would inspect ${path.relative(ROOT, audioPath)} and create ${path.relative(ROOT, existingWork)}.`);
    return null;
  }
  const media = await ffprobe(audioPath);
  const audioStream = media.streams.find((stream) => stream.codec_type === "audio");
  if (!audioStream) throw new Error("Voice recording has no audio stream.");
  await fsp.mkdir(path.dirname(existingWork), { recursive: true });
  await run("ffmpeg", ["-nostdin", "-hide_banner", "-i", audioPath, "-map", "0:a:0", "-c:a", "pcm_s16le", "-ar", "48000", "-ac", "1", existingWork], { cwd: dir });
  const workingProbe = await ffprobe(existingWork);
  let volumeLog = "";
  try { const result = await run("ffmpeg", ["-nostdin", "-hide_banner", "-i", audioPath, "-af", "volumedetect", "-f", "null", process.platform === "win32" ? "NUL" : "/dev/null"], { cwd: dir, live: false }); volumeLog = result.stderr; } catch (error) { volumeLog = String(error); }
  const maxVolume = volumeLog.match(/max_volume:\s*(-?[\d.]+) dB/u)?.[1];
  const durationSec = Number(media.format.duration);
  let silenceLog = "";
  try { const result = await run("ffmpeg", ["-nostdin", "-hide_banner", "-i", audioPath, "-af", "silencedetect=n=-50dB:d=1.5", "-f", "null", process.platform === "win32" ? "NUL" : "/dev/null"], { cwd: dir, live: false }); silenceLog = result.stderr; } catch (error) { silenceLog = String(error); }
  const silenceIntervals = [...silenceLog.matchAll(/silence_start:\s*([\d.]+)(?:[\s\S]*?silence_duration:\s*([\d.]+))?/gu)].map((match) => ({ startSec: Number(match[1]), durationSec: match[2] ? Number(match[2]) : null }));
  const warnings = [];
  if (maxVolume && Number(maxVolume) >= -0.1) warnings.push("Recording peak is near 0 dBFS; inspect for clipping before final delivery.");
  if (silenceIntervals.length) warnings.push("Long silence intervals detected; verify intentional pauses before export.");
  const report = {
    inspectedAt: new Date().toISOString(),
    original: { relativePath: asPosix(project.voiceOriginal), sha256: fingerprint, durationSec, sizeBytes: Number(media.format.size), format: media.format.format_name, codec: audioStream.codec_name, sampleRate: Number(audioStream.sample_rate), channels: audioStream.channels, maxPeakDbfs: maxVolume ? Number(maxVolume) : null },
    working: { relativePath: asPosix(path.relative(dir, existingWork)), durationSec: Number(workingProbe.format.duration), codec: workingProbe.streams.find((stream) => stream.codec_type === "audio")?.codec_name ?? null, sampleRate: 48000, channels: 1 },
    silenceIntervals,
    warnings,
    originalUntouched: true,
    processing: "Lossless PCM working copy only. No denoise, EQ, normalization, translation, or voice generation was applied.",
  };
  await writeJsonNew(output, report, { force: options.force });
  await updateStage(dir, "inspect", fingerprint, [output, existingWork]);
  console.log(`Inspected ${durationSec.toFixed(3)}s ${audioStream.codec_name} recording; original SHA-256 ${fingerprint}.`);
  return report;
}

async function transcribeProject(id, options = {}) {
  const { dir, project } = await readProject(id);
  const working = path.join(dir, "audio", "working", "voice-working.wav");
  if (!(await exists(working))) await inspectProject(id, options);
  const rawFile = path.join(dir, "transcript", "raw.json");
  const editedFile = path.join(dir, "transcript", "edited.json");
  const inputFingerprint = await sha256(working);
  if (await stageIsCurrent(dir, "transcribe", inputFingerprint) && await exists(editedFile)) {
    console.log("Local transcript is current; preserving any edits in edited.json.");
    return readEditedTranscript(dir);
  }
  if (await exists(rawFile)) {
    if (!options.force) throw new Error("raw.json already exists and its inputs changed. Use --force to back up the raw transcript; edited.json will still be preserved.");
    await fsp.copyFile(rawFile, `${rawFile}.backup-${stamp()}`, fs.constants.COPYFILE_EXCL);
  }
  if (options.dryRun) { console.log(`Would run local Whisper (${options.model ?? "small"}, Arabic, transcribe-only) on ${path.relative(ROOT, working)}.`); return null; }
  if (!(await exists(PYTHON))) throw new Error(`Local Whisper environment not found: ${PYTHON}`);
  const tempRoot = path.join(dir, "intermediate", "tmp");
  await fsp.mkdir(tempRoot, { recursive: true });
  const env = { ...process.env, PYTHONIOENCODING: "utf-8", PYTHONUTF8: "1", OMP_NUM_THREADS: process.env.OMP_NUM_THREADS ?? "2", TEMP: tempRoot, TMP: tempRoot };
  await fsp.mkdir(path.dirname(rawFile), { recursive: true });
  await run(PYTHON, [path.join(ROOT, "scripts", "whisper-transcribe.py"), "--input", working, "--output", rawFile, "--model", options.model ?? "small", "--language", "ar", "--cache", WHISPER_CACHE], { cwd: ROOT, env });
  const raw = await readJson(rawFile);
  const parsed = transcriptFileSchema.safeParse(raw);
  if (!parsed.success) throw new Error(`Whisper returned an invalid transcript: ${parsed.error.issues.map((issue) => issue.message).join("; ")}`);
  if (!(await exists(editedFile))) await writeJsonNew(editedFile, raw);
  else if (options.force) console.log("Preserved edited.json, including any manual corrections.");
  await updateStage(dir, "transcribe", inputFingerprint, [rawFile]);
  console.log(`Saved ${raw.segments.length} timestamped segments to ${path.relative(ROOT, rawFile)}. Task is transcription; translation is off.`);
  return parsed.data;
}

async function writeSubtitles(id, options = {}) {
  const { dir, file, project } = await readProject(id);
  const transcript = await readEditedTranscript(dir);
  const wordsPerCaption = Number(options.wordsPerCaption ?? project.subtitles?.wordsPerCaption ?? 5);
  if (!Number.isInteger(wordsPerCaption) || wordsPerCaption < 1 || wordsPerCaption > 12) throw new Error("--words-per-caption must be an integer from 1 to 12.");
  const items = makeCaptionCues(transcript, wordsPerCaption);
  const srt = formatSrt(items);
  const vtt = formatVtt(items);
  if (options.dryRun) { console.log("Would write " + items.length + " SRT/VTT caption cues, up to " + wordsPerCaption + " words each."); return; }
  for (const [file, contents] of [[path.join(dir, "transcript", "subtitles.srt"), srt], [path.join(dir, "transcript", "subtitles.vtt"), vtt]]) {
    if (await exists(file) && await fsp.readFile(file, "utf8") === contents) continue;
    await writeTextNew(file, contents, { force: options.force });
  }
  if (options.wordsPerCaption !== undefined && project.subtitles?.wordsPerCaption !== wordsPerCaption) {
    project.subtitles = { ...(project.subtitles ?? {}), wordsPerCaption };
    await writeJsonNew(file, project, { force: true });
  }
  console.log("Wrote " + items.length + " speech-timed captions (up to " + wordsPerCaption + " words each) in SRT and VTT.");
}

async function planProject(id, options = {}) {
  const { dir, project } = await readProject(id);
  const transcript = await readEditedTranscript(dir);
  const script = await readScript(dir);
  if (!script) throw new Error("input/script.txt is empty.");
  const inspection = await readJson(path.join(dir, "input", "inspection.json"));
  const fingerprint = crypto.createHash("sha256").update(`${script}\0${await sha256(path.join(dir, "transcript", "edited.json"))}\0${project.fps}`).digest("hex");
  const sceneFile = path.join(dir, "planning", "scene-plan.json");
  if (await stageIsCurrent(dir, "plan", fingerprint)) {
    console.log("Scene plan is current.");
    return readJson(sceneFile);
  }
  if (await exists(sceneFile) && !options.force) throw new Error("A scene plan already exists but its inputs changed. Use --force to back it up. User-edited plans are preserved unless explicitly replaced.");
  if (options.dryRun) { console.log(`Would align ${path.relative(ROOT, path.join(dir, "input", "script.txt"))} with ${transcript.segments.flatMap((segment) => segment.words).length} local Whisper words.`); return null; }
  const totalFrames = Math.ceil(inspection.original.durationSec * project.fps);
  const plan = await buildScenePlan({ project: { ...project, script }, transcript, fps: project.fps, durationInFrames: totalFrames, auto: options.auto, provider: options.provider ?? process.env.VIDEO_AI_PROVIDER ?? "local", env: process.env });
  const parsed = scenePlanSchema.safeParse(plan);
  if (!parsed.success) throw new Error(`Generated scene plan failed schema validation: ${parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ")}`);
  const storyboard = {
    schemaVersion: 1,
    projectId: id,
    topic: project.topic,
    visualStyle: project.visualStyle,
    script: script,
    approval: plan.reviewRequired ? "review-required" : plan.status,
    alignment: plan.alignment,
    scenes: plan.scenes.map(({ id: sceneId, title, spokenText, startFrame, endFrame, storyBeat, visual, transcriptWordIds }) => ({ id: sceneId, title, spokenText, storyBeat, visual, timing: startFrame === null ? null : { startFrame, endFrame, source: "local Whisper word timestamps" }, transcriptWordIds })),
    constraints: ["No added spoken claims.", "All scene timing comes from actual transcript word timestamps.", "Speech subtitles remain on an independent timeline."],
  };
  const assets = createAssetsPlan(plan);
  await writeJsonNew(sceneFile, plan, { force: options.force });
  await writeJsonNew(path.join(dir, "planning", "storyboard.json"), storyboard, { force: options.force });
  await writeJsonNew(path.join(dir, "planning", "assets-plan.json"), assets, { force: options.force });
  await updateStage(dir, "plan", fingerprint, [sceneFile, path.join(dir, "planning", "storyboard.json"), path.join(dir, "planning", "assets-plan.json")]);
  console.log(`Created ${plan.scenes.length} scene beats. Script/transcript WER ${(plan.alignment.wordErrorRate * 100).toFixed(1)}%; ${plan.reviewRequired ? "human review required" : plan.status}.`);
  for (const warning of plan.alignment.warnings) console.log(`Review: ${warning}`);
  return plan;
}

async function createProject(id, options) {
  const dir = projectPath(id);
  const demo = Boolean(options.demo);
  const topic = demo ? DEMO_TOPIC : options.topic;
  if (typeof topic !== "string" || !topic.trim()) throw new Error("create requires --topic <text>, except when using --demo.");
  let script = demo ? DEMO_SCRIPT : options.script;
  if (options.scriptFile) script = await fsp.readFile(path.resolve(ROOT, options.scriptFile), "utf8");
  if (typeof script !== "string" || !script.trim()) throw new Error("create requires --script <text> or --script-file <path>, except when using --demo.");
  if (!demo && (typeof options.voice !== "string" || !options.voice.trim())) throw new Error("create requires --voice <wav|mp3|m4a>.");
  const voice = demo ? DEMO_VOICE : path.resolve(ROOT, options.voice);
  if (!(await exists(voice))) throw new Error(`create requires an existing --voice file. Checked: ${voice}`);
  if (options.dryRun) { console.log(`Would create ${path.relative(ROOT, dir)} for "${topic}" and copy ${path.relative(ROOT, voice)} without modifying it.`); return null; }
  if (await exists(dir)) throw new Error(`Project folder already exists: ${dir}. Use resume ${id}; create will not replace it.`);
  const extension = path.extname(voice).toLowerCase();
  if (![".wav", ".mp3", ".m4a"].includes(extension)) throw new Error("Supported voice recordings: WAV, MP3, M4A.");
  const folders = ["input", "transcript", "planning", "assets/images", "assets/graphics", "assets/audio", "audio/working", "audio/processed", "audio/final", "intermediate/remotion/public", "intermediate/hyperframes", "intermediate/ffmpeg", "renders/previews", "exports", "reports"];
  await fsp.mkdir(PROJECTS, { recursive: true });
  await fsp.mkdir(dir, { recursive: false });
  for (const folder of folders) await fsp.mkdir(path.join(dir, folder), { recursive: true });
  try {
    const voiceName = `voice-original${extension}`;
    const relativeVoice = `input/${voiceName}`;
    const audioHash = await copyInput(voice, path.join(dir, relativeVoice));
    await writeTextNew(path.join(dir, "input", "script.txt"), script.trim() + "\n", { immutable: true });
    const project = {
      schemaVersion: 1,
      id,
      topic: topic.trim(),
      scriptFile: "input/script.txt",
      voiceOriginal: asPosix(relativeVoice),
      voiceOriginalSha256: audioHash,
      visualStyle: "Tech Motion Graphics",
      width: 1080,
      height: 1920,
      fps: FPS,
      localProcessing: true,
      transcription: { language: "ar", task: "transcribe", model: "small", wordTimestamps: true, translate: false },
      alignmentReviewThreshold: 0.2,
      audio: { musicAsset: null, musicVolume: 0.12, sfx: [], processing: "none" },
      subtitles: { wordsPerCaption: 5 },
      graphicsOverlay: null,
      createdAt: new Date().toISOString(),
    };
    await writeJsonNew(path.join(dir, "input", "project.json"), project, { immutable: true });
    await writeJsonNew(path.join(dir, "manifest.json"), { schemaVersion: 1, projectId: id, createdAt: new Date().toISOString(), stages: {} }, { immutable: true });
  } catch (error) {
    console.error(`Project creation stopped without deleting files. Inspect ${dir} before retrying.`);
    throw error;
  }
  console.log(`Created isolated project ${path.relative(ROOT, dir)}; original recording copied and SHA-256 verified.`);
  return dir;
}

async function runPipeline(id, options) {
  const { dir, project } = await readProject(id);
  await inspectProject(id, options);
  await transcribeProject(id, options);
  await writeSubtitles(id, options);
  const plan = await planProject(id, options);
  if (!plan) return;
  if (plan.reviewRequired) {
    console.log("Pipeline paused for transcript/script review. Edit transcript/edited.json or input/script.txt, then run plan again. No final video was rendered.");
    return;
  }
  if (options.auto) {
    await renderProject(id, { ...options, preview: false, auto: true });
    await exportProject(id, { ...options, preview: false, auto: true });
    await checkProject(id, {});
  } else {
    console.log("Storyboard is ready for human review. Run `npm run video -- storyboard " + id + "`, then `approve " + id + "` or `preview " + id + "`.");
  }
}

async function approvalReady(id) {
  const { dir } = await readProject(id);
  const plan = scenePlanSchema.parse(await readJson(path.join(dir, "planning", "scene-plan.json")));
  if (plan.reviewRequired) throw new Error("Cannot render: script/transcript or word timing requires review. Correct input/script.txt or transcript/edited.json, then run plan.");
  for (const scene of plan.scenes) if (scene.startFrame === null || scene.endFrame === null) throw new Error(`Cannot render: ${scene.id} has no verified local word timing.`);
  return { dir, plan };
}

async function isApproved(dir, plan) {
  const approvalFile = path.join(dir, "planning", "approval.json");
  if (!(await exists(approvalFile))) return plan.status === "auto-approved";
  const approval = await readJson(approvalFile);
  return approval.scenePlanSha256 === await sha256(path.join(dir, "planning", "scene-plan.json"));
}

async function remotionBin() {
  const pkg = JSON.parse(await fsp.readFile(path.join(ROOT, "node_modules", "@remotion", "cli", "package.json"), "utf8"));
  const bin = typeof pkg.bin === "string" ? pkg.bin : pkg.bin.remotion;
  return path.join(ROOT, "node_modules", "@remotion", "cli", bin);
}

async function renderProject(id, options = {}) {
  const { dir, project } = await readProject(id);
  const { plan } = await approvalReady(id);
  if (!options.preview && !options.auto && !(await isApproved(dir, plan))) throw new Error("Final render requires storyboard approval. Use `npm run video -- approve " + id + "` after review.");
  const suffix = options.preview ? "preview" : "master";
  const output = path.join(dir, "intermediate", "remotion", `${id}-${suffix}-${stamp()}.mp4`);
  const propsFile = path.join(dir, "intermediate", "remotion", `props-${stamp()}.json`);
  const props = { scenePlan: plan, transcript: await readEditedTranscript(dir), wordsPerCaption: project.subtitles?.wordsPerCaption ?? 5, includeAudio: false, voiceoverSrc: undefined, musicSrc: null, hyperFramesOverlaySrc: undefined };
  await writeJsonNew(propsFile, props, { immutable: true });
  const args = [await remotionBin(), "render", path.join(ROOT, "src", "video-index.ts"), "AutomatedReel", output, "--props", propsFile, "--public-dir", path.join(dir, "intermediate", "remotion", "public"), "--codec", "h264", "--pixel-format", "yuv420p", "--muted", "--concurrency", "2", "--log", "error"];
  if (options.preview) args.push("--scale", "0.5", "--crf", "28");
  else args.push("--crf", "20", "--x264-preset", "medium");
  if (options.dryRun) { console.log(`Would run node ${args.join(" ")}`); return null; }
  await run(process.execPath, args, { cwd: ROOT });
  if (!(await exists(output)) || (await fsp.stat(output)).size === 0) throw new Error("Remotion exited without producing a non-empty visual master.");
  const meta = { createdAt: new Date().toISOString(), kind: options.preview ? "preview intermediate" : "Remotion visual intermediate", sourcePlan: await sha256(path.join(dir, "planning", "scene-plan.json")), relativePath: asPosix(path.relative(dir, output)), sha256: await sha256(output), muted: true, containsSubtitles: true };
  await writeJsonNew(`${output}.json`, meta, { immutable: true });
  console.log(`Remotion visual intermediate: ${path.relative(ROOT, output)}`);
  return output;
}

async function locateVisual(dir, requested) {
  if (requested) {
    const file = path.resolve(ROOT, requested);
    if (!(await exists(file))) throw new Error(`Visual intermediate not found: ${file}`);
    return file;
  }
  const files = (await fsp.readdir(path.join(dir, "intermediate", "remotion"), { withFileTypes: true })).filter((entry) => entry.isFile() && entry.name.endsWith(".mp4") && !entry.name.endsWith(".json")).map((entry) => entry.name).sort().reverse();
  if (!files.length) throw new Error("No Remotion visual intermediate exists. Run render or preview first.");
  return path.join(dir, "intermediate", "remotion", files[0]);
}

async function exportProject(id, options = {}) {
  const { dir, project } = await readProject(id);
  const { plan } = await approvalReady(id);
  if (!options.preview && !options.auto && !(await isApproved(dir, plan))) throw new Error("Final delivery export requires storyboard approval.");
  const visual = await locateVisual(dir, options.file);
  const outputDir = options.preview ? path.join(dir, "renders", "previews") : path.join(dir, "exports");
  const runStamp = stamp();
  const output = path.join(outputDir, `${id}-${options.preview ? "preview" : "final"}-${runStamp}.mp4`);
  const mixDir = options.preview ? path.join(outputDir, "audio") : path.join(dir, "audio", "final");
  const audioMixOutput = path.join(mixDir, `${id}-${options.preview ? "preview-mix" : "final-mix"}-${runStamp}.wav`);
  const voiceSource = project.audio.useProcessedVoice && project.audio.processedVoice
    ? project.audio.processedVoice
    : project.voiceOriginal;
  const voice = path.join(dir, voiceSource);
  if (!(await exists(voice))) throw new Error(`Selected voice track is missing: ${voice}`);
  const visualInfo = await ffprobe(visual);
  if (!visualInfo.streams.some((stream) => stream.codec_type === "video")) throw new Error("Remotion intermediate has no video stream.");
  const durationSec = Number(plan.durationInFrames) / plan.fps;
  const audioArgs = ["-nostdin", "-hide_banner", "-i", voice];
  let nextInputIndex = 1;
  const musicIndex = project.audio.musicAsset ? nextInputIndex++ : -1;
  if (musicIndex >= 0) {
    const musicPath = path.join(dir, project.audio.musicAsset);
    if (!(await exists(musicPath))) throw new Error(`Selected local music asset is missing: ${musicPath}`);
    audioArgs.push("-stream_loop", "-1", "-i", musicPath);
  }
  const sfxInputs = [];
  for (const cue of project.audio.sfx ?? []) {
    const sfxPath = path.join(dir, cue.assetPath);
    if (!(await exists(sfxPath))) throw new Error(`Selected SFX asset is missing: ${sfxPath}`);
    audioArgs.push("-i", sfxPath);
    sfxInputs.push({ inputIndex: nextInputIndex++, cue });
  }
  const audioFilters = [];
  audioFilters.push(`[0:a:0]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur=${durationSec.toFixed(6)},atrim=0:${durationSec.toFixed(6)},loudnorm=I=-16:TP=-1.5:LRA=11[voice]`);
  const audioMixLabels = ["voice"];
  if (musicIndex >= 0) {
    audioFilters.push(`[${musicIndex}:a:0]aresample=48000,aformat=channel_layouts=stereo,volume=${Number(project.audio.musicVolume ?? 0.12)},atrim=0:${durationSec.toFixed(6)}[music]`);
    audioFilters.push("[music][voice]sidechaincompress=threshold=0.035:ratio=8:attack=20:release=450[ducked]");
    audioMixLabels.push("ducked");
  }
  for (const [index, { inputIndex, cue }] of sfxInputs.entries()) {
    const delayMs = Math.max(0, Math.round(Number(cue.startSec) * 1000));
    const volume = Math.max(0, Math.min(1, Number(cue.volume ?? 0.25)));
    const label = `sfx${index}`;
    audioFilters.push(`[${inputIndex}:a:0]aresample=48000,aformat=channel_layouts=stereo,volume=${volume},adelay=${delayMs}|${delayMs},apad=whole_dur=${durationSec.toFixed(6)},atrim=0:${durationSec.toFixed(6)}[${label}]`);
    audioMixLabels.push(label);
  }
  const mixInputs = audioMixLabels.map((label) => `[${label}]`).join("");
  audioFilters.push(`${mixInputs}amix=inputs=${audioMixLabels.length}:duration=first:dropout_transition=1,loudnorm=I=-16:TP=-1.5:LRA=11,alimiter=limit=0.95[aout]`);
  if (options.dryRun) { console.log(`Would create a separate mixed WAV at ${path.relative(ROOT, audioMixOutput)}, then export ${path.relative(ROOT, output)} with FFmpeg; source voice remains unchanged.`); return null; }
  await fsp.mkdir(mixDir, { recursive: true });
  await run("ffmpeg", [...audioArgs, "-filter_complex", audioFilters.join(";"), "-map", "[aout]", "-vn", "-c:a", "pcm_s24le", "-ar", "48000", "-ac", "2", "-t", durationSec.toFixed(6), audioMixOutput], { cwd: dir });
  if (!(await exists(audioMixOutput)) || (await fsp.stat(audioMixOutput)).size === 0) throw new Error("FFmpeg did not produce a non-empty separate final audio mix.");
  await writeJsonNew(`${audioMixOutput}.json`, { createdAt: new Date().toISOString(), kind: options.preview ? "preview audio mix" : "final mixed audio", voiceSource: asPosix(voiceSource), originalUntouched: true, musicAsset: project.audio.musicAsset, sfx: project.audio.sfx ?? [], durationSec, loudnessTarget: "-16 LUFS / -1.5 dBTP" }, { immutable: true });
  const videoArgs = ["-nostdin", "-hide_banner", "-i", visual, "-i", audioMixOutput];
  let videoMap = "0:v:0";
  if (project.graphicsOverlay) {
    const overlay = path.join(dir, project.graphicsOverlay);
    if (!(await exists(overlay))) throw new Error(`Configured HyperFrames overlay is missing: ${overlay}`);
    const overlayInfo = await ffprobe(overlay);
    const overlayStream = overlayInfo.streams.find((stream) => stream.codec_type === "video");
    const hasAlpha = /a|rgba|yuva/i.test(overlayStream?.pix_fmt ?? "") || String(overlayStream?.tags?.alpha_mode ?? "") === "1";
    if (!hasAlpha) throw new Error("HyperFrames overlay does not expose an alpha pixel format; refusing to composite an opaque background.");
    const overlayFps = evalRate(overlayStream?.avg_frame_rate || overlayStream?.r_frame_rate);
    if (Number(overlayStream?.width) !== project.width || Number(overlayStream?.height) !== project.height) throw new Error(`HyperFrames overlay is ${overlayStream?.width}x${overlayStream?.height}; expected ${project.width}x${project.height}.`);
    if (Math.abs(overlayFps - project.fps) > 0.01) throw new Error(`HyperFrames overlay is ${overlayFps} fps; expected ${project.fps} fps.`);
    videoArgs.push("-i", overlay);
    videoArgs.push("-filter_complex", "[0:v:0][2:v:0]overlay=shortest=0:eof_action=pass:format=auto[vout]");
    videoMap = "[vout]";
  }
  videoArgs.push("-map", videoMap, "-map", "1:a:0", "-t", durationSec.toFixed(6), "-c:v", "libx264", "-preset", options.preview ? "veryfast" : "medium", "-crf", options.preview ? "28" : "18", "-pix_fmt", "yuv420p", "-r", String(plan.fps), "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", output);
  await fsp.mkdir(outputDir, { recursive: true });
  await run("ffmpeg", videoArgs, { cwd: dir });
  if (!(await exists(output)) || (await fsp.stat(output)).size === 0) throw new Error("FFmpeg did not produce a non-empty export.");
  const report = await verifyVideo(output, plan);
  await writeJsonNew(`${output}.json`, { createdAt: new Date().toISOString(), kind: options.preview ? "preview export" : "final delivery", voiceSource: asPosix(voiceSource), audioMix: asPosix(path.relative(dir, audioMixOutput)), originalUntouched: true, visualSource: asPosix(path.relative(dir, visual)), overlay: project.graphicsOverlay, media: report }, { immutable: true });
  console.log(`${options.preview ? "Preview export" : "Final delivery"}: ${path.relative(ROOT, output)}`);
  return output;
}

async function verifyVideo(file, plan) {
  const probe = await ffprobe(file);
  const video = probe.streams.find((stream) => stream.codec_type === "video");
  const audio = probe.streams.find((stream) => stream.codec_type === "audio");
  if (!video || !audio) throw new Error("QC failed: MP4 must contain video and audio streams.");
  const fps = evalRate(video.avg_frame_rate || video.r_frame_rate);
  const durationSec = Number(probe.format.duration);
  const errors = [];
  const warnings = [];
  if (Number(video.width) !== 1080 || Number(video.height) !== 1920) errors.push(`Unexpected resolution ${video.width}x${video.height}`);
  if (video.codec_name !== "h264") errors.push(`Unexpected video codec ${video.codec_name}`);
  if (audio.codec_name !== "aac") errors.push(`Unexpected audio codec ${audio.codec_name}`);
  if (Math.abs(fps - (plan?.fps ?? FPS)) > 0.01) errors.push(`Unexpected frame rate ${fps}`);
  if (plan && Math.abs(durationSec - plan.durationInFrames / plan.fps) > 1 / plan.fps + 0.04) errors.push(`Duration mismatch ${durationSec.toFixed(3)}s`);
  if (Number(audio.sample_rate) !== 48000) warnings.push(`Audio sample rate is ${audio.sample_rate} Hz (expected 48000 Hz).`);
  return { file, codec: video.codec_name, audioCodec: audio.codec_name, resolution: `${video.width}x${video.height}`, fps, durationSec, audioSampleRate: Number(audio.sample_rate), pixelFormat: video.pix_fmt, errors, warnings, status: errors.length ? "failed" : warnings.length ? "warning" : "passed" };
}

function evalRate(value) { const [a, b] = String(value).split("/").map(Number); return b ? a / b : Number(value); }

async function checkProject(id, options = {}) {
  const { dir } = await readProject(id);
  const plan = (await exists(path.join(dir, "planning", "scene-plan.json"))) ? await readJson(path.join(dir, "planning", "scene-plan.json")) : null;
  const target = options.file ? path.resolve(ROOT, options.file) : await latestExport(dir);
  const checks = [];
  if (!target) checks.push({ name: "final-media", status: "not-run", message: "No final/preview MP4 exists." });
  else {
    const media = await verifyVideo(target, plan);
    checks.push({ name: "media-properties", status: media.status, details: media });
    const duration = media.durationSec;
    const sampleTimes = [...new Set([Math.min(0.5, duration / 4), duration / 2, Math.max(0, duration - 0.5)])];
    const frameDir = path.join(dir, "reports", `qc-frames-${stamp()}`);
    await fsp.mkdir(frameDir, { recursive: true });
    for (const [index, time] of sampleTimes.entries()) {
      const frameFile = path.join(frameDir, `frame-${String(index + 1).padStart(2, "0")}.png`);
      await run("ffmpeg", ["-nostdin", "-hide_banner", "-loglevel", "error", "-ss", time.toFixed(3), "-i", target, "-frames:v", "1", frameFile], { live: false });
    }
    const black = await run("ffmpeg", ["-nostdin", "-hide_banner", "-i", target, "-vf", "blackdetect=d=2:pix_th=0.015", "-an", "-f", "null", process.platform === "win32" ? "NUL" : "/dev/null"], { live: false }).then((result) => result.stderr).catch((error) => String(error));
    checks.push({ name: "black-frames", status: /black_start/u.test(black) ? "warning" : "passed", message: /black_start/u.test(black) ? "Black intervals detected; check whether they are intentional." : "No sustained black interval detected." });
    checks.push({ name: "visual-layout", status: "manual-review", frames: asPosix(path.relative(dir, frameDir)), message: "Inspect these representative frames for Arabic RTL, contrast, subtitle safe zones, and scene layout." });
  }
  if (plan) {
    checks.push({ name: "script-transcript-alignment", status: plan.reviewRequired ? "failed" : "passed", wordErrorRate: plan.alignment.wordErrorRate, warnings: plan.alignment.warnings });
    checks.push({ name: "timing-and-scene-schema", status: scenePlanSchema.safeParse(plan).success ? "passed" : "failed", sceneCount: plan.scenes.length });
  } else checks.push({ name: "timing-and-scene-schema", status: "not-run", message: "Run plan first." });
  const failed = checks.some((item) => item.status === "failed");
  const warnings = checks.some((item) => item.status === "warning" || item.status === "manual-review" || item.status === "not-run");
  const report = { checkedAt: new Date().toISOString(), projectId: id, status: failed ? "failed" : warnings ? "warning" : "passed", checks };
  const reportPath = path.join(dir, "reports", `qc-${stamp()}.json`);
  await writeJsonNew(reportPath, report, { immutable: true });
  console.log(`QC ${report.status}: ${path.relative(ROOT, reportPath)}`);
  for (const item of checks) console.log(`- ${item.status.toUpperCase()}: ${item.name}${item.message ? ` — ${item.message}` : ""}`);
  if (failed) process.exitCode = 2;
  return report;
}

async function latestExport(dir) {
  for (const folder of [path.join(dir, "exports"), path.join(dir, "renders", "previews")]) {
    if (!(await exists(folder))) continue;
    const items = (await fsp.readdir(folder, { withFileTypes: true })).filter((entry) => entry.isFile() && entry.name.endsWith(".mp4")).map((entry) => entry.name).sort().reverse();
    if (items.length) return path.join(folder, items[0]);
  }
  return null;
}

async function approveProject(id, options = {}) {
  const { dir } = await readProject(id);
  const planFile = path.join(dir, "planning", "scene-plan.json");
  const plan = scenePlanSchema.parse(await readJson(planFile));
  if (plan.reviewRequired) throw new Error("Approval is blocked until the script/transcript match and every scene has real word timing.");
  if (options.dryRun) { console.log(`Would approve storyboard ${id} for the current plan hash.`); return; }
  const approval = { schemaVersion: 1, projectId: id, approvedAt: new Date().toISOString(), scenePlanSha256: await sha256(planFile), approvedBy: "local CLI" };
  await writeJsonNew(path.join(dir, "planning", "approval.json"), approval, { force: options.force });
  console.log(`Approved storyboard for ${id}.`);
}

async function showStoryboard(id) {
  const { dir } = await readProject(id);
  const file = path.join(dir, "planning", "storyboard.json");
  if (!(await exists(file))) throw new Error("Storyboard not found; run plan first.");
  const story = await readJson(file);
  console.log(`${story.topic} — ${story.approval}\n`);
  for (const scene of story.scenes) console.log(`${scene.id} [${scene.storyBeat}] ${scene.timing ? `${(scene.timing.startFrame / FPS).toFixed(2)}–${(scene.timing.endFrame / FPS).toFixed(2)}s` : "timing pending review"}: ${scene.spokenText}\n  Visual: ${scene.visual.type} — ${scene.visual.purpose}`);
}

async function addAsset(id, options) {
  const { dir } = await readProject(id);
  const source = path.resolve(ROOT, String(options.path ?? ""));
  const kind = options.kind;
  const folder = { audio: "assets/audio", image: "assets/images", graphic: "assets/graphics" }[kind];
  if (!folder) throw new Error("Asset kind must be audio, image, or graphic.");
  if (!(await exists(source))) throw new Error(`Asset not found: ${source}`);
  const extensions = { audio: [".wav", ".mp3", ".m4a", ".ogg", ".aac"], image: [".png", ".jpg", ".jpeg", ".webp"], graphic: [".mov", ".webm", ".png"] };
  if (!extensions[kind].includes(path.extname(source).toLowerCase())) throw new Error(`Unsupported ${kind} file extension ${path.extname(source)}.`);
  const destination = path.join(dir, folder, path.basename(source));
  if (options.dryRun) { console.log(`Would copy ${path.relative(ROOT, source)} to ${path.relative(ROOT, destination)}.`); return; }
  await copyInput(source, destination);
  console.log(`Copied local ${kind} asset to ${path.relative(ROOT, destination)}.`);
}

async function setMusic(id, options) {
  const { dir, project } = await readProject(id);
  if (options.dryRun) { console.log(options.clear ? "Would clear the selected optional music asset." : `Would copy and select ${options.path ?? "(missing file)"} as optional music.`); return; }
  if (options.clear) project.audio.musicAsset = null;
  else {
    if (!options.path) throw new Error("Use --path <local-file> or --clear.");
    const source = path.resolve(ROOT, options.path);
    if (!(await exists(source))) throw new Error(`Music file not found: ${source}`);
    const destination = path.join(dir, "assets", "audio", path.basename(source));
    await copyInput(source, destination);
    project.audio.musicAsset = asPosix(path.relative(dir, destination));
  }
  await writeJsonNew(path.join(dir, "input", "project.json"), project, { force: true });
  console.log(options.clear ? "Removed the selected optional music asset." : `Selected local music asset ${project.audio.musicAsset}; volume is ${project.audio.musicVolume}.`);
}

async function addSfx(id, options) {
  const { dir, project, file } = await readProject(id);
  const source = path.resolve(ROOT, String(options.path ?? ""));
  if (!(await exists(source))) throw new Error(`SFX file not found: ${source}`);
  const startSec = Number(options.at);
  const volume = Number(options.volume ?? 0.25);
  if (!Number.isFinite(startSec) || startSec < 0) throw new Error("SFX needs a nonnegative --at <seconds> time.");
  if (!Number.isFinite(volume) || volume < 0 || volume > 1) throw new Error("SFX --volume must be between 0 and 1.");
  const dest = path.join(dir, "assets", "audio", `sfx-${path.basename(source)}`);
  if (options.dryRun) { console.log(`Would copy local SFX and place it at ${startSec}s with volume ${volume}.`); return; }
  await copyInput(source, dest);
  project.audio.sfx ??= [];
  project.audio.sfx.push({ assetPath: asPosix(path.relative(dir, dest)), startSec, volume });
  await writeJsonNew(file, project, { force: true });
  console.log(`Added optional local SFX at ${startSec}s. The original sound file was not changed.`);
}

async function processAudio(id, options) {
  const { dir, project, file } = await readProject(id);
  if (!options.denoise && !options.normalize) throw new Error("Choose --denoise, --normalize, or both. Processing is never applied automatically.");
  const source = path.join(dir, "audio", "working", "voice-working.wav");
  if (!(await exists(source))) await inspectProject(id, options);
  const output = path.join(dir, "audio", "processed", `voice-processed-${stamp()}.wav`);
  const filters = [];
  if (options.denoise) filters.push("afftdn=nf=-25");
  if (options.normalize) filters.push("loudnorm=I=-18:TP=-1.5:LRA=11");
  if (options.dryRun) { console.log(`Would write ${path.relative(ROOT, output)} with ${filters.join(", ")}; the original remains unchanged.`); return; }
  await run("ffmpeg", ["-nostdin", "-hide_banner", "-i", source, "-af", filters.join(","), "-c:a", "pcm_s24le", "-ar", "48000", "-ac", "1", output], { cwd: dir });
  project.audio.processedVoice = asPosix(path.relative(dir, output));
  if (options.useProcessed) project.audio.useProcessedVoice = true;
  await writeJsonNew(file, project, { force: true });
  console.log(`Created a separate processed voice copy at ${path.relative(ROOT, output)}${options.useProcessed ? " and selected it for export" : "; original remains selected for export"}.`);
}

async function importHyperFramesOverlay(id, options) {
  const { dir, project, file } = await readProject(id);
  const source = path.resolve(ROOT, String(options.path ?? ""));
  if (!(await exists(source))) throw new Error(`Overlay file not found: ${source}`);
  const ext = path.extname(source).toLowerCase();
  if (![".mov", ".webm"].includes(ext)) throw new Error("Import a transparent ProRes 4444 MOV or VP9 WebM alpha render. Encode PNG image sequences to one of these video formats first.");
  const probe = await ffprobe(source);
  const stream = probe.streams.find((candidate) => candidate.codec_type === "video");
  const hasAlpha = /a|rgba|yuva/i.test(stream?.pix_fmt ?? "") || String(stream?.tags?.alpha_mode ?? "") === "1";
  if (!hasAlpha) throw new Error(`Overlay alpha could not be verified from pixel format "${stream?.pix_fmt ?? "unknown"}"; refusing to register it.`);
  const overlayFps = evalRate(stream?.avg_frame_rate || stream?.r_frame_rate);
  if (Number(stream?.width) !== project.width || Number(stream?.height) !== project.height) throw new Error(`Overlay is ${stream?.width}x${stream?.height}; expected ${project.width}x${project.height}.`);
  if (Math.abs(overlayFps - project.fps) > 0.01) throw new Error(`Overlay is ${overlayFps} fps; expected ${project.fps} fps.`);
  const dest = path.join(dir, "assets", "graphics", `${id}-hyperframes-${stamp()}${ext}`);
  if (options.dryRun) { console.log(`Would verify alpha, copy ${path.relative(ROOT, source)}, and register the overlay.`); return; }
  await copyInput(source, dest);
  project.graphicsOverlay = asPosix(path.relative(dir, dest));
  project.graphicsOverlayInfo = { codec: stream?.codec_name ?? null, pixelFormat: stream?.pix_fmt ?? null, fps: overlayFps, width: Number(stream?.width), height: Number(stream?.height), alphaVerified: hasAlpha };
  await writeJsonNew(file, project, { force: true });
  console.log(`Registered HyperFrames overlay at ${path.relative(ROOT, dest)} for FFmpeg compositing.`);
}

async function renderHyperFramesOverlay(id, options) {
  const { dir, project, file } = await readProject(id);
  const sourceDir = path.resolve(ROOT, String(options.projectDir ?? ""));
  if (!(await exists(path.join(sourceDir, "index.html")))) throw new Error("--project-dir must contain a HyperFrames index.html.");
  const destination = path.join(dir, "intermediate", "hyperframes", `source-${stamp()}`);
  const outputRoot = path.resolve(dir, "intermediate", "hyperframes");
  if (path.resolve(sourceDir).startsWith(`${outputRoot}${path.sep}`) || path.resolve(sourceDir) === outputRoot) throw new Error("Use a source project outside this reel's generated HyperFrames folder; source projects are copied before validation.");
  const launcher = path.join(os.homedir(), ".agents", "skills", "hyperframes", "scripts", "plugin-cli.mjs");
  if (!(await exists(launcher))) throw new Error(`Pinned HyperFrames launcher not found: ${launcher}`);
  if (options.dryRun) { console.log(`Would copy ${sourceDir} into the reel project, run HyperFrames 0.10.6 check, then render ProRes alpha.`); return; }
  await fsp.cp(sourceDir, destination, { recursive: true, errorOnExist: true, force: false, filter: (source) => !["node_modules", ".git", ".hyperframes", "out"].includes(path.basename(source)) });
  const runHyperFrames = (args) => run(process.execPath, [launcher, "--cli-version", "0.10.6", ...args], { cwd: destination });
  try {
    await runHyperFrames(["check", "--json"]);
    const rendered = path.join(dir, "intermediate", "hyperframes", `overlay-${stamp()}.mov`);
    await runHyperFrames(["render", "--quality", options.preview ? "draft" : "looks", "--format", "mov", "-o", rendered]);
    const probe = await ffprobe(rendered);
    const stream = probe.streams.find((candidate) => candidate.codec_type === "video");
    const hasAlpha = /a|rgba|yuva/i.test(stream?.pix_fmt ?? "") || String(stream?.tags?.alpha_mode ?? "") === "1";
    if (!hasAlpha) throw new Error(`HyperFrames output did not verify transparency (pixel format ${stream?.pix_fmt ?? "unknown"}).`);
    const overlayFps = evalRate(stream?.avg_frame_rate || stream?.r_frame_rate);
    if (Number(stream?.width) !== project.width || Number(stream?.height) !== project.height) throw new Error(`HyperFrames output is ${stream?.width}x${stream?.height}; expected ${project.width}x${project.height}.`);
    if (Math.abs(overlayFps - project.fps) > 0.01) throw new Error(`HyperFrames output is ${overlayFps} fps; expected ${project.fps} fps.`);
    project.graphicsOverlay = asPosix(path.relative(dir, rendered));
    project.graphicsOverlayInfo = { codec: stream?.codec_name ?? null, pixelFormat: stream?.pix_fmt ?? null, fps: overlayFps, width: Number(stream?.width), height: Number(stream?.height), alphaVerified: hasAlpha };
    await writeJsonNew(file, project, { force: true });
    console.log(`HyperFrames overlay registered for FFmpeg composition: ${path.relative(ROOT, rendered)} (${stream?.pix_fmt ?? "alpha unverified"}).`);
  } catch (error) {
    console.error(`HyperFrames source copy preserved at ${path.relative(ROOT, destination)} for inspection.`);
    throw error;
  }
}

async function addReference(url, options) {
  if (!/^https?:\/\//i.test(url)) throw new Error("Reference must be an HTTP(S) URL.");
  if (options.dryRun) { console.log(`Would collect single-video metadata${options.download ? " and download" : " only"} under references/<extractor>/<video-id>; playlist downloads are disabled.`); return; }
  const tempRoot = await fsp.mkdtemp(path.join(os.tmpdir(), "video-ytdlp-"));
  const env = { ...process.env, TEMP: tempRoot, TMP: tempRoot };
  try {
    const { stdout } = await run("yt-dlp", ["--no-playlist", "--skip-download", "--dump-single-json", "--no-warnings", url], { cwd: ROOT, env, live: false });
    const metadata = JSON.parse(stdout);
    const extractor = String(metadata.extractor_key ?? metadata.extractor ?? "unknown").toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    const videoId = String(metadata.id ?? crypto.createHash("sha1").update(url).digest("hex").slice(0, 12)).replace(/[^a-zA-Z0-9_-]/g, "_");
    const root = path.join(REFERENCES, extractor, videoId);
    if (await exists(root)) throw new Error(`Reference folder exists: ${root}. References are immutable and never overwritten.`);
    await fsp.mkdir(root, { recursive: true });
    const sourceFileName = String(metadata._filename ?? metadata.filename ?? "");
    let downloadedFileName = null;
    if (options.download) {
      const template = path.join(root, "%(title).160B [%(id)s].%(ext)s");
      await run("yt-dlp", ["--no-playlist", "--no-overwrites", "--restrict-filenames", "-o", template, url], { cwd: ROOT, env });
      const files = (await fsp.readdir(root)).filter((name) => name !== "source.json");
      downloadedFileName = files[0] ?? null;
      if (!downloadedFileName) throw new Error("yt-dlp completed but no downloaded file was found.");
    }
    const record = { sourceUrl: url, downloadedFilename: downloadedFileName, reportedFilename: sourceFileName || null, downloadDate: new Date().toISOString(), source: { extractor: metadata.extractor_key ?? metadata.extractor ?? null, id: metadata.id ?? null, title: metadata.title ?? null, channel: metadata.channel ?? metadata.uploader ?? null, webpageUrl: metadata.webpage_url ?? url }, metadata };
    await writeJsonNew(path.join(root, "source.json"), record, { immutable: true });
    console.log(`Reference provenance stored outside public/: ${path.relative(ROOT, path.join(root, "source.json"))}`);
  } catch (error) {
    console.error("Reference operation stopped; no existing reference was overwritten.");
    throw error;
  } finally {
    const tempResolved = path.resolve(tempRoot);
    const tempBase = `${path.resolve(os.tmpdir())}${path.sep}`;
    if (!tempResolved.startsWith(tempBase) || !path.basename(tempResolved).startsWith("video-ytdlp-")) throw new Error("Refusing to remove an unexpected yt-dlp temporary path.");
    await fsp.rm(tempResolved, { recursive: true, force: true });
  }
}

async function doctor() {
  const checks = [
    ["Node", process.execPath, ["--version"]],
    ["FFmpeg", "ffmpeg", ["-version"]],
    ["FFprobe", "ffprobe", ["-version"]],
    ["yt-dlp", "yt-dlp", ["--version"]],
  ];
  for (const [label, command, args] of checks) {
    try { const { stdout, stderr } = await run(command, args, { live: false }); console.log(`${label}: ${(stdout || stderr).split(/\r?\n/u)[0]}`); }
    catch (error) { console.log(`${label}: unavailable (${String(error).split(/\r?\n/u)[0]})`); }
  }
  console.log(`Local Whisper: ${await exists(PYTHON) ? PYTHON : "missing"}; cached small model: ${await exists(path.join(WHISPER_CACHE, "small.pt")) ? "yes" : "no"}`);
  console.log(`Gemini: opt-in only; key ${process.env.GEMINI_API_KEY ? "present" : "absent"}; model ${process.env.GEMINI_MODEL ? "configured" : "not configured"}.`);
  console.log("Default processing: local only. No voice synthesis or cloud audio processing.");
}

async function resume(id, options) {
  await readProject(id);
  if (options.dryRun) { console.log(`Would resume missing stages for ${id}; completed outputs with matching hashes are skipped.`); return; }
  await runPipeline(id, options);
}

async function main() {
  await loadEnvFile();
  const { positional, options } = parseArgs(process.argv.slice(2));
  const command = positional[0] ?? "help";
  const id = positional[1];
  if (["help", "--help", "-h"].includes(command)) { console.log(HELP); return; }
  if (command === "doctor") return doctor();
  if (command === "create") {
    if (!id) throw new Error("create requires a project id.");
    if (await exists(projectPath(id))) return resume(id, options);
    await createProject(id, options);
    if (!options.dryRun) await runPipeline(id, options);
    return;
  }
  if (command === "reference") return addReference(positional[1], options);
  if (command === "assets" && positional[1] === "add") return addAsset(positional[2], options);
  if (command === "music") return setMusic(id, options);
  if (command === "sfx") return addSfx(id, options);
  if (command === "audio" && positional[1] === "process") return processAudio(positional[2], options);
  if (command === "hyperframes" && positional[1] === "import") return importHyperFramesOverlay(positional[2], options);
  if (command === "hyperframes" && positional[1] === "render") return renderHyperFramesOverlay(positional[2], options);
  if (!id) throw new Error(`${command} requires a project id.`);
  if (command === "inspect") return inspectProject(id, options);
  if (command === "transcribe") return transcribeProject(id, options);
  if (command === "subtitles") return writeSubtitles(id, options);
  if (command === "plan") return planProject(id, options);
  if (command === "storyboard") return showStoryboard(id);
  if (command === "approve") return approveProject(id, options);
  if (command === "render") return renderProject(id, options);
  if (command === "preview") {
    const visual = await renderProject(id, { ...options, preview: true });
    if (visual) await exportProject(id, { ...options, preview: true, file: path.relative(ROOT, visual) });
    return;
  }
  if (command === "export") return exportProject(id, options);
  if (command === "check") return checkProject(id, options);
  if (command === "resume") return resume(id, options);
  throw new Error(`Unknown command: ${command}. Run npm run video -- help.`);
}

main().catch((error) => {
  console.error(`video: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});

