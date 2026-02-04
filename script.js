// ========================================
// GSAP Scroll Animation Portfolio
// Using GSAP, ScrollTrigger, and Lenis
// ========================================

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// ========================================
// Initialize Lenis Smooth Scroll
// ========================================
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: "vertical",
  gestureDirection: "vertical",
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

// Connect Lenis to GSAP ScrollTrigger
lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// ========================================
// Hero Section Animations
// ========================================
function initHeroAnimations() {
  const heroTimeline = gsap.timeline({
    defaults: { ease: "power3.out" },
  });

  // Animate title lines
  heroTimeline
    .to(".title-line", {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.2,
    })
    .to(
      ".hero-subtitle",
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
      },
      "-=0.6"
    )
    .to(
      ".scroll-indicator",
      {
        opacity: 1,
        duration: 0.6,
      },
      "-=0.3"
    );

  // Animate background circles
  gsap.to(".circle-1", {
    x: 50,
    y: 30,
    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  gsap.to(".circle-2", {
    x: -30,
    y: -20,
    duration: 6,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  gsap.to(".circle-3", {
    scale: 1.2,
    duration: 5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  // Parallax effect on hero content when scrolling
  gsap.to(".hero-content", {
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 1,
    },
    y: 200,
    opacity: 0,
  });
}

// ========================================
// Spotlight Section (Project Gallery)
// ========================================
function initSpotlightSection() {
  const spotlightSection = document.querySelector(".spotlight");
  const projectIndex = document.querySelector(".project-index h1");
  const projectImgs = document.querySelectorAll(".project-img");
  const projectImagesContainer = document.querySelector(".project-images");
  const projectNames = document.querySelectorAll(".project-names p");
  const projectNamesContainer = document.querySelector(".project-names");
  const progressFill = document.querySelector(".progress-fill");
  const totalProjectCount = projectNames.length;

  // Calculate dimensions
  const spotlightSectionHeight = spotlightSection.offsetHeight;
  const spotlightSectionPadding = parseFloat(
    getComputedStyle(spotlightSection).padding
  );
  const projectIndexHeight = projectIndex.offsetHeight;
  const containerHeight = projectNamesContainer.offsetHeight;
  const imagesHeight = projectImagesContainer.offsetHeight;

  // Calculate movement distances
  const moveDistanceIndex =
    spotlightSectionHeight - spotlightSectionPadding * 2 - projectIndexHeight;
  const moveDistanceNames =
    spotlightSectionHeight - spotlightSectionPadding * 2 - containerHeight;
  const moveDistanceImages = window.innerHeight - imagesHeight;

  // Threshold for image activation (center of viewport)
  const imgActivationThreshold = window.innerHeight / 2;

  // Create ScrollTrigger for spotlight section
  ScrollTrigger.create({
    trigger: ".spotlight",
    start: "top top",
    end: `+=${window.innerHeight * 5}px`,
    pin: true,
    pinSpacing: true,
    scrub: 1,
    onUpdate: (self) => {
      const progress = self.progress;

      // Update progress bar
      gsap.set(progressFill, {
        width: `${progress * 100}%`,
      });

      // Calculate current project index
      const currentIndex = Math.min(
        Math.floor(progress * totalProjectCount) + 1,
        totalProjectCount
      );

      // Update project counter text
      projectIndex.textContent = `${String(currentIndex).padStart(
        2,
        "0"
      )}/${String(totalProjectCount).padStart(2, "0")}`;

      // Animate project index position
      gsap.set(projectIndex, {
        y: progress * moveDistanceIndex,
      });

      // Animate images container
      gsap.set(projectImagesContainer, {
        y: progress * moveDistanceImages,
      });

      // Highlight active image based on viewport center
      projectImgs.forEach((img, index) => {
        const imgRect = img.getBoundingClientRect();
        const imgTop = imgRect.top;
        const imgBottom = imgRect.bottom;

        if (
          imgTop <= imgActivationThreshold &&
          imgBottom >= imgActivationThreshold
        ) {
          gsap.to(img, {
            opacity: 1,
            scale: 1.02,
            duration: 0.3,
          });
          img.classList.add("active");
        } else {
          gsap.to(img, {
            opacity: 0.4,
            scale: 1,
            duration: 0.3,
          });
          img.classList.remove("active");
        }
      });

      // Animate project names
      projectNames.forEach((p, index) => {
        const startProgress = index / totalProjectCount;
        const endProgress = (index + 1) / totalProjectCount;
        const projectProgress = Math.max(
          0,
          Math.min(
            1,
            (progress - startProgress) / (endProgress - startProgress)
          )
        );

        // Move names upward
        gsap.set(p, {
          y: -projectProgress * moveDistanceNames,
        });

        // Change color when actively transitioning
        if (projectProgress > 0 && projectProgress < 1) {
          p.classList.add("active");
          gsap.set(p, { color: "#fff" });
        } else {
          p.classList.remove("active");
          gsap.set(p, { color: "#3a3a3a" });
        }
      });
    },
  });
}

// ========================================
// Features Section (Horizontal Scroll)
// ========================================
function initFeaturesSection() {
  const featuresWrapper = document.querySelector(".features-wrapper");
  const featureCards = document.querySelectorAll(".feature-card");

  // Calculate total scroll distance
  const totalWidth = featuresWrapper.scrollWidth - window.innerWidth;

  // Horizontal scroll animation
  gsap.to(featuresWrapper, {
    x: -totalWidth,
    ease: "none",
    scrollTrigger: {
      trigger: ".features",
      start: "top top",
      end: `+=${totalWidth}px`,
      pin: true,
      scrub: 1,
      anticipatePin: 1,
    },
  });

  // Animate cards on scroll
  featureCards.forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "left 80%",
        end: "left 20%",
        containerAnimation: gsap.to(featuresWrapper, { x: -totalWidth }),
        scrub: 1,
      },
      opacity: 0.3,
      scale: 0.9,
      rotateY: -15,
    });
  });
}

