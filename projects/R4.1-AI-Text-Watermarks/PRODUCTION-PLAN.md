# R4.1 — ChatGPT وClaude حاطّين علامة مائية على نصك؟ — Production Plan

> **Status:** Approved by User (Proceeding to Phase 4 Implementation & Phase 5 Render/QA)
> **Fact-Check Registry:** `projects/R4.1-AI-Text-Watermarks/FACT-CHECK.md`
> **Asset Registry:** `projects/R4.1-AI-Text-Watermarks/ASSET-SOURCES.md`
> **Target Output:** `projects/R4.1-AI-Text-Watermarks/output/R4.1-AI-Text-Watermarks-Final.mp4`

---

## 1. Project Overview
- **Project ID & Title:** `R4.1-AI-Text-Watermarks` — *هل ChatGPT وClaude حاطّين علامة مائية على نصك؟*
- **Format & Duration:** `1080 × 1920` (`9:16`), `30 fps`, **`2303 frames`** (`76.77s`, matching exact `76.747750s` voiceover)
- **Voiceover Source:** `projects/R4.1-AI-Text-Watermarks/assets/voiceover-original.mp3` (100% untouched Palestinian dialect recording; `SHA256: 4635D699C278B65CFF14DFC13ADCA43627591B5211E590BD0C1CAF1FC74E004E`)
- **Production Mode:** Full Motion Graphics (`3D`-depth cards & Kinetic Typography; zero camera appearance, zero character avatar).

## 2. Content Objective
- **Core Message:** AI text watermarks from OpenAI (`textGrain`) and Anthropic (`SynthID-Text`-based) are statistical word-selection patterns—not hidden Unicode characters—with strict institutional detector gates and major real-world limits.
- **Educational Objective:** Clarify how text watermarking actually works, what the Dec 2, 2026 EU & cloud rollout covers, why third-party "AI percentage detectors" are different from watermark checks, and what practical habits protect writers.

## 3. Target Audience
- **Audience Profile:** Students, employees, writers, developers, and everyday ChatGPT/Claude users worried about "AI detectors" or hidden watermark rumors.
- **Assumed Knowledge Level:** General AI users; terms like `textGrain`, `SynthID Text`, `EU`, `Azure`, `Bedrock`, and `Vertex AI` are grounded visually through clean diagrams and labeled cards rather than jargon walls.

## 4. Creative Direction
- **Content Category:** Technical myth-busting & mechanism explainer backed by official documentation.
- **Emotional Tone & Desired Reaction:** Curiosity/skepticism in the hook → "Aha!" clarity when seeing the statistical mechanism → sober realism about detection limits → confident, practical closure.
- **Key Emphasis Beats:**
  1. `f217–f274` (`7.23s–9.14s`): *"نص الحكي صح ونصه لأ"* — Split contrast shatter.
  2. `f361–f596` (`12.04s–19.88s`): Zero-width character scan revealing NO hidden characters in `textGrain`.
  3. `f710–f949` (`23.67s–31.64s`): Live token-probability wheel/bars showing statistical word choice (`SynthID Text` / `textGrain`).
  4. `f1348–f1642` (`44.94s–54.74s`): Three limitation stamps + live editing signal decay (`10% → 66%`, `25% → 17%`).
- **Visual Storytelling Approach:** Instead of static text cards, visualize the *invisible* mechanism: an inspection lens scanning Unicode spaces (`U+200B` = `0`), a live token-probability selector shifting word probabilities, a 3D-layered EU/Cloud routing map (`ChatGPT / Codex / Azure / Bedrock / Vertex AI`), and a locked institutional-gate vault separating public AI percentage meters from restricted watermark keys.

## 5. Visual Hook
- **First 1–3 Seconds (`f0–f97`, `0.00s–3.25s`):** A 3D-tilted glowing text document floats over a `BlueprintGrid` dark-navy stage while a kinetic cyan scanner beam sweeps across Arabic/English prose, pulsing *"WATERMARK?"* particles and snapping `KineticTitle` (*«هل ChatGPT بحط علامة مائية بنصك؟»*) into focus, followed by a split-screen myth vs. reality snap at `f217`.

## 6. Main Visual Metaphor
- **Central Analogy — "Invisible Ink vs. Weighted Dice":**
  - **The Myth (`#FFAD24`):** Hidden invisible characters (`U+200B`, phantom spaces) injected between words like secret ink.
  - **The Reality (`#29DDE0`):** Weighted probability dice inside the token selector—no extra characters added, just subtle statistical bias across word choices that only the lab's secret key can test.

