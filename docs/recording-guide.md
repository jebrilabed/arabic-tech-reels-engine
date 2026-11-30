# Home Recording Setup Guide
# Arabic Tech Reels — Voiceover Recording

> This guide covers everything you need to record professional-quality voiceovers at home
> for the Arabic Tech Reels project, using Mode A (Record + AI Enhancement).

---

## Equipment

### Microphone (Priority 1)

You don't need expensive gear. A **USB condenser microphone** in the \$50–\$150 range is sufficient.

**Good options:**
- **Blue Yeti** (\$130) — cardioid mode, excellent for home recording
- **Audio-Technica AT2020USB+** (\$149) — clean, flat frequency response
- **Fifine K678** (\$30–\$50) — budget option, surprisingly good for voice
- **HyperX QuadCast** (\$140) — built-in pop filter, cardioid mode

**What to avoid:**
- Omnidirectional mics (they pick up all room noise)
- Headset microphones (compressed, narrow frequency range)
- Phone microphones (fine as a backup, not ideal)

### Pop Filter (Priority 2)

A pop filter removes plosive sounds (بـ, پـ sounds) that cause loud thuds.

- **Clip-on fabric pop filter** — \$5–\$15, works with any mic
- Most USB mics have a mild built-in one, but a separate filter helps more

### Microphone Stand or Arm

- **Desktop boom arm** (\$15–\$40) — keeps mic at a consistent distance
- If none, place mic on a stack of books at face height

---

## Room Setup

### Best Recording Location

**Wardrobe / Closet with Clothes (Best Free Option)**

The hanging clothes act as acoustic panels — they absorb sound and reduce echo significantly.

- Hang a blanket behind you if the closet is small
- Keep the door slightly ajar if you get stuffy
- Record at night or early morning for quieter background

**Blanket Fort**

If a closet isn't available: hang thick blankets around your recording area, behind the mic and behind yourself. This reduces reflections.

**Avoid:**
- Large empty rooms (echo/reverb)
- Rooms with hard floors and bare walls
- Near fans, air conditioners, or traffic noise

### Room Treatment Tips

- **Behind you:** Bookshelf full of books, sofa, or hanging fabric
- **Behind the mic:** Keep at least 50cm of "dead" space (not a reflective wall)
- **Floor:** Carpet or rug significantly reduces floor reflections
- **Ceiling:** If ceiling is low and hard, hang a blanket above your head

---

## Microphone Positioning

```
     ✅ CORRECT                    ❌ WRONG
     
     🎤 (angled 10-15°)           🎤 (directly in front)
      |                              |
      |   6-10 cm                    |   30+ cm
      |                              |
      👄                             👄  (too far, adds room sound)
```

**Distance:** 6–10 cm from your mouth (about a hand-width)

**Angle:** Slightly off-axis (10–15° to the side) to reduce plosives and sibilance

**Height:** Mic at mouth level, not pointing up or down

**Pop filter:** 2–3 cm in front of the mic capsule

---

## Recording Settings

### Recommended Format
- **Sample rate:** 48000 Hz (48 kHz) — matches Remotion's audio pipeline
- **Bit depth:** 24-bit WAV (or at minimum 16-bit)
- **Channels:** Mono (voice is mono; stereo just doubles the file size)

### Software Options
- **Audacity** (free, Windows/Mac/Linux) — most features, good for recording
- **OBS Studio** (free) — if you already use it for video
- **Windows Voice Recorder** (free, built-in) — for quick takes (saves as M4A, convert later)
- **Adobe Audition** (paid) — professional, integrates with Adobe Podcast

### Recording Checklist Before Each Session
- [ ] Close all windows and doors
- [ ] Turn off fans, air conditioners
- [ ] Put phone on silent mode
- [ ] Record 3 seconds of silence first (for noise profile)
- [ ] Check mic levels: peaks should hit -12 to -6 dBFS, never 0 (clipping)
- [ ] Do a 10-second test recording and listen back before the full take

---

## Recording Workflow

### Step 1 — Prepare the Script

Place the script text in front of you at eye level (not on your lap — it causes head movements that change mic distance).

