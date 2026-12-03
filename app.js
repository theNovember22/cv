/**
 * Developer Portfolio: Battula Bhargav
 * Architecture: Liquid-Glass Black & White Aesthetic
 * Features:
 *  - Cinematic Scroll Reveal for Personal Portrait
 *  - 3D Perspective Tilt, Specular Glare & Magnetic "HIRE ME" CTA
 *  - Yggdrasil World Tree of Knowledge Interactive SVG Engine & Node Focus
 *  - Bespoke Sticky Stacking Card System & IDE Windows
 *  - Infinite Monochrome Skills Marquee
 *  - Dynamic Typing Engine, Toast System & Scrollspy
 */

document.addEventListener("DOMContentLoaded", () => {
  let refreshIdentityVeil = null;
  let refreshEducationTree = null;
  let refreshExperienceRunway = null;
  let refreshAchievementsDeck = null;

  // ==========================================
  // 1. Toast Notification System
  // ==========================================
  const toast = document.getElementById("appleToast");
  const toastMessage = document.getElementById("toastMessage");
  let toastTimeout = null;

  function showToast(message, iconClass = "fa-circle-check") {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    
    const icon = toast.querySelector("i");
    if (icon) {
      icon.className = `fa-solid ${iconClass}`;
    }

    toast.classList.add("show");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  // ==========================================
  // 2. Liquid Glass Theme Toggle (Obsidian Dark & Frost Light)
  // ==========================================
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const body = document.body;

  const currentTheme = localStorage.getItem("bhargav-theme") || "dark";
  if (currentTheme === "light") {
    body.classList.add("light-theme");
    if (themeIcon) {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = body.classList.toggle("light-theme");
      const nextTheme = isLight ? "light" : "dark";
      localStorage.setItem("bhargav-theme", nextTheme);

      if (themeIcon) {
        if (isLight) {
          themeIcon.classList.remove("fa-sun");
          themeIcon.classList.add("fa-moon");
          showToast("Switched to Frosted Monochrome Light", "fa-sun");
        } else {
          themeIcon.classList.remove("fa-moon");
          themeIcon.classList.add("fa-sun");
          showToast("Switched to Obsidian Liquid Glass", "fa-moon");
        }
      }
    });
  }

  // ==========================================
  // 3. Dynamic Typing Text in Hero
  // ==========================================
  const typingTarget = document.getElementById("typingText");
  const roles = [
    "Software Engineer",
    "AI Researcher",
    "Full-Stack Developer",
    "M.Tech CSE Student @ NIT Goa",
    "Problem Solver"
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingDelay = 120;

  function typeEffect() {
    if (!typingTarget) return;
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      typingTarget.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingDelay = 45;
    } else {
      typingTarget.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingDelay = 110;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      typingDelay = 2200; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingDelay = 450; // Pause before new word
    }

    setTimeout(typeEffect, typingDelay);
  }

  if (typingTarget) {
    typeEffect();
  }

  // ==========================================
  // 4. macOS Interactive Code Window Engine
  // ==========================================
  const runCodeBtn = document.getElementById("runCodeBtn");
  const copyCodeBtn = document.getElementById("copyCodeBtn");
  const codeOutputTray = document.getElementById("codeOutputTray");

  if (runCodeBtn && codeOutputTray) {
    runCodeBtn.addEventListener("click", () => {
      codeOutputTray.classList.toggle("show");
      if (codeOutputTray.classList.contains("show")) {
        showToast("Code executed: hireable is TRUE!", "fa-circle-check");
        runCodeBtn.innerHTML = '<i class="fa-solid fa-rotate-right"></i> Reset';
      } else {
        runCodeBtn.innerHTML = '<i class="fa-solid fa-play"></i> Run';
      }
    });
  }

  if (copyCodeBtn) {
    copyCodeBtn.addEventListener("click", () => {
      const codeSnippet = `const developer = {
  name: 'Battula Bhargav',
  title: 'Software Engineer & AI Researcher',
  institution: 'NIT Goa (M.Tech CSE, 2025–2027)',
  experience: 'Former Systems Engineer @ Infosys',
  coreSkills: ['C/C++', 'Python', 'React.js', 'PyTorch', 'MongoDB', 'SQL', 'DSA'],
  leetCodeProblems: '300+ Solved',
  gateCSE: 'AIR 10139 (Top ~6%)',
  amazonMLSS: 'Selected Participant 2024',
  hardWorker: true,
  problemSolver: true,
  hireable: function() {
    return this.hardWorker && this.problemSolver && this.coreSkills.length >= 5;
  }
};`;

      navigator.clipboard.writeText(codeSnippet).then(() => {
        showToast("Object copied to clipboard!", "fa-copy");
      }).catch(() => {
        showToast("Copied code to clipboard!", "fa-check");
      });
    });
  }

  // ==========================================
  // 5. Cinematic Photo Scroll Reveal Engine
  // ==========================================
  const photoContainer = document.getElementById("photoRevealContainer");
  const photoVeil = document.getElementById("photoVeil");
  const photoImg = document.getElementById("photoImg");

  function updatePhotoScrollReveal() {
    if (!photoContainer || !photoVeil) return;
    if (window.innerWidth < 768) {
      photoVeil.style.transition = "opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), backdrop-filter 0.75s ease";
      photoVeil.style.opacity = "0";
      photoVeil.style.backdropFilter = "blur(0px)";
      photoVeil.style.webkitBackdropFilter = "blur(0px)";
      photoVeil.classList.add("revealed");
      if (photoImg) photoImg.style.transform = "scale(1) translateY(0px)";
      return;
    }

    const rect = photoContainer.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Start dissolving when element enters viewport from bottom
    // Fully clear when element is well in view
    const triggerBottom = windowHeight * 0.95;
    const triggerTop = windowHeight * 0.35;

    let progress = (triggerBottom - rect.top) / (triggerBottom - triggerTop);
    progress = Math.min(Math.max(progress, 0), 1);

    const veilOpacity = 1 - progress;
    const blurPx = (1 - progress) * 36;
    const scale = 0.93 + progress * 0.07;
    const translateY = (1 - progress) * 20;

    photoVeil.style.opacity = veilOpacity.toFixed(3);
    photoVeil.style.backdropFilter = `blur(${blurPx.toFixed(1)}px)`;
    photoVeil.style.webkitBackdropFilter = `blur(${blurPx.toFixed(1)}px)`;

    if (photoImg) {
      photoImg.style.transform = `scale(${scale.toFixed(3)}) translateY(${translateY.toFixed(1)}px)`;
    }

    if (progress >= 0.95) {
      photoVeil.classList.add("revealed");
    } else {
      photoVeil.classList.remove("revealed");
    }
  }

  refreshIdentityVeil = () => {
    if (!photoVeil) return;
    if (window.innerWidth < 768) {
      photoVeil.style.opacity = "0.85";
      photoVeil.style.backdropFilter = "blur(18px)";
      photoVeil.style.webkitBackdropFilter = "blur(18px)";
      requestAnimationFrame(() => {
        setTimeout(updatePhotoScrollReveal, 60);
      });
    } else {
      updatePhotoScrollReveal();
    }
  };

  window.addEventListener("scroll", updatePhotoScrollReveal, { passive: true });
  updatePhotoScrollReveal();

  // ==========================================
  // 6. Photo 3D Perspective Tilt & Glare & Magnetic "HIRE ME"
  // ==========================================
  const photoFrame = document.getElementById("photoLiquidFrame");
  const photoGlare = document.getElementById("photoGlare");
  const hireMePill = document.getElementById("hireMePill");

  if (photoFrame) {
    photoFrame.addEventListener("mousemove", (e) => {
      const rect = photoFrame.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const deltaX = (x - centerX) / centerX;
      const deltaY = (y - centerY) / centerY;

      // 3D Perspective Tilt
      const tiltX = -deltaY * 12;
      const tiltY = deltaX * 12;
      photoFrame.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`;

      // Dynamic Glare Reflection
      if (photoGlare) {
        photoGlare.style.opacity = "0.75";
        photoGlare.style.transform = `translate(${(-deltaX * 35).toFixed(1)}px, ${(-deltaY * 35).toFixed(1)}px)`;
      }

      // Magnetic "HIRE ME" CTA tracking
      if (hireMePill) {
        const moveX = deltaX * 24;
        const moveY = deltaY * 24;
        hireMePill.style.transform = `translate(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px) scale(1)`;
      }
    });

    photoFrame.addEventListener("mouseleave", () => {
      photoFrame.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      if (photoGlare) {
        photoGlare.style.opacity = "0.55";
        photoGlare.style.transform = "translate(0, 0)";
      }
      if (hireMePill) {
        hireMePill.style.transform = "translate(0, 0) scale(1)";
      }
    });
  }

  // ==========================================
  // 7. Yggdrasil Tree of Knowledge Interactive Engine (Leaves & Stems)
  // ==========================================
  const yggdrasilStage = document.getElementById("yggdrasilStage");
  const yggdrasilLeafWrappers = document.querySelectorAll(".yggdrasil-leaf-wrapper");
  const treeSection = document.getElementById("education");
  const treePaths = document.querySelectorAll(".tree-trunk-core, .tree-branch, .tree-stem, .tree-root");

  // A. SVG Branch & Stem Drawing on Scroll Entry
  let treeDrawn = false;
  function triggerTreeAnimation() {
    if (treeDrawn) return;
    treeDrawn = true;
    treePaths.forEach((path, idx) => {
      try {
        const length = path.getTotalLength ? path.getTotalLength() : 800;
        path.style.strokeDasharray = length + " " + length;
        path.style.strokeDashoffset = length;
        path.style.transition = "stroke-dashoffset 1.8s cubic-bezier(0.16, 1, 0.3, 1)";
        setTimeout(() => {
          path.style.strokeDashoffset = "0";
        }, idx * 70);
      } catch (err) {
        path.style.strokeDashoffset = "0";
      }
    });
  }

  const treeScrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          triggerTreeAnimation();
        }
      });
    },
    { threshold: 0.05, rootMargin: "150px 0px" }
  );

  if (treeSection) {
    treeScrollObserver.observe(treeSection);
  }
  refreshEducationTree = () => {
    treeDrawn = false;
    triggerTreeAnimation();
  };

  // B. Interactive Branch, Stem & Leaf Focus (Desktop Hover + Mobile Tap)
  yggdrasilLeafWrappers.forEach((wrapper) => {
    const nodeKey = wrapper.getAttribute("data-node");
    const num = nodeKey ? nodeKey.replace("node-", "") : "";
    const branch = document.getElementById("branch-" + num);
    const stem = document.getElementById("stem-" + num);
    const stemNode = document.getElementById("stem-node-" + num);
    const mBranch = document.getElementById("m-branch-" + num);
    const mStem = document.getElementById("m-stem-" + num);
    const mNode = document.getElementById("m-node-" + num);

    function setLeafHighlight(active) {
      if (yggdrasilStage) yggdrasilStage.classList.toggle("has-hover", active);
      wrapper.classList.toggle("hovered", active);
      if (branch) branch.classList.toggle("active-branch", active);
      if (stem) stem.classList.toggle("active-stem", active);
      if (stemNode) stemNode.classList.toggle("active-stem-node", active);
      if (mBranch) mBranch.classList.toggle("active-branch", active);
      if (mStem) mStem.classList.toggle("active-stem", active);
      if (mNode) mNode.classList.toggle("active-stem-node", active);
    }

    wrapper.addEventListener("mouseenter", () => setLeafHighlight(true));
    wrapper.addEventListener("mouseleave", () => setLeafHighlight(false));
    wrapper.addEventListener("click", () => {
      if (window.innerWidth < 768) {
        const wasHovered = wrapper.classList.contains("hovered");
        yggdrasilLeafWrappers.forEach((w) => {
          const n = (w.getAttribute("data-node") || "").replace("node-", "");
          w.classList.remove("hovered");
          document.getElementById("m-branch-" + n)?.classList.remove("active-branch");
          document.getElementById("m-stem-" + n)?.classList.remove("active-stem");
          document.getElementById("m-node-" + n)?.classList.remove("active-stem-node");
        });
        if (yggdrasilStage) yggdrasilStage.classList.remove("has-hover");
        if (!wasHovered) setLeafHighlight(true);
      }
    });
  });

  // ==========================================
  // 8. Skills Category Filter
  // ==========================================
  const skillFilterBtns = document.querySelectorAll(".skill-filter-btn");
  const skillCards = document.querySelectorAll("#skillsGrid .skill-box-card, .skill-card");

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      skillFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-category");

      skillCards.forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        if (category === "all" || cardCat === category) {
          card.style.display = "flex";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0) scale(1)";
          }, 20);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(10px) scale(0.95)";
          setTimeout(() => {
            card.style.display = "none";
          }, 250);
        }
      });
    });
  });

  // ==========================================
  // 8B. MovieGo+ Liquid Glass Interactive Hover Light Spotlight
  // ==========================================
  const navElement = document.getElementById("navbar");
  const navSpotlight = document.getElementById("navSpotlight");

  if (navElement && navSpotlight) {
    navElement.addEventListener("mousemove", (e) => {
      const rect = navElement.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      navSpotlight.style.setProperty("--mouse-x", `${x.toFixed(2)}%`);
      navSpotlight.style.setProperty("--mouse-y", `${y.toFixed(2)}%`);
    });

    navElement.addEventListener("mouseenter", () => {
      navSpotlight.classList.add("active");
    });

    navElement.addEventListener("mouseleave", () => {
      navSpotlight.classList.remove("active");
    });
  }

  // Interactive Apple macOS Liquid Glass Specular Glare Tracking
  const glassSurfaces = document.querySelectorAll(
    ".airport-stop-marker, .airport-glass-panel, .code-window, .abusaid-project-card, .identity-metric-pod, .skill-box-card, .playing-card, .contact-letter-surface"
  );
  glassSurfaces.forEach((surface) => {
    surface.addEventListener("mousemove", (e) => {
      const rect = surface.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      surface.style.setProperty("--mx", `${x.toFixed(1)}%`);
      surface.style.setProperty("--my", `${y.toFixed(1)}%`);
    });
  });

  // ==========================================
  // 13. Reveal Elements Observer
  // ==========================================
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ==========================================
  // 9 & 11. Desktop/iPad Scrollspy + Mobile-Only Multipage Router & Dock
  // ==========================================
  const MOBILE_BREAKPOINT = 768;
  const pageViews = document.querySelectorAll(".page-view");
  const navLinks = document.querySelectorAll(".nav-link");
  const dockItems = document.querySelectorAll(".mobile-dock .dock-item[data-route]");
  const dockMoreItems = document.querySelectorAll(".dock-more-item[data-route]");
  const dockMoreBtn = document.getElementById("dockMoreBtn");
  const dockMorePopover = document.getElementById("dockMorePopover");
  const MORE_ROUTES = new Set(["skills", "education", "achievements"]);
  const ROUTE_ALIASES = { about: "identity" };
  const VALID_ROUTES = new Set(Array.from(pageViews, (sec) => sec.id));

  function isMobileViewport() {
    return window.innerWidth < MOBILE_BREAKPOINT;
  }

  function setDockMoreState(open) {
    if (!dockMorePopover || !dockMoreBtn) return;
    dockMorePopover.classList.toggle("open", open);
    dockMorePopover.setAttribute("aria-hidden", (!open).toString());
    dockMoreBtn.setAttribute("aria-expanded", open.toString());
    dockMoreBtn.classList.toggle("open", open);
  }

  function resolveRoute(rawHash) {
    const cleaned = (rawHash || "").replace(/^#/, "").trim().toLowerCase();
    const mapped = ROUTE_ALIASES[cleaned] || cleaned;
    return VALID_ROUTES.has(mapped) ? mapped : "hero";
  }

  function revealActivePage(targetSection) {
    if (!targetSection) return;
    targetSection.querySelectorAll(".reveal").forEach((el) => {
      el.classList.add("active");
      revealObserver.unobserve(el);
    });
  }

  function syncRouteNavigation(routeId) {
    navLinks.forEach((link) => {
      const href = (link.getAttribute("href") || "").replace(/^#/, "").toLowerCase();
      const target = ROUTE_ALIASES[href] || href;
      link.classList.toggle("active", target === routeId);
    });

    dockItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("data-route") === routeId);
    });

    dockMoreItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("data-route") === routeId);
    });

    if (dockMoreBtn) {
      dockMoreBtn.classList.toggle("active", MORE_ROUTES.has(routeId));
    }
  }

  function scrollSpy() {
    if (isMobileViewport()) return;
    const scrollPos = window.scrollY + 140;
    let activeId = "hero";

    pageViews.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        activeId = section.id;
      }
    });

    syncRouteNavigation(activeId);
  }

  function navigateTo(rawRoute, options = {}) {
    const routeId = resolveRoute(rawRoute);
    const targetSection = document.getElementById(routeId);

    if (!isMobileViewport()) {
      setDockMoreState(false);
      if (targetSection && options.scrollToSection !== false) {
        targetSection.scrollIntoView({ behavior: options.instant ? "auto" : "smooth", block: "start" });
      }
      syncRouteNavigation(routeId);
      if (options.updateHash !== false) {
        const targetHash = `#${routeId}`;
        try {
          if (options.replace) history.replaceState(null, "", targetHash);
          else history.pushState(null, "", targetHash);
        } catch (err) {
          window.location.hash = targetHash;
        }
      }
      return;
    }

    pageViews.forEach((section) => {
      section.classList.toggle("active", section.id === routeId);
    });

    revealActivePage(targetSection);
    syncRouteNavigation(routeId);
    setDockMoreState(false);

    if (options.updateHash !== false) {
      const targetHash = `#${routeId}`;
      if (window.location.hash !== targetHash) {
        try {
          if (options.replace) {
            history.replaceState(null, "", targetHash);
          } else {
            history.pushState(null, "", targetHash);
          }
        } catch (err) {
          window.location.hash = targetHash;
        }
      }
    }

    if (options.scrollToTop !== false) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    requestAnimationFrame(() => {
      if (routeId === "identity" && typeof refreshIdentityVeil === "function") {
        refreshIdentityVeil();
      }
      if (routeId === "education" && typeof refreshEducationTree === "function") {
        refreshEducationTree();
      }
      if (routeId === "experience" && typeof refreshExperienceRunway === "function") {
        refreshExperienceRunway();
      }
      if (routeId === "achievements" && typeof refreshAchievementsDeck === "function") {
        refreshAchievementsDeck();
      }
    });
  }

  function syncViewportMode() {
    if (isMobileViewport()) {
      navigateTo(window.location.hash || "#hero", {
        replace: true,
        updateHash: Boolean(window.location.hash),
        scrollToTop: false
      });
    } else {
      setDockMoreState(false);
      scrollSpy();
      requestAnimationFrame(() => {
        if (typeof refreshExperienceRunway === "function") {
          refreshExperienceRunway();
        }
      });
    }
  }

  window.addEventListener("scroll", scrollSpy, { passive: true });
  window.addEventListener("resize", () => {
    syncViewportMode();
  }, { passive: true });

  if (dockMoreBtn && dockMorePopover) {
    dockMoreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setDockMoreState(!dockMorePopover.classList.contains("open"));
    });

    document.addEventListener("click", (e) => {
      if (dockMorePopover.classList.contains("open") && !e.target.closest(".mobile-dock-wrap")) {
        setDockMoreState(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && dockMorePopover.classList.contains("open")) {
        setDockMoreState(false);
      }
    });
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const rawHref = link.getAttribute("href");
    if (!rawHref || rawHref === "#") return;
    const cleaned = rawHref.slice(1).trim().toLowerCase();
    const mapped = ROUTE_ALIASES[cleaned] || cleaned;
    if (!VALID_ROUTES.has(mapped)) return;

    e.preventDefault();
    navigateTo(mapped);
  });

  window.addEventListener("hashchange", () => {
    navigateTo(window.location.hash, { updateHash: false });
  });

  // ==========================================
  // 10. Back to Top Button
  // ==========================================
  const backToTopBtn = document.getElementById("backToTop");
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 450) {
        backToTopBtn.classList.add("show");
      } else {
        backToTopBtn.classList.remove("show");
      }
    }, { passive: true });

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // ==========================================
  // 14. Career Airport Journey Controller (Minimal Scroll-Controlled Aircraft)
  // ==========================================
  const airportSection = document.getElementById("experience");
  const airportGuidePath = document.getElementById("airportGuidePath");
  const airportActiveTrail = document.getElementById("airportActiveTrail");
  const airportAircraft = document.getElementById("airportAircraft");

  const airportBeacons = [
    document.getElementById("airportBeacon1"),
    document.getElementById("airportBeacon2"),
    document.getElementById("airportBeacon3"),
    document.getElementById("airportBeacon4")
  ];

  const airportTerminals = [
    document.getElementById("airport-term-1"),
    document.getElementById("airport-term-2"),
    document.getElementById("airport-term-3"),
    document.getElementById("airport-term-4")
  ];

  const transitSteps = [
    document.getElementById("transit-step-1"),
    document.getElementById("transit-step-2"),
    document.getElementById("transit-step-3"),
    document.getElementById("transit-step-4")
  ];

  if (airportSection && airportGuidePath && airportActiveTrail && airportAircraft) {
    let totalRunwayLength = 0;

    function initAirportRunway() {
      try {
        totalRunwayLength = airportGuidePath.getTotalLength();
        airportActiveTrail.style.strokeDasharray = totalRunwayLength + " " + totalRunwayLength;
        airportActiveTrail.style.strokeDashoffset = totalRunwayLength;
      } catch (err) {
        console.warn("Runway calculation error:", err);
      }
    }

    initAirportRunway();
    window.addEventListener("resize", initAirportRunway);

    const gateRatios = [0.05, 0.35, 0.65, 0.95];
    let ticking = false;

    let mobileAccordionInitialized = false;

    function syncMobileTerminalHints() {
      airportTerminals.forEach((card) => {
        if (!card) return;
        const hintLabel = card.querySelector(".mobile-tap-hint span");
        if (hintLabel) {
          hintLabel.textContent = card.classList.contains("terminal-open") ? "Tap to collapse" : "Tap to inspect";
        }
      });
    }

    function updateAirportJourney() {
      ticking = false;

      // On tablet / mobile, runway SVG is hidden and career stops act as an interactive accordion timeline
      if (window.innerWidth <= 1024) {
        if (!mobileAccordionInitialized) {
          airportTerminals.forEach((card) => {
            if (card) card.classList.remove("terminal-open");
          });
          mobileAccordionInitialized = true;
          syncMobileTerminalHints();
        }
        return;
      }

      if (mobileAccordionInitialized) {
        airportTerminals.forEach((card) => {
          if (card) card.classList.remove("terminal-open");
        });
        mobileAccordionInitialized = false;
      }

      if (!totalRunwayLength) {
        initAirportRunway();
        if (!totalRunwayLength) return;
      }

      const rect = airportSection.getBoundingClientRect();
      const sectionHeight = airportSection.offsetHeight;
      const viewportHeight = window.innerHeight;
      const maxScroll = sectionHeight - viewportHeight;

      if (maxScroll <= 0) return;

      const scrollDist = -rect.top;
      let rawProgress = scrollDist / maxScroll;
      let progress = Math.max(0, Math.min(1, rawProgress));

      // 1. Update Active Flight Runway
      const strokeOffset = totalRunwayLength * (1 - progress);
      airportActiveTrail.style.strokeDashoffset = strokeOffset;

      // 2. Position & Rotate Minimal Aircraft
      const currentLength = progress * totalRunwayLength;
      const pt = airportGuidePath.getPointAtLength(currentLength);
      const delta = 2;
      const ptAhead = airportGuidePath.getPointAtLength(Math.min(totalRunwayLength, currentLength + delta));
      const ptBehind = airportGuidePath.getPointAtLength(Math.max(0, currentLength - delta));
      const angleRad = Math.atan2(ptAhead.y - ptBehind.y, ptAhead.x - ptBehind.x);
      const angleDeg = angleRad * (180 / Math.PI);

      airportAircraft.setAttribute("transform", "translate(" + pt.x + ", " + pt.y + ") rotate(" + angleDeg + ")");

      // 3. Determine Active Destination Gate (0 to 3)
      let activeGateIndex = 0;
      if (progress < 0.25) {
        activeGateIndex = 0;
      } else if (progress < 0.52) {
        activeGateIndex = 1;
      } else if (progress < 0.78) {
        activeGateIndex = 2;
      } else {
        activeGateIndex = 3;
      }

      // 4. Update Departure-Board Transit Bar
      transitSteps.forEach((pill, idx) => {
        if (!pill) return;
        if (idx === activeGateIndex) {
          pill.classList.add("active");
          pill.classList.remove("passed");
        } else if (idx < activeGateIndex) {
          pill.classList.remove("active");
          pill.classList.add("passed");
        } else {
          pill.classList.remove("active", "passed");
        }
      });

      // 5. Update Gate Beacons along SVG
      airportBeacons.forEach((beacon, idx) => {
        if (!beacon) return;
        if (idx === activeGateIndex) {
          beacon.classList.add("active");
        } else {
          beacon.classList.remove("active");
        }
        if (idx <= activeGateIndex) {
          beacon.classList.add("passed");
        } else {
          beacon.classList.remove("passed");
        }
      });

      // 6. Highlight Active Destination Terminal Card
      airportTerminals.forEach((card, idx) => {
        if (!card) return;
        if (idx === activeGateIndex) {
          card.classList.add("active-dest");
        } else {
          card.classList.remove("active-dest");
        }
      });
    }

    function onAirportScroll() {
      if (!ticking) {
        requestAnimationFrame(updateAirportJourney);
        ticking = true;
      }
    }

    window.addEventListener("scroll", onAirportScroll, { passive: true });
    window.addEventListener("resize", updateAirportJourney, { passive: true });
    refreshExperienceRunway = () => {
      initAirportRunway();
      updateAirportJourney();
    };
    updateAirportJourney();

    // Click airport stop on mobile/tablet to toggle accordion panel
    airportTerminals.forEach((card) => {
      if (!card) return;
      card.addEventListener("click", (e) => {
        if (window.innerWidth <= 1024 && !e.target.closest("a")) {
          card.classList.toggle("terminal-open");
          syncMobileTerminalHints();
        }
      });
    });

    airportBeacons.forEach((beacon, idx) => {
      if (!beacon) return;
      beacon.addEventListener("click", () => {
        const sectionTop = airportSection.offsetTop;
        const maxScroll = airportSection.offsetHeight - window.innerHeight;
        const targetScroll = sectionTop + (gateRatios[idx] * maxScroll);
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      });
    });
  }


  // ==========================================
  // 15. Personal Developer Desk & Expandable Form Controller
  // ==========================================
  const toggleContactFormBtn = document.getElementById("toggleContactFormBtn");
  const closeDeskFormBtn = document.getElementById("closeDeskFormBtn");
  const deskFormPanel = document.getElementById("deskFormPanel");
  const contactForm = document.getElementById("contactForm");

  function toggleDeskForm() {
    if (!deskFormPanel) return;
    const isExpanded = deskFormPanel.classList.toggle("active");
    deskFormPanel.setAttribute("aria-hidden", (!isExpanded).toString());
    if (toggleContactFormBtn) {
      toggleContactFormBtn.setAttribute("aria-expanded", isExpanded.toString());
      if (isExpanded) {
        toggleContactFormBtn.classList.add("active");
        setTimeout(() => {
          deskFormPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 150);
      } else {
        toggleContactFormBtn.classList.remove("active");
      }
    }
  }

  function closeDeskForm() {
    if (!deskFormPanel) return;
    deskFormPanel.classList.remove("active");
    deskFormPanel.setAttribute("aria-hidden", "true");
    if (toggleContactFormBtn) {
      toggleContactFormBtn.setAttribute("aria-expanded", "false");
      toggleContactFormBtn.classList.remove("active");
    }
  }

  if (toggleContactFormBtn) {
    toggleContactFormBtn.addEventListener("click", toggleDeskForm);
  }

  if (closeDeskFormBtn) {
    closeDeskFormBtn.addEventListener("click", closeDeskForm);
  }

  // Handle Note Submission
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName")?.value.trim() || "";
      const email = document.getElementById("contactEmail")?.value.trim() || "";
      const subject = document.getElementById("contactSubject")?.value.trim() || "Portfolio Opportunity";
      const message = document.getElementById("contactMessage")?.value.trim() || "";

      if (!name || !email || !message) {
        showToast("Please fill in all fields", "fa-triangle-exclamation");
        return;
      }

      showToast("Thank you, " + name + "! Opening email client...", "fa-paper-plane");

      const recipient = "battulabhargav222@gmail.com";
      const fullSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject} - from ${name}`);
      const bodyContent = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\n---\nSent from Battula Bhargav Portfolio Desk`
      );
      const mailtoUrl = `mailto:${recipient}?subject=${fullSubject}&body=${bodyContent}`;

      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 500);

      contactForm.reset();
      setTimeout(() => {
        closeDeskForm();
      }, 1500);
    });
  }

  // ==========================================
  // 16. Mobile Interactive Decks: Projects, Skills Filter, Flight Radar & Fanned Playing Cards
  // ==========================================

  // A. Mobile Featured Projects Deck Switcher
  const projectCards = Array.from(document.querySelectorAll("#projectsStack .sticky-card"));
  const projPills = Array.from(document.querySelectorAll(".mobile-proj-pill"));
  const projPrevBtn = document.getElementById("projPrevBtn");
  const projNextBtn = document.getElementById("projNextBtn");
  const projCounter = document.getElementById("projCounter");
  const projectsStackEl = document.getElementById("projectsStack");
  let activeProjIdx = 0;

  function setActiveMobileProject(nextIdx) {
    if (!projectCards.length) return;
    activeProjIdx = ((nextIdx % projectCards.length) + projectCards.length) % projectCards.length;
    projectCards.forEach((card, i) => {
      card.classList.toggle("is-active-mobile-proj", i === activeProjIdx);
    });
    projPills.forEach((pill, i) => {
      pill.classList.toggle("active", i === activeProjIdx);
    });
    if (projCounter) {
      projCounter.textContent = `0${activeProjIdx + 1} / 0${projectCards.length}`;
    }
  }

  projPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      setActiveMobileProject(Number(pill.getAttribute("data-proj-idx") || 0));
    });
  });
  if (projPrevBtn) projPrevBtn.addEventListener("click", () => setActiveMobileProject(activeProjIdx - 1));
  if (projNextBtn) projNextBtn.addEventListener("click", () => setActiveMobileProject(activeProjIdx + 1));

  if (projectsStackEl) {
    let projTouchStartX = 0;
    projectsStackEl.addEventListener("touchstart", (e) => {
      projTouchStartX = e.changedTouches[0]?.clientX || 0;
    }, { passive: true });
    projectsStackEl.addEventListener("touchend", (e) => {
      if (window.innerWidth >= 768) return;
      const dx = (e.changedTouches[0]?.clientX || 0) - projTouchStartX;
      if (Math.abs(dx) > 48) {
        setActiveMobileProject(dx < 0 ? activeProjIdx + 1 : activeProjIdx - 1);
      }
    }, { passive: true });
  }
  setActiveMobileProject(0);

  // B. Mobile Skills Filter
  const mobileSkillTabs = Array.from(document.querySelectorAll(".mobile-skill-tab"));
  const uniqueSkillCards = Array.from(document.querySelectorAll(".skill-box-card:not(.skill-marquee-clone)"));

  mobileSkillTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const cat = tab.getAttribute("data-skill-cat") || "all";
      mobileSkillTabs.forEach((t) => t.classList.toggle("active", t === tab));
      uniqueSkillCards.forEach((card) => {
        const cats = (card.getAttribute("data-skill-cat") || "").split(/\s+/);
        const match = cat === "all" || cats.includes(cat);
        card.classList.toggle("mobile-skill-hidden", !match);
      });
    });
  });

  // C. Mobile Flight Radar Arc + Animated Aircraft
  const mobileFlightGuide = document.getElementById("mobileFlightGuide");
  const mobileFlightTrail = document.getElementById("mobileFlightTrail");
  const mobileAircraft = document.getElementById("mobileAircraft");
  const mobileFlightBeacons = [
    document.getElementById("mBeacon1"),
    document.getElementById("mBeacon2"),
    document.getElementById("mBeacon3"),
    document.getElementById("mBeacon4")
  ];
  const mobileFlightChips = Array.from(document.querySelectorAll(".m-flight-chip"));
  const mobileAirportTerms = [
    document.getElementById("airport-term-1"),
    document.getElementById("airport-term-2"),
    document.getElementById("airport-term-3"),
    document.getElementById("airport-term-4")
  ];
  const MOBILE_GATE_RATIOS = [0.02, 0.34, 0.67, 0.99];
  let activeMobileGate = 0;

  function selectMobileFlightGate(gateIdx, openTerminal = true) {
    activeMobileGate = Math.max(0, Math.min(3, gateIdx));
    if (mobileFlightGuide && mobileFlightTrail && mobileAircraft) {
      try {
        const len = mobileFlightGuide.getTotalLength();
        const ratio = MOBILE_GATE_RATIOS[activeMobileGate];
        const drawLen = len * ratio;
        mobileFlightTrail.style.strokeDasharray = `${len} ${len}`;
        mobileFlightTrail.style.strokeDashoffset = `${Math.max(0, len - drawLen)}`;
        const pt = mobileFlightGuide.getPointAtLength(drawLen);
        const ahead = mobileFlightGuide.getPointAtLength(Math.min(len, drawLen + 2));
        const deg = Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * (180 / Math.PI);
        mobileAircraft.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
      } catch (err) {
        // Ignore SVG measurement errors while hidden
      }
    }

    mobileFlightBeacons.forEach((b, i) => {
      if (!b) return;
      b.classList.toggle("active", i === activeMobileGate);
      b.classList.toggle("passed", i <= activeMobileGate);
    });
    mobileFlightChips.forEach((chip, i) => {
      chip.classList.toggle("active", i === activeMobileGate);
    });
    if (openTerminal) {
      mobileAirportTerms.forEach((card, i) => {
        if (!card) return;
        card.classList.toggle("terminal-open", i === activeMobileGate);
        card.classList.toggle("active-dest", i === activeMobileGate);
      });
    } else {
      mobileAirportTerms.forEach((card, i) => {
        if (!card) return;
        card.classList.toggle("active-dest", i === activeMobileGate);
      });
    }
    mobileAirportTerms.forEach((card) => {
      const hintLabel = card?.querySelector(".mobile-tap-hint span");
      if (hintLabel) {
        hintLabel.textContent = card.classList.contains("terminal-open") ? "Tap to collapse" : "Tap to inspect";
      }
    });
  }

  mobileFlightChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const idx = Number(chip.getAttribute("data-gate-idx") || 0);
      const targetCard = mobileAirportTerms[idx];
      const alreadyOpen = Boolean(targetCard && targetCard.classList.contains("terminal-open") && idx === activeMobileGate);
      selectMobileFlightGate(idx, !alreadyOpen);
      if (alreadyOpen && targetCard) {
        targetCard.classList.remove("terminal-open");
        const hintLabel = targetCard.querySelector(".mobile-tap-hint span");
        if (hintLabel) hintLabel.textContent = "Tap to inspect";
      }
    });
  });
  mobileAirportTerms.forEach((card, i) => {
    if (!card) return;
    card.addEventListener("click", () => {
      if (window.innerWidth < 768) {
        selectMobileFlightGate(i, false);
      }
    });
  });

  const prevRefreshExp = refreshExperienceRunway;
  refreshExperienceRunway = () => {
    if (typeof prevRefreshExp === "function") prevRefreshExp();
    if (window.innerWidth < 768) {
      selectMobileFlightGate(activeMobileGate, false);
    }
  };
  selectMobileFlightGate(0, false);

  // D. Playing Cards Interactive Fanned Deck on Mobile (< 768px)
  const playingCards = Array.from(document.querySelectorAll(".playing-card"));
  const cardsFanSpread = document.getElementById("cardsFanSpread");
  const mobileCardPills = Array.from(document.querySelectorAll(".mobile-card-pill"));
  const cardPrevBtn = document.getElementById("cardPrevBtn");
  const cardNextBtn = document.getElementById("cardNextBtn");
  let activeMobileCardIdx = 2; // Start centered on NCC 'C' Certificate

  function renderMobilePlayingCardDeck() {
    if (window.innerWidth >= 768) {
      playingCards.forEach((c) => {
        c.classList.remove("m-deck-active", "m-deck-p1", "m-deck-m1", "m-deck-p2", "m-deck-m2");
      });
      return;
    }

    const n = playingCards.length;
    playingCards.forEach((card, idx) => {
      card.classList.remove("m-deck-active", "m-deck-p1", "m-deck-m1", "m-deck-p2", "m-deck-m2", "card-lifted");
      let diff = idx - activeMobileCardIdx;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      if (diff === 0) {
        card.classList.add("m-deck-active", "card-lifted");
      } else if (diff === 1) {
        card.classList.add("m-deck-p1");
      } else if (diff === -1) {
        card.classList.add("m-deck-m1");
      } else if (diff >= 2) {
        card.classList.add("m-deck-p2");
      } else {
        card.classList.add("m-deck-m2");
      }
    });

    mobileCardPills.forEach((pill, i) => {
      pill.classList.toggle("active", i === activeMobileCardIdx);
    });
  }

  function setMobilePlayingCard(nextIdx) {
    if (!playingCards.length) return;
    activeMobileCardIdx = ((nextIdx % playingCards.length) + playingCards.length) % playingCards.length;
    renderMobilePlayingCardDeck();
  }

  refreshAchievementsDeck = renderMobilePlayingCardDeck;

  mobileCardPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      setMobilePlayingCard(Number(pill.getAttribute("data-card-idx") || 0));
    });
  });
  if (cardPrevBtn) cardPrevBtn.addEventListener("click", () => setMobilePlayingCard(activeMobileCardIdx - 1));
  if (cardNextBtn) cardNextBtn.addEventListener("click", () => setMobilePlayingCard(activeMobileCardIdx + 1));

  if (cardsFanSpread) {
    let cardTouchStartX = 0;
    cardsFanSpread.addEventListener("touchstart", (e) => {
      cardTouchStartX = e.changedTouches[0]?.clientX || 0;
    }, { passive: true });
    cardsFanSpread.addEventListener("touchend", (e) => {
      if (window.innerWidth >= 768) return;
      const dx = (e.changedTouches[0]?.clientX || 0) - cardTouchStartX;
      if (Math.abs(dx) > 40) {
        setMobilePlayingCard(dx < 0 ? activeMobileCardIdx + 1 : activeMobileCardIdx - 1);
      }
    }, { passive: true });
  }

  playingCards.forEach((card, idx) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      if (window.innerWidth < 768) {
        setMobilePlayingCard(idx);
      } else if (window.matchMedia("(hover: none)").matches) {
        const isLifted = card.classList.contains("card-lifted");
        playingCards.forEach((c) => c.classList.remove("card-lifted"));
        if (!isLifted) card.classList.add("card-lifted");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".playing-card") && window.matchMedia("(hover: none)").matches && window.innerWidth >= 768) {
      playingCards.forEach((c) => c.classList.remove("card-lifted"));
    }
  });

  window.addEventListener("resize", renderMobilePlayingCardDeck, { passive: true });
  renderMobilePlayingCardDeck();

  // ==========================================
  // 17. Portrait Doodle & "By Day / By Night" Persona Switcher
  // ==========================================
  const personaLayers = Array.from(document.querySelectorAll("#portraitDoodleSvg .doodle-layer"));
  const personaTagLeft = document.getElementById("personaTagLeft");
  const personaTagRight = document.getElementById("personaTagRight");
  const personaSwitchRow = document.getElementById("personaSwitchRow");
  const PERSONA_MODES = [
    { left: "active learning nerd", leftColor: "#0A84FF", right: "late-night debugger", rightColor: "#FF9F0A" },
    { left: "espresso builder", leftColor: "#30D158", right: "cinema enthusiast", rightColor: "#FF375F" },
    { left: "ncc corporal", leftColor: "#FF9F0A", right: "puzzle solver", rightColor: "#BF5AF2" },
    { left: "clean code purist", leftColor: "#64D2FF", right: "curious tinkerer", rightColor: "#FF453A" }
  ];
  let personaIdx = 0;

  function applyPersonaMode(nextIdx) {
    personaIdx = ((nextIdx % PERSONA_MODES.length) + PERSONA_MODES.length) % PERSONA_MODES.length;
    const mode = PERSONA_MODES[personaIdx];
    personaLayers.forEach((layer, idx) => {
      layer.classList.toggle("active", idx === personaIdx);
    });
    if (personaTagLeft) {
      personaTagLeft.textContent = mode.left;
      personaTagLeft.style.color = mode.leftColor;
    }
    if (personaTagRight) {
      personaTagRight.textContent = mode.right;
      personaTagRight.style.color = mode.rightColor;
    }
  }

  if (personaLayers.length && personaTagLeft && personaTagRight) {
    applyPersonaMode(0);
    setInterval(() => applyPersonaMode(personaIdx + 1), 2800);
    if (personaSwitchRow) {
      personaSwitchRow.addEventListener("click", () => applyPersonaMode(personaIdx + 1));
    }
  }

  // ==========================================
  // 18. Interactive "Water My Studio Plant!" (Drag or Tap)
  // ==========================================
  const studioPlantStage = document.getElementById("studioPlantStage");
  const plantDropZone = document.getElementById("plantDropZone");
  const wateringCanBtn = document.getElementById("wateringCanBtn");
  const plantStageLabel = document.getElementById("plantStageLabel");
  const canHintText = document.getElementById("canHintText");
  let plantStage = 1;
  let waterAnimTimer = null;

  function triggerWaterPlant() {
    if (!studioPlantStage) return;
    plantStage = plantStage >= 4 ? 1 : plantStage + 1;
    studioPlantStage.setAttribute("data-stage", String(plantStage));
    studioPlantStage.classList.remove("watering");
    void studioPlantStage.offsetWidth;
    studioPlantStage.classList.add("watering");

    if (waterAnimTimer) clearTimeout(waterAnimTimer);
    waterAnimTimer = setTimeout(() => {
      studioPlantStage.classList.remove("watering");
    }, 750);

    if (plantStageLabel) {
      plantStageLabel.textContent = `stage ${plantStage} of 4`;
    }
    if (canHintText) {
      canHintText.textContent = plantStage === 4 ? "bloomed!" : "again!";
    }
    if (plantStage === 4) {
      showToast("Studio plant bloomed! Thanks for visiting.", "fa-seedling");
    }
  }

  if (wateringCanBtn && plantDropZone) {
    wateringCanBtn.addEventListener("dragstart", (e) => {
      e.dataTransfer?.setData("text/plain", "water");
      wateringCanBtn.classList.add("dragging");
    });
    wateringCanBtn.addEventListener("dragend", () => {
      wateringCanBtn.classList.remove("dragging");
    });
    plantDropZone.addEventListener("dragover", (e) => {
      e.preventDefault();
      plantDropZone.classList.add("drop-hover");
    });
    plantDropZone.addEventListener("dragleave", () => {
      plantDropZone.classList.remove("drop-hover");
    });
    plantDropZone.addEventListener("drop", (e) => {
      e.preventDefault();
      plantDropZone.classList.remove("drop-hover");
      triggerWaterPlant();
    });
    wateringCanBtn.addEventListener("click", triggerWaterPlant);
    plantDropZone.addEventListener("click", triggerWaterPlant);
    wateringCanBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerWaterPlant();
      }
    });
  }

  syncViewportMode();
  if (!isMobileViewport() && window.location.hash) {
    navigateTo(window.location.hash, { replace: true, instant: true });
  }

});
