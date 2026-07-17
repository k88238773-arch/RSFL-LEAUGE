// Wait until the website DOM is fully loaded and ready
document.addEventListener("DOMContentLoaded", () => {
    console.log("🏆 RSFL Portal Initialized Successfully.");

    // Highlight active link in navigation based on current page
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        // If the link href matches the current file name, highlight it
        if (currentPath.includes(link.getAttribute("href"))) {
            link.style.color = "var(--accent-color)";
        }
    });

    // Tracking clicks on the social panel
    const socialButtons = document.querySelectorAll(".hero-buttons .btn");
    socialButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            const destination = button.textContent;
            console.log(`Redirecting player to official RSFL ${destination}...`);
        });
    });
});