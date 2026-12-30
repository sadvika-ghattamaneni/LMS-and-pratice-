
const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function() {

    let currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {

        document.documentElement.setAttribute("data-theme", "light");

        themeButton.innerHTML = "🌙 Dark Mode";

    }

    else {

        document.documentElement.setAttribute("data-theme", "dark");

        themeButton.innerHTML = "☀️ Light Mode";

    }

});
