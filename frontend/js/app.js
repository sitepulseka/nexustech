
document.addEventListener("DOMContentLoaded", () => {
    // Update copyright year
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Backend connection status
    const indicator = document.getElementById("connectionIndicator");
    const connectionText = document.getElementById("connectionText");

    async function checkBackend() {
        if (!window.NEXUSTECH_API) {
            connectionText.textContent = "API configuration not loaded";
            indicator.classList.add("offline");
            return;
        }

        try {
            const response = await fetch(
                window.NEXUSTECH_API.HEALTH,
                { method: "GET" }
            );

            if (!response.ok) {
                throw new Error("Backend returned an error");
            }

            await response.json();

            indicator.classList.remove("offline");
            connectionText.textContent = "NexusTech services are online";
        } catch (error) {
            indicator.classList.add("offline");
            connectionText.textContent = "Unable to verify backend connection";
            console.error("NexusTech API check failed:", error);
        }
    }

    checkBackend();
});
