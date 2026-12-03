# Reading Room UX/UI Polish & Side Sheets Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Polish the `feat/ui-redesign-window-shelf` frontend into the approved "Phòng Đọc Bàn Gỗ & Sổ Biên Tập" (Approach A) layout with richer reading-room visual depth and unify all four forms (`AuthModal`, `FeedbackModal`, `RequestBookModal`, `DonationModal`) into accessible editorial Side Sheets / Bottom Sheets free of generic AI template styling.

**Architecture:** Extract small pure helpers (`src/utils/bookshelfMeta.js`, `src/utils/sheetAccessibility.js`) for category counts, live book-spine preview formatting, and reference-counted scroll-lock handling so behavior is unit-testable with `node --test`. Layer reading-room visual depth tokens and sheet keyframes in `src/index.css`, restructure `Header`/`CategoryTabs`/`MainWorkspace`/`BookDetailCard`/`Footer` to restore clean top utility controls and clear action hierarchy, then introduce a shared `SideSheet` container used by all four redesigned forms.

**Tech Stack:** React 19, Vite 8, Tailwind CSS 3.4, `lucide-react`, `oxlint`, Node 24 built-in `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-03-ui-polish-depth-and-sheets-design.md`

## Global Constraints

- Work on branch `feat/ui-redesign-window-shelf` while preserving untracked workspace artifacts (`backend/`, `docs/HUONG_DI_VA_QUYET_DINH.md`, `graphify-out/`, `images/`, `.superpowers/`).
- No new npm dependencies — use only React, Tailwind CSS, and `lucide-react` already in `package.json`.
- Preserve all existing data hooks (`useBookshelf`, `useAudiobook`, `useAmbientAudio`), `localStorage` keys (`retro_bookshelf_*`), `BookCoverArt` Variant A cover, `BookReaderModal`, and keyboard shortcuts (`ArrowLeft`, `ArrowRight`, `Enter`).
- Strict reading-room color system across all surfaces and forms: Light (`#fcf1e0`/`#f5e8d1` wall, `#faf6ee` surface, `#f3ecdf` input, `#b94a24` accent) and Dark (`#101a2c`/`#122135` wall, `#132034` surface, `#0e192b` input, `#d9ef68` accent with `#0b1526` foreground).
- Remove all off-palette AI-template styling (`#1b3574`, `blue-*`, `emerald-*`, `rose-100`, `animate-pulse` heart, `Sparkles` icon) from all 4 modals.
- Respect `prefers-reduced-motion: reduce`; every sheet must expose `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `Esc` dismissal, backdrop click dismissal, and safe body-scroll locking.
- Mobile 320px–390px viewports must keep clearly labeled access to Tài khoản, Góp ý, and Ủng hộ, and keep `AmbientMusicControl` playback + volume controls on one row.

## Review Focus

- **Stuck body scroll lock across sheet transitions:** opening/closing a `SideSheet`, unmounting it while open, or toggling between sheets must never leave `document.body.style.overflow = 'hidden'` behind (pinned in Task 4 `tests/sheetAccessibility.test.mjs`).
- **Bookshelf keyboard shortcuts firing while a sheet is open:** pressing `ArrowLeft`, `ArrowRight`, or `Enter` inside any `SideSheet` input or button must never change the selected book or open `BookReaderModal` (pinned in Task 2 & Task 5 verification).
- **Empty, whitespace, or long Vietnamese inputs in `RequestBookModal`:** blank title/author, invalid year, or long diacritic titles must render a graceful fallback in the live mini book-spine preview and never submit malformed data (pinned in Task 1 `tests/bookshelfMeta.test.mjs` & Task 5).
- **Category counts staying accurate with custom books:** `countBooksByCategory` must count `all` as total books, reflect newly added `sach-cua-ban` items without double-counting, and return `0` when `userBooks` is empty (pinned in Task 1 `tests/bookshelfMeta.test.mjs` & Task 2).
- **Narrow mobile viewport (320px & 390px) overflow and virtual-keyboard scrolling:** header top bar must not wrap awkwardly, `AmbientMusicControl` stays single-row, and `SideSheet` bottom sheet caps at `max-h-[90dvh]` with an internally scrollable body so submit buttons remain reachable (pinned in Task 2, Task 4, and Task 5 browser verification).

---

## File Structure

- Create: `src/utils/bookshelfMeta.js` — Pure helpers `countBooksByCategory(books, categories)` and `buildBookSpinePreview({ title, author, palette })`.
- Create: `src/utils/sheetAccessibility.js` — Reference-counted body scroll lock (`createScrollLockManager`) and `shouldCloseOnEscape(event, isOpen)` helper.
- Create: `src/components/common/SideSheet.jsx` — Shared responsive Side Sheet (desktop right drawer) / Bottom Sheet (mobile) dialog shell.
- Create: `tests/bookshelfMeta.test.mjs` — `node --test` unit tests for category counts and book-spine preview logic.
- Create: `tests/sheetAccessibility.test.mjs` — `node --test` unit tests for scroll-lock lifecycle and Escape key behavior.
- Modify: `src/index.css` — Paper grain texture on `.reading-room-wall`, `.folio-card`, `.sheet-panel`, `.sheet-input`, `.sheet-label`, `.sheet-tab`, and slide animations with reduced-motion guards.
- Modify: `src/components/bookshelf/ArchedWindowBackdrop.jsx` — Deeper recessed window shadows and refined sunbeam/moonbeam falloff.
- Modify: `src/components/bookshelf/Bookshelf.jsx` — Wooden shelf ledge depth, two architectural corbel brackets, and soft contact shadow under books.
- Modify: `src/App.jsx` — Pass `allBooks` counts to `CategoryTabs`, remove `desktopControls` from `MainWorkspace`, pass `onOpenFeedback`/`onOpenDonate` to `Footer` for mobile utility access.
- Modify: `src/components/header/Header.jsx` — Desktop single-row editorial header (brand + search + Góp ý + Ủng hộ + theme + auth); clean 1-row mobile top bar (brand + theme + single `Tài khoản`) + search below.
- Modify: `src/components/header/CategoryTabs.jsx` — Show per-category book counts on desktop and mobile; add compact `Góp ý` chip alongside `Sách của bạn` on mobile.
- Modify: `src/components/header/AuthButtons.jsx` — Support compact mobile `Tài khoản` trigger alongside desktop `Đăng nhập` / `Đăng ký`.
- Modify: `src/components/header/PageControls.jsx` — Harmonize `BookSearch`, `FeedbackButton`, and `ThemeToggle` sizing/borders for the new desktop top bar.
- Modify: `src/components/MainWorkspace.jsx` — Remove `desktopControls` clutter so `AmbientMusicControl` sits cleanly centered under the reading-room rail.
- Modify: `src/components/footer/Footer.jsx` — Add clear mobile-accessible `Ủng hộ` and `Góp ý` buttons alongside the attribution line.
- Modify: `src/components/book-details/BookDetailCard.jsx` — Editorial folio card hierarchy with primary `Đọc thử & chi tiết sách` button separated from the embedded `AudiobookPlayer`.
- Modify: `src/components/modals/AuthModal.jsx` — Redesign on `SideSheet` with editorial underline tabs, unified tokens, and Guest-First note.
- Modify: `src/components/modals/FeedbackModal.jsx` — Redesign on `SideSheet` with warm category pills, responsive 1→2 col fields, and live character counter.
- Modify: `src/components/modals/RequestBookModal.jsx` — Redesign on `SideSheet` with live mini book-spine preview and refined color swatches.
- Modify: `src/components/modals/DonationModal.jsx` — Redesign on `SideSheet` as an editorial tea-invitation card with hairline QR frame and clear copy feedback.

---

### Task 1: Branch Prep, Pure UI Helpers & Reading-Room Visual Depth

**Files:**
- Create: `src/utils/bookshelfMeta.js`
- Create: `tests/bookshelfMeta.test.mjs`
- Modify: `src/index.css:32-216`
- Modify: `src/components/bookshelf/ArchedWindowBackdrop.jsx:34-158`
- Modify: `src/components/bookshelf/Bookshelf.jsx:186-195`

**Interfaces:**
- Consumes: `CATEGORIES` shape `{ id: string, label: string }`, book shape `{ id, title, author, category }`, palette shape `{ name, spine, text, cover }`.
- Produces:
  - `countBooksByCategory(books, categories) -> Record<string, number>` in `src/utils/bookshelfMeta.js`
  - `buildBookSpinePreview({ title, author, palette }) -> { displayTitle: string, displayAuthor: string, spineColor: string, textColor: string, coverBg: string, paletteName: string }` in `src/utils/bookshelfMeta.js`
  - CSS utility classes `.folio-card`, `.sheet-panel`, `.sheet-input`, `.sheet-label`, `.animate-sheet-in` in `src/index.css`.

- [ ] **Step 1: Verify and switch safely to branch `feat/ui-redesign-window-shelf`**

Run: `git status --short && git checkout feat/ui-redesign-window-shelf`
Expected: Switched cleanly to `feat/ui-redesign-window-shelf` with all untracked files (`backend/`, `docs/`, `graphify-out/`, `images/`, `.superpowers/`) untouched.

- [ ] **Step 2: Write failing unit tests for `countBooksByCategory` and `buildBookSpinePreview`**

Create `tests/bookshelfMeta.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { countBooksByCategory, buildBookSpinePreview } from '../src/utils/bookshelfMeta.js';

