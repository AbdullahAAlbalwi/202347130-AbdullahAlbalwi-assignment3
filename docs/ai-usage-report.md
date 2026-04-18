# AI Usage Report — Assignment 3

This report documents how AI tools were used for SWE363 Assignment 3, following the course requirements.

---

## Tools Used & Use Cases

| Tool | Use cases |
|------|-----------|
| **Cursor** | Multi-file edits across `index.html`, `css/styles.css`, and `js/script.js`; keeping the repo layout aligned with the assignment spec; iterating on the projects pipeline and GitHub tab. |
| **Claude (Anthropic)** | Explaining tradeoffs (e.g. `localStorage` vs `sessionStorage` for the visit timer), structuring documentation sections, and thinking through API edge cases (empty repo list, HTTP 403 rate limits). |
| **GitHub Copilot** | Inline completions for small JavaScript details (sort comparators, `encodeURIComponent` for the GitHub URL, boilerplate in event listeners). |

### Numbered examples (how each tool helped on concrete tasks)

1. **Projects pipeline (Claude + Cursor)**  
   I described the rule order I wanted: category → difficulty → search → sort. The AI suggested keeping that order explicit in one `renderProjects` function instead of scattering logic. I implemented it myself, added `year` and `difficulty` to the data model, and wired the `<select>` and buttons to `localStorage` the way I wanted.

2. **Shared API UI helper (Claude)**  
   I asked for a clean way to avoid duplicating “show loader / hide content / show error” between the Quote and GitHub sections. I ended up with a small `setApiCardState` helper in `script.js`, but I adjusted which elements it toggles so it fits the actual HTML (`hidden` attributes and list vs. blockquote).

3. **GitHub API error messages (manual testing + AI wording)**  
   After seeing a **403** during testing without a token, I kept a specific user-facing message about rate limits. AI helped phrase it clearly; I verified the behavior in the Network tab.

4. **Documentation outline (Claude)**  
   I used an outline for the README and technical documentation, then rewrote paragraphs in my own words and checked every bullet against the real behavior of the site.

5. **Accessibility CSS (Copilot + manual review)**  
   Copilot suggested `:focus-visible` outlines; I tuned colors to match the existing theme and added `prefers-reduced-motion` rules so reduced-motion users are not forced through long animations.

---

## Benefits & Challenges

**Benefits**

- Saved time on repetitive wiring (nav tabs, form fields, loader markup) so I could focus on **correctness**: API states, empty lists, and persistence keys.
- Faster feedback when I was unsure of the “right” pattern (e.g. lazy-loading a tab’s API only on first open).
- Clearer first drafts for documentation, which I then verified against the code.

**Challenges**

- AI sometimes proposed **extra** structure (more files, small modules, or a bundler) that does **not** match the course’s required simple layout — I rejected those ideas.
- **Lighthouse** and some automated tools behave differently on `localhost` or in headless environments; I relied on **manual** runs in Chrome on my machine for trustworthy scores (see technical documentation).
- GitHub’s **rate limit** for unauthenticated requests means I had to design clear errors and a **Refresh** path instead of assuming the API always succeeds.

---

## Learning Outcomes

- Learned to **layer state**: `localStorage` for preferences that should survive a refresh (theme, sort, difficulty, visitor name) vs. `sessionStorage` for data that should reset per tab session (visit start time).
- Practiced **fetch** error handling beyond `try/catch`: checking `response.ok`, handling **403** for GitHub, and showing **empty states** when an API returns an empty array.
- Understood how to keep a **single-page** feel without a framework: one HTML file, class toggles, and small, readable functions.
- Learned that **documentation is part of the grade**: a visitor guide and checklist make the project easier for instructors (and my future self) to test.

---

## Responsible Use & Modifications

- I **read and understood** AI-generated code before keeping it. If a snippet did not match my HTML ids or assignment layout, I **rewrote or deleted** it.
- **Personal content** (About text, project titles and descriptions) matches my portfolio story from earlier assignments; AI did not invent my background.
- **`GITHUB_USERNAME`** is set to my GitHub login so the GitHub tab shows **my** public repositories. Anyone cloning the repo should change this constant to their own username.
- I did **not** paste whole solutions from classmates or submit unmodified AI dumps. This report is an honest map of what tools did and what I changed.

**Innovation (workflow):** I used AI to brainstorm **rubric-style** self-review (functionality, performance, compatibility, documentation) and edge cases, then I **implemented and manually tested** the result. The value was in combining AI speed with my own verification.

---

## What AI Was NOT Used For

- Choosing the overall **visual design** and color system (carried forward from my earlier assignments).
- Writing **fake** project experience or credentials.
- **Final testing** — I clicked through every tab, broke the network to see error UI, and resized the window for mobile layout.
- Deciding **assignment scope** — I read `portfolio assignment-3.md` and mapped features to the rubric myself.

---

## Reflection

Assignment 3 pushed me past “one API and filters” into **combining** filters, search, sort, a second API, and session timing. AI was useful when I already knew what I wanted and needed a second opinion on structure or wording. It did not replace stepping through the site in a browser or reading GitHub’s API behavior.

The habit I want to keep is: **AI suggests, I verify** — especially for anything visible to a grader (README accuracy, error messages, and state that persists in `localStorage`).
