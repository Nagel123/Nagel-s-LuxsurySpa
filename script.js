// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Animation
gsap.from(".hero-content h1", {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.5
});

gsap.from(".hero-content p", {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 1
});

gsap.from(".btn-modern", {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 1.5
});

// About Section Animation
gsap.from(".about-img img", {
    opacity: 0,
    x: -100,
    duration: 1,
    scrollTrigger: {
        trigger: ".about",
        start: "top 80%"
    }
});

gsap.from(".about-text", {
    opacity: 0,
    x: 100,
    duration: 1,
    scrollTrigger: {
        trigger: ".about",
        start: "top 80%"
    }
});

// Services Animation
gsap.from(".service-card", {
    opacity: 0,
    y: 50,
    duration: 0.5,
    stagger: 0.2,
    scrollTrigger: {
        trigger: ".services",
        start: "top 80%"
    }
});

// Gallery Animation
gsap.from(".gallery-grid img", {
    opacity: 0,
    scale: 0.8,
    duration: 0.5,
    stagger: 0.1,
    scrollTrigger: {
        trigger: ".gallery",
        start: "top 80%"
    }
});

// Contact Animation
gsap.from(".contact-info", {
    opacity: 0,
    x: -100,
    duration: 1,
    scrollTrigger: {
        trigger: ".contact",
        start: "top 80%"
    }
});

gsap.from(".contact-form", {
    opacity: 0,
    x: 100,
    duration: 1,
    scrollTrigger: {
        trigger: ".contact",
        start: "top 80%"
    }
});

// Mobile Navigation Toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    burger.classList.toggle('toggle');
});