const SAMPLE_CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'nguyen-nhat-anh', label: 'Nguyễn Nhật Ánh' },
  { id: 'sach-cua-ban', label: 'Sách của bạn' },
];

test('countBooksByCategory returns total for all, per-category counts, and 0 for empty categories', () => {
  const books = [
    { id: 'b1', category: 'nguyen-nhat-anh' },
    { id: 'b2', category: 'nguyen-nhat-anh' },
  ];
  const counts = countBooksByCategory(books, SAMPLE_CATEGORIES);
  assert.deepEqual(counts, { all: 2, 'nguyen-nhat-anh': 2, 'sach-cua-ban': 0 });
});

test('countBooksByCategory reflects newly added user books without double-counting', () => {
  const books = [
    { id: 'b1', category: 'nguyen-nhat-anh' },
    { id: 'u1', category: 'sach-cua-ban' },
  ];
  const counts = countBooksByCategory(books, SAMPLE_CATEGORIES);
  assert.equal(counts.all, 2);
  assert.equal(counts['sach-cua-ban'], 1);
});

test('buildBookSpinePreview falls back cleanly for blank strings and preserves Vietnamese diacritics', () => {
  const palette = { name: 'Xanh Lá Cây', spine: '#2d6a4f', text: '#f8fafc', cover: '#d4ebd9' };
  const blank = buildBookSpinePreview({ title: '   ', author: '', palette });
  assert.equal(blank.displayTitle, 'Tên cuốn sách của bạn');
  assert.equal(blank.displayAuthor, 'Tác giả');
  assert.equal(blank.spineColor, '#2d6a4f');

  const populated = buildBookSpinePreview({
    title: '  Cho tôi xin một vé đi tuổi thơ  ',
    author: ' Nguyễn Nhật Ánh ',
    palette,
  });
  assert.equal(populated.displayTitle, 'Cho tôi xin một vé đi tuổi thơ');
  assert.equal(populated.displayAuthor, 'Nguyễn Nhật Ánh');
});
```

- [ ] **Step 3: Run tests to verify failure**

Run: `node --test tests/bookshelfMeta.test.mjs`
Expected: FAIL with module not found (`src/utils/bookshelfMeta.js`).

- [ ] **Step 4: Implement `src/utils/bookshelfMeta.js`**

Export `countBooksByCategory(books = [], categories = [])` (iterating categories without mutating inputs, setting `all` to `books.length` and other ids to matching `book.category` count) and `buildBookSpinePreview({ title = '', author = '', palette })` (trimming strings with Vietnamese fallbacks `'Tên cuốn sách của bạn'` / `'Tác giả'` and mapping palette fields safely with defaults).

- [ ] **Step 5: Run tests to verify pass**

Run: `node --test tests/bookshelfMeta.test.mjs`
Expected: PASS (3/3 tests pass).

- [ ] **Step 6: Add reading-room depth tokens and sheet styling primitives to `src/index.css`**

Update `src/index.css`:
- Add a subtle low-contrast paper grain dot overlay on `.reading-room-wall` (and soft star/paper matte feel on `.reading-room-wall-night`) without heavy blur filters.
- Add `.folio-card` (refined top specular hairline `inset 0 1px 0 rgba(255,255,255,0.7)` in Light, subtle `rgba(255,255,255,0.06)` in Dark, warmer elevation shadow).
- Add `.sheet-panel`, `.sheet-input` (`#f3ecdf` Light / `#0e192b` Dark with `#b94a24` / `#d9ef68` focus ring), `.sheet-label`, `.sheet-divider`.
- Add `@keyframes sheet-slide-right` (desktop) and `@keyframes sheet-slide-up` (mobile) with `.animate-sheet-in`, and disable both inside `@media (prefers-reduced-motion: reduce)`.