// ========================================
// Text Reveal Section
// ========================================
function initTextReveal() {
  const revealWords = document.querySelectorAll(".reveal-word");

  // Create staggered reveal animation
  gsap.to(revealWords, {
    scrollTrigger: {
      trigger: ".text-reveal",
      start: "top 60%",
      end: "center center",
      scrub: 1,
    },
    y: 0,
    opacity: 1,
    stagger: 0.1,
    ease: "power3.out",
    onUpdate: function () {
      revealWords.forEach((word) => {
        const opacity = parseFloat(gsap.getProperty(word, "opacity"));
        if (opacity > 0.5) {
          word.classList.add("revealed");
        } else {
          word.classList.remove("revealed");
        }
      });
    },
  });

  // Additional glow effect when fully revealed
  ScrollTrigger.create({
    trigger: ".text-reveal",
    start: "center center",
    end: "bottom top",
    onEnter: () => {
      gsap.to(revealWords, {
        textShadow: "0 0 40px rgba(99, 102, 241, 0.5)",
        duration: 0.5,
        stagger: 0.05,
      });
    },
    onLeaveBack: () => {
      gsap.to(revealWords, {
        textShadow: "none",
        duration: 0.5,
      });
    },
  });
}

// ========================================
// Parallax Gallery Section
// ========================================
function initParallaxGallery() {
  // Different parallax speeds for each item
  gsap.to(".parallax-item.item-1", {
    scrollTrigger: {
      trigger: ".parallax-gallery",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
    y: -150,
    ease: "none",
  });

  gsap.to(".parallax-item.item-2", {
    scrollTrigger: {
      trigger: ".parallax-gallery",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
    y: -250,
    ease: "none",
  });

  gsap.to(".parallax-item.item-3", {
    scrollTrigger: {
      trigger: ".parallax-gallery",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
    y: -100,
    ease: "none",
  });

  // Gallery text animation
  gsap.to(".gallery-text h2", {
    scrollTrigger: {
      trigger: ".parallax-gallery",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
    x: 200,
    opacity: 0.3,
    letterSpacing: "0.5em",
  });

  // Scale up images on scroll into view
  gsap.utils.toArray(".parallax-item").forEach((item) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: "top 90%",
        end: "top 50%",
        scrub: 1,
      },
      scale: 0.8,
      opacity: 0,
    });
  });
}

