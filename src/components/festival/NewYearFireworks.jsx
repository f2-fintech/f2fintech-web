import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Box, useMediaQuery } from "@mui/material";
import { createFireworkEngine } from "./fireworkPhysics";
import {
  NEW_YEAR_MIDNIGHT_EVENT,
  NEW_YEAR_PREVIEW_AT_MIDNIGHT,
  useNewYearTheme,
} from "../../config/festivalConfig";

const FIRST_LOAD_SESSION_KEY = "f2_newyear_2027_fw_show_seen";

/**
 * Standalone reusable New Year Firework Show component.
 * Uses ONE pointer-events:none canvas, detects clicks on empty hero space,
 * dims the hero briefly during shows, and respects toggle, mobile, visibility, and reduced motion.
 */
export default function NewYearFireworks({
  heroSelector = '[data-hero-section="true"]',
}) {
  const isMobile = useMediaQuery("(max-width: 767.95px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { isNewYearActive } = useNewYearTheme();

  const canvasRef = useRef(null);
  const [heroDimmed, setHeroDimmed] = useState(false);

  useEffect(() => {
    if (!isNewYearActive || reducedMotion) {
      setHeroDimmed(false);
      return undefined;
    }

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const engine = createFireworkEngine({ isMobile });
    let rafId = null;
    let lastTs = 0;
    let heroVisible = true;
    const timers = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getHeroBounds = () => {
      const heroEl = document.querySelector(heroSelector);
      const rect = heroEl?.getBoundingClientRect();
      if (rect && rect.width > 40) {
        return {
          left: rect.left,
          top: Math.max(0, rect.top),
          width: rect.width,
          bottom: Math.min(window.innerHeight - 12, rect.bottom),
        };
      }
      return {
        left: 0,
        top: 64,
        width: window.innerWidth,
        bottom: window.innerHeight * 0.78,
      };
    };

    const ensureLoop = () => {
      if (document.hidden || !heroVisible || rafId !== null) return;
      lastTs = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    function tick(now) {
      rafId = null;
      if (document.hidden || !heroVisible) return;

      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      const active = engine.step(dt);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      engine.render(ctx);

      if (active) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    const scheduleShow = (durationMs, rocketCount, include2027) => {
      if (!heroVisible || document.hidden) return;
      setHeroDimmed(true);
      const stepMs = Math.floor((durationMs - 1100) / Math.max(1, rocketCount));

      for (let i = 0; i < rocketCount; i += 1) {
        const t = window.setTimeout(() => {
          if (!heroVisible || document.hidden) return;
          const bounds = getHeroBounds();
          const tx = bounds.left + bounds.width * (0.14 + Math.random() * 0.72);
          const ty = Math.max(
            95,
            bounds.top + Math.min(window.innerHeight * 0.42, 340) * (0.2 + Math.random() * 0.65)
          );
          const sx = tx + (Math.random() - 0.5) * 90;
          const sy = Math.min(window.innerHeight - 10, bounds.bottom);
          const is2027Moment = include2027 && i === Math.floor(rocketCount * 0.7);
          engine.launchRocket(sx, sy, tx, ty, {
            burstType: is2027Moment ? "2027" : undefined,
          });
          ensureLoop();
        }, i * stepMs);
        timers.push(t);
      }

      const restoreTimer = window.setTimeout(() => {
        setHeroDimmed(false);
      }, durationMs);
      timers.push(restoreTimer);
    };

    const handleHeroClick = (e) => {
      if (
        e.target.closest(
          'a, button, input, select, textarea, label, [role="button"], [role="tab"], [role="dialog"], [data-no-firework="true"]'
        )
      ) {
        return;
      }
      const heroEl = document.querySelector(heroSelector);
      if (!heroEl || !heroEl.contains(e.target)) return;

      const bounds = getHeroBounds();
      const targetY = Math.min(e.clientY, bounds.bottom - 90);
      if (targetY < 70) return;
      engine.launchRocket(
        e.clientX + (Math.random() - 0.5) * 40,
        Math.min(window.innerHeight - 10, bounds.bottom),
        e.clientX,
        targetY
      );
      ensureLoop();
    };

    const handleMidnight = () => {
      scheduleShow(10000, isMobile ? 11 : 22, true);
    };

    const handleVisibility = () => {
      if (document.hidden && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && heroVisible) {
        ensureLoop();
      }
    };

    let io = null;
    const heroNode = document.querySelector(heroSelector);
    if (heroNode && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([entry]) => {
          heroVisible = entry.isIntersecting;
          if (!heroVisible && rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          } else if (heroVisible && !document.hidden) {
            ensureLoop();
          }
        },
        { threshold: 0.02 }
      );
      io.observe(heroNode);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("click", handleHeroClick, { passive: true });
    window.addEventListener(NEW_YEAR_MIDNIGHT_EVENT, handleMidnight);
    document.addEventListener("visibilitychange", handleVisibility);

    // 10s grand finale immediately on midnight preview, else 6s show once per session
    if (NEW_YEAR_PREVIEW_AT_MIDNIGHT) {
      scheduleShow(10000, isMobile ? 11 : 22, true);
    } else {
      let alreadyPlayed = false;
      try {
        alreadyPlayed = Boolean(window.sessionStorage.getItem(FIRST_LOAD_SESSION_KEY));
      } catch {
        alreadyPlayed = false;
      }
      if (!alreadyPlayed) {
        try {
          window.sessionStorage.setItem(FIRST_LOAD_SESSION_KEY, "1");
        } catch {
          // Ignore storage write errors
        }
        scheduleShow(6000, isMobile ? 6 : 12, true);
      }
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      timers.forEach(window.clearTimeout);
      if (io) io.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("click", handleHeroClick);
      window.removeEventListener(NEW_YEAR_MIDNIGHT_EVENT, handleMidnight);
      document.removeEventListener("visibilitychange", handleVisibility);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setHeroDimmed(false);
    };
  }, [heroSelector, isMobile, isNewYearActive, reducedMotion]);

  if (!isNewYearActive || reducedMotion) return null;

  return (
    <>
      <Box
        aria-hidden="true"
        sx={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 991,
          bgcolor: "rgba(4, 10, 28, 0.36)",
          opacity: heroDimmed ? 1 : 0,
          transition: "opacity 0.55s ease",
        }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1126,
        }}
      />
    </>
  );
}

NewYearFireworks.propTypes = {
  heroSelector: PropTypes.string,
};