- [ ] **Step 7: Enhance architectural window depth and wooden shelf ledge with corbels**

- In `src/components/bookshelf/ArchedWindowBackdrop.jsx`: deepen inner window arch bevel shadow (`innerShadow` subtle gradient/stroke inside `windowGlassClip`) and refine soft angled sunbeam/moonbeam opacity so light visually washes toward the bookshelf.
- In `src/components/bookshelf/Bookshelf.jsx`: upgrade the wooden shelf ledge below the book row with a top rim highlight, warm wood depth gradient, a subtle soft contact shadow strip under book bases, and two clean architectural corbel brackets (`aria-hidden="true"`) anchored symmetrically under the ledge on `md:`+.

- [ ] **Step 8: Run lint, build, and tests**

Run: `node --test tests/bookshelfMeta.test.mjs && npm run lint && npm run build`
Expected: All tests PASS, 0 lint errors, clean Vite production build.

- [ ] **Step 9: Commit Task 1**

```bash
git add src/utils/bookshelfMeta.js tests/bookshelfMeta.test.mjs src/index.css src/components/bookshelf/ArchedWindowBackdrop.jsx src/components/bookshelf/Bookshelf.jsx
git commit -m "feat(ui): add reading-room visual depth tokens and bookshelf metadata helpers"
```

