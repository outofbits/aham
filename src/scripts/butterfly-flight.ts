/**
 * butterfly-flight.ts
 *
 * Master Seamless Single-Piece Butterfly Architecture:
 * - Single Continuous Element: Zero element handoff, zero DOM swapping, zero snapping.
 * - Perfectly Unskewed: Pure 2D affine transforms. Crisp and undistorted.
 * - Body Parallel to Path: Analytical trajectory tangent keeps spine parallel to flight path.
 * - Wing-Settling Landing Physics: Wings gently fold to rest (36deg down to 0deg) as it docks.
 * - Synchronized Crossfade: Exact 0.35s symmetric opacity handshake into permanent header logo.
 * - Scroll & Interaction Resilient: Dynamically adapts to page scroll and respects user clicks.
 */

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

let currentAnimId: number | null = null;

function initButterflyFlight() {
  if (currentAnimId !== null) {
    cancelAnimationFrame(currentAnimId);
    currentAnimId = null;
  }

  const origin = document.getElementById("hero-butterfly-origin");
  const dock = document.getElementById("header-logo-dock");
  const stage = document.getElementById("butterfly-flight-stage");
  const flightButterfly = document.getElementById("flight-butterfly");
  const cubeTrack = document.getElementById("hero-cube-track");
  const headerImg = dock?.querySelector<HTMLImageElement>(".brand-logo-img");

  if (!origin || !dock || !stage || !flightButterfly) {
    return;
  }

  const bf = flightButterfly;

  // Immediate completion helper (used for reduced motion or user nav clicks)
  function completeFlightImmediately() {
    if (cubeTrack) cubeTrack.classList.add("rotated");
    if (headerImg) headerImg.style.opacity = "1";
    if (dock) dock.classList.add("merged");
    bf.classList.add("docking");
    bf.style.opacity = "0";
    bf.style.display = "none";
    if (stage) stage.style.display = "none";
    if (currentAnimId !== null) {
      cancelAnimationFrame(currentAnimId);
      currentAnimId = null;
    }
  }

  // Respect prefers-reduced-motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    completeFlightImmediately();
    if (stage) stage.style.display = "none";
    return;
  }

  const INITIAL_TILT = -28; // Elegant resting perch tilt towards the flight path
  const IDLE_MS = 3000; // 3.0s idle period: visitor absorbs hero & resting butterfly
  const FLIGHT_MS = 5600; // 5.6s leisurely flight time: slow, peaceful, natural
  const CUBE_ROTATE_DELAY_MS = 450; // Cube turns 450ms after liftoff

  // Header frame starts empty waiting for its docked emblem
  if (headerImg) headerImg.style.opacity = "0";

  // Ensure butterfly has active flight and flapping classes
  const bfStage = bf.querySelector<HTMLElement>(".butterfly-stage");
  if (bfStage) {
    bfStage.classList.add("flapping", "in-flight");
    bfStage.style.setProperty("--flap-angle", "36deg");
  }

  const halfW = (bfStage?.offsetWidth || 260) / 2;
  const halfH = (bfStage?.offsetHeight || 211) / 2;

  function getPerchMetrics() {
    if (!origin || !dock) return null;

    const perchAnchor = origin.querySelector<HTMLElement>(".perch-anchor") || origin;
    const anchorRect = perchAnchor.getBoundingClientRect();
    const dockRect = dock.getBoundingClientRect();

    const startX = anchorRect.left + anchorRect.width / 2;
    const startY = anchorRect.top + anchorRect.height / 2;

    const endX = dockRect.left + dockRect.width / 2;
    const endY = dockRect.top + dockRect.height / 2;

    const bfW = bfStage?.offsetWidth || 260;
    const bfH = bfStage?.offsetHeight || 211;

    // initialScale directly matches the 3D cube perspective projection
    const initialScale = anchorRect.width > 0 ? anchorRect.width / bfW : 1;

    const innerDockW = Math.max(dockRect.width - 8, 28);
    const innerDockH = Math.max(dockRect.height - 8, 28);
    const targetScale = Math.min(innerDockW / bfW, innerDockH / bfH);

    return { startX, startY, endX, endY, initialScale, targetScale };
  }

  // Initial immediate placement on page load: instantly positioned, zero delay, zero skew
  const initialMetrics = getPerchMetrics();
  if (initialMetrics) {
    bf.style.transform = `translate3d(${initialMetrics.startX - halfW}px, ${initialMetrics.startY - halfH}px, 0) scale(${initialMetrics.initialScale}) rotate(${INITIAL_TILT}deg)`;
    bf.classList.add("ready");
    bf.style.opacity = "1";
    stage.style.visibility = "visible";
    stage.style.opacity = "1";
  }

  let startTime: number | null = null;
  let cubeRotated = false;
  let scrollAtLiftoff = 0;

  // Coordinates locked at liftoff
  let flightStartX = initialMetrics?.startX || 0;
  let flightStartY = initialMetrics?.startY || 0;
  let flightInitialScale = initialMetrics?.initialScale || 1;
  let flightTargetScale = initialMetrics?.targetScale || 0.15;

  function step(timestamp: number) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;

    // ── Phase 1: Idle Perch Flap (0 to 3000ms) ───────────────────────────
    if (elapsed < IDLE_MS) {
      // Keep dynamically aligned with hero perch in case of window scroll or resize
      const m = getPerchMetrics();
      if (m) {
        flightStartX = m.startX;
        flightStartY = m.startY;
        flightInitialScale = m.initialScale;
        flightTargetScale = m.targetScale;
        scrollAtLiftoff = window.scrollY;

        // Subtle biological breathing while resting on perch (period = 1500ms, returns to 0 at 3000ms)
        const idleBreath = Math.sin((elapsed / IDLE_MS) * Math.PI * 4) * 1.0;

        bf.style.transform = `translate3d(${m.startX - halfW}px, ${m.startY - halfH + idleBreath}px, 0) scale(${m.initialScale}) rotate(${INITIAL_TILT}deg)`;
      }

      currentAnimId = requestAnimationFrame(step);
      return;
    }

    // ── Phase 2: Organic Soaring Flight (3000ms to 8600ms) ───────────────
    const flightElapsed = elapsed - IDLE_MS;
    const rawProgress = Math.min(flightElapsed / FLIGHT_MS, 1);
    const t = easeInOutCubic(rawProgress);

    // Trigger cube rotation 450ms after liftoff
    if (!cubeRotated && flightElapsed >= CUBE_ROTATE_DELAY_MS) {
      if (cubeTrack) {
        cubeTrack.classList.add("rotated");
      }
      cubeRotated = true;
    }

    // Scroll-resilient vector tracking: dynamically track fixed header dock and page scroll
    const scrollDelta = window.scrollY - scrollAtLiftoff;
    const currentDockRect = dock ? dock.getBoundingClientRect() : null;
    if (!currentDockRect) return;
    const currentEndX = currentDockRect.left + currentDockRect.width / 2;
    const currentEndY = currentDockRect.top + currentDockRect.height / 2;
    const currentStartX = flightStartX;
    const currentStartY = flightStartY - scrollDelta;
    const dx = currentEndX - currentStartX;
    const dy = currentEndY - currentStartY;

    // Continuous, uneven horizontal S-curve across the entire flight:
    // - Soaring crest over the headline text in the first half (-44px)
    // - Gentle, shallow lower trough in the second half (+20px)
    const waveAmp = 44 - 24 * t;
    const sWaveY = -Math.sin(2 * Math.PI * t) * waveAmp;

    // Gentle biological micro-flutter
    const flutterEnvelope = Math.sin(Math.PI * rawProgress);
    const flutterY = Math.sin(rawProgress * Math.PI * 7) * 1.5 * flutterEnvelope;
    const flutterX = Math.cos(rawProgress * Math.PI * 5) * 1.0 * flutterEnvelope;

    const currentX = currentStartX + dx * t + flutterX;
    const currentY = currentStartY + dy * t + sWaveY + flutterY;
    const currentScale = flightInitialScale + (flightTargetScale - flightInitialScale) * t;

    // ── Align Butterfly Body Parallel to the Flight Path ─────────────────
    // Calculate instantaneous tangent vector (dX, dY):
    const dX = dx;
    const dWaveY = -2 * Math.PI * Math.cos(2 * Math.PI * t) * waveAmp + 24 * Math.sin(2 * Math.PI * t);
    const dY = dy + dWaveY;

    // Exact geometric tangent angle pointing head along trajectory:
    const pathTangent = Math.atan2(dX, -dY) * (180 / Math.PI);

    let totalRotation = pathTangent;

    // 1. Liftoff Transition (0 to 18% of flight):
    // Smoothly ease from perched INITIAL_TILT to 100% path tangent with zero liftoff jerk
    const LIFTOFF_TRANSITION = 0.18;
    if (rawProgress < LIFTOFF_TRANSITION) {
      const blend = (1 - Math.cos((rawProgress / LIFTOFF_TRANSITION) * Math.PI)) / 2;
      totalRotation = INITIAL_TILT * (1 - blend) + pathTangent * blend;
    }

    // 2. Docking Approach (80% to 100% of flight):
    // Smoothly flare from the flight path tangent into upright dock alignment (0deg)
    const DOCK_TRANSITION = 0.80;
    if (rawProgress > DOCK_TRANSITION) {
      const dockBlend = (1 - Math.cos(((rawProgress - DOCK_TRANSITION) / (1 - DOCK_TRANSITION)) * Math.PI)) / 2;
      totalRotation = pathTangent * (1 - dockBlend) + 0 * dockBlend;
    }

    // 3. Wing-Settling Landing Physics (88% to 100% of flight):
    // Smoothly fold wings to rest (36deg down to 0deg) as it touches down
    if (rawProgress >= 0.88 && bfStage) {
      const settleProgress = (rawProgress - 0.88) / 0.12;
      const settleAngle = 36 * (1 - easeInOutCubic(settleProgress));
      bfStage.style.setProperty("--flap-angle", `${settleAngle.toFixed(1)}deg`);
    }

    // Pure 2D transform: scale and rotate without any 3D perspective skewing
    bf.style.transform = `translate3d(${currentX - halfW}px, ${currentY - halfH}px, 0) scale(${currentScale}) rotate(${totalRotation}deg)`;

    if (rawProgress < 1) {
      currentAnimId = requestAnimationFrame(step);
    } else {
      // ── Phase 3: Header Docking (8600ms+) ────────────────────────────────
      // Synchronized 0.35s opacity crossfade handshake into permanent header logo
      if (headerImg) {
        headerImg.style.opacity = "1";
      }
      if (dock) {
        dock.classList.add("merged");
      }
      bf.classList.add("docking");
      bf.style.transition = "opacity 0.35s ease";
      bf.style.opacity = "0";

      // Completely hide flight element and stage to eliminate duplicate logos on resize/orientation change
      window.setTimeout(() => {
        bf.style.display = "none";
        if (stage) {
          stage.style.display = "none";
        }
      }, 350);

      currentAnimId = null;
    }
  }

  currentAnimId = requestAnimationFrame(step);

  // User Interaction Acceleration: if user clicks any nav link or CTA, complete immediately
  const userActions = document.querySelectorAll<HTMLElement>("nav a, .hero-actions a");
  userActions.forEach((el) => {
    el.addEventListener("click", completeFlightImmediately, { once: true });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initButterflyFlight);
} else {
  initButterflyFlight();
}

document.addEventListener("astro:page-load", initButterflyFlight);
