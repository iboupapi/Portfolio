import { useEffect } from "react";

export default function usePortfolioEffects() {
  useEffect(() => {
    // =========================
    // REVEAL ON SCROLL
    // =========================
    const reveals = document.querySelectorAll(".reveal, .timeline-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach((el) => observer.observe(el));

    // =========================
    // COUNTER
    // =========================
    function animateCounter(el) {
      const num = parseInt(el.textContent, 10);
      if (isNaN(num)) return;

      const duration = 1200;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        el.textContent = "+" + Math.floor(progress * num);
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    }

    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".stat-num").forEach(animateCounter);
            counterObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    const statContainers = document.querySelectorAll(".about-stats");
    statContainers.forEach((el) => counterObs.observe(el));

    // =========================
    // GLITCH EFFECT
    // =========================
    const name = document.querySelector(".hero-name");
    let glitchTimeout;

    const handleGlitch = () => {
      name.style.textShadow =
        "2px 0 var(--accent), -2px 0 var(--accent2)";
      clearTimeout(glitchTimeout);
      glitchTimeout = setTimeout(() => {
        name.style.textShadow = "";
      }, 200);
    };

    if (name) name.addEventListener("mouseenter", handleGlitch);

    // =========================
    // CUSTOM CURSOR
    // =========================
    const cursor = document.getElementById("cursor");
    const ring = document.getElementById("cursorRing");
    let rafId;
    let running = false;

    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.transform = `translate(${mx - 6}px, ${my - 6}px)`;
      if (!running) {
        running = true;
        animateRing();
      }
    };

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;

    function animateRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      rafId = requestAnimationFrame(animateRing);
    }

    const finePointer = window.matchMedia("(pointer: fine)");
    if (cursor && ring && finePointer.matches) {
      document.addEventListener("mousemove", handleMouseMove);
    }

    // cleanup
    return () => {
      observer.disconnect();
      counterObs.disconnect();
      statContainers.forEach((el) => counterObs.unobserve(el));
      if (name) name.removeEventListener("mouseenter", handleGlitch);
      clearTimeout(glitchTimeout);
      document.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);
}
