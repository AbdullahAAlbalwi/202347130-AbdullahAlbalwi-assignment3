# 202347130 - Abdullah Albalwi - Assignment 3

## Project Description

This is an interactive personal portfolio website for **SWE363 Assignment 3** (Advanced Functionality). It extends Assignment 2 with **two external APIs** (DummyJSON quotes and GitHub public repositories), a **projects pipeline** (category, difficulty, live search, and sort with persistence), a **session visit timer**, the same **validated contact form** and **dynamic greeting**, **dark/light theme** with `localStorage`, and accessibility-minded CSS (`:focus-visible`, `prefers-reduced-motion`). There is no build step: open via a local server as described below.

### Key Features

- **Tab Navigation**: Switch between About, Projects, Daily Quote, GitHub, and Contact with fade-in section transitions.
- **Projects Pipeline**: Filter by category (All / Mobile / Web), filter by level (All / Beginner / Advanced), search by keyword, then sort by year (newest or oldest) or title (A–Z). Sort and difficulty are saved in `localStorage`.
- **Session Visit Timer**: On the About tab, shows how long you have been on the site in **this browser tab** (stored in `sessionStorage`).
- **Daily Quote (API)**: Fetches a random quote from the DummyJSON API with a loading spinner, friendly errors, and **Try Again** / **Get New Quote**.
- **GitHub (API)**: Fetches public repositories from the GitHub REST API for the user configured in `GITHUB_USERNAME` in `js/script.js` (currently **`AbdullahAAlbalwi`**; change the constant when forking or reusing the template).
- **Contact Form Validation**: Client-side validation with real-time feedback and a success message; saves your name for the personalized greeting.
- **Dark / Light Theme**: Persisted in `localStorage`; on first visit, respects system `prefers-color-scheme`.
- **Performance-Oriented Build**: No frameworks; small SVG avatar with `loading="lazy"`; API calls load only when you open the Quote or GitHub tab.

## Setup Instructions

This is a static website — no build tools or packages needed. For **APIs to work reliably**, use Option 2 or 3 (not `file://` alone).

### Option 1: Open Directly

1. Clone or download the repository.
2. You may open `index.html` in a browser, but **fetch to external APIs can fail** as a local file. Prefer Option 2 or 3 for full testing.

### Option 2: Local Server (recommended for API fetch)

1. Open a terminal in the project root folder (`202347130-AbdullahAlbalwi-assignment3`).
2. Start a simple server:

   ```
   python -m http.server 8000
   ```

3. Visit `http://localhost:8000` in your browser.

### Option 3: VS Code Live Server

1. Install the **Live Server** extension in VS Code.
2. Right-click `index.html` and select **Open with Live Server**.

## Folder Structure

```
202347130-AbdullahAlbalwi-assignment3/
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       └── avatar.svg
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
└── .gitignore
```

## Pre-Submission Checklist

1. Run the site with **Option 2** or **Option 3** above.
2. Walk through the **Manual test checklist** in [`docs/technical-documentation.md`](docs/technical-documentation.md).
3. Update **`GITHUB_USERNAME`** in [`js/script.js`](js/script.js) if your GitHub login is different from the default.
4. (Optional) Run **Lighthouse** in Chrome DevTools and keep a screenshot of scores for your records (steps are in the technical documentation).
5. Create a **public** GitHub repository named **`202347130-AbdullahAlbalwi-assignment3`**, push this project, and submit the **repository URL** on Blackboard.

### Push an existing local repo to GitHub

1. Create a **new public** empty repository on GitHub named `202347130-AbdullahAlbalwi-assignment3` (no README if you are pushing this folder as-is).
2. From this project folder:

```bash
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/202347130-AbdullahAlbalwi-assignment3.git
git branch -M main
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` with your account name. If GitHub uses `master` as the default branch on your account, match that instead of `main`.

## AI Usage Summary

AI tools (Cursor, Claude, and GitHub Copilot) were used to assist with planning, code, and documentation. All suggestions were reviewed, tested, and adapted. Full details are in [`docs/ai-usage-report.md`](docs/ai-usage-report.md).

## Optional: GitHub Pages

1. Push this repository to GitHub (`202347130-AbdullahAlbalwi-assignment3`).
2. In the repository: **Settings → Pages → Build and deployment**: source **Deploy from a branch**, branch **main** (or **master**), folder **/ (root)**.
3. Your live URL will appear in the Pages settings (typically `https://<username>.github.io/202347130-AbdullahAlbalwi-assignment3/`).

## Technologies Used

- HTML5
- CSS3 (Custom Properties, Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- [DummyJSON Quotes API](https://dummyjson.com/docs/quotes)
- [GitHub REST API — list repositories for a user](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user)