---

### Task 2: Editorial Header, Category Counts & Clean Reading-Room Workspace Layout

**Files:**
- Modify: `src/App.jsx:41-204`
- Modify: `src/components/header/Header.jsx:1-55`
- Modify: `src/components/header/CategoryTabs.jsx:1-165`
- Modify: `src/components/header/AuthButtons.jsx:1-28`
- Modify: `src/components/header/PageControls.jsx:1-56`
- Modify: `src/components/MainWorkspace.jsx:8-61`
- Modify: `src/components/footer/Footer.jsx:1-11`

**Interfaces:**
- Consumes: `countBooksByCategory` from `src/utils/bookshelfMeta.js`, `allBooks` from `useBookshelf()`.
- Produces:
  - `Header({ searchQuery, onSearchChange, isDarkMode, onToggleDarkMode, onOpenFeedback, onOpenDonate, onOpenAuth })` — desktop unified top utility bar + single-row mobile header + mobile search.
  - `CategoryTabs({ activeCategory, onSelectCategory, onOpenRequestBook, onOpenFeedback, categoryCounts })` — desktop & mobile category selector with live counts and mobile `Góp ý` chip.
  - `AuthButtons({ onOpenAuth, compactMobile })` — clean mobile `Tài khoản` pill and desktop `Đăng nhập` / `Đăng ký`.
  - `Footer({ onOpenFeedback, onOpenDonate })` — keeps desktop attribution clean and adds clearly labeled mobile `Ủng hộ` / `Góp ý` action links.
  - `MainWorkspace({ books, selectedBook, onSelectBook, onOpenReader, onPrev, onNext, isDarkMode, activeCategory, onOpenRequestBook })` — removes `desktopControls` prop so `AmbientMusicControl` sits cleanly below the wooden shelf.

- [ ] **Step 1: Update `src/components/header/PageControls.jsx` and `src/components/header/AuthButtons.jsx`**

