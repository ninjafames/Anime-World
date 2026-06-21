document.addEventListener("DOMContentLoaded", function () {
    const darkModeToggle = document.getElementById("dark-mode-toggle");

    if (!darkModeToggle) {
        return;
    }

    function loadDarkModePreference() {
        const savedMode = localStorage.getItem("animeWorldDarkMode");

        if (savedMode === "enabled") {
            document.body.classList.add("dark-mode");
            darkModeToggle.textContent = "Light Mode";
        } else {
            document.body.classList.remove("dark-mode");
            darkModeToggle.textContent = "Dark Mode";
        }
    }

    function toggleDarkMode() {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("animeWorldDarkMode", "enabled");
            darkModeToggle.textContent = "Light Mode";
        } else {
            localStorage.setItem("animeWorldDarkMode", "disabled");
            darkModeToggle.textContent = "Dark Mode";
        }
    }

    darkModeToggle.addEventListener("click", toggleDarkMode);

    loadDarkModePreference();
});