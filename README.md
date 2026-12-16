# HSK Bangla

**Learn Chinese, one word at a time — in English and Bangla.**

An offline-first HarmonyOS vocabulary app for HSK 1 and HSK 2 learners. 497 hand-curated words, trilingual meanings, ready-made flashcards, quizzes, and a saved words collection that survives app restarts — all without a single network request.

[![Platform](https://img.shields.io/badge/platform-HarmonyOS%20NEXT-173F35?style=flat-square)](#tech-stack)
[![Language](https://img.shields.io/badge/language-ArkTS-D9ED92?style=flat-square&labelColor=173F35&color=2F765F)](#tech-stack)
[![SDK](https://img.shields.io/badge/API-12%20%285.0.0%29-2F765F?style=flat-square)](#requirements)
[![Words](https://img.shields.io/badge/vocabulary-497%20words-6D7772?style=flat-square)](#the-vocabulary)
[![Offline](https://img.shields.io/badge/network-none%20required-success?style=flat-square)](#offline-first-by-design)

---

## Table of contents

- [Why this app](#why-this-app)
- [Feature tour](#feature-tour)
- [Screens and navigation](#screens-and-navigation)
- [Architecture](#architecture)
- [The vocabulary](#the-vocabulary)
- [Data model](#data-model)
- [Project structure](#project-structure)
- [Design system](#design-system)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [How a page loads data](#how-a-page-loads-data)
- [Persisted state](#persisted-state)
- [Extending the app](#extending-the-app)
- [Manual QA checklist](#manual-qa-checklist)
- [Roadmap](#roadmap)

---

## Why this app

Most HSK apps assume English is your first language. Millions of learners read Bangla. **HSK Bangla** pairs every Chinese word with a Bangla meaning *and* the English gloss, so you can learn the concept in the language you think in and cross-check it against the standard HSK translation.

The whole vocabulary lives inside the app bundle. No accounts, no ads, no loading spinners that never finish — the full 497-word dataset is parsed from local JSON on first launch and cached in memory for the rest of the session.

---

## Feature tour

| Area | What it does |
| --- | --- |
| **Home dashboard** | Total word count, a deterministic *Word of the Day*, HSK level switcher, per-level learning progress bar, practice shortcuts, recently opened words, and a category grid. |
| **Word of the Day** | Picks `dayNumber % wordCount` — stable for the whole day, changes at midnight, no storage needed. |
| **Words browser** | All 497 words across both levels. Search across Chinese, pinyin, English **and** Bangla. Filter to saved words only, and sort by default order, pinyin A–Z, or English A–Z. |
| **Word detail** | Large character display, pinyin, category, Bangla + English meanings, Save / Mark learned actions, "Practice this level" shortcut, and up to four related words from the same category. |
| **Flashcards** | A full deck for the selected level with tap-to-reveal, next/previous, a progress bar, and shuffle. Save or mark learned without leaving the card. |
| **Quiz** | Ten generated questions, four options each, instant correct/incorrect feedback, running score, and a result screen with a percentage and a retry action. |
| **Saved words** | Favourites are stored as `LEVEL-id` keys in preferences and appear as a dedicated tab plus a "Saved only" toggle inside the browser. |
| **Recent words** | The last 8 opened words, de-duplicated and surfaced on the home page as a horizontal rail. |
| **Offline** | Every screen works in airplane mode. The only I/O is reading two JSON files from `rawfile` and reading/writing a preferences store. |

---

## Screens and navigation

Five registered pages, one `@Entry` each. Tabs never stack — switching tabs replaces the current route, so the back stack stays shallow. Opening a word (or a practice screen from a home shortcut) pushes on top.

```mermaid
flowchart LR
    subgraph Tabs["Bottom tab bar (router.replaceUrl)"]
        H[Home<br/>SwiperIndex]
        W[Words<br/>WordListPage]
        S[Saved<br/>WordListPage · favoritesOnly]
        C[Cards<br/>FlashcardPage]
        Q[Quiz<br/>QuizPage]
    end

    H -->|push · All words / category| W
    H -->|push · shortcut| C
    H -->|push · shortcut| Q
    W -->|push| D[Word Detail<br/>WordDetailPage]
    S -->|push| D
    H -->|push · Word of the Day| D
    D -->|related word · push| D

    W -.->|replace| Tabs
    C -.->|replace| Tabs
    Q -.->|replace| Tabs
```

Root pages hide the back arrow (an explicit `tabRoot` param), pushed pages show it. Tapping the active tab is a no-op.

---

## Architecture

Classic three-layer split, wired with a singleton per store so every page shares one in-memory dataset and one preferences cache.

```mermaid
flowchart TB
    subgraph UI["View layer · entry/src/main/ets"]
        P1[pages/SwiperIndex]
        P2[pages/WordListPage]
        P3[pages/WordDetailPage]
        P4[pages/FlashcardPage]
        P5[pages/QuizPage]
        V1[view/common · BottomNav · PageHeader · StateView · WordRow · LevelTabs]
        V2[view/tabcontent · CategoryGrid · LearningProgress · PracticeShortcuts · RecentWords · ComingSoon]
    end

    subgraph VM["ViewModel layer"]
        R[WordRepository<br/>singleton · JSON → HskWord]
        L[LearningStore<br/>singleton · preferences]
        G[QuizGenerator<br/>pure functions]
        M[HskWord / RawHskWord / QuizQuestion / CategorySummary]
    end

    subgraph DATA["Data layer"]
        F1[(rawfile/hsk1.json<br/>300 words)]
        F2[(rawfile/hsk2.json<br/>197 words)]
        PF[(preferences<br/>hsk_bangla_learning)]
    end

    P1 --> R
    P1 --> L
    P1 --> V2
    P2 --> R
    P2 --> L
    P2 --> V1
    P3 --> R
    P3 --> L
    P3 --> V1
    P4 --> R
    P4 --> L
    P5 --> R
    P5 --> G
    R --> F1
    R --> F2
    L --> PF
    R --> M
    G --> M
```

Principles applied throughout:

- **Single source of truth.** `WordRepository.getInstance()` reads both files once, merges them, and serves every filter, search, category and related-word query from memory.
- **No framework coupling in the model.** `QuizGenerator` takes a word list and returns questions with no side effects, so it can be unit tested by feeding a fixed list.
- **Thin pages.** Screens own navigation and layout only; data shaping happens in the repository.
- **Components over inheritance.** `WordRow`, `LevelTabs`, `PageHeader`, `StateView` and the `tabcontent/*` widgets are reusable structs with `@Prop`/`@Link` inputs and callback outputs (`onSelect`) rather than embedded page logic.

---

## The vocabulary

| Level | Words | Categories | Status |
| --- | ---: | ---: | --- |
| HSK 1 | 300 | 18 | Shipped |
| HSK 2 | 197 | 18 | Shipped |
| **Total** | **497** | — | — |

Categories are derived from the data at runtime, not hard-coded. The current set includes groups such as *Family, People & Relationships*, *Numbers & Measure Words*, *Grammatical Particles & Suffixes*, *Food, Drink & Cooking*, *Time, Days & Calendar*, *Adjectives*, *Action Verbs*, *Question Words*, and *Nature, Weather & Animals*.

HSK 3–6 appear on the home page as disabled "Coming soon" tiles.

---

## Data model

```ts
export interface RawHskWord {
  id: number;
  word: string;
  pinyin: string;
  english: string;
  bangla: string;
  category: string;
}

export interface HskWord {
  id: number;
  word: string;
  pinyin: string;
  english: string;
  bangla: string;
  category: string;
  level: string;  // 'HSK1' | 'HSK2' — assigned on load from the file
  key: string;    // `${level}-${id}` — stable identity across storage
}

export interface CategorySummary {
  name: string;
  count: number;
}

export interface QuizQuestion {
  word: HskWord;
  options: string[];      // 4 English glosses, pre-shuffled
  correctIndex: number;
}
```

Raw JSON entry (`entry/src/main/resources/rawfile/hsk1.json`):

```json
{
  "id": 1,
  "word": "爱",
  "pinyin": "ài",
  "english": "to love; to like",
  "bangla": "ভালোবাসা; পছন্দ করা",
  "category": "Mental Verbs & Modal Verbs"
}
```

`level` and `key` are never stored in the JSON — they are stamped during `readLevel()`, which keeps the data files portable and the identity scheme consistent with favourites, learned flags and recent history.

---

## Project structure

```text
HSKBangla/
├── AppScope/
│   ├── app.json5                     # bundleName, version, app icon
│   └── resources/base/element/string.json
├── entry/
│   ├── build-profile.json5           # stageMode, default + ohosTest targets
│   └── src/main/
│       ├── module.json5              # EntryAbility + backup extension, phone/tablet/2in1
│       ├── ets/
│       │   ├── entryability/EntryAbility.ets        # loads pages/SwiperIndex
│       │   ├── entrybackupability/EntryBackupAbility.ets
│       │   ├── common/constants/
│       │   │   ├── AppRoutes.ets     # route names + param interfaces
│       │   │   └── AppTheme.ets      # colour, radius, spacing tokens
│       │   ├── pages/
│       │   │   ├── SwiperIndex.ets   # Home tab
│       │   │   ├── WordListPage.ets  # Words + Saved tabs, category lists
│       │   │   ├── WordDetailPage.ets
│       │   │   ├── FlashcardPage.ets # Cards tab
│       │   │   └── QuizPage.ets      # Quiz tab
│       │   ├── view/
│       │   │   ├── common/           # BottomNav, PageHeader, StateView, WordRow, LevelTabs
│       │   │   └── tabcontent/       # CategoryGrid, LearningProgress, PracticeShortcuts,
│       │   │                         # RecentWords, ComingSoon
│       │   └── viewmodel/
│       │       ├── HskWord.ets       # interfaces
│       │       ├── WordRepository.ets
│       │       ├── LearningStore.ets
│       │       └── QuizGenerator.ets
│       └── resources/
│           ├── base/media/           # app icons + ic_nav_*.svg tab icons
│           └── rawfile/              # hsk1.json (300), hsk2.json (197)
├── build-profile.json5               # compatibleSdkVersion 5.0.0(12)
├── hvigor/hvigor-config.json5
└── oh-package.json5                  # no runtime dependencies
```

---

## Design system

Every visual constant lives in `AppTheme` so the palette can be retuned in one file.

| Token | Value | Used for |
| --- | --- | --- |
| `BACKGROUND` | `#F6F7F4` | Page canvas |
| `SURFACE` | `#FFFFFF` | Cards, search fields, tab bar |
| `PRIMARY` | `#173F35` | Hero cards, primary buttons, active icons |
| `PRIMARY_LIGHT` | `#E4EFEA` | Quiet chips, saved-state buttons |
| `ACCENT` | `#D9ED92` | Word-of-the-day badge, active tab capsule, quiz CTA |
| `TEXT` | `#17211D` | Headlines and body |
| `SECONDARY_TEXT` | `#6D7772` | Captions, inactive tabs |
| `BORDER` | `#E4E8E3` | Card outlines, tab bar divider |
| `MUTED` | `#EEF0EC` | Progress tracks, disabled level tiles |
| `SUCCESS` | `#2F765F` | Pinyin, positive feedback, progress fill |
| `ERROR` / `ERROR_LIGHT` | `#B54B4B` / `#F9EAEA` | Wrong quiz answers |
| Radii | 12 / 20 / 26 | Chips → cards → hero panels |
| `PAGE_PADDING` | 20 | Horizontal page gutter |

Layout conventions: 20 vp page gutters, 16–20 vp card padding, 12–26 vp radii, soft `#1A173F35` shadows only on hero surfaces. Icons are monochrome SVGs tinted at runtime with `Image().fillColor()`.

---

## Tech stack

| Concern | Choice |
| --- | --- |
| Platform | HarmonyOS NEXT, Stage model |
| UI language | ArkTS / ArkUI declarative components (`@Entry`, `@Component`, `@State`, `@Prop`, `@Link`, `@Builder`) |
| Compile SDK | `compatibleSdkVersion: 5.0.0(12)`, `runtimeOS: HarmonyOS` |
| Build | hvigor (model 5.0.1), `default@CompileArkTS` |
| Navigation | `@ohos.router` (`pushUrl` for depth, `replaceUrl` for tabs) |
| Storage | `@kit.ArkData` `preferences` (synchronous get, async flush) |
| Data loading | `resourceManager.getRawFileContent` + `util.TextDecoder` |
| Diagnostics | `@kit.PerformanceAnalysisKit` `hilog` |
| Third-party libs | None |

---

## Getting started

### Requirements

- **DevEco Studio 5.0.0** or newer, with the HarmonyOS NEXT SDK for API 12.
- A HarmonyOS NEXT device or emulator (phone, tablet or 2-in-1).

### Run it

```bash
# 1. Open the folder in DevEco Studio
#    File > Open > HSKBangla

# 2. Let DevEco sync hvigor and download the SDK components

# 3. Configure signing
#    File > Project Structure > Signing Configs > Automatically generate signature

# 4. Run
#    Run > Run 'entry'   (Shift + F10)
```

Command-line builds work once the SDK and signing profile are configured (DevEco Studio generates the `hvigorw` wrapper on first project sync):

```bash
./hvigorw clean --no-daemon
./hvigorw assembleHap --mode module -p product=default --no-daemon
```

The HAP is written to `entry/build/default/outputs/default/`.

> `build-profile.json5` ships with an empty `signingConfigs` array — add your own signing profile before installing on a physical device.

---

## How a page loads data

Every screen follows the same three-step bootstrap:

```ts
aboutToAppear(): void {
  const params = router.getParams() as WordListParams;   // 1. read route params
  this.level = params.level ?? '';                       //    '' ⇒ all levels
  this.loadData();                                       // 2. hydrate
}

private async loadData(): Promise<void> {
  this.isLoading = true;
  try {
    const context = getContext(this) as common.UIAbilityContext;
    await this.repository.load(context);   // 3. parse rawfile once, cache in memory
    this.learningStore.initialize(context);
    this.applyFilters();
  } catch (error) {
    this.loadError = 'Please go back and try again.';
  } finally {
    this.isLoading = false;
  }
}
```

`LearningStore` is read synchronously after `initialize()`, so favourites, learned flags and the recent rail are available on the first frame. Writes (`toggleFavorite`, `toggleLearned`, `addRecent`) update memory first and then `flush()` to preferences, so the UI never waits on disk.

Search normalisation strips diacritics (`NFD` + combining-mark removal) so `ai`, `ài` and `AI` all match `爱`.

---

## Persisted state

One preferences store, three JSON-encoded string arrays:

| Key | Shape | Behaviour |
| --- | --- | --- |
| `favorite_words` | `string[]` of `LEVEL-id` | Toggled from word detail and flashcards |
| `learned_words` | `string[]` of `LEVEL-id` | Drives the per-level progress percentage |
| `recent_words` | `string[]` of `LEVEL-id` | Newest first, de-duplicated, capped at **8** |

Store name: `hsk_bangla_learning`. Backups are enabled through `EntryBackupAbility` + `backup_config.json`.

---

## Extending the app

**Add a word** — append an object to `rawfile/hsk1.json` or `hsk2.json` with a unique `id`, then reinstall. Nothing else needs editing: categories, counts, search index and practice decks all rebuild from the file.

**Add an HSK level** — drop `hsk3.json` into `rawfile/`, add it to `WordRepository.loadWords()`:

```ts
const hsk3 = await this.readLevel(context, 'hsk3.json', 'HSK3');
this.words = hsk1.concat(hsk2).concat(hsk3);
```

Then add `'HSK3'` to `LevelTabs.levels` and remove it from `ComingSoon.levels`.

**Add a tab** — append an entry to `BottomNav.tabs` with an id, label, SVG icon, route and params, then render `BottomNav({ active: '<id>' })` on the page.

**Retheme** — edit `common/constants/AppTheme.ets`. No screen hard-codes a colour.

---

## Manual QA checklist

- [ ] Cold start shows the loading state, then 497 words and today's word-of-the-day.
- [ ] Switching HSK1 ⇄ HSK2 updates progress, categories and practice shortcuts.
- [ ] Words tab lists both levels and search matches Chinese, pinyin, English and Bangla.
- [ ] Save a word → it appears under Saved, in the "Saved only" filter, and survives an app restart.
- [ ] Mark learned → percentage on home updates on return.
- [ ] Flashcard shuffle, reveal, previous/next and "Start again" all behave.
- [ ] Quiz: 10 questions, four options, score correct, results percentage matches.
- [ ] Related words on word detail open the correct word.
- [ ] Back arrow appears only on pushed pages; tab taps never stack routes.
- [ ] Content is never hidden behind the bottom tab bar on any tab.

---

## Roadmap

- [ ] HSK 3–6 datasets (tiles are already in place).
- [ ] Spaced-repetition scheduling for learned words.
- [ ] Audio pronunciation per character.
- [ ] Persist the last selected HSK level instead of defaulting to HSK1.
- [ ] Unit tests for `QuizGenerator` and `WordRepository` filters (`ohosTest` target is configured but empty).
- [ ] Tablet/2-in-1 split view using the declared device types.

---

## Notes

- Bundle: `com.example.hskbangla` · version `1.0.0` · label **HSK Bangla**.
- UI copy is English; the learning content is Chinese, English and Bangla.
- Vocabulary is stored inline for offline use; no attribution file is bundled, so confirm the dataset's licence before redistributing.
