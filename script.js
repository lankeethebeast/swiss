// Countdown Timer
const countdown = () => {
    const countDate = new Date("June 11, 2026 00:00:00").getTime();
    const now = new Date().getTime();
    const gap = countDate - now;

    // Time calculations
    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    // Calculate the numbers
    const textDay = Math.floor(gap / day);
    const textHour = Math.floor((gap % day) / hour);
    const textMinute = Math.floor((gap % hour) / minute);
    const textSecond = Math.floor((gap % minute) / second);

    // Update the DOM
    document.getElementById("days").innerText = textDay < 10 ? "0" + textDay : textDay;
    document.getElementById("hours").innerText = textHour < 10 ? "0" + textHour : textHour;
    document.getElementById("minutes").innerText = textMinute < 10 ? "0" + textMinute : textMinute;
    document.getElementById("seconds").innerText = textSecond < 10 ? "0" + textSecond : textSecond;

    if (gap < 0) {
        document.getElementById("countdown").innerHTML = "<h2>THE TOURNAMENT HAS BEGUN!</h2>";
    }
};

// Update countdown every second
setInterval(countdown, 1000);
countdown();

// Navbar Scroll Effect
window.addEventListener("scroll", () => {
    const nav = document.getElementById("main-nav");
    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});

// Mobile Menu Toggle
const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");

if (mobileMenu) {
    mobileMenu.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        mobileMenu.classList.toggle("is-active");
    });
}

// Form Submission (Simulated)
const fanForm = document.getElementById("fan-form");
if (fanForm) {
    fanForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = e.target.querySelector("input").value;
        alert(`Hopp Schwiiz! Thanks for joining our community, ${email}. We'll keep you posted!`);
        e.target.reset();
    });
}

// Simple Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
        }
    });
}, observerOptions);

document.querySelectorAll(".section-title, .venue-card, .countdown-item").forEach(el => {
    el.style.opacity = "0";
    observer.observe(el);
});
