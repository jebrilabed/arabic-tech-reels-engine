# Arabic Tech Reels — Production System

A professional Arabic educational content production system built with **Remotion 4**.
Covers three content categories: Technology & AI, Educational/Informative, and Websites/Tools/Apps.

---

## Project Specifications

| Property | Value |
|---|---|
| Resolution | 1080 × 1920 (vertical 9:16) |
| Frame rate | 30 FPS |
| Duration | ~60 seconds (1800 frames) |
| Primary font | IBM Plex Sans Arabic |
| Code/mono font | JetBrains Mono |
| Remotion version | 4.0.547 |

### Brand Colors

| Name | Hex |
|---|---|
| Dark Navy (bg) | `#0B1020` |
| Cyan (primary accent) | `#29DDE0` |
| Orange (secondary accent) | `#FFAD24` |
| Off White (main text) | `#F4F4F8` |
| Muted Gray (secondary text) | `#9299AA` |

---

## Getting Started

```bash
npm install
npm start          # Opens Remotion Studio at localhost:3000
```

---

## Available Compositions

| ID | Description |
|---|---|
| `HelloWorld` | Starter template (preserved) |
| `Logo` | Logo animation (preserved) |
| `Title` | Title card (preserved) |
| `ArabicTechReel` | Milestone 1 test composition |
| `Milestone2VisualTest` | Brand identity & typography test |
| `WebsiteToolReviewSample` | Hook → Browser demo → Comparison → Outro |
| `EducationalConceptSample` | Hook → Concept diagram → Stats → Steps → Outro |
| `AudioReelSample` | Full audio system demo (Milestone 4) |

---

## Audio System

### 1. Azure Neural TTS (Arabic Voiceover)

The TTS script lives at `scripts/generate-tts.mjs`. It runs **outside Remotion** as a Node.js CLI and writes MP3 files to `public/audio/`. API keys never touch `src/`.

#### Setup

1. Copy the example env file:
   ```bash
   cp .env.example .env
   ```

2. Fill in your Azure credentials in `.env`:
   ```env
   AZURE_TTS_KEY=your_key_here
   AZURE_TTS_REGION=eastus
   AZURE_TTS_VOICE=ar-SA-ZariyahNeural
   TTS_PROVIDER=azure
   ```
   > ⚠️ Never commit `.env` — it is in `.gitignore`.

