const KEY = "helinaportfolioDarkMode";
const toggleBtn =
    document.getElementById("themeBtn") ||
    document.getElementById("themeToggle") ||
    document.getElementById("darkModeToggle");
function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    if (toggleBtn) {
        toggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    }
    localStorage.setItem(KEY, isDark ? "true" : "false");
}

applyTheme(localStorage.getItem(KEY) === "true");

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        applyTheme(!document.body.classList.contains("dark-mode"));
    });
}