- In `PageControls.jsx`: adjust `BookSearch` desktop height to `h-9` with `#faf6ee`/`#142136` warm background and refined hairline border so it integrates smoothly inside the desktop `Header`; refine `FeedbackButton` and `ThemeToggle` to `h-9` on desktop (`min-h-10` on mobile) with consistent `#d6c9b3`/`white/10` borders.
- In `AuthButtons.jsx`: on `< lg`, render a single compact primary pill `Tài khoản` (`min-h-9 px-3.5 rounded-full bg-[#b94a24] text-white dark:bg-[#d9ef68] dark:text-[#0b1526]`) opening `onOpenAuth('login')`; on `>= lg`, render refined `Đăng nhập` (subtle outline/pill) + `Đăng ký` (primary `#b94a24` / `#d9ef68`).

- [ ] **Step 2: Restructure `src/components/header/Header.jsx` (Approach A)**

- Desktop (`>= lg`): single crisp editorial utility bar — left brand mark + serif title `Nguyễn Nhật Ánh` / `MỘT GÓC NHỎ CHO NGƯỜI YÊU SÁCH`; right-side utility group containing `BookSearch` (`w-56 xl:w-64`), `FeedbackButton`, `DonateButton`, `ThemeToggle`, and `AuthButtons` separated by a subtle hairline divider before `AuthButtons`.
- Mobile (`< lg`): row 1 has brand on the left and `ThemeToggle` + `AuthButtons` (`Tài khoản`) on the right (guaranteed single row at 320px–390px); row 2 directly below has full-width `BookSearch`. Remove the crowded 4-button wrap row.

- [ ] **Step 3: Upgrade `src/components/header/CategoryTabs.jsx` with live counts & mobile `Góp ý`**

- Accept `categoryCounts = {}` and `onOpenFeedback`.
- Desktop (`>= lg`): render editorial underline/pill category tabs displaying `{cat.label}` + muted monospace count (`({categoryCounts[cat.id] ?? 0})`) when count is defined; keep `Sách của bạn` + conditional `Thêm sách` button on the right with subtle hairline bottom rule.
- Mobile (`< lg`): keep dropdown button on the left (showing active category label + count), and on the right show compact pill chips for `Sách của bạn` (+ `+` icon when active) and `Góp ý` (triggering `onOpenFeedback`).

- [ ] **Step 4: Clean up `src/components/MainWorkspace.jsx`, `src/components/footer/Footer.jsx`, and wire in `src/App.jsx`**

- In `MainWorkspace.jsx`: remove `desktopControls` prop and render `AmbientMusicControl` centered cleanly beneath `.reading-room-rail` (giving the bottom audio strip breathing room and visual clarity).
- In `Footer.jsx`: accept `onOpenFeedback` and `onOpenDonate`; keep the existing uppercase attribution line and add clearly labeled `Ủng hộ` and `Góp ý` buttons on mobile (`lg:hidden`) so every entry point remains reachable with explicit text labels.
- In `App.jsx`: destructure `allBooks` from `useBookshelf()`, compute `categoryCounts` via `useMemo(() => countBooksByCategory(allBooks, CATEGORIES), [allBooks])`, pass `categoryCounts` and `onOpenFeedback` to `CategoryTabs`, remove `desktopControls` prop from `MainWorkspace`, and pass `onOpenFeedback` + `onOpenDonate` to `Footer`.

- [ ] **Step 5: Run tests, lint, and build**

Run: `node --test tests/bookshelfMeta.test.mjs && npm run lint && npm run build`
Expected: PASS, 0 lint errors, clean build.

- [ ] **Step 6: Commit Task 2**

```bash
git add src/App.jsx src/components/header/Header.jsx src/components/header/CategoryTabs.jsx src/components/header/AuthButtons.jsx src/components/header/PageControls.jsx src/components/MainWorkspace.jsx src/components/footer/Footer.jsx
git commit -m "feat(layout): restore editorial top header, category counts, and clean reading-room workspace"
```

---

### Task 3: Editorial Folio BookDetailCard & Action Hierarchy

**Files:**
- Modify: `src/components/book-details/BookDetailCard.jsx:1-82`

**Interfaces:**
- Consumes: `.folio-card` from `src/index.css`, existing `BookDetailCard({ book, audiobook, onOpenReader })` props (unchanged signature).
- Produces: Refined `BookDetailCard` with prominent primary `Đọc thử & chi tiết sách` button separated from the embedded `AudiobookPlayer`.

