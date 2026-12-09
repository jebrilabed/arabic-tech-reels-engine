# R7.1 — 5 عادات بتحرق ليمت Claude: Updated Production Plan

> **Status:** Planning & Asset Review Phase (Pre-Implementation — Awaiting User Approval)  
> **Primary Visual & Motion Reference:** `projects/brand/references/R3.7-MCP-Skills-Plugins-Final.mp4` (`projects/R3.7-MCP-Skills-Plugins/src/`)  
> **Asset Registry:** `projects/R7.1-Claude-Usage-Limits/ASSET-SOURCES.md`

---

## 1. Technical & Brand Specifications (Locked to R3.7 Reference)

| Parameter | Specification |
|---|---|
| **Resolution & Aspect** | `1080 × 1920` (`9:16` vertical) |
| **Frame Rate** | `30 fps` |
| **Voiceover File** | `projects/R7.1-Claude-Usage-Limits/assets/ElevenLabs_2026-12-07T16_24_30_Majdi - life style_pvc_s50_sim75_v4.mp3` |
| **Voiceover Duration** | **`72.907750s`** (`~72.91s`) — 100% untouched (no speed-up, no trimming, no silence deletion) |
| **Total Video Duration** | **`2188 frames`** (`72.93s` @ 30fps; `ceil(72.907750 * 30)` so the audio tail finishes cleanly) |
| **Safe Zones** | Top: `180px` (top stepper pill at `top: 170px`), Bottom: `300px` (`MinimalCaptionPill` at `top: 1500px`), Horizontal margin: `72–80px`, Main card width: `820–880px` |
| **Colors (`src/config/brand.ts`)** | Background `#0B1020`, Card Surface `#10172B`, Card Border `rgba(244,244,248,0.11)`, Primary Accent `#29DDE0` (Cyan), Secondary Accent `#FFAD24` (Orange), Text `#F4F4F8`, Muted `#9299AA` |
| **Backdrop (`ReelChrome.tsx`)** | `#0B1020` + `72×72` radial-masked SVG grid (`opacity: 0.075`) + phase-locked ambient cyan/orange glows |
| **Typography (`src/config/fonts.ts`)** | `IBM Plex Sans Arabic` (`400, 500, 600, 700`) for Arabic UI/titles/captions + `JetBrains Mono` (`400, 500, 700`) with `<bdi dir="ltr">` isolation for English & technical tags |
| **Motion Language (`R3.7`)** | Crisp springs (`damping: 12–16`, `stiffness: 180–260`), `10–12f` (`~0.35s`) cross-fades with `12–24px` vertical settles, word-synced progressive reveals, zero cluttered floating elements |
| **Audio Mix** | Primary VO at `1.0`, ambient bed `public/audio/music/tech-cinematic-ambient.wav` (`0.02 → 0.11 → 0.02`, looped), targeted SFX (`impact.wav`, `whoosh.wav`, `dataflow.wav`, `pop.wav`, `click.wav`, `notify.wav`) |

---

## 2. Authenticity & Visual Integrity Rules

1. **Verified Downloaded Assets Only:** All external images/videos used in the composition come strictly from `projects/R7.1-Claude-Usage-Limits/assets/downloaded/` as documented in `ASSET-SOURCES.md`.
2. **No Fake or Misleading Screenshots:**
   - Illustrative UI panels built in Remotion (e.g., `Settings > Usage` progress bars in Scene 2, Context Stack / `New Chat` flow in Scene 3, Prompt comparison in Scene 4, Effort level selector in Scene 6) will be styled cleanly in the `R3.7` dark-navy design system and **explicitly labeled as illustrative graphics (`عرض توضيحي`)**, never presented as captured real Claude screenshots.
   - Real official Anthropic screenshots (`Projects`, `Connectors + menu`, `Claude Code Web/Terminal`, `Claude Desktop Quick Entry`, and `Effort vs. Tokens` 4K chart) will be displayed inside clean `#10172B` device/window frames with clear source context.
3. **New Chat Accuracy Fix (Scene 3):**
   - **Never** imply that clicking `New Chat` resets the 5-hour session or weekly usage limit.
   - **Explicitly show** that `New Chat` opens a **fresh, isolated context (`سياق جديد`)**, separating unrelated tasks so Claude does not re-read accumulated previous messages on every turn — keeping the account's usage pool badge visibly unchanged while lowering per-message context weight.

---

## 3. Nine-Scene Timeline & Visual Breakdown (`30 fps`, `2188 frames` / `72.93s`)

