// Typing Animation
const words = ["Web Developer", "IT Consultant", "App Developer", "Graphic Designer", "Data Analyst"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedElement = document.getElementById("typed");

function typeEffect() {
    if (!typedElement) return;
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typedElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
        return;
    }
    
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }
    
    setTimeout(typeEffect, isDeleting ? 100 : 150);
}

typeEffect();

// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        hamburger.classList.toggle("active");
    });
}

// Smooth Scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
            // Close mobile menu if open
            if (navLinks) {
                navLinks.classList.remove("active");
            }
        }
    });
});

// Navbar background change on scroll
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        navbar.style.background = "rgba(10, 10, 10, 0.98)";
    } else {
        navbar.style.background = "rgba(10, 10, 10, 0.95)";
    }
});

// Scroll Animation with Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Apply animations to elements
document.querySelectorAll(".skill-category, .service-card, .website-card, .matter-card, .gallery-item").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
});

// Contact Form Handler
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        formStatus.textContent = "Sending message...";
        formStatus.style.color = "#00d9ff";
        
        // Simulate form submission (you can connect to a backend later)
        setTimeout(() => {
            formStatus.textContent = "✓ Message sent successfully! I'll get back to you within 24 hours.";
            formStatus.style.color = "#00ff00";
            contactForm.reset();
            
            setTimeout(() => {
                formStatus.textContent = "";
            }, 5000);
        }, 1500);
    });
}

// Add year to footer automatically
const footerYear = document.querySelector("footer p");
if (footerYear) {
    footerYear.innerHTML = `&copy; ${new Date().getFullYear()} Martin Mutai | Information Technologist | Karatina University`;
}