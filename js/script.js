/**
 * Portfolio — Assignment 3
 * External APIs: DummyJSON (quotes), GitHub REST (public repos).
 */

// GitHub user whose public repos appear on the GitHub tab (change when reusing this code).
const GITHUB_USERNAME = "AbdullahAAlbalwi";

const projects = [
    {
        title: "Mqadi App",
        description: "A mobile app that compares grocery store prices for a filled shopping list, showing totals and saving tips.",
        category: "mobile",
        difficulty: "advanced",
        year: 2025,
        tags: ["Flutter", "Firebase", "Dart"]
    },
    {
        title: "Mqadi Website",
        description: "Landing page for the Mqadi app with terms & conditions and privacy policy pages.",
        category: "web",
        difficulty: "beginner",
        year: 2024,
        tags: ["HTML", "CSS", "JavaScript"]
    },
    {
        title: "Portfolio Website",
        description: "A personal portfolio website built from scratch to showcase my projects and skills.",
        category: "web",
        difficulty: "beginner",
        year: 2026,
        tags: ["HTML", "CSS", "JavaScript"]
    },
    {
        title: "Budget Tracker",
        description: "A simple mobile app to track daily expenses and set monthly budgets with visual charts.",
        category: "mobile",
        difficulty: "beginner",
        year: 2023,
        tags: ["Flutter", "SQLite"]
    }
];

const LS_THEME = "theme";
const LS_VISITOR = "visitor-name";
const LS_SORT = "project-sort";
const LS_DIFFICULTY = "project-difficulty";
const SS_VISIT_START = "visit-session-start";

// ----- Session visit timer (first visit time stored once per browser tab session) -----
(function initVisitTimer() {
    let start = sessionStorage.getItem(SS_VISIT_START);
    if (!start) {
        start = String(Date.now());
        sessionStorage.setItem(SS_VISIT_START, start);
    }
    const startMs = parseInt(start, 10);
    const el = document.getElementById("visit-timer");

    function formatDuration(ms) {
        const totalSec = Math.floor(ms / 1000);
        const m = Math.floor(totalSec / 60);
        const s = totalSec % 60;
        return m + ":" + (s < 10 ? "0" : "") + s;
    }

    function tick() {
        if (!el) return;
        el.textContent = "You've been exploring this portfolio for " + formatDuration(Date.now() - startMs) + " (this tab).";
    }

    tick();
    setInterval(tick, 1000);
})();

// ----- Theme -----
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const html = document.documentElement;

const savedTheme = localStorage.getItem(LS_THEME);
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    html.setAttribute("data-theme", "dark");
    themeIcon.textContent = "\u2600";
} else {
    html.setAttribute("data-theme", "light");
    themeIcon.textContent = "\u263E";
}

themeToggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem(LS_THEME, next);
    themeIcon.textContent = next === "dark" ? "\u2600" : "\u263E";
});

// ----- Tab navigation -----
const navButtons = document.querySelectorAll(".nav-btn");
const sections = document.querySelectorAll(".section");
// Lazy-load flags: each API is fetched only the first time its tab is opened.
let quoteFetched = false;
let githubFetched = false;

navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const target = btn.dataset.section;

        navButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        sections.forEach(sec => {
            sec.classList.remove("active");
            sec.classList.remove("fade-in");
        });

        const targetSection = document.getElementById(target);
        targetSection.classList.add("active");
        // Force a reflow so the browser registers the class removal before re-adding
        // fade-in, without this the animation does not replay on repeat visits.
        void targetSection.offsetWidth;
        targetSection.classList.add("fade-in");

        if (target === "quote" && !quoteFetched) {
            fetchQuote();
        }
        if (target === "github" && !githubFetched) {
            fetchGithubRepos();
        }
    });
});

// ----- Greeting -----
function setGreeting() {
    const greetingEl = document.getElementById("greeting");
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 18) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }

    const savedName = localStorage.getItem(LS_VISITOR);
    if (savedName) {
        greeting += ", " + savedName + "!";
    } else {
        greeting += "!";
    }

    greetingEl.textContent = greeting;
}

setGreeting();

// ----- Projects: filter (category + difficulty), search, sort -----
const projectsGrid = document.getElementById("projects-grid");
const noProjectsMsg = document.getElementById("no-projects");
const sortSelect = document.getElementById("project-sort");
const searchInput = document.getElementById("project-search");

let activeFilter = "all";
let activeDifficulty = localStorage.getItem(LS_DIFFICULTY) || "all";

const savedSort = localStorage.getItem(LS_SORT);
if (savedSort && ["year-desc", "year-asc", "title-asc"].includes(savedSort)) {
    sortSelect.value = savedSort;
}