// ========================================
// Outro Section
// ========================================
function initOutroSection() {
  const outroTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".outro",
      start: "top 60%",
      end: "center center",
      scrub: 1,
    },
  });

  outroTimeline
    .to(".outro-text", {
      y: 0,
      opacity: 1,
      duration: 0.8,
    })
    .to(
      ".outro-cta",
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
      },
      "-=0.4"
    );

  // Hover effect enhancement with GSAP
  const outroCta = document.querySelector(".outro-cta");
  outroCta.addEventListener("mouseenter", () => {
    gsap.to(outroCta, {
      scale: 1.05,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  outroCta.addEventListener("mouseleave", () => {
    gsap.to(outroCta, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  });
}

// ========================================
// Image Hover Effects
// ========================================
function initImageHoverEffects() {
  const projectImages = document.querySelectorAll(".project-img");

  projectImages.forEach((img) => {
    const innerImg = img.querySelector("img");

    img.addEventListener("mouseenter", () => {
      gsap.to(innerImg, {
        scale: 1.1,
        duration: 0.6,
        ease: "power2.out",
      });
    });

    img.addEventListener("mouseleave", () => {
      gsap.to(innerImg, {
        scale: 1,
        duration: 0.6,
        ease: "power2.out",
      });
    });
  });
}

// ========================================
// Magnetic Button Effect
// ========================================
function initMagneticEffect() {
  const magneticElements = document.querySelectorAll(".outro-cta, .scroll-indicator");

  magneticElements.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(el, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    el.addEventListener("mouseleave", () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.5)",
      });
    });
  });
}

// ========================================
// Cursor Trail Effect (Optional)
// ========================================
function initCursorTrail() {
  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.5) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    mix-blend-mode: screen;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(cursor);

  document.addEventListener("mousemove", (e) => {
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1,
      ease: "power2.out",
    });
  });

  // Enlarge on interactive elements
  const interactiveElements = document.querySelectorAll(
    "a, button, .project-img, .feature-card, .outro-cta"
  );

  interactiveElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      gsap.to(cursor, {
        scale: 3,
        opacity: 0.8,
        duration: 0.3,
      });
    });

    el.addEventListener("mouseleave", () => {
      gsap.to(cursor, {
        scale: 1,
        opacity: 1,
        duration: 0.3,
      });
    });
  });
}

// ========================================
// Scroll Progress Indicator
// ========================================
function initScrollProgress() {
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #6366f1, #ec4899, #22d3ee);
    z-index: 9999;
    transform-origin: left;
    transform: scaleX(0);
  `;
  document.body.appendChild(progressBar);

  gsap.to(progressBar, {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
    },
  });
}

// ========================================
// Resize Handler
// ========================================
function handleResize() {
  // Refresh ScrollTrigger on resize
  ScrollTrigger.refresh();
}

// ========================================
// Initialize All Animations
// ========================================
function init() {
  // Wait for DOM to be fully loaded
  initHeroAnimations();
  initSpotlightSection();
  initFeaturesSection();
  initTextReveal();
  initParallaxGallery();
  initOutroSection();
  initImageHoverEffects();
  initMagneticEffect();
  initCursorTrail();
  initScrollProgress();

  // Add resize listener with debounce
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(handleResize, 250);
  });
}

// Start animations when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

// ========================================
// GSAP Defaults Configuration
// ========================================
gsap.defaults({
  ease: "power3.out",
  duration: 0.8,
});

// Console welcome message
console.log(
  "%c🚀 GSAP Scroll Animation Portfolio",
  "color: #6366f1; font-size: 16px; font-weight: bold;"
);
console.log(
  "%cPowered by GSAP, ScrollTrigger & Lenis",
  "color: #ec4899; font-size: 12px;"
);
