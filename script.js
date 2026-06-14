document.addEventListener("DOMContentLoaded", function () {

    // --- LIGHT & DARK TOGGLE ENGINE ---
    const html = document.documentElement;
    const toggleBtn = document.getElementById("themeToggleBtn");
    const sunIcon = toggleBtn.querySelector(".id-sun");
    const moonIcon = toggleBtn.querySelector(".id-moon");

    const savedTheme = localStorage.getItem("jyoti-portfolio-theme") || "dark";
    applyTheme(savedTheme);

    toggleBtn.addEventListener("click", function () {
        const currentTheme = html.getAttribute("data-theme");
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
    });

    function applyTheme(theme) {
        html.setAttribute("data-theme", theme);
        localStorage.setItem("jyoti-portfolio-theme", theme);
        if (theme === "dark") {
            sunIcon.classList.remove("d-none");
            moonIcon.classList.add("d-none");
        } else {
            sunIcon.classList.add("d-none");
            moonIcon.classList.remove("d-none");
        }
    }

    // --- TYPING ANIMATION ---
    const words = ["Software Engineer."];
    let wordIdx = 0, charIdx = 0, isDeleting = false;
    const typingSpan = document.querySelector(".typing-text");

    function typeEffect() {
        const currentWord = words[wordIdx];
        if (isDeleting) {
            typingSpan.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typingSpan.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
        }

        let speed = isDeleting ? 40 : 100;
        if (!isDeleting && charIdx === currentWord.length) {
            speed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            speed = 400;
        }
        setTimeout(typeEffect, speed);
    }
    if (typingSpan) typeEffect();

    // --- SKILL BAR ANIMATION ---
    setTimeout(function () {
        const progressBars = document.querySelectorAll('.animate-bar');
        progressBars.forEach(function (bar) {
            bar.style.width = bar.getAttribute('data-target');
        });
    }, 300);

    // --- AUTO-CLOSE DRAWER MENU IN MOBILE ---
    const navLinks = document.querySelectorAll('.nav-link');
    const navCollapseMenu = document.getElementById('portfolioNav');
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            if (window.innerWidth < 992) {
                const bsCollapse = bootstrap.Collapse.getInstance(navCollapseMenu);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });

    // --- SCROLL REVEAL ANIMATION ---
    const revealTargets = document.querySelectorAll(
        ".section-title, .glass-card, .skill-card, .project-card, .contact-link-card"
    );

    revealTargets.forEach(function (el) {
        el.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealTargets.forEach(function (el) {
        revealObserver.observe(el);
    });

    // --- NAVBAR SHADOW ON SCROLL ---
    const navbar = document.querySelector(".navbar-custom");
    window.addEventListener("scroll", function () {
        if (window.scrollY > 30) {
            navbar.classList.add("navbar-scrolled");
        } else {
            navbar.classList.remove("navbar-scrolled");
        }
    });
});