## 7. Selected Motion Style
- **Primary Style:** **Style D — Evolving Architecture & Live Telemetry** (persistent central text-provenance & token-probability stage evolving across chapters with telemetry readouts and packet flows).

## 8. Secondary Motion Techniques
- **Style E — Rapid Kinetic Contrast & Before/After:** High-energy 1–3 word kinetic beats (`نص صح / نص لأ`, `مش حروف مخفية`) and side-by-side comparison splits (`OpenAI textGrain` vs. `Anthropic SynthID Text`; `AI Detector` vs. `Watermark Check`).
- **Style H — Studio Blueprint & 3D Card Fan:** `BlueprintGrid` precision framing (`01..07` section tags + subtle registration crosshairs) and `FloatingUI` 3D perspective card depth (`rotateX` / `rotateY`) fulfilling the user's `3D` + `Kinetic Typography` brief.

## 9. Style Selection Rationale
- **Why It Supports the Concept:** Watermarking happens invisibly inside token selection and institutional pipelines; **Style D** lets viewers *see* the hidden statistical pattern and signal decay, **Style E** gives punchy clarity to myth-vs-fact contrasts, and **Style H** delivers crisp 3D depth without clutter or character avatars.
- **Visual Principles Adapted:** Persistent evolving mechanism diagrams, live metric decay bars, angled 3D floating cards (`FloatingUI`), `SpatialCamera` zooms onto key UI toggles, and `SpotlightFocus` callouts on official OpenAI settings.
- **Elements Forbidden to Copy:** No external creator watermarks (`Mutqin`, `Laqta`, `Abdulrahman Gaoba`, `HH Stack`), no pixel character avatar, no light-mode cream background, and no cloned 3D server cubes.
- **Style History Check (`STYLE-HISTORY.md`):** Both prior Reels (`R3.7` and `R7.1`) used **Style A** (static centered stage + `HookHeroCard` + `BrandCharacter`). Switching `R4.1` to **Style D + Style E + Style H** creates deliberate creative variety while keeping 100% brand recognizability.

## 10. Narrative Structure
1. **Hook & Myth Split (`0.00s → 9.40s`):** Question hook + *"نص الحكي صح ونصه لأ"*
2. **Myth Bust — Hidden Characters vs. `textGrain` (`9.40s → 19.90s`):** Unicode scanner finds zero hidden spaces
3. **How It Actually Works — `Anthropic` & `SynthID Text` (`19.90s → 31.80s`):** Statistical token choice visualization
4. **Dec 2, 2026 Rollout — EU & Cloud Opt-In (`31.80s → 45.10s`):** ChatGPT/Codex EU + Azure/Bedrock/Vertex AI + official UI
5. **What Watermarks Do NOT Prove (`45.10s → 54.85s`):** Author ≠ proof, absence ≠ human, editing weakens signal
6. **AI Detectors vs. Watermark Keys (`54.85s → 68.00s`):** Public percentage tools vs. institutional-gated OpenAI/Anthropic detectors
7. **Practical Takeaway & Share CTA (`68.00s → 76.77s`):** Own voice, review sentences, follow policy, share CTA

## 11. Scene-by-Scene Breakdown (`30 fps`, `2303 frames`)

### Scene 1 — Hook & Myth Split (`0.00s → 9.40s` | `f0 → f282`)
- **Voiceover:** *«هل تشات جي بي تي بحط علامة مائية بنصك؟ سمعتوا إنه تشات جي بي تي بحط علامة مائية خفية بنصك؟ نص الحكي صح ونصه لأ.»*
- **Visual Concept & Storytelling:** `BlueprintGrid` (`01 · HOOK`) + 3D-tilted `FloatingUI` document card scanned by a glowing `#29DDE0` beam; at `f97` (*سمعتوا*) a magnifying highlight reveals rumor tags; at `f217` (*نص الحكي صح ونصه لأ*) the card splits smoothly into a cyan `صح ✓` half and orange `لأ ✕` half.
- **Motion & Components:** `BlueprintGrid`, `FloatingUI`, `KineticTitle`, `SpatialCamera` gentle zoom-in.
- **Assets & Labeling:** Pure Motion Graphics (`عرض توضيحي` where stylized document appears).

