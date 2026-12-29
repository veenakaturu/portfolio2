// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a navigation link

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// =====================================
// 2. AUTOMATIC CURRENT YEAR
// =====================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =====================================
// 3. SKILL CARD ANIMATIONS
// =====================================

const skillCards = document.querySelectorAll(".skill-card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

skillCards.forEach((card) => {
    observer.observe(card);
});


// =====================================
// 4. PROJECT CARD ANIMATIONS
// =====================================

const projectCards = document.querySelectorAll(".project-card");

const projectObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            projectObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

projectCards.forEach((card) => {
    projectObserver.observe(card);
});


// =====================================
// 5. CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();

    const email = document.getElementById("visitorEmail").value.trim();

    const message = document.getElementById("visitorMessage").value.trim();

    const formMessage = document.getElementById("formMessage");

    // Validate fields

    if (!name || !email || !message) {

        formMessage.textContent = "Please fill in all fields.";
        return;

    }

    // Validate email

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent = "Please enter a valid email address.";
        return;

    }

    // Prepare email

    const subject = encodeURIComponent(
        "Portfolio Contact from " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    const mailtoLink =
        "mailto:himabindunelakuditi@gmail.com" +
        "?subject=" + subject +
        "&body=" + body;

    formMessage.textContent =
        "Opening your email application...";

    window.location.href = mailtoLink;

});


// =====================================
// 6. SCROLL REVEAL ANIMATIONS
// =====================================

const animatedElements = document.querySelectorAll(
    ".timeline-item, .cert-card, .about-content"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

animatedElements.forEach((element) => {
    revealObserver.observe(element);
});