function sortProjects(list, mode) {
    const out = list.slice();
    if (mode === "year-desc") {
        out.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
    } else if (mode === "year-asc") {
        out.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
    } else {
        out.sort((a, b) => a.title.localeCompare(b.title));
    }
    return out;
}

function renderProjects() {
    const filter = activeFilter;
    const difficulty = activeDifficulty;
    const searchLower = searchInput.value.trim().toLowerCase();
    const sortMode = sortSelect.value;

    projectsGrid.innerHTML = "";

    let filtered = projects.filter(p => {
        const matchesFilter = filter === "all" || p.category === filter;
        const matchesDiff = difficulty === "all" || p.difficulty === difficulty;
        const matchesSearch = !searchLower ||
            p.title.toLowerCase().includes(searchLower) ||
            p.description.toLowerCase().includes(searchLower) ||
            p.tags.some(t => t.toLowerCase().includes(searchLower));
        return matchesFilter && matchesDiff && matchesSearch;
    });

    filtered = sortProjects(filtered, sortMode);

    noProjectsMsg.hidden = filtered.length > 0;

    filtered.forEach((project, index) => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.style.animation = `fadeIn 0.4s ease ${index * 0.1}s both`;

        const tagsHTML = project.tags.map(tag =>
            `<span class="project-tag">${tag}</span>`
        ).join("");

        const diffLabel = project.difficulty === "advanced" ? "Advanced" : "Beginner";

        card.innerHTML = `
            <p class="project-meta">${project.year} · <span class="difficulty-badge difficulty-${project.difficulty}">${diffLabel}</span></p>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div>${tagsHTML}</div>
        `;
        projectsGrid.appendChild(card);
    });
}

renderProjects();

document.querySelectorAll(".filter-btn:not(.difficulty-btn)").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn:not(.difficulty-btn)").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = btn.dataset.filter;
        renderProjects();
    });
});

document.querySelectorAll(".difficulty-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.difficulty === activeDifficulty);
    btn.addEventListener("click", () => {
        document.querySelectorAll(".difficulty-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeDifficulty = btn.dataset.difficulty;
        localStorage.setItem(LS_DIFFICULTY, activeDifficulty);
        renderProjects();
    });
});

searchInput.addEventListener("input", renderProjects);

sortSelect.addEventListener("change", () => {
    localStorage.setItem(LS_SORT, sortSelect.value);
    renderProjects();
});

// ----- Shared API UI helper (loading / error / content) -----
// Centralises show/hide logic so both the Quote and GitHub sections
// go through the same loading → success / error state transitions.
function setApiCardState({ loader, error, contentNodes, empty, retryBtn, loading }) {
    if (loader) loader.hidden = !loading;
    if (error) {
        error.hidden = loading || !error.textContent;
        if (loading) error.textContent = "";
    }
    if (empty) empty.hidden = true;
    if (retryBtn) retryBtn.hidden = loading;
    (contentNodes || []).forEach(n => {
        if (n) n.hidden = loading;
    });
}

// ----- Quote API -----
async function fetchQuote() {
    const loader = document.getElementById("quote-loader");
    const quoteText = document.getElementById("quote-text");
    const quoteAuthor = document.getElementById("quote-author");
    const quoteError = document.getElementById("quote-error");
    const newQuoteBtn = document.getElementById("new-quote-btn");

    setApiCardState({
        loader,
        error: quoteError,
        contentNodes: [quoteText, quoteAuthor],
        retryBtn: newQuoteBtn,
        loading: true
    });
    quoteText.textContent = "";
    quoteAuthor.textContent = "";

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok) {
            throw new Error("Failed to load quote. Please try again later.");
        }

        const data = await response.json();

        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = "— " + data.author;
        quoteError.textContent = "";
        quoteError.hidden = true;

        setApiCardState({
            loader,
            error: quoteError,
            contentNodes: [quoteText, quoteAuthor],
            retryBtn: newQuoteBtn,
            loading: false
        });
        newQuoteBtn.hidden = false;
        newQuoteBtn.textContent = "Get New Quote";

        quoteText.classList.remove("fade-in");
        void quoteText.offsetWidth;
        quoteText.classList.add("fade-in");

        quoteFetched = true;
    } catch (err) {
        setApiCardState({
            loader,
            error: quoteError,
            contentNodes: [quoteText, quoteAuthor],
            retryBtn: newQuoteBtn,
            loading: false
        });
        quoteError.textContent = err.message || "Something went wrong. Check your connection and try again.";
        quoteError.hidden = false;
        newQuoteBtn.hidden = false;
        newQuoteBtn.textContent = "Try Again";
    }
}

document.getElementById("new-quote-btn").addEventListener("click", () => {
    fetchQuote();
});