- [ ] **Step 1: Upgrade `src/components/book-details/BookDetailCard.jsx` to Editorial Folio styling**

- Replace `.surface-card` with `.folio-card` (`rounded-3xl`, crisp top hairline highlight and editorial padding).
- Add a clean hairline divider (`border-t border-[#dfd3be]/80 dark:border-white/10`) separating book metadata/synopsis from the action block.
- Elevate `Đọc thử & chi tiết sách` to the primary button (`bg-[#b94a24] hover:bg-[#a23e1c] text-[#fffaf2] dark:bg-[#d9ef68] dark:hover:bg-[#cbe352] dark:text-[#0b1526]`) placed clearly above the embedded `AudiobookPlayer` (or `Mở trình phát` toggle) with a right arrow icon (`ArrowRight` from `lucide-react`) so readers immediately see the primary reading CTA versus secondary audio controls.
- Preserve empty state when `book` is `null` and keep all `audiobook` props & mobile metadata summary intact.

- [ ] **Step 2: Run lint and build**

Run: `npm run lint && npm run build`
Expected: 0 lint errors, clean Vite build.

- [ ] **Step 3: Commit Task 3**

```bash
git add src/components/book-details/BookDetailCard.jsx
git commit -m "feat(ui): upgrade book detail panel to editorial folio card with clear action hierarchy"
```

---

### Task 4: Accessible `SideSheet` Shell Component

**Files:**
- Create: `src/utils/sheetAccessibility.js`
- Create: `tests/sheetAccessibility.test.mjs`
- Create: `src/components/common/SideSheet.jsx`

**Interfaces:**
- Consumes: `.sheet-panel`, `.animate-sheet-in`, `.custom-scroll` from `src/index.css`.
- Produces:
  - `createScrollLockManager()` returning `{ lock(target), unlock(target), getCount() }` and `shouldCloseOnEscape(event, isOpen)` in `src/utils/sheetAccessibility.js`.
  - `SideSheet({ isOpen, onClose, eyebrow, title, description, footer, children, maxWidthClass = 'md:max-w-[440px]' })` in `src/components/common/SideSheet.jsx`.

- [ ] **Step 1: Write failing unit tests for scroll-lock reference counting and Escape handling**

Create `tests/sheetAccessibility.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { createScrollLockManager, shouldCloseOnEscape } from '../src/utils/sheetAccessibility.js';

test('scroll lock restores prior overflow only after last sheet unlocks', () => {
  const manager = createScrollLockManager();
  const fakeBody = { style: { overflow: 'auto' } };

  manager.lock(fakeBody);
  assert.equal(fakeBody.style.overflow, 'hidden');
  assert.equal(manager.getCount(), 1);

  manager.lock(fakeBody);
  assert.equal(manager.getCount(), 2);

  manager.unlock(fakeBody);
  assert.equal(fakeBody.style.overflow, 'hidden');
  assert.equal(manager.getCount(), 1);

  manager.unlock(fakeBody);
  assert.equal(fakeBody.style.overflow, 'auto');
  assert.equal(manager.getCount(), 0);
});

test('unlock below zero is a safe no-op', () => {
  const manager = createScrollLockManager();
  const fakeBody = { style: { overflow: '' } };
  manager.unlock(fakeBody);
  assert.equal(fakeBody.style.overflow, '');
  assert.equal(manager.getCount(), 0);
});

test('shouldCloseOnEscape only triggers when sheet is open and key is Escape', () => {
  assert.equal(shouldCloseOnEscape({ key: 'Escape', defaultPrevented: false }, true), true);
  assert.equal(shouldCloseOnEscape({ key: 'Escape', defaultPrevented: true }, true), false);
  assert.equal(shouldCloseOnEscape({ key: 'Enter', defaultPrevented: false }, true), false);
  assert.equal(shouldCloseOnEscape({ key: 'Escape', defaultPrevented: false }, false), false);
});
```

- [ ] **Step 2: Run tests to verify failure**

Run: `node --test tests/sheetAccessibility.test.mjs`
Expected: FAIL with module not found (`src/utils/sheetAccessibility.js`).

- [ ] **Step 3: Implement `src/utils/sheetAccessibility.js`**

