
const themeToggle = document.querySelector<HTMLButtonElement>(
    "#theme-toggle"
);

// Load saved theme
const savedTheme = localStorage.getItem("theme");

// Apply saved theme
if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
}

// Update button icon
function updateThemeIcon(): void {
    if (!themeToggle) {
        return;
    }

    const isDark = document.body.classList.contains("dark-theme");

    themeToggle.textContent = isDark ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
    );
}

// Switch theme
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");

        const isDark = document.body.classList.contains("dark-theme");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        updateThemeIcon();
    });
}

// Initial button icon
updateThemeIcon();
