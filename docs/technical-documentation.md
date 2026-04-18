# Technical documentation — Assignment 3

## Architecture overview

The application is a **single-page interface** implemented with static HTML, one CSS file, and one JavaScript file. Sections live in `index.html`; visibility is controlled with the `.active` class on `<section>` elements. Navigation buttons use `data-section` attributes that match each section’s `id`.

```mermaid
flowchart LR
  userInput[UserInput]
  storage[localStorage_sessionStorage]
  render[renderProjects]
  apis[fetch_APIs]
  dom[DOM_update]
  userInput --> render
  userInput --> apis
  storage --> render
  apis --> dom
  render --> dom
```

---

## Visitor guide (UX)

| Area | What to do | What you should see |
|------|------------|---------------------|
| **About** | Read the intro; watch the **session timer** (updates every second). | Time spent on this tab only; resets if you close the tab. |
| **Projects** | Pick **category** (All / Mobile / Web), **level** (All / Beginner / Advanced), type in **Search**, choose **Sort by**. | Cards update immediately; if nothing matches, an empty-state message appears. |
| **Daily Quote** | Open the tab; use **Get New Quote** or **Try Again** after an error. | Spinner while loading; quote and author on success; red error box if the network or API fails. |
| **GitHub** | Open the tab; use **Refresh** or **Try Again**. | List of repo names (links open in a new tab) and primary language; friendly message if the user has no public repos or if GitHub returns an error. |
| **Contact** | Fill name, email, message; submit. | Inline errors until valid; success message; name is remembered for the greeting on **About**. |
| **Theme** | Click the moon/sun button in the nav. | Light/dark mode toggles and is remembered after refresh. |

**Resetting saved data:** To clear theme, project filters/sort, or saved visitor name, use the browser’s site settings (e.g. Chrome: lock icon → Site settings → Clear data) or DevTools → Application → Local Storage / Session Storage.

---

## Feature breakdown

### 1. Tab navigation

- Buttons `.nav-btn` with `data-section` match `section` ids: `about`, `projects`, `quote`, `github`, `contact`.
- Clicking a tab sets `.active` on the button and corresponding section, removes it from others, and reapplies `.fade-in` for the animation (reflow via `offsetWidth`).

### 2. Projects: filter, search, sort

- Data is an in-memory array in `js/script.js` with fields: `title`, `description`, `category`, `difficulty`, `year`, `tags`.
- **Pipeline order:** filter by category → filter by difficulty → filter by search string (title, description, tags) → **sort** (year desc/asc or title A–Z).
- **Persistence:** `localStorage` keys `project-sort` and `project-difficulty` restore the sort `<select>` and difficulty buttons on reload.

### 3. Session visit timer

- On first load in a tab, `sessionStorage` key `visit-session-start` stores `Date.now()`.
- A `setInterval` every second updates `#visit-timer` with elapsed `m:ss`.

### 4. API — DummyJSON quote

- Endpoint: `https://dummyjson.com/quotes/random`
- **Lazy load:** Fetched the first time the **Daily Quote** tab is opened (`quoteFetched` flag).
- **States:** loading (spinner), success (blockquote + author + button), error (message + **Try Again**).
- `response.ok` is checked before `response.json()`.

### 5. API — GitHub repositories

- Constant `GITHUB_USERNAME` at the top of `script.js` (set to the GitHub account whose repos should appear).
- Endpoint: `https://api.github.com/users/<user>/repos?per_page=8&sort=updated`
- **Lazy load:** First open of **GitHub** tab triggers fetch (`githubFetched` flag).
- **403** is handled with a message about **rate limits** (unauthenticated API cap).
- **Empty array:** shows “No public repositories…” instead of a blank list.
- Shared UI pattern with quotes via `setApiCardState()` (loader / error / content visibility).

### 6. Contact form

- `novalidate` + custom validation: name (required, min 2 chars), email (regex), message (required, min 10 chars).
- On success: `visitor-name` in `localStorage`, form hides, success panel shows, form returns after 4 seconds.

### 7. Theme

- `localStorage` key `theme`: `light` or `dark`. If missing, uses `prefers-color-scheme: dark`.
- `data-theme` on `<html>` drives CSS variables in `css/styles.css`.