Implement `createScrollLockManager()` tracking lock count and saving the original `target.style.overflow` on transition `0 -> 1`, restoring it on `1 -> 0` (guarding against negative counts or missing `target`), plus a module-level default instance `bodyScrollLock` and `shouldCloseOnEscape(event, isOpen)`.

- [ ] **Step 4: Run tests to verify pass**

Run: `node --test tests/sheetAccessibility.test.mjs`
Expected: PASS (3/3 tests pass).

- [ ] **Step 5: Implement `src/components/common/SideSheet.jsx`**

Create `SideSheet` with:
- Backdrop overlay (`fixed inset-0 z-50 flex items-end justify-center md:items-stretch md:justify-end bg-[#140f0a]/55 dark:bg-[#050a14]/70 backdrop-blur-[2px]`) that closes on outside click.
- Sheet container using `.sheet-panel` + `.animate-sheet-in`:
  - Mobile: `w-full max-h-[90dvh] rounded-t-2xl border-t` with a subtle centered drag-handle bar (`w-10 h-1 rounded-full`) at top.
  - Desktop (`md:`): `h-full max-h-none rounded-none border-t-0 border-l` + `maxWidthClass` (`md:max-w-[440px]`).
- Accessibility: `role="dialog"`, `aria-modal="true"`, `aria-labelledby={titleId}`, `useId()` for `titleId`, Esc listener via `shouldCloseOnEscape`, focus saving & restoration on open/close, and `bodyScrollLock.lock(document.body)` / `unlock` in `useEffect` cleanup.
- Editorial header: uppercase eyebrow (`text-[10px] font-bold uppercase tracking-[0.18em] text-[#b94a24] dark:text-[#d9ef68]`), serif `h2` title, optional muted description, and circular close button (`aria-label="Đóng bảng"`).
- Internally scrollable body (`flex-1 overflow-y-auto custom-scroll px-6 py-5`) and optional pinned `footer` region separated by a hairline border.

- [ ] **Step 6: Run tests, lint, and build**

Run: `node --test tests/sheetAccessibility.test.mjs && npm run lint && npm run build`
Expected: All tests PASS, 0 lint errors, clean build.

- [ ] **Step 7: Commit Task 4**

```bash
git add src/utils/sheetAccessibility.js tests/sheetAccessibility.test.mjs src/components/common/SideSheet.jsx
git commit -m "feat(ui): add accessible responsive SideSheet shell for reading-room forms"
```

---

### Task 5: Redesign All 4 Forms on `SideSheet` + Final Visual & Build Verification

**Files:**
- Modify: `src/components/modals/AuthModal.jsx:1-404`
- Modify: `src/components/modals/FeedbackModal.jsx:1-148`
- Modify: `src/components/modals/RequestBookModal.jsx:1-180`
- Modify: `src/components/modals/DonationModal.jsx:1-74`

**Interfaces:**
- Consumes: `SideSheet` from `src/components/common/SideSheet.jsx`, `buildBookSpinePreview` from `src/utils/bookshelfMeta.js`, `.sheet-input`/`.sheet-label`/`.sheet-divider` from `src/index.css`.
- Produces: Unchanged external props for all 4 modals (`AuthModal`, `FeedbackModal`, `RequestBookModal`, `DonationModal`) so `App.jsx` callbacks and `localStorage` persistence work identically.

- [ ] **Step 1: Redesign `src/components/modals/AuthModal.jsx` on `SideSheet`**

- Wrap in `SideSheet` (`eyebrow="Tài khoản phòng đọc"`, dynamic serif `title`: `'Chào mừng trở lại'` / `'Tạo tài khoản mới'` / `'Đặt lại mật khẩu'`).
- Replace blue `#1b3574`/`blue-600` colors and heavy segmented box with crisp editorial underline tabs (`Đăng nhập` / `Đăng ký`) accented in `#b94a24` / `#d9ef68`.
- Style all inputs with `.sheet-input`, labels with `.sheet-label`, primary submit button in `#b94a24` / `#d9ef68` (`dark:text-[#0b1526]`), and OTP confirmation banner in warm reading-room tint instead of `bg-blue-50`.
- Move the Guest-First note into `SideSheet` `footer` styled with a calm terracotta/lime left hairline border (removing the off-palette emerald `CloudCog` icon).
- Remove duplicated `Escape` listener (now handled centrally by `SideSheet`).

