document.addEventListener('DOMContentLoaded', ()=>{
  // gsap.registerPlugin(scrollTrigger);
  const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});
})




// PAGE LOAD ANIMATIONS
gsap.from(".navbar", {
  y: -60,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

gsap.from(".hero-title", {
  y: 50,
  opacity: 0,
  duration: 1,
  delay: 0.3,
  ease: "power3.out"
});

gsap.from(".hero-text", {
  y: 40,
  opacity: 0,
  duration: 1,
  delay: 0.5,
  ease: "power3.out"
});

gsap.from(".hero-btn", {
  scale: 0.8,
  opacity: 0,
  duration: 0.8,
  delay: 0.8,
  ease: "back.out(1.7)"
});
gsap.from(".hero-image img", {
  y: 50,
  opacity: 0,
  scale: 0.8,
  duration: 1.2,
  delay: 0.8,
  ease: "back.out(1.7)"
});

// ===== SCROLL TRIGGERED ANIMATIONS =====

// ABOUT SECTION
gsap.from(".about-text > *", {
  scrollTrigger: {
    trigger: ".about",
    start: "top 65%",
  },
  y: 50,
  opacity: 0,
  duration: 3,
  stagger: 0.2,
  ease: "power3.out"
});

gsap.from(".stat", {
  scrollTrigger: {
    trigger: ".about-stats",
    start: "top 70%",
  },
  scale: 0.92,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: "power3.out"
});

gsap.utils.toArray(".service-card").forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 80%", // when card top is 80% from top of viewport
    },
    opacity: 0,
    y: 50,
    duration: 1,
    delay: i * 0.2,
    ease: "power3.out",
  });
});

gsap.utils.toArray(".project-card").forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 85%",
    },
    opacity: 0,
    y: 50,
    duration: 1,
    delay: i * 0.2,
    ease: "power3.out",
  });
});

gsap.utils.toArray(".contact-link").forEach((link, i) => {
  gsap.from(link, {
    scrollTrigger: {
      trigger: link,
      start: "top 90%",
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    delay: i * 0.2,
    ease: "power3.out",
  });
});