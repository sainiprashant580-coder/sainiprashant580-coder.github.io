/*=========================================
        AOS Animation
=========================================*/

AOS.init({
    duration: 1000,
    once: true
});

/*=========================================
        Typing Effect
=========================================*/

const words = [
    "Aspiring Data Analyst",
    "Python Learner",
    "SQL Enthusiast",
    "Frontend Developer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    const current = words[wordIndex];

    if (!isDeleting) {

        typing.textContent = current.substring(0, charIndex++);

        if (charIndex > current.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typing.textContent = current.substring(0, charIndex--);

        if (charIndex < 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);

}

typeEffect();

/*=========================================
        Sticky Navbar
=========================================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

/*=========================================
        Back To Top Button
=========================================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/*=========================================
        Active Navbar Link
=========================================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("active");

        }

    });

});

/*=========================================
        Smooth Scroll
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({

                behavior: "smooth"

            });

    });

});

/*=========================================
        Dark Mode
=========================================*/

const darkButton = document.createElement("button");

darkButton.innerHTML = "🌙";

darkButton.id = "darkBtn";

document.body.appendChild(darkButton);

darkButton.style.position = "fixed";
darkButton.style.bottom = "90px";
darkButton.style.right = "20px";
darkButton.style.width = "50px";
darkButton.style.height = "50px";
darkButton.style.borderRadius = "50%";
darkButton.style.border = "none";
darkButton.style.background = "#0d6efd";
darkButton.style.color = "white";
darkButton.style.cursor = "pointer";
darkButton.style.zIndex = "999";

darkButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        darkButton.innerHTML = "☀️";

    } else {

        darkButton.innerHTML = "🌙";

    }

});

/*=========================================
        Skill Animation
=========================================*/

const progressBars = document.querySelectorAll(".progress-bar");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.width = entry.target.classList.contains("w-90") ? "90%" :
                entry.target.classList.contains("w-85") ? "85%" :
                entry.target.classList.contains("w-75") ? "75%" :
                "70%";

        }

    });

});

progressBars.forEach(bar => {

    bar.style.width = "0";

    observer.observe(bar);

});

/*=========================================
        Project Hover Animation
=========================================*/

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-15px) rotate(1deg)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) rotate(0deg)";

    });

});

/*=========================================
        Contact Form
=========================================*/

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    form.reset();

});

/*=========================================
        Current Year
=========================================*/

const footer = document.querySelector("footer p");

footer.innerHTML =
`© ${new Date().getFullYear()} Prashant Saini | Aspiring Data Analyst`;

/*=========================================
        Console Welcome
=========================================*/

console.log("%cWelcome to Prashant Saini's Portfolio!",
"color:#0d6efd;font-size:18px;font-weight:bold;");
