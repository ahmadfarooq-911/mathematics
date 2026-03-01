// DOM Elements
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');

// Theme Management
const initTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (themeIcon) themeIcon.setAttribute('name', 'sunny-outline');
    }
};

const toggleTheme = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        if (themeIcon) themeIcon.setAttribute('name', 'moon-outline');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        if (themeIcon) themeIcon.setAttribute('name', 'sunny-outline');
    }
};

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
}

// Mobile Menu
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '72px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'var(--glass-bg)';
            navLinks.style.backdropFilter = 'var(--header-blur)';
            navLinks.style.padding = '24px';
            navLinks.style.borderBottom = '1px solid var(--glass-border)';
            navLinks.style.gap = '24px';
        }
    });
}

// Function to render KaTeX over specific elements
const renderMath = () => {
    if (window.renderMathInElement) {
        renderMathInElement(document.body, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false },
                { left: '\\(', right: '\\)', display: false },
                { left: '\\[', right: '\\]', display: true }
            ],
            throwOnError: false
        });
    }
};

// Dynamic loading logic for Solution Page
const loadSolutionData = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const classNum = urlParams.get('class') || '9';
    const chNum = urlParams.get('ch') || '1';
    const exNum = urlParams.get('ex') || '1.1';

    const solutionContainer = document.getElementById('solution-container');
    const titleEl = document.getElementById('dynamic-title');
    const subtitleEl = document.getElementById('dynamic-subtitle');
    const breadcrumbEl = document.getElementById('dynamic-breadcrumb');

    // Only run this script if we're actually on the solution page
    if (!solutionContainer) return;

    // Check if data exists for this route
    if (mathData && mathData[classNum] && mathData[classNum][chNum] && mathData[classNum][chNum].exercises[exNum]) {

        const chapter = mathData[classNum][chNum];
        const exercise = chapter.exercises[exNum];

        // Update Headers
        titleEl.textContent = `${exercise.title} Solutions`;
        subtitleEl.textContent = `Chapter ${chNum}: ${chapter.chapterName}`;
        breadcrumbEl.innerHTML = `
            <a href="index.html">Home</a> <ion-icon name="chevron-forward-outline"></ion-icon>
            <a href="chapters.html?class=${classNum}">${classNum}th Class</a> <ion-icon name="chevron-forward-outline"></ion-icon>
            <a href="chapters.html?class=${classNum}#ch${chNum}">Chapter ${chNum}</a> <ion-icon name="chevron-forward-outline"></ion-icon>
            <span>Exercise ${exNum}</span>
        `;

        // Render Questions
        if (exercise.questions && exercise.questions.length > 0) {
            let htmlStr = '';

            exercise.questions.forEach(q => {

                // Build Steps
                let stepsHtml = '';
                q.steps.forEach(step => {
                    stepsHtml += `<div class="solution-step">${step}</div>`;
                });

                // Build Tags
                let tagHtml = '';
                if (q.tags) {
                    const tagStyle = q.tagsColor ? `color: ${q.tagsColor};` : '';
                    tagHtml = `<span style="font-size: 0.85rem; font-weight: 500; ${tagStyle}">${q.tags}</span>`;
                }

                htmlStr += `
                <div class="question-card" id="q${q.qNum}">
                    <div class="q-header">
                        <span>Question ${q.qNum}</span>
                        ${tagHtml}
                    </div>
                    
                    <div class="q-statement">
                        ${q.statement}
                    </div>
                    
                    <div class="q-solution">
                        ${stepsHtml}
                        <div class="final-answer">
                            <strong>Answer:</strong> ${q.finalAnswer}
                        </div>
                    </div>
                </div>
                `;
            });

            solutionContainer.innerHTML = htmlStr;
        } else {
            solutionContainer.innerHTML = `<div class="error-message">No solutions available for ${exercise.title} yet.</div>`;
        }

    } else {
        // Fallback if data doesn't exist
        titleEl.textContent = "Exercise Not Found";
        subtitleEl.textContent = "We could not find the requested exercise.";
        solutionContainer.innerHTML = `
            <div class="error-message">
                <ion-icon name="alert-circle-outline" style="font-size: 3rem; margin-bottom: 16px;"></ion-icon>
                <br>Sorry, the solutions for Class ${classNum}, Chapter ${chNum}, Exercise ${exNum} have not been uploaded yet.
                <br><br>
                <a href="chapters.html?class=${classNum}" class="btn btn-outline" style="border-color: currentColor; color: inherit; margin-top: 16px;">Go Back to Chapters</a>
            </div>
        `;
    }
};

document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    loadSolutionData();
    renderMath(); // Call at the very end after HTML is injected
});
