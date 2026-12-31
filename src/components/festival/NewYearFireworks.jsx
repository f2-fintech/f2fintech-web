import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Box, useMediaQuery } from "@mui/material";
import { Sparkles } from "lucide-react";
import { createFireworkEngine } from "./fireworkPhysics";
import {
  NEW_YEAR_MIDNIGHT_2027_TIMESTAMP,
  NEW_YEAR_MIDNIGHT_EVENT,
  NEW_YEAR_PREVIEW_AT_MIDNIGHT,
  useNewYearTheme,
} from "../../config/festivalConfig";

const NEW_YEAR_WISHES = [
  "We wish you good health, happiness and prosperity in 2027.",
  "We wish you financial freedom and the confidence to achieve more.",
  "We wish you smarter financial choices and a secure future.",
  "We wish you success in every financial goal you pursue.",
  "We wish you a year of growth, abundance and new beginnings.",
];

const WISH_VISIBLE_MS = 2000;

const WISH_POSITIONS = [
  { top: { xs: "18%", sm: "20%" }, left: { xs: "5%", sm: "6%" }, right: "auto", bottom: "auto", transform: "none" },
  { top: { xs: "28%", sm: "24%" }, right: { xs: "5%", sm: "7%" }, left: "auto", bottom: "auto", transform: "none" },
  { bottom: { xs: "22%", sm: "26%" }, left: { xs: "5%", sm: "8%" }, top: "auto", right: "auto", transform: "none" },
  { top: { xs: "44%", sm: "46%" }, left: "50%", right: "auto", bottom: "auto", transform: "translateX(-50%)" },
  { bottom: { xs: "14%", sm: "18%" }, right: { xs: "5%", sm: "8%" }, top: "auto", left: "auto", transform: "none" },
];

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
  const [activeWish, setActiveWish] = useState(null);

  useEffect(() => {
    if (!isNewYearActive || reducedMotion) {
      setHeroDimmed(false);
      setActiveWish(null);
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

      // Flash the 5 curated 2027 wishes briefly (~2s each) synced with the firework show
      const wishSpacingMs = Math.max(
        WISH_VISIBLE_MS,
        Math.floor(durationMs / NEW_YEAR_WISHES.length)
      );
      NEW_YEAR_WISHES.forEach((wish, idx) => {
        const showTimer = window.setTimeout(() => {
          if (!heroVisible || document.hidden) return;
          setActiveWish({
            text: wish,
            pos: WISH_POSITIONS[idx % WISH_POSITIONS.length],
            id: idx,
          });
        }, idx * wishSpacingMs);
        timers.push(showTimer);
      });

      const restoreTimer = window.setTimeout(() => {
        setHeroDimmed(false);
        setActiveWish(null);
      }, Math.max(durationMs, NEW_YEAR_WISHES.length * wishSpacingMs));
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

    // Fireworks only launch when it is actually New Year 2027 (or midnight preview),
    // never before New Year while the countdown is still ticking.
    const isNewYearArrived =
      NEW_YEAR_PREVIEW_AT_MIDNIGHT || Date.now() >= NEW_YEAR_MIDNIGHT_2027_TIMESTAMP;
    if (isNewYearArrived) {
      scheduleShow(10000, isMobile ? 11 : 22, true);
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
      setActiveWish(null);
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
      {activeWish && (
        <Box
          key={activeWish.id}
          role="status"
          aria-live="polite"
          sx={{
            position: "fixed",
            top: activeWish.pos.top,
            bottom: activeWish.pos.bottom,
            left: activeWish.pos.left,
            right: activeWish.pos.right,
            transform: activeWish.pos.transform,
            zIndex: 1127,
            pointerEvents: "none",
            overflow: "hidden",
            display: "inline-flex",
            alignItems: "center",
            gap: 1.15,
            maxWidth: { xs: "252px", sm: "300px", md: "326px" },
            px: { xs: 1.65, sm: 2 },
            py: { xs: 0.95, sm: 1.1 },
            borderRadius: "16px",
            textAlign: "left",
            background:
              "linear-gradient(135deg, rgba(10, 18, 42, 0.84) 0%, rgba(23, 45, 112, 0.80) 60%, rgba(15, 23, 42, 0.86) 100%)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1px solid rgba(251, 191, 36, 0.62)",
            boxShadow:
              "0 14px 32px rgba(2, 6, 23, 0.45), 0 0 22px rgba(251, 191, 36, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
            fontFamily: "Poppins",
            animation: activeWish.pos.transform === "translateX(-50%)"
              ? "nyWishFadeCenter 2s cubic-bezier(0.22, 1, 0.36, 1) both"
              : "nyWishFadeCorner 2s cubic-bezier(0.22, 1, 0.36, 1) both",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: "-65%",
              width: "45%",
              height: "100%",
              background:
                "linear-gradient(115deg, transparent 0%, rgba(254, 240, 138, 0.24) 50%, transparent 100%)",
              transform: "skewX(-20deg)",
              animation: "nyWishSheen 1.6s ease-out 0.12s forwards",
            },
            "@keyframes nyWishSheen": {
              "0%": { left: "-65%" },
              "100%": { left: "130%" },
            },
            "@keyframes nyWishFadeCenter": {
              "0%": { opacity: 0, transform: "translate(-50%, 10px) scale(0.92)" },
              "18%": { opacity: 1, transform: "translate(-50%, 0) scale(1)" },
              "82%": { opacity: 1, transform: "translate(-50%, 0) scale(1)" },
              "100%": { opacity: 0, transform: "translate(-50%, -8px) scale(0.96)" },
            },
            "@keyframes nyWishFadeCorner": {
              "0%": { opacity: 0, transform: "translateY(10px) scale(0.92)" },
              "18%": { opacity: 1, transform: "translateY(0) scale(1)" },
              "82%": { opacity: 1, transform: "translateY(0) scale(1)" },
              "100%": { opacity: 0, transform: "translateY(-8px) scale(0.96)" },
            },
          }}
        >
          <Box
            sx={{
              width: { xs: 28, sm: 32 },
              height: { xs: 28, sm: 32 },
              borderRadius: "50%",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                "radial-gradient(circle, rgba(251, 191, 36, 0.28) 0%, rgba(251, 191, 36, 0.08) 100%)",
              border: "1px solid rgba(251, 191, 36, 0.55)",
              boxShadow: "0 0 12px rgba(251, 191, 36, 0.28)",
            }}
          >
            <Sparkles
              size={14}
              color="#fde047"
              aria-hidden="true"
            />
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.2, minWidth: 0 }}>
            <Box
              component="span"
              sx={{
                fontSize: "0.56rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                background: "linear-gradient(90deg, #fde047 0%, #fbbf24 55%, #f59e0b 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                lineHeight: 1.2,
              }}
            >
              2027 Wish · F2 Fintech
            </Box>
            <Box
              component="span"
              sx={{
                color: "#f8fafc",
                fontWeight: 500,
                fontSize: { xs: "0.7rem", sm: "0.78rem", md: "0.81rem" },
                lineHeight: 1.38,
                letterSpacing: "0.01em",
              }}
            >
              {activeWish.text}
            </Box>
          </Box>
        </Box>
      )}
    </>
  );
}

NewYearFireworks.propTypes = {
  heroSelector: PropTypes.string,
};