3. Get a free Azure key:
   - Go to [portal.azure.com](https://portal.azure.com)
   - Create a **Speech** resource (F0 free tier = 500,000 chars/month)
   - Copy the key and region into `.env`

#### Generate Voiceover

```bash
# From a script text string
node scripts/generate-tts.mjs --text "هذه الأدوات ستغيّر طريقة إنتاج الفيديوهات" --out public/audio/voiceover.mp3

# From a text file
node scripts/generate-tts.mjs --file script.txt --out public/audio/voiceover.mp3

# Choose a specific Arabic voice (8 available)
node scripts/generate-tts.mjs --text "النص هنا" --voice ar-EG-SalmaNeural --out public/audio/vo.mp3
```

**Available Arabic voices:**

| Voice | Gender | Locale |
|---|---|---|
| `ar-SA-ZariyahNeural` | Female | Saudi Arabia |
| `ar-SA-HamedNeural` | Male | Saudi Arabia |
| `ar-EG-SalmaNeural` | Female | Egypt |
| `ar-EG-ShakirNeural` | Male | Egypt |
| `ar-AE-FatimaNeural` | Female | UAE |
| `ar-AE-HamdanNeural` | Male | UAE |
| `ar-KW-FahedNeural` | Male | Kuwait |
| `ar-BH-AliNeural` | Male | Bahrain |

#### Use Voiceover in a Composition

```tsx
import { AudioLayer } from "../components/audio/AudioLayer";

<AudioLayer
  voiceoverSegments={[
    { src: "audio/voiceover.mp3", startFrame: 0, durationInFrames: 90, volume: 0.95 },
  ]}
  musicSrc="audio/music.mp3"   // optional
  musicVolume={0.35}
  duckVolume={0.07}
  duckFadeFrames={12}
  sfxEvents={[
    { frame: 0, type: "whoosh" },
    { frame: 90, type: "ding" },
  ]}
/>
```

#### Use External Voiceover (Pre-recorded)

Place any MP3 at `public/audio/voiceover.mp3` (from your own recording, ElevenLabs, or any TTS service) and wire it to `AudioLayer` as above.

---

### 2. Background Music

Place a royalty-free MP3 at:
```
public/audio/music.mp3
```

Then pass `musicSrc="audio/music.mp3"` to `AudioLayer`. The system automatically ducks music volume during voiceover segments.

To disable music: pass `musicSrc={null}` (default).

---

### 3. Sound Effects (SFX)

SFX events are wired to visual events via the `sfxEvents` prop on `AudioLayer`.

| Type | Use case |
|---|---|
| `whoosh` | Scene entrances, slide transitions |
| `click` | Cursor clicks, button taps |
| `switch` | Tab switches, toggles |
| `ding` | Notifications, stat reveals |
| `pageTurn` | Scene-to-scene transitions |
| `whip` | Fast wipe transitions |

The SFX audio files are loaded from [remotion.media](https://remotion.media) CDN (reliable WAV files hosted by Remotion's team). No local SFX files are required.

---

## Component Library

### Typography
- `ArabicText` — RTL Arabic text with automatic BiDi handling for mixed Arabic/English
- `KineticTitle` — Word-level staggered spring reveal with Cyan/Orange highlights
- `ReelSubtitles` — Frame-synced karaoke subtitles (audio-independent)

### Character
- `BrandCharacter` — Official developer avatar, three framings: `full-body`, `waist-up`, `badge`

### Branding
- `ReelBackground` — Dark Navy editorial backdrop, optional cyan grid + radial glow

### Scenes
- `HookScene` — Universal hook with badge, title, subtitle, full-body character
- `OutroCtaScene` — Outro with badge character, title, CTA handle

### UI Components (Milestone 3)
- `BrowserWindow` — Dark editorial browser frame with LTR URL bar
- `AnimatedCursor` — Multi-waypoint eased cursor with click ripple
- `AppMockupFrame` — Web/mobile UI mockup frame
- `ComparisonSplit` — A/B card side-by-side or top-bottom
- `StepListCard` — Numbered step list with RTL slide-in
- `StatCounterCard` — Count-up animation with Cyan/Orange accents
- `ConceptDiagram` — Node-and-arrow diagram with animated SVG edges

### Audio (Milestone 4)
- `AudioLayer` — Voiceover segments, optional looping music with auto ducking, SFX events
- `SfxTrigger` — Inline single-event SFX component

---

## Rendering

```bash
# Render a full video
npx remotion render AudioReelSample public/out/reel.mp4

# Render a specific composition
npx remotion render WebsiteToolReviewSample public/out/website-reel.mp4

# Render a still frame for preview
npx remotion still AudioReelSample --frame=30 --output=preview.png

# Render with custom props
npx remotion render ArabicTechReel --props='{"title":"عنوان الرييل"}'
```

---

## Project Structure

```
my-video/
├── public/
│   ├── audio/
│   │   ├── voiceover-placeholder.wav   # 3s silent WAV (testing)
│   │   ├── voiceover.mp3               # (you generate this with TTS script)
│   │   └── music.mp3                   # (you provide royalty-free music)
│   ├── sfx/                            # (local SFX if needed; CDN used by default)
│   └── characters/
│       └── Pixel Art Traveler Avatar.png
├── scripts/
│   └── generate-tts.mjs               # Azure Neural TTS CLI script
├── src/
│   ├── config/
│   │   ├── brand.ts                    # Colors, REEL_SPEC, safe zones
│   │   ├── fonts.ts                    # IBM Plex Sans Arabic + JetBrains Mono
│   │   └── audio.ts                    # AudioConfig types, SFX_URLS
│   ├── components/
│   │   ├── audio/
│   │   │   ├── AudioLayer.tsx
│   │   │   └── SfxTrigger.tsx
│   │   ├── branding/
│   │   │   └── ReelBackground.tsx
│   │   ├── character/
│   │   │   └── BrandCharacter.tsx
│   │   ├── scenes/
│   │   │   ├── HookScene.tsx
│   │   │   ├── OutroCtaScene.tsx
│   │   │   ├── BrowserWindow.tsx
│   │   │   ├── AnimatedCursor.tsx
│   │   │   ├── AppMockupFrame.tsx
│   │   │   ├── ComparisonSplit.tsx
│   │   │   ├── StepListCard.tsx
│   │   │   ├── StatCounterCard.tsx
│   │   │   └── ConceptDiagram.tsx
│   │   └── typography/
│   │       ├── ArabicText.tsx
│   │       ├── KineticTitle.tsx
│   │       └── ReelSubtitles.tsx
│   ├── compositions/
│   │   ├── ArabicTechReel.tsx
│   │   ├── Milestone2VisualTest.tsx
│   │   ├── WebsiteToolReviewSample.tsx
│   │   ├── EducationalConceptSample.tsx
│   │   └── AudioReelSample.tsx
│   └── Root.tsx
├── .env.example                        # Template — copy to .env and fill credentials
├── .env                                # Your secrets (gitignored)
└── README.md
```

---

## Development Rules

- **Never commit `.env`** — only `.env.example`
- **Never put API keys in `src/`** — only in `scripts/` reading from `.env`
- **Brand colors** — exact hex only, no additions without approval
- **Character** — never redesign; use `objectFit: "contain"` + uniform scale + `transformOrigin`
- **Arabic text** — never use `letter-spacing` or `text-transform`; always `dir="rtl" lang="ar"`
- **Mixed text** — use `ArabicText` with `tokenizeBidiText()` for Arabic+English mixing
- **Packages** — always `npx remotion add <pkg>@4.0.547` to match Remotion version
- **New milestone** — lint + render frames + user approval before proceeding
