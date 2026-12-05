
// Select the menu button
const menuButton = document.getElementById("menu-toggle");

// Select the navigation links
const navLinks = document.getElementById("nav-links");

// When the menu button is clicked

menuButton.addEventListener("click", function() {

    navLinks.classList.toggle("show-menu");

    const isOpen = navLinks.classList.contains("show-menu");

    menuButton.setAttribute("aria-expanded", isOpen);

});

// Close the menu after clicking a navigation link
const navItems = navLinks.querySelectorAll("a");

navItems.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show-menu");

        menuButton.setAttribute("aria-expanded", "false");

    });

});


// Get the current year
const currentYear = new Date().getFullYear();

// Find the year element in HTML
document.getElementById("year").textContent = currentYear;

// Select the theme button
const themeButton = document.getElementById("theme-toggle");

// Check whether a light theme was saved previously
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-theme");
}

// Update the button text
function updateThemeButton() {
    if (document.body.classList.contains("light-theme")) {
        themeButton.textContent = "🌙 Dark Mode";
    } else {
        themeButton.textContent = "☀ Light Mode";
    }
}

// Display the correct initial button text
updateThemeButton();


// Change the theme when the button is clicked
themeButton.addEventListener("click", function() {

    // Switch between light and dark themes
    document.body.classList.toggle("light-theme");

    // Save the selected theme
    if (document.body.classList.contains("light-theme")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }

    // Update the button text
    updateThemeButton();

});

