
// ==========================================
// 1. SCROLL REVEAL ANIMATIONS
// ==========================================

// Select all the elements we want to animate
const revealElements = document.querySelectorAll(
    ".hero-content, .hero-image, .featured, .coffee-card, .about-image, .about-content, .contact, .footer"
);

// This observer checks when an element enters the screen
const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        // If the element is visible
        if (entry.isIntersecting) {

            // Add the "show" class to make it appear
            entry.target.classList.add("show");

            // Stop observing it after it appears
            revealObserver.unobserve(entry.target);
        }
    });

}, {
    threshold: 0.15
});

// Apply the observer to every selected element
revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});


// ==========================================
// 2. MOBILE HAMBURGER MENU
// ==========================================

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Only run this if the hamburger button exists
if (menuButton && navLinks) {

    // Open and close the navigation menu
 menuButton.addEventListener("click", () => {

    navLinks.classList.toggle("active");
    menuButton.classList.toggle("active");

    // Update accessibility information
    const isOpen = navLinks.classList.contains("active");
    menuButton.setAttribute("aria-expanded", isOpen);

});

    // Close the menu when a navigation link is clicked
    navLinks.querySelectorAll("a").forEach((link) => {

       link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuButton.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
});

    });
}


// ==========================================
// 3. INTERACTIVE COFFEE CARDS
// ==========================================

// Select all coffee cards
const coffeeCards = document.querySelectorAll(".coffee-card");

coffeeCards.forEach((card) => {

    // Make each card respond to a click
    card.addEventListener("click", () => {

        // Check whether this card is already selected
        const isSelected = card.classList.contains("selected");

        // Remove selection from all cards
        coffeeCards.forEach((otherCard) => {
            otherCard.classList.remove("selected");
        });

        // Select the clicked card if it wasn't selected
        if (!isSelected) {
            card.classList.add("selected");
        }

    });

});


// ==========================================
// 4. BACK TO TOP BUTTON
// ==========================================

// Find the back-to-top button
const backToTop = document.querySelector(".back-to-top");

if (backToTop) {

    // Listen for scrolling
    window.addEventListener("scroll", () => {

        // Show the button after scrolling 400 pixels
        if (window.scrollY > 400) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }

    });

    // Scroll smoothly to the top when clicked
    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ==========================================
// 5. NEWSLETTER FORM VALIDATION
// ==========================================

// Find the newsletter form
const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", (event) => {

        // Prevent the page from refreshing
        event.preventDefault();

        // Get the email entered by the visitor
        const emailInput = newsletterForm.querySelector("input");
        const email = emailInput.value.trim();

        // A simple email format check
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailPattern.test(email)) {

            alert("Thank you for joining the CozyCoffee family! ☕");

            // Clear the input after successful validation
            newsletterForm.reset();

        } else {

            alert("Please enter a valid email address.");

        }

    });

}
