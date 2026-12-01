// =========================================
// RITVAM — INTERACTIONS
// =========================================


// =========================================
// 1. THEME TOGGLE
// =========================================

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("ritvam-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");

    if (themeToggle) {
        themeToggle.textContent = "☾";
    }
}

if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        const isLightMode =
            document.body.classList.contains("light-mode");

        if (isLightMode) {
            themeToggle.textContent = "☾";

            localStorage.setItem(
                "ritvam-theme",
                "light"
            );

        } else {
            themeToggle.textContent = "☼";

            localStorage.setItem(
                "ritvam-theme",
                "dark"
            );
        }

    });

}


// =========================================
// 2. SMOOTH SCROLL
// =========================================

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId =
            this.getAttribute("href");

        const target =
            document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// =========================================
// 3. CAPABILITY CARD INTERACTION
// =========================================

const capabilityCards =
    document.querySelectorAll(".capability-card");

capabilityCards.forEach(function (card) {

    card.addEventListener("click", function () {

        capabilityCards.forEach(function (otherCard) {
            otherCard.classList.remove("selected");
        });

        this.classList.add("selected");

    });

});


// =========================================
// 4. ACTIVE NAVIGATION
// =========================================

const sections = document.querySelectorAll(
    "section[id]"
);

const navLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);

function updateActiveNav() {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop =
            section.offsetTop - 160;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection =
                section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {
            link.classList.add("active");
        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNav
);

updateActiveNav();


// =========================================
// 5. DEMO BUTTON INTERACTION
// =========================================

const demoButtons =
    document.querySelectorAll(".demo-btn, .primary-btn");

demoButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const href =
            this.getAttribute("href");

        if (href === "#demo") {

            const demoSection =
                document.getElementById("demo");

            if (demoSection) {

                demoSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }

    });

});


// =========================================
// 6. SIMPLE SCROLL REVEAL
// =========================================

const revealElements =
    document.querySelectorAll(
        ".capability-card, .security-box, .system-card"
    );

const revealObserver =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "revealed"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(function (element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


// =========================================
// 7. PAGE LOAD
// =========================================

window.addEventListener(
    "load",
    function () {

        document.body.classList.add(
            "page-loaded"
        );

    }
);