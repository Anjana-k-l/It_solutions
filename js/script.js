
/* =================================
   1. MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Open and close mobile menu
menuToggle.addEventListener("click", function () {

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.textContent = "☰";

    });

});


// Close menu when switching to desktop width
window.addEventListener("resize", function () {

    if (window.innerWidth > 650) {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    }

});


/* =================================
   2. CONTACT FORM VALIDATION
================================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    // Stop default form submission
    event.preventDefault();


    // Get input values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const message = document.getElementById("message").value.trim();


    // Get error elements
    const nameError = document.getElementById("nameError");

    const emailError = document.getElementById("emailError");

    const mobileError = document.getElementById("mobileError");

    const messageError = document.getElementById("messageError");

    const formSuccess = document.getElementById("formSuccess");


    // Clear previous error messages
    nameError.textContent = "";

    emailError.textContent = "";

    mobileError.textContent = "";

    messageError.textContent = "";

    formSuccess.textContent = "";


    let isValid = true;


    // NAME VALIDATION
    const namePattern = /^[A-Za-z ]{3,50}$/;

    if (!namePattern.test(name)) {

        nameError.textContent =
            "Enter a valid name (3-50 letters).";

        isValid = false;

    }


    // EMAIL VALIDATION
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        emailError.textContent =
            "Please enter a valid email address.";

        isValid = false;

    }


    // MOBILE NUMBER VALIDATION
    const mobilePattern = /^[6-9]\d{9}$/;

    if (!mobilePattern.test(mobile)) {

        mobileError.textContent =
            "Enter a valid 10-digit Indian mobile number.";

        isValid = false;

    }


    // MESSAGE VALIDATION
    if (message.length < 10 || message.length > 500) {

        messageError.textContent =
            "Message must contain 10-500 characters.";

        isValid = false;

    }


    // DISPLAY SUCCESS MESSAGE
    if (isValid) {

        formSuccess.textContent =
            "Thank you! Your details have been validated successfully.";

        contactForm.reset();

    }

});