Top Habit Stepper Pill (modeled on `R3.7`'s `TopProgressPill`): transitions across `USAGE` → `01` → `02` → `03` → `04` → `05` → `POOL` from Scene 2 through Scene 8, fading out cleanly in Scene 9.

### Scene 1 — Hook & Premise
- **Timing:** `0.00s → 10.48s` | **Frames:** `0 → 314` (`314f` / `10.47s`)
- **Voiceover Segments:**
  - `0.00s–3.24s` (`f0–f97`): *«خمس عادات بتحرق limit Claude وأنت مش منتبه»*
  - `3.24s–7.20s` (`f97–f216`): *«limit Claude مش بخلص بس لأنك بتسأل كتير»*
  - `7.20s–10.48s` (`f216–f314`): *«في خمس عادات بتحرقه وأنت مش منتبه»*
- **Visual & Motion Design (100% Motion Graphics — `R3.7` Style):**
  - Resting Frame `0` hero card (matches loop return at Frame `2188`): dark `#10172B` Claude session card with a glowing `LIMIT` meter and `5` habit slots.
  - At `f40–f97`: meter drains rapidly in orange (`#FFAD24`) with subtle camera micro-shake + `impact.wav` on *"بتحرق limit Claude"*.
  - At `f97–f216`: crossed-out myth badge *"مش بس لأنك بتسأل كتير"* (`✕`).
  - At `f216–f314`: 5 numbered habit pills (`01`–`05`) ripple in cleanly.
- **Assets Used:** None (pure `R3.7`-style Motion Graphics).

---

### Scene 2 — First Step: Monitor Usage (`Settings > Usage`)
- **Timing:** `10.48s → 17.74s` | **Frames:** `314 → 532` (`218f` / `7.27s`)
- **Voiceover Segments:**
  - `10.48s–13.04s` (`f314–f391`): *«أول شي راقب استهلاكك»*
  - `13.04s–15.00s` (`f391–f450`): *«من Settings ادخل على Usage»*
  - `15.00s–17.74s` (`f450–f532`): *«وشوف شريط الجلسة والحد الأسبوعي»*
- **Visual & Motion Design (Illustrative Motion Graphics — Labeled `عرض توضيحي`):**
  - Section header: `00 · راقب استهلاكك` with breadcrumb pill `Settings → Usage`.
  - Clean illustrative dark-navy card (`عرض توضيحي للوحة الاستهلاك`) revealing two animated bars synced to the narration:
    - `f450`: **Current session** (`شريط الجلسة — 5 ساعات`) in cyan `#29DDE0`.
    - `f495`: **Weekly limits** (`الحد الأسبوعي`) in orange `#FFAD24`.
- **Assets Used:** Motion Graphics only (no official public screenshot of `Settings > Usage` exists in Anthropic docs; no fake screenshot used).

---

### Scene 3 — Habit 01: Long Conversations & Fresh Context (`New Chat`)
- **Timing:** `17.74s → 24.86s` | **Frames:** `532 → 746` (`214f` / `7.13s`)
- **Voiceover Segments:**
  - `17.74s–21.22s` (`f532–f637`): *«واحد: المحادثات الطويلة بتراكم سياق أكتر»*
  - `21.22s–23.62s` (`f637–f709`): *«لما تخلص مهمة وتبدأ غيرها»*
  - `23.62s–24.86s` (`f709–f746`): *«افتح محادثة جديدة»*
- **Visual & Motion Design (Verified Stock Video + Corrected Motion Graphics):**
  - SectionHeader `01 · المحادثات الطويلة`.
  - Top `#10172B` framed video card (`16:9` cleanly masked inside `880×420` rounded frame with subtle dark tint): `assets/downloaded/scene-03-long-conversation/long-conversation.mp4`.
  - Bottom Motion Graphics panel:
    - `f551–f637`: **Accumulating Context Stack** (`تراكم السياق`: `Task A + Files + Follow-ups`) stacking blocks upward, showing each new message re-carries the full stack.
    - `f709–f746`: Transition action **`+ New Chat`** creates a **separate empty context card** (`سياق جديد ومستقل للمهمة الجديدة — فصل المهام وتقليل تراكم السياق`) while a small static status indicator shows **`Account Usage Pool: مستمر كما هو`** (explicitly showing `New Chat` does **not** reset the usage counter).
- **Assets Used:** `scene-03-long-conversation/long-conversation.mp4` (`Mixkit Stock Video Free License`).

---

### Scene 4 — Habit 02: Scattered Messages vs. One Complete Prompt
- **Timing:** `24.86s → 32.22s` | **Frames:** `746 → 967` (`221f` / `7.37s`)
- **Voiceover Segments:**
  - `24.86s–25.74s` (`f746–f772`): *«ثنين»*
  - `25.74s–29.24s` (`f772–f877`): *«بدل ما تبعت رسائل متفرقة وترجع توضح كل شوي»*
  - `29.24s–32.22s` (`f877–f967`): *«اجمع طلبك برسالة واضحة ومتكاملة»*
- **Visual & Motion Design (100% Motion Graphics — `R3.7` Contrast Card Pattern):**
  - SectionHeader `02 · الرسائل المتفرقة`.
  - Two-card vertical/split contrast:
    - Top card (`#FFAD24` warning border, `f772–f877`): 4 rapid fragmented chat bubbles (*«عدّل هي» → «قصدك كذا؟» → «نسيت أقولك…» → «جرب تاني»*) each triggering a full-context re-read pulse (`×4 Context Re-reads`).
    - Bottom card (`#29DDE0` cyan highlight, `f877–f967`): **1 structured prompt card** (`الهدف + السياق + المطلوب`) sent in a single clean turn (`✓ 1 رسالة واضحة ومتكاملة`).
- **Assets Used:** None (pure Motion Graphics).

---

### Scene 5 — Habit 03: Claude Projects (Reuse Files & Instructions)
- **Timing:** `32.22s → 42.28s` | **Frames:** `967 → 1268` (`301f` / `10.03s`)
- **Voiceover Segments:**
  - `32.22s–33.30s` (`f967–f999`): *«ثلاثة»*
  - `33.30s–35.18s` (`f999–f1055`): *«ترفع نفس الملفات كل مرة؟»*
  - `35.18s–36.78s` (`f1055–f1103`): *«استخدم Projects»*
  - `36.78s–39.10s` (`f1103–f1173`): *«حط ملفاتك وتعليماتك بالمشروع»*
  - `39.10s–42.28s` (`f1173–f1268`): *«عشان ترجع تستخدمها بدل ما تعيد إرسالها كل مرة»*
- **Visual & Motion Design (Official Anthropic UI Visuals + Motion Graphics):**
  - SectionHeader `03 · Claude Projects`.
  - `f999–f1055`: Compact orange warning strip showing repetitive uploads across chats (`Chat 1: PDF ↑` · `Chat 2: PDF ↑` · `Chat 3: PDF ↑`).
  - `f1055–f1173`: Official Anthropic visual `claude-projects.png` (`Project knowledge — Add files`) framed cleanly inside a `#10172B` browser-chrome card, smoothly transitioning at `f1115` to `claude-projects-instructions.png` (`+ Set custom instructions`) with a small `Add to project` inset (`claude-projects-add-menu.png`).
  - `f1173–f1268`: Cyan summary ribbon below the frame: `ملفاتك + تعليماتك محفوظة بالمشروع ← إعادة استخدام بدون إعادة رفع`.
- **Assets Used:**
  - `scene-05-claude-projects/claude-projects.png`
  - `scene-05-claude-projects/claude-projects-instructions.png`
  - `scene-05-claude-projects/claude-projects-add-menu.png`

---

### Scene 6 — Habit 04: Effort Level (`Low / Medium / High`)
- **Timing:** `42.28s → 49.82s` | **Frames:** `1268 → 1495` (`227f` / `7.57s`)
- **Voiceover Segments:**
  - `42.28s–43.20s` (`f1268–f1296`): *«أربعة»*
  - `43.20s–45.42s` (`f1296–f1363`): *«مش كل مهمة بدها أعلى مستوى تفكير»*
  - `45.42s–47.14s` (`f1363–f1414`): *«للمهام البسيطة»*
  - `47.14s–49.82s` (`f1414–f1495`): *«استخدم مستوى effort أقل إذا كان متاح»*
- **Visual & Motion Design (Official Anthropic Benchmark Chart + Illustrative Selector):**
  - SectionHeader `04 · مستوى التفكير (Effort)`.
  - Top card: Verified official Anthropic 4K chart `effort-tokens-chart-anthropic.png` inside a crisp `#10172B` card with a subtle cyan/orange highlight callout showing `Total tokens` jumping from `low` to `high`/`max`.
  - Bottom card (explicitly labeled `عرض توضيحي لاختيار الجهد — Illustrative Control`): Animated selector shifting from `High / Max` (for complex tasks) down to `Low / Medium` (for simple tasks) at `f1414`, synchronized with `click.wav`.
- **Assets Used:** `scene-06-claude-effort/effort-tokens-chart-anthropic.png` (official Anthropic data).

---

### Scene 7 — Habit 05: Tools & Connectors Context
- **Timing:** `49.82s → 59.24s` | **Frames:** `1495 → 1777` (`282f` / `9.40s`, including `9f` clean breath before Scene 8)
- **Voiceover Segments:**
  - `49.82s–50.90s` (`f1495–f1527`): *«وخمسة»*
  - `50.90s–53.76s` (`f1527–f1613`): *«انتبه للسياق اللي بتضيفه الأدوات والـ Connectors»*
  - `53.76s–55.60s` (`f1613–f1668`): *«استخدم اللي بتحتاجه»*
  - `55.60s–58.92s` (`f1668–f1768`): *«وتجنب تحميل المحادثة معلومات وأدوات مش ضرورية»*
- **Visual & Motion Design (Official Support UI + Selective Toggle Motion Graphics):**
  - SectionHeader `05 · الأدوات و Connectors`.
  - Top/Left framed card: Official Claude UI screenshot `connectors-interface.png` showing the `+` menu (`Connectors`, `Skills`, `Plugins`).
  - Bottom Motion Graphics panel (`f1613–f1768`): Illustrative tool-toggles showing 2 needed connectors `ON` in `#29DDE0` while unnecessary tools/context blocks are toggled `OFF` (`✓ فقط ما تحتاجه`), visually shrinking the context payload meter.
- **Assets Used:** `scene-07-claude-connectors/connectors-interface.png` (and optionally `connectors-plugins-directory.png` if a brief directory flash fits cleanly without crowding).

---

### Scene 8 — Surprising Fact: Shared Usage Pool Across Surfaces
- **Timing:** `59.24s → 68.26s` | **Frames:** `1777 → 2048` (`271f` / `9.03s`)
- **Voiceover Segments:**
  - `59.24s–61.10s` (`f1777–f1833`): *«والمعلومة اللي ممكن تفاجئك»*
  - `61.10s–64.34s` (`f1833–f1930`): *«استخدام Claude على الموقع وClaude Code وDesktop»*
  - `64.34s–68.26s` (`f1930–f2048`): *«بشارك نفس حدود الاستخدام، مش لكل واحد limit منفصل»*
- **Visual & Motion Design (Native 9:16 Stock Backdrop + 3 Official Surface Cards → 1 Pool):**
  - Background layer (subtle ambient video at `opacity: 0.22` + `#0B1020` gradient scrim): `shared-usage-visual.mp4` (`1080×1920` native vertical).
  - Top/Mid: 3 official surface cards revealing sequentially on each spoken surface (`f1840–f1920`):
    1. **Web (`claude.ai`)** — `claude-code-web.webp`
    2. **Claude Code** — `claude-code-terminal.webp`
    3. **Desktop** — `claude-desktop-quick-entry.png`
  - `f1930–f2048`: Animated SVG dataflow lines (`dataflow.wav`) converge from all 3 cards into **1 shared usage pool bar** (`نفس حدود الاستخدام — Shared Usage Pool`), crossing out `✕ 3 Limits منفصلة`.
- **Assets Used:**
  - `scene-08-shared-usage/shared-usage-visual.mp4`
  - `scene-08-shared-usage/claude-code-web.webp`
  - `scene-08-shared-usage/claude-code-terminal.webp`
  - `scene-08-shared-usage/claude-desktop-quick-entry.png`

---

### Scene 9 — Outro, Share CTA & Seamless Loop
- **Timing:** `68.26s → 72.93s` | **Frames:** `2048 → 2188` (`140f` / `4.67s`)
- **Voiceover Segments:**
  - `68.26s–69.62s` (`f2048–f2089`): *«جرّب هالنصائح»*
  - `69.62s–72.68s` (`f2089–f2180`): *«وابعت الفيديو لصاحبك اللي ليمته دايماً بخلص»*
- **Visual & Motion Design (100% Motion Graphics — `R3.7` Scene7Ending Pattern):**
  - `f2048–f2155`: Clean `#FFAD24` pill CTA (`ابعت الفيديو لصاحبك`) + compact 5-habit summary bar (`New Chat · رسالة واضحة · Projects · Effort أقل · Connectors أقل`).
  - `f2155–f2188`: Sequential non-overlapping handoff easing smoothly into Frame `0`'s resting Hook card for a seamless loop.
- **Assets Used:** None (pure Motion Graphics).

---

## 4. Verification Checklist Before Coding Remotion
- [x] Total duration locked to exact audio (`72.907750s` → `2188f` @ `30fps`), audio untouched.
- [x] `New Chat` corrected: starts fresh context & separates tasks, does **not** reset usage meter.
- [x] Visual reference specs extracted directly from `R3.7-MCP-Skills-Plugins-Final.mp4` & `projects/R3.7-MCP-Skills-Plugins/src/`.
- [x] Only verified downloaded assets from `assets/downloaded/` are referenced; sources & licenses documented in `ASSET-SOURCES.md`.
- [x] Illustrative Motion Graphics explicitly separated from authentic Anthropic screenshots.
- [ ] **Awaiting user approval** to begin Remotion implementation and render.