- [ ] **Step 2: Redesign `src/components/modals/FeedbackModal.jsx` on `SideSheet`**

- Wrap in `SideSheet` (`eyebrow="Góp ý & phản hồi"`, `title="Gửi lời nhắn cho phòng đọc"`).
- Replace all `emerald-*` classes with warm reading-room topic pills (`#b94a24` / `#d9ef68` active state, `.surface-pill` inactive state).
- Use responsive `grid-cols-1 sm:grid-cols-2 gap-3.5` for Name + Title so inputs never feel cramped on 320px–390px screens.
- Add a subtle character counter (`{content.length}/500`, `maxLength={500}`) beneath the textarea and put `Hủy` + `Gửi góp ý` cleanly in the form action bar.
- Keep `onSubmitFeedback(feedbackData)` payload shape identical.

- [ ] **Step 3: Redesign `src/components/modals/RequestBookModal.jsx` on `SideSheet` with live mini book-spine preview**

- Wrap in `SideSheet` (`eyebrow="Tủ sách riêng"`, `title="Thêm sách lên kệ"`).
- Remove all `emerald-*` styling and the decorative `Sparkles` icon.
- Add a compact live preview card powered by `buildBookSpinePreview({ title, author, palette: PALETTES[paletteIndex] })` rendering a tactile mini 3D spine + mini paper cover tile beside the title/author preview and 6 color swatches (with accessible `aria-pressed` and palette name caption).
- Validate/clamp `year` cleanly and keep the `newBook` object passed to `onSubmitBook` identical in schema.

- [ ] **Step 4: Redesign `src/components/modals/DonationModal.jsx` on `SideSheet`**

- Wrap in `SideSheet` (`eyebrow="Mời tách trà"`, `title="Ủng hộ phòng đọc"`).
- Remove the pulsing pink `Heart` circle, rough `border-dashed` QR placeholder, and `bg-stone-800` button.
- Render a calm editorial tea-invitation layout: short warm paragraph, crisp paper-framed QR card with subtle hairline border and `Coffee` emblem in `#b94a24`/`#d9ef68`, clean MB Bank account block (`MB BANK: 0123456789` / `KỆ SÁCH TUỔI THƠ`) with a high-contrast copy button (`Sao chép` / `Đã chép`), and a clean close button in `footer`.

- [ ] **Step 5: Run all automated checks (`node --test`, `oxlint`, `vite build`)**

Run: `node --test tests/*.test.mjs && npm run lint && npm run build`
Expected: All unit tests PASS, 0 lint warnings/errors, clean Vite build.

- [ ] **Step 6: Verify live UI in browser across Desktop (1440px) and Mobile (390px & 320px), Light & Dark modes**

Start Vite dev server (`npm run dev`) and inspect:
- Desktop 1440px Light & Dark: editorial top bar (Search, Góp ý, Ủng hộ, Theme, Đăng nhập/Đăng ký), category counts, deeper window + wooden shelf with corbels, `BookDetailCard` primary `Đọc thử` CTA, clean centered `AmbientMusicControl` below rail.
- Mobile 390px & 320px Light & Dark: single-row top bar, search + category dropdown + `Sách của bạn` + `Góp ý`, `AmbientMusicControl` controls on 1 line, `Footer` `Ủng hộ`/`Góp ý` links visible.
- All 4 sheets (`AuthModal`, `FeedbackModal`, `RequestBookModal`, `DonationModal`): slide-over on desktop, bottom-sheet on mobile, `Esc` and backdrop close, no stuck scroll lock, typing inside inputs does not trigger bookshelf arrow/`Enter` shortcuts, live book-spine preview updates in `RequestBookModal`.

- [ ] **Step 7: Commit Task 5 and update graphify index**

```bash
git add src/components/modals/AuthModal.jsx src/components/modals/FeedbackModal.jsx src/components/modals/RequestBookModal.jsx src/components/modals/DonationModal.jsx
git commit -m "feat(modals): redesign all four forms as cohesive reading-room SideSheets"
graphify update .
```
