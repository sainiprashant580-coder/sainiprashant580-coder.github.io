
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. AUTOMATIC FOOTER YEAR
    // =====================================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =====================================
    // 2. TYPING ANIMATION
    // =====================================

    const typingElement = document.getElementById("typingText");

    if (typingElement) {

        const words = [
            "Aspiring Data Analyst",
            "Excel Enthusiast",
            "SQL Learner",
            "Power BI Learner",
            "Python Programmer"
        ];

        let wordIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            if (!deleting) {

                typingElement.textContent =
                    currentWord.substring(0, characterIndex + 1);

                characterIndex++;

                if (characterIndex === currentWord.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1500);
                    return;
                }

            } else {

                typingElement.textContent =
                    currentWord.substring(0, characterIndex - 1);

                characterIndex--;

                if (characterIndex === 0) {
                    deleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                }
            }

            const typingSpeed = deleting ? 45 : 85;

            setTimeout(typeEffect, typingSpeed);
        }

        typeEffect();
    }


    // =====================================
    // 3. NAVBAR SCROLL EFFECT
    // =====================================

    const navbar = document.getElementById("siteNav");

    function handleNavbarScroll() {

        if (!navbar) return;

        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", handleNavbarScroll);
    handleNavbarScroll();


    // =====================================
    // 4. BACK TO TOP BUTTON
    // =====================================

    const backToTop = document.getElementById("backToTop");

    function handleBackToTopVisibility() {

        if (!backToTop) return;

        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    }

    window.addEventListener("scroll", handleBackToTopVisibility);
    handleBackToTopVisibility();

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
    }


    // =====================================
    // 5. MOBILE NAVBAR AUTO CLOSE
    // =====================================

    const navMenu = document.getElementById("navMenu");

    const navLinks = document.querySelectorAll(
        "#navMenu .nav-link"
    );

    if (navMenu && typeof bootstrap !== "undefined") {

        const collapseInstance =
            bootstrap.Collapse.getOrCreateInstance(navMenu, {
                toggle: false
            });

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                if (window.innerWidth < 992) {
                    collapseInstance.hide();
                }

            });

        });
    }


    // =====================================
    // 6. PROJECT CATEGORY FILTERS
    // =====================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectItems = document.querySelectorAll(".project-item");

    function filterProjects(selectedFilter) {

        projectItems.forEach(function (item) {

            const category = item.getAttribute("data-category");

            if (
                selectedFilter === "all" ||
                category === selectedFilter
            ) {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }

        });
    }

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedFilter = button.getAttribute("data-filter");

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            filterProjects(selectedFilter);

        });

    });


    // =====================================
    // 7. FUTURE REPOSITORY LINKS
    // =====================================

    const futureRepoLinks = document.querySelectorAll(
        "#numpy-repo-link, #employee-python-repo-link, #restaurant-python-repo-link"
    );

    futureRepoLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {
            event.preventDefault();
        });

    });


    // =====================================
    // 8. SMOOTH SCROLL FOR INTERNAL LINKS
    // =====================================

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                event.preventDefault();
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // 9. CONSOLE MESSAGE
    // =====================================

    console.log(
        "Welcome to Prashant Saini's Data Analyst Portfolio!"
    );

});