### 8. Animations and motion (Assignment 2 parity + a11y)

- **Section transitions:** `fadeIn` keyframe (opacity and slight `translateY`) when switching tabs; replay uses a reflow (`offsetWidth`) before re-adding the `fade-in` class.
- **Project cards:** staggered entrance via inline `animation-delay` (`index * 0.1s`) when the grid re-renders.
- **Reduced motion:** Under `prefers-reduced-motion: reduce`, section/card animations and the spinner rotation are minimized or disabled so the site stays usable for visitors who prefer less motion.

---

## State keys

| Key | Storage | Purpose |
|-----|---------|---------|
| `theme` | localStorage | Light/dark preference |
| `visitor-name` | localStorage | Name for personalized greeting |
| `project-sort` | localStorage | Last selected sort option |
| `project-difficulty` | localStorage | Last selected difficulty filter |
| `visit-session-start` | sessionStorage | Epoch ms when tab session started |

---

## Browser compatibility

Tested targets (standard APIs only: `fetch`, `querySelector`, `classList`, `localStorage`, `sessionStorage`, CSS custom properties):

- Google Chrome (latest)
- Microsoft Edge (latest)
- Mozilla Firefox (latest)
- Safari (latest)

The layout uses a responsive grid and wraps navigation on narrow viewports (`max-width: 600px` rules).

---

## Performance verification

### Optimizations implemented

- **No external JS/CSS frameworks** — small payload, fast parse.
- **Lazy API calls** — Quotes and GitHub data load only when their tab is first opened.
- **Vector avatar** — `assets/images/avatar.svg` is lightweight; referenced with `width`, `height`, and `loading="lazy"`.
- **GPU-friendly CSS** — prefers `transform` / `opacity` for animations where used; under `prefers-reduced-motion: reduce`, non-essential animations and spinner rotation are disabled.
- **Single bundle** — one `script.js` and one `styles.css` to minimize HTTP requests during local/classroom hosting.

### How to run Lighthouse (record your own scores)

1. Start a local server from the project root, e.g. `python -m http.server 8000`.
2. Open `http://localhost:8000` in **Google Chrome**.
3. Open **DevTools** (F12) → **Lighthouse** (or **Audits** in older Chrome).
4. Select categories: **Performance**, **Accessibility**, **Best practices**, **SEO** (optional).
5. Click **Analyze page load** and note the scores and date for your report.

> **Note:** An automated Lighthouse run in a restricted/headless environment may fail to load `http://localhost` (Chrome interstitial). The steps above on your own machine are the authoritative check for grading evidence.

**Example expectation:** For a static site of this size served locally, **Performance** and **Accessibility** are typically **high (often 90+)** if you test over `http://localhost` with no throttling; **SEO** benefits from the meta description in `index.html`. Always attach a screenshot or paste scores from *your* run when submitting supporting evidence.

---

## File reference

| File | Role |
|------|------|
| `index.html` | Structure, landmarks, tab sections, form, API placeholders |
| `css/styles.css` | Theme variables, layout, components, focus-visible, reduced motion |
| `js/script.js` | State, rendering, validation, `fetch` logic, constants |
| `assets/images/avatar.svg` | Decorative profile graphic |

---

## Manual test checklist (pre-submission)

Use a **local HTTP server** (`python -m http.server`).

| # | Action | Expected |
|---|--------|----------|
| 1 | Open About | Greeting shows; timer counts up every second. |
| 2 | Toggle theme | Colors invert; refresh page — preference persists. |
| 3 | Projects: category + difficulty + search + sort | Cards match all active rules; empty state when no match. |
| 4 | Open Daily Quote | Spinner, then quote or error + Try Again. |
| 5 | Open GitHub | Loader, then repo list or empty/rate-limit message; Refresh refetches. |
| 6 | Submit contact with invalid fields | Errors per field; no success until valid. |
| 7 | Submit valid contact | Success message; greeting includes name after returning to About. |
| 8 | Resize window to narrow width | Nav wraps; single-column project grid. |

---

## Security and privacy notes

- The contact form **does not** send data to a server; it only validates client-side and simulates success (appropriate for a static class assignment).
- GitHub links use `rel="noopener noreferrer"` when opening in a new tab.