// ----- GitHub API -----
async function fetchGithubRepos() {
    const loader = document.getElementById("github-loader");
    const errEl = document.getElementById("github-error");
    const listEl = document.getElementById("github-list");
    const emptyEl = document.getElementById("github-empty");
    const retryBtn = document.getElementById("github-retry-btn");

    errEl.textContent = "";
    errEl.hidden = true;

    setApiCardState({
        loader,
        error: errEl,
        contentNodes: [listEl],
        empty: emptyEl,
        retryBtn,
        loading: true
    });
    errEl.textContent = "";
    listEl.innerHTML = "";

    try {
        const url = `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?per_page=8&sort=updated`;
        const response = await fetch(url);

        if (response.status === 403) {
            throw new Error("GitHub rate limit reached. Try again in about an hour or open the site from a local server.");
        }
        if (!response.ok) {
            throw new Error("Could not load repositories. Check the username or your connection.");
        }

        const repos = await response.json();
        loader.hidden = true;
        retryBtn.hidden = false;
        retryBtn.textContent = "Refresh";

        if (!Array.isArray(repos) || repos.length === 0) {
            emptyEl.hidden = false;
            listEl.hidden = true;
        } else {
            emptyEl.hidden = true;
            listEl.hidden = false;
            repos.forEach(repo => {
                const li = document.createElement("li");
                const link = document.createElement("a");
                link.href = repo.html_url;
                link.textContent = repo.name;
                link.rel = "noopener noreferrer";
                link.target = "_blank";
                const span = document.createElement("span");
                span.className = "github-meta";
                span.textContent = repo.language || "—";
                li.appendChild(link);
                li.appendChild(span);
                listEl.appendChild(li);
            });
        }

        githubFetched = true;
    } catch (e) {
        loader.hidden = true;
        errEl.textContent = e.message || "Request failed.";
        errEl.hidden = false;
        listEl.hidden = true;
        emptyEl.hidden = true;
        retryBtn.hidden = false;
        retryBtn.textContent = "Try Again";
        githubFetched = true;
    }
}

document.getElementById("github-retry-btn").addEventListener("click", () => {
    githubFetched = false;
    fetchGithubRepos();
});

// ----- Contact form -----
const contactForm = document.getElementById("contact-form");
const formSuccess = document.getElementById("form-success");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;

    const nameInput = document.getElementById("name");
    const nameError = document.getElementById("name-error");
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Please enter your name.";
        nameInput.classList.add("invalid");
        nameInput.classList.remove("valid");
        isValid = false;
    } else if (nameInput.value.trim().length < 2) {
        nameError.textContent = "Name must be at least 2 characters.";
        nameInput.classList.add("invalid");
        nameInput.classList.remove("valid");
        isValid = false;
    } else {
        nameError.textContent = "";
        nameInput.classList.remove("invalid");
        nameInput.classList.add("valid");
    }

    const emailInput = document.getElementById("email");
    const emailError = document.getElementById("email-error");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === "") {
        emailError.textContent = "Please enter your email address.";
        emailInput.classList.add("invalid");
        emailInput.classList.remove("valid");
        isValid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email (e.g., you@example.com).";
        emailInput.classList.add("invalid");
        emailInput.classList.remove("valid");
        isValid = false;
    } else {
        emailError.textContent = "";
        emailInput.classList.remove("invalid");
        emailInput.classList.add("valid");
    }

    const messageInput = document.getElementById("message");
    const messageError = document.getElementById("message-error");
    if (messageInput.value.trim() === "") {
        messageError.textContent = "Please write a message.";
        messageInput.classList.add("invalid");
        messageInput.classList.remove("valid");
        isValid = false;
    } else if (messageInput.value.trim().length < 10) {
        messageError.textContent = "Message should be at least 10 characters.";
        messageInput.classList.add("invalid");
        messageInput.classList.remove("valid");
        isValid = false;
    } else {
        messageError.textContent = "";
        messageInput.classList.remove("invalid");
        messageInput.classList.add("valid");
    }

    if (isValid) {
        localStorage.setItem(LS_VISITOR, nameInput.value.trim());

        contactForm.hidden = true;
        formSuccess.hidden = false;

        setGreeting();

        setTimeout(() => {
            contactForm.reset();
            contactForm.hidden = false;
            formSuccess.hidden = true;
            document.querySelectorAll(".valid").forEach(el => el.classList.remove("valid"));
        }, 4000);
    }
});

document.querySelectorAll("#contact-form input, #contact-form textarea").forEach(field => {
    field.addEventListener("input", () => {
        if (field.classList.contains("invalid")) {
            if (field.value.trim() !== "") {
                field.classList.remove("invalid");
                const errorSpan = document.getElementById(field.id + "-error");
                if (errorSpan) errorSpan.textContent = "";
            }
        }
    });
});