For mixed Arabic/English scripts, mark which words to say in English:
```
اليوم رح نتعلم كيف نبني تطبيق باستخدام [React] و [Next.js] و [TypeScript]
```

### Step 2 — Record Takes

- Record 2–3 takes of each section
- If you make a mistake, pause 2 seconds and redo the sentence from the beginning
- Don't edit mid-recording — just leave silence and redo
- Keep breathing natural — don't hold your breath before sentences

### Step 3 — Import to Project

```
public/
└── audio/
    └── recorded/
        ├── vo-reel01-hook-take1.wav       ← original, never modified
        ├── vo-reel01-hook-take2.wav
        └── vo-reel01-intro-take1.wav
```

**File naming convention:**
```
vo-[reel-id]-[scene]-take[n].[wav|mp3]
```

Examples:
- `vo-nextjs-hook-take1.wav`
- `vo-react-tutorial-outro-take2.wav`

### Step 4 — Enhance

Run the enhancement pipeline on the best take:

```bash
# Basic (podcast preset — recommended)
node scripts/process-voice.mjs --input public/audio/recorded/vo-nextjs-hook-take1.wav

# Preview first (processes only first 10 seconds)
node scripts/process-voice.mjs --input public/audio/recorded/vo-nextjs-hook-take1.wav --preview

# Custom output path
node scripts/process-voice.mjs \
  --input public/audio/recorded/vo-nextjs-hook-take1.wav \
  --out public/audio/vo-nextjs-hook.mp3

# Broadcast preset (more aggressive, for noisier recordings)
node scripts/process-voice.mjs --input recording.wav --preset broadcast
```

**Available presets:**

| Preset | High-pass | Noise reduction | Compression | LUFS target | Best for |
|--------|-----------|-----------------|-------------|-------------|----------|
| `podcast` | 80 Hz | 0.5 | 3:1, -18dB | -16 | Clean home recording |
| `broadcast` | 100 Hz | 0.7 | 4:1, -20dB | -23 | Noisier environments |
| `gentle` | 60 Hz | 0.3 | 2:1, -16dB | -16 | Already clean recordings |
| `aggressive` | 100 Hz | 0.9 | 5:1, -24dB | -14 | Very noisy recordings |

### Step 5 — Add to Reel Schema

```ts
// In your reel data file:
voiceoverSegments: [
  {
    src: "audio/vo-nextjs-hook.mp3",
    startFrame: HOOK_START + 15,   // slight delay after scene starts
    durationInFrames: 90,           // from timing JSON
  },
  ...
]
```

---

## Timing Workflow

After recording and enhancement, get the exact duration:

```bash
ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 public/audio/vo-nextjs-hook.mp3
```

Convert to frames at 30fps:
```
frames = Math.round(duration_seconds * 30)
```

Or use the timing JSON from the TTS pipeline if the script matches.

---

## Dealing With Common Problems

| Problem | Cause | Fix |
|---------|-------|-----|
| Echo / reverb | Hard walls, bare room | Record in closet, use blankets |
| Background hiss | Cheap mic or high gain | Reduce mic gain, use `arnndn` in process-voice.mjs |
| Plosive pops (p, b sounds) | Too close, no pop filter | Move mic off-axis, use pop filter |
| Room rumble (low frequency) | Traffic, HVAC | High-pass filter removes this automatically |
| Volume inconsistency | Moving position | Stay still, use mic stand |
| Mouth clicks | Dry mouth | Drink water before recording |
| Hard-to-understand mixed words | English terms pronounced in Arabic | Speak English terms in English naturally |

---

## Quick Recording Checklist

```
Before every session:
□ Closed room, fans off, phone silent
□ Mic at 6-10cm, slightly off-axis
□ Record 3s of silence to test background noise
□ Level check: peaks at -12 to -6 dBFS
□ Save as: vo-[reel]-[scene]-take[n].wav at 48kHz/24-bit

After recording:
□ Pick the best take (listen for naturalness, not perfection)
□ node scripts/process-voice.mjs --input [file] --preview  (check 10s first)
□ node scripts/process-voice.mjs --input [file] --out public/audio/[name].mp3
□ Note the duration in frames (seconds × 30)
□ Add to reel schema with correct startFrame
```