### Scene 2 — OpenAI `textGrain`: No Hidden Characters (`9.40s → 19.90s` | `f282 → f597`)
- **Voiceover:** *«إذا ظهرت محارف خفية بعد النسخ، OpenAI بتقول إنه textGrain ما بيضيف محارف خفية ولا مسافات غير مرئية، وسبب ظهور غيرها مش مؤكد.»*
- **Visual Concept & Storytelling:** A simulated clipboard inspection strip shows sample text with stray invisible-character symbols (`ZWSP` / `NBSP`) highlighted in `#FFAD24` at `f282`, then `textGrain` filter activates at `f361` showing **`0` Hidden Characters** and **`0` Invisible Spaces** (`✓ ليست من textGrain`) alongside an explicit uncertainty badge: **«سبب ظهور محارف أخرى بعد النسخ: غير مؤكد»**.
- **Motion & Components:** `SpotlightFocus` over the Unicode inspector bar, `FloatingUI` status badges (`عرض توضيحي`).

### Scene 3 — Anthropic Claude & `SynthID Text` Statistical Pattern (`19.90s → 31.80s` | `f597 → f954`)
- **Voiceover:** *«أما Anthropic فبتقول إنه نماذج Claude المدعومة بتستخدم نمط إحصائي باختيار الكلمات، مبني على نهج SynthID Text، يعني العلامة مش رموز أو حروف مخفية.»*
- **Visual Concept & Storytelling:** Transition to an **illustrative** statistical word-choice simulation (`#10172B` 3D-layered card, explicitly labeled **`عرض توضيحي — تمثيل مبسّط للنمط الإحصائي`** — not a literal depiction of Claude's internal algorithm): candidate synonyms (`ممكن / محتمل / غالبًا`) shift selection weights subtly without adding hidden symbols (`✕ رموز أو حروف مخفية`).
- **Motion & Components:** `ConceptDiagram` / custom token-probability matrix + `FloatingUI` key badge (`عرض توضيحي`).

### Scene 4 — Dec 2, 2026 Rollout: EU & Cloud Platforms (`31.80s → 45.10s` | `f954 → f1353`)
- **Voiceover:** *«وبتحديث الثاني من ديسمبر 2026، مخرجات تشات جي بي تي وCodex المؤهلة بالاتحاد الأوروبي عليها علامة، وعملاء Azure وBedrock وVertex AI بيقدروا يفعلوها للنماذج المؤهلة.»*
- **Visual Concept & Storytelling:** Calendar stamp `02 DEC 2026` locks in with `impact.wav`, expanding into two connected routing cards:
  1. **EU Default Zone:** `ChatGPT` + `Codex` (`المؤهلة بالاتحاد الأوروبي ✓`).
  2. **Enterprise Cloud Opt-In Hub (`f1190`):** `Azure`, `Bedrock`, and `Vertex AI` connected via animated `dataflow` pulses alongside compact **official OpenAI `Text provenance` settings insets** (`WindowCard` labeled `لقطة رسمية — OpenAI`).
- **Motion & Components:** `SpatialCamera` pan across EU vs Cloud nodes, `AiWorkflowPipeline` / node edges, `WindowCard` (`official`).
- **Assets & Labeling:** `openai-data-controls-text-provenance.png` & `openai-project-settings-text-provenance.png` (`official`).

### Scene 5 — Crucial Limitations: What Watermarks Don't Prove (`45.10s → 54.85s` | `f1353 → f1646`)
- **Voiceover:** *«بس انتبه، وجود العلامة ما بيحدد مين كتب النص، وغيابها ما بيثبت إنه مكتوب بشريًا، وحتى تعديل النص ممكن يصعّب كشفها.»*
- **Visual Concept & Storytelling:** Three bold 3D-stacked cards flip/reveal sequentially synced to the 3 beats:
  1. **وجود العلامة ≠ تحديد الكاتب** (`لا يثبت الهوية`)
  2. **غياب العلامة ≠ نص بشري 100%** (`قد يكون مُحرّر أو قصير`)
  3. **تعديل النص يضعف الإشارة** — animated signal meter labeled explicitly **`تقييم OpenAI (400 token) — ليس دقة عامة لكل الكواشف`** drops visibly (`~92% → 66% (10% تعديل) → 17% (25% تعديل)`).
- **Motion & Components:** `FloatingUI` 3D cards, `StatCounterCard` / animated signal bar, `12f` subtle impact shake on `بس انتبه`.

### Scene 6 — AI Percentage Detectors vs. Institutional Watermark Keys (`54.85s → 68.00s` | `f1646 → f2040`)
- **Voiceover:** *«وكمان كاشف نسبة AI مش هو نفسه فحص العلامة المائية: كاشف OpenAI للنص متاح لمؤسسات معتمدة بعد مراجعة الطلب، وكاشف Anthropic متاح بمعاينة خاصة لمؤسسات مؤهلة.»*
- **Visual Concept & Storytelling:** `ComparisonSplit` contrasts **كاشف نسبة AI** (post-generation estimation, orange) vs. **فحص العلامة المائية** (dedicated watermark check, cyan—without claiming unverified internal key mechanics). At `f1774` & `f1910`, two restricted-access cards show exact verified status: **`OpenAI: متاح لمؤسسات معتمدة بعد مراجعة الطلب`** & **`Anthropic: متاح بمعاينة خاصة لمؤسسات مؤهلة`**.
- **Motion & Components:** `ComparisonSplit`, `FloatingUI` locked-access badges (`عرض توضيحي`).

### Scene 7 — Practical Closing Rules & Share CTA (`68.00s → 76.77s` | `f2040 → f2303`)
- **Voiceover:** *«بالنهاية، اكتب بصوتك، راجع كل جملة، والتزم بسياسة جامعتك أو شغلك، وابعتها لحدا بيخاف من كواشف AI.»*
- **Visual Concept & Storytelling:** Three crisp action steps (`01 اكتب بصوتك` → `02 راجع كل جملة` → `03 التزم بسياسة جامعتك أو شغلك`) check off dynamically, followed at `f2210` by an orange/cyan glowing CTA pill (*«ابعتها لحدا بيخاف من كواشف AI»*).
- **Motion & Components:** `StepListCard` / animated checklist, `KineticTitle`, `BlueprintGrid` orbital ring closing frame.

---

## 12. Voiceover Timing
- **Exact Audio Duration:** `76.747750s` (`2303 frames` @ `30 fps`, `SHA256: 4635D699C278B65CFF14DFC13ADCA43627591B5211E590BD0C1CAF1FC74E004E`).
- **Key Anchor Boundaries (from `silencedetect` + Whisper + direct listening):**
  - `f0`: Hook start | `f217` (`7.23s`): *نص الحكي صح ونصه لأ*
  - `f289` (`9.63s`): *إذا ظهرت محارف خفية* | `f361` (`12.04s`): *OpenAI بتقول textGrain...*
  - `f601` (`20.03s`): *أما Anthropic...* | `f786` (`26.22s`): *SynthID Text*
  - `f958` (`31.94s`): *تحديث 2 ديسمبر 2026* | `f1192` (`39.75s`): *Azure وBedrock وVertex AI*
  - `f1359` (`45.30s`): *بس انتبه* | `f1561` (`52.02s`): *تعديل النص يصعّب كشفها*
  - `f1673` (`55.78s`): *كاشف نسبة AI* | `f1780` (`59.35s`): *كاشف OpenAI* | `f1918` (`63.95s`): *كاشف Anthropic*
  - `f2045` (`68.18s`): *بالنهاية اكتب بصوتك* | `f2226` (`74.22s`): *ابعتها لحدا بيخاف...*

## 13. Asset Requirements
- **Official Assets:** `openai-data-controls-text-provenance.png` (`440×240`) & `openai-project-settings-text-provenance.png` (`525×266`) already downloaded and logged in `ASSET-SOURCES.md`.
- **Illustrative Motion Graphics:** Custom Remotion 3D-depth UI simulations, token-probability bars, EU/Cloud diagrams, and signal-decay charts—all explicitly labeled `عرض توضيحي` so they are never mistaken for captured screenshots.

## 14. Audio-Visual Direction
- **Voiceover:** `volume={1.0}` (untouched).
- **Music Bed:** `public/audio/music/tech-cinematic-ambient.wav`, `loop`, envelope `[0, 20, 2283, 2303] -> [0.02, 0.10, 0.10, 0.02]`.
- **Event-Based Sound Design Table:**

| Frame / Cue | Visual Event | Audio Treatment (`public/audio/sfx/`) | Volume & Duration | Narrative Purpose |
|---|---|---|---|---|
| `f217` | Split *صح / لأ* myth contrast | `impact.wav` | `0.32` / `28f` | Emphasize twist in hook |
| `f289` | Transition to `textGrain` Unicode scanner | `whoosh.wav` | `0.20` / `22f` | Smooth chapter shift |
| `f415` | `0` hidden characters verified badge | `pop.wav` | `0.22` / `20f` | Punctuate key reassurance |
| `f601` | Transition to Anthropic `SynthID Text` engine | `whoosh.wav` | `0.20` / `22f` | Smooth chapter shift |
| `f786` | `SynthID Text` token-probability flow | `dataflow.wav` | `0.24` / `32f` | Reinforce statistical mechanism |
| `f958` | `02 DEC 2026` EU rollout stamp | `pop.wav` | `0.22` / `20f` | Lock date milestone |
| `f1192` | `Azure / Bedrock / Vertex AI` hub flow | `dataflow.wav` | `0.24` / `32f` | Visualize cloud opt-in routing |
| `f1359` | Warning *"بس انتبه"* limitation card | `impact.wav` | `0.30` / `28f` | Signal critical caveat |
| `f1561` | Signal decay drop (`92% → 17%`) | `click.wav` | `0.20` / `18f` | Tactile state transition |
| `f1673` | Transition to `AI Detector vs Watermark` split | `whoosh.wav` | `0.20` / `22f` | Bridge into comparison |
| `f2045` | Practical checklist steps (`01..03`) | `click.wav` | `0.20` / `18f` | Tactile step ticks |
| `f2226` | Final CTA pill lock-in | `notify.wav` | `0.22` / `24f` | Clean closing reward |

## 15. Fact-Check Status
- **Summary (`FACT-CHECK.md`):** `6 verified`, `0 partially verified`, `0 unverified`.
- **Flagged Notes:**
  - *Cloud nuance:* On `Azure / Bedrock / Vertex AI`, OpenAI's Dec 2, 2026 update describes **opt-in** watermarking for eligible OpenAI models, whereas Anthropic notes supported Claude models on AWS/GCP/Microsoft Foundry embed Claude's watermark by default unless non-default sampling parameters (`temperature`, `top_p`, `top_k`) are sent. Visuals in Scene 4 will represent this accurately without overclaiming.
  - *Detection stats:* In Scene 5, the `10% → 66%` and `25% → 17%` editing-degradation figures come from OpenAI's official 400-token evaluation (`openai.com/index/eu-text-provenance/`) and will be labeled as OpenAI's evaluation metric.

## 16. Brand Identity Compliance
- **Palette & Fonts:** `#0B1020`, `#10172B`, `#29DDE0`, `#FFAD24`, `#F4F4F8`, `#9299AA` · `IBM Plex Sans Arabic` + `JetBrains Mono`.
- **RTL & Bidi:** `dir="rtl"` + `<bdi dir="ltr">` isolation for `ChatGPT`, `Claude`, `OpenAI`, `textGrain`, `Anthropic`, `SynthID Text`, `Codex`, `Azure`, `Bedrock`, `Vertex AI`, `AI` + `الـ`/`و` prefix splitting in `MINIMAL_CAPTIONS`.
- **Safe Zones:** Top `180px`, Bottom `300px` (`MinimalCaptionPill` at `top: 1495px`), Horizontal `72–80px`.

## 17. Technical Specifications
- **Entry & Output:** `projects/R4.1-AI-Text-Watermarks/src/entry.tsx` → `projects/R4.1-AI-Text-Watermarks/output/R4.1-AI-Text-Watermarks-Final.mp4`
- **Codec & Audio:** `H.264`, `1080 × 1920`, `30 fps`, `AAC 48 kHz stereo`

## 18. Approval Checklist
- [x] Creative direction & visual metaphor designed (3D + Kinetic Typography + probability/provenance storytelling; zero talking-head/character)
- [x] Primary style (`Style D`) + secondary techniques (`Style E`, `Style H`) justified against `STYLE-HISTORY.md`
- [x] All 6 core claims verified in `FACT-CHECK.md` against official OpenAI & Anthropic documentation
- [x] Official OpenAI UI screenshots & audio assets documented in `ASSET-SOURCES.md`
- [x] Audio-visual cue map preserves 100% untouched voiceover (`76.75s` / `2303f`)
- [x] **User explicit approval received to proceed to Phase 4/5**
