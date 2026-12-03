/* KAVIQ Website Interactivity
 * - Persistent Light / Dark Theme Switch (matches KAVIQ in-app toggle)
 * - Mobile Navigation Drawer
 * - Hero Device Preview Switcher
 * - Drill Category Filter
 * - Live Playable Reflex Mini-Arena (Start Lights + 3x3 Reflex Wall)
 */

(function () {
  "use strict";

  // 1. Persistent Light / Dark Theme Toggle
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("kaviq-theme");
  const initialTheme = savedTheme === "light" ? "light" : "dark";
  root.setAttribute("data-theme", initialTheme);

  function updateThemeIcons(theme) {
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode");
      btn.setAttribute("title", theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode");
      btn.textContent = theme === "dark" ? "☀️" : "🌙";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateThemeIcons(root.getAttribute("data-theme") || "dark");

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("kaviq-theme", next);
        updateThemeIcons(next);
      });
    });

    // 2. Mobile Nav Toggle
    const menuBtn = document.querySelector("[data-menu-toggle]");
    const navLinks = document.querySelector("[data-nav-links]");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // 3. Hero Device Preview Switcher
    const showcaseTabs = document.querySelectorAll("[data-showcase-tab]");
    const showcaseImgs = document.querySelectorAll("[data-showcase-img]");
    const showcaseTitle = document.getElementById("showcase-caption-title");
    const showcaseDesc = document.getElementById("showcase-caption-desc");

    showcaseTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-showcase-tab");
        showcaseTabs.forEach((t) => {
          t.classList.toggle("active", t === tab);
          t.setAttribute("aria-selected", String(t === tab));
        });
        showcaseImgs.forEach((img) => {
          img.classList.toggle("active", img.getAttribute("data-showcase-img") === target);
        });
        if (showcaseTitle) showcaseTitle.textContent = tab.getAttribute("data-title") || "";
        if (showcaseDesc) showcaseDesc.textContent = tab.getAttribute("data-desc") || "";
      });
    });

    // 4. Drill Category Filter
    const filterBtns = document.querySelectorAll("[data-drill-filter]");
    const drillCards = document.querySelectorAll("[data-drill-category]");
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-drill-filter");
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        drillCards.forEach((card) => {
          const match = cat === "all" || card.getAttribute("data-drill-category") === cat;
          card.classList.toggle("hidden", !match);
        });
      });
    });

    // 5. Playable Mini-Arena
    initMiniArena();
  });

  function tierForMs(ms) {
    if (ms <= 165) return "LEGEND TIER • TOP 1%";
    if (ms <= 190) return "PRO TIER • TOP 5%";
    if (ms <= 220) return "ELITE TIER • TOP 15%";
    if (ms <= 260) return "PLATINUM TIER • TOP 35%";
    if (ms <= 310) return "GOLD TIER";
    return "SILVER TIER • WARMING UP";
  }

  function initMiniArena() {
    const modeBtns = document.querySelectorAll("[data-arena-mode]");
    const panels = document.querySelectorAll("[data-arena-panel]");
    if (!modeBtns.length) return;

    // Mode Switcher
    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-arena-mode");
        modeBtns.forEach((b) => b.classList.toggle("active", b === btn));
        panels.forEach((p) => p.classList.toggle("active", p.getAttribute("data-arena-panel") === mode));
        resetStartLights();
        stopReflexWall();
      });
    });

    // --- START LIGHTS ENGINE ---
    const bulbs = Array.from(document.querySelectorAll("[data-bulb]"));
    const pad = document.getElementById("lights-pad");
    const padTitle = document.getElementById("lights-pad-title");
    const padSub = document.getElementById("lights-pad-sub");
    const statusEl = document.getElementById("lights-status");
    const valueEl = document.getElementById("lights-value");
    const tierEl = document.getElementById("lights-tier");
    const pbEl = document.getElementById("arena-stat-pb");
    const lastEl = document.getElementById("arena-stat-last");

    let lightsState = "idle"; // idle | staging | go | done | false
    let lightsTimers = [];
    let goTime = 0;
    let bestLightsMs = null;

    function clearLightsTimers() {
      lightsTimers.forEach((id) => clearTimeout(id));
      lightsTimers = [];
    }

    function setLitBulbs(count) {
      bulbs.forEach((b, idx) => b.classList.toggle("lit", idx < count));
    }

    function resetStartLights() {
      clearLightsTimers();
      lightsState = "idle";
      setLitBulbs(0);
      if (!pad) return;
      pad.className = "lights-pad";
      padTitle.textContent = "Tap to Stage Lights";
      padSub.textContent = "React the instant all 5 coral lights go out";
      statusEl.textContent = "START LIGHTS • VISUAL REACTION";
      valueEl.textContent = "Ready";
      tierEl.textContent = "Tap the pad below to start";
    }

    function beginStartLights() {
      clearLightsTimers();
      lightsState = "staging";
      setLitBulbs(0);
      pad.className = "lights-pad state-staging";
      padTitle.textContent = "HOLD STEADY...";
      padSub.textContent = "Do not tap until the lights go out";
      statusEl.textContent = "STAGING SEQUENCE";
      valueEl.textContent = "•••";
      tierEl.textContent = "Watch the 5-signal bar";

      for (let i = 1; i <= 5; i++) {
        lightsTimers.push(setTimeout(() => setLitBulbs(i), i * 520));
      }

      const holdDelay = 5 * 520 + 750 + Math.floor(Math.random() * 1950);
      lightsTimers.push(
        setTimeout(() => {
          setLitBulbs(0);
          lightsState = "go";
          goTime = performance.now();
          pad.className = "lights-pad state-go";
          padTitle.textContent = "GO! TAP NOW!";
          padSub.textContent = "Lights out — fire!";
          statusEl.textContent = "LIGHTS OUT";
          valueEl.textContent = "GO!";
          tierEl.textContent = "Measuring...";
        }, holdDelay)
      );
    }

    if (pad) {
      pad.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (lightsState === "idle" || lightsState === "done" || lightsState === "false") {
          beginStartLights();
        } else if (lightsState === "staging") {
          clearLightsTimers();
          lightsState = "false";
          setLitBulbs(5);
          pad.className = "lights-pad state-false";
          padTitle.textContent = "False Start — Tap to Retry";
          padSub.textContent = "You jumped before lights out";
          statusEl.textContent = "PENALTY • JUMPED START";
          valueEl.textContent = "EARLY";
          tierEl.textContent = "Stay disciplined under pressure";
        } else if (lightsState === "go") {
          const ms = Math.max(100, Math.round(performance.now() - goTime));
          lightsState = "done";
          pad.className = "lights-pad";
          padTitle.textContent = "Tap to Run Again";
          padSub.textContent = "On iPhone, KAVIQ samples at 120Hz ProMotion";
          statusEl.textContent = "REACTION TIME";
          valueEl.textContent = ms + " ms";
          tierEl.textContent = tierForMs(ms);
          if (lastEl) lastEl.textContent = ms + " ms";
          if (bestLightsMs === null || ms < bestLightsMs) {
            bestLightsMs = ms;
            if (pbEl) pbEl.textContent = bestLightsMs + " ms";
          }
        }
      });
    }

    // --- REFLEX WALL 3x3 ENGINE ---
    const wallPods = Array.from(document.querySelectorAll("[data-wall-pod]"));
    const wallStartBtn = document.getElementById("wall-start-btn");
    const wallTimeEl = document.getElementById("wall-time");
    const wallHitsEl = document.getElementById("wall-hits");
    const wallAvgEl = document.getElementById("wall-avg");

    let wallRunning = false;
    let wallActiveIdx = -1;
    let wallLitAt = 0;
    let wallSplits = [];
    let wallEndAt = 0;
    let wallRaf = null;
    let bestWallHits = 0;

    function clearWallPods() {
      wallPods.forEach((p) => {
        p.classList.remove("lit", "miss");
      });
      wallActiveIdx = -1;
    }

    function pickNextPod() {
      let next = Math.floor(Math.random() * wallPods.length);
      if (next === wallActiveIdx) next = (next + 1 + Math.floor(Math.random() * (wallPods.length - 1))) % wallPods.length;
      clearWallPods();
      wallActiveIdx = next;
      wallPods[next].classList.add("lit");
      wallLitAt = performance.now();
    }

    function stopReflexWall() {
      wallRunning = false;
      if (wallRaf) cancelAnimationFrame(wallRaf);
      wallRaf = null;
      clearWallPods();
      if (wallStartBtn) {
        wallStartBtn.disabled = false;
        wallStartBtn.textContent = "Start 15s Burst";
      }
    }

    function tickWall() {
      if (!wallRunning) return;
      const remain = Math.max(0, (wallEndAt - performance.now()) / 1000);
      if (wallTimeEl) wallTimeEl.textContent = remain.toFixed(1) + "s";
      if (remain <= 0) {
        stopReflexWall();
        if (wallSplits.length > bestWallHits) {
          bestWallHits = wallSplits.length;
        }
        if (wallStartBtn) wallStartBtn.textContent = "Play Again (" + wallSplits.length + " Hits)";
        return;
      }
      wallRaf = requestAnimationFrame(tickWall);
    }

    if (wallStartBtn) {
      wallStartBtn.addEventListener("click", () => {
        wallSplits = [];
        wallRunning = true;
        if (wallHitsEl) wallHitsEl.textContent = "0";
        if (wallAvgEl) wallAvgEl.textContent = "—";
        wallStartBtn.disabled = true;
        wallStartBtn.textContent = "LIVE — HIT LIT PODS!";
        wallEndAt = performance.now() + 15000;
        pickNextPod();
        tickWall();
      });
    }

    wallPods.forEach((pod, idx) => {
      pod.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (!wallRunning) return;
        if (idx === wallActiveIdx) {
          const split = Math.round(performance.now() - wallLitAt);
          wallSplits.push(split);
          if (wallHitsEl) wallHitsEl.textContent = String(wallSplits.length);
          const avg = Math.round(wallSplits.reduce((a, b) => a + b, 0) / wallSplits.length);
          if (wallAvgEl) wallAvgEl.textContent = avg + "ms";
          pickNextPod();
        } else {
          pod.classList.add("miss");
          setTimeout(() => pod.classList.remove("miss"), 140);
        }
      });
    });
  }
})();
