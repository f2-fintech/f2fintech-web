import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Box, Container, Stack, Typography } from "@mui/material";
import gsap from "gsap";
import { Sparkles } from "lucide-react";
import { MIDNIGHT_PALETTE, MIDNIGHT_SCHEDULE } from "./midnightTheme";

function getIstCountdownParts(nowMs, forceMidnight = false) {
  if (forceMidnight || nowMs >= MIDNIGHT_SCHEDULE.midnightMs) {
    return { reachedMidnight: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diff = Math.max(0, MIDNIGHT_SCHEDULE.midnightMs - nowMs);
  const totalSec = Math.floor(diff / 1000);
  return {
    reachedMidnight: false,
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

const pad2 = (n) => String(n).padStart(2, "0");

function FlipDigitTile({ value, label }) {
  const prevRef = useRef(value);
  const flipRef = useRef(null);

  useEffect(() => {
    if (prevRef.current !== value && flipRef.current) {
      gsap.fromTo(
        flipRef.current,
        { rotateX: -72, opacity: 0.72 },
        { rotateX: 0, opacity: 1, duration: 0.42, ease: "back.out(1.6)" }
      );
      prevRef.current = value;
    }
  }, [value]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 0.65,
        perspective: "500px",
      }}
    >
      <Box
        ref={flipRef}
        sx={{
          position: "relative",
          minWidth: { xs: 58, sm: 76, md: 88 },
          height: { xs: 58, sm: 74, md: 84 },
          borderRadius: "14px",
          background:
            "linear-gradient(180deg, rgba(16, 30, 68, 0.92) 0%, rgba(10, 19, 44, 0.96) 50%, rgba(7, 14, 34, 0.98) 100%)",
          border: `1.5px solid ${MIDNIGHT_PALETTE.glassBorder}`,
          backdropFilter: "blur(14px)",
          boxShadow:
            "0 14px 30px rgba(2, 6, 23, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Flip clock center split hinge */}
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "50%",
            height: "1.5px",
            bgcolor: "rgba(4, 8, 22, 0.82)",
            boxShadow: "0 1px 0 rgba(245, 208, 118, 0.16)",
            zIndex: 2,
          }}
        />
        <Typography
          component="span"
          sx={{
            fontFamily: "Poppins",
            fontWeight: 800,
            fontSize: { xs: "1.45rem", sm: "1.95rem", md: "2.25rem" },
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1,
            background: "linear-gradient(180deg, #ffffff 15%, #f5d076 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 4px 18px rgba(245, 208, 118, 0.25)",
          }}
        >
          {value}
        </Typography>
      </Box>
      <Typography
        sx={{
          fontFamily: "Poppins",
          fontWeight: 600,
          fontSize: { xs: "0.62rem", sm: "0.7rem" },
          letterSpacing: "0.14em",
          color: MIDNIGHT_PALETTE.champagneGold,
          textTransform: "uppercase",
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}

FlipDigitTile.propTypes = {
  value: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};

/**
 * Night Sky Hero with real HTML headline, 3D mouse-tracking parallax city skyline,
 * twinkling canvas stars, and IST flip-clock countdown.
 */
export default function NightSkyHero({
  isMobile,
  reducedMotion,
  forceMidnightPreview,
  onMidnightReached,
  children,
}) {
  const heroRef = useRef(null);
  const starCanvasRef = useRef(null);
  const farSkylineRef = useRef(null);
  const nearSkylineRef = useRef(null);
  const cardParallaxRef = useRef(null);
  const midnightTriggeredRef = useRef(forceMidnightPreview);

  const [countdown, setCountdown] = useState(() =>
    getIstCountdownParts(Date.now(), forceMidnightPreview)
  );

  useEffect(() => {
    const updateClock = () => {
      const next = getIstCountdownParts(Date.now(), forceMidnightPreview);
      setCountdown(next);
      if (next.reachedMidnight && !midnightTriggeredRef.current) {
        midnightTriggeredRef.current = true;
        onMidnightReached?.();
      }
    };

    if (forceMidnightPreview) {
      midnightTriggeredRef.current = true;
      setCountdown({ reachedMidnight: true, days: 0, hours: 0, minutes: 0, seconds: 0 });
      return undefined;
    }

    midnightTriggeredRef.current = Date.now() >= MIDNIGHT_SCHEDULE.midnightMs;
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, [forceMidnightPreview, onMidnightReached]);

  // Lightweight hero starfield canvas
  useEffect(() => {
    const canvas = starCanvasRef.current;
    const host = heroRef.current;
    if (!canvas || !host) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let rafId = null;
    let w = 0;
    let h = 0;
    let stars = [];

    const buildStars = () => {
      const rect = host.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = isMobile ? 42 : 95;
      stars = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.82,
        r: 0.7 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.9 + Math.random() * 1.8,
        color: idx % 5 === 0 ? MIDNIGHT_PALETTE.champagneGold : idx % 7 === 0 ? "#93c5fd" : "#ffffff",
      }));
    };

    const drawStars = (tSec) => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const alpha = reducedMotion ? 0.68 : 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase + tSec * s.speed));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    buildStars();
    if (reducedMotion) {
      drawStars(0);
      return undefined;
    }

    const start = performance.now();
    const tick = (now) => {
      if (!document.hidden) {
        drawStars((now - start) / 1000);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const ro = new ResizeObserver(buildStars);
    ro.observe(host);

    return () => {
      ro.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isMobile, reducedMotion]);

  // GSAP 3D mouse-tracking parallax across skyline layers and glass card
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || isMobile || reducedMotion) return undefined;

    const farX = gsap.quickTo(farSkylineRef.current, "x", { duration: 0.8, ease: "power2.out" });
    const farY = gsap.quickTo(farSkylineRef.current, "y", { duration: 0.8, ease: "power2.out" });
    const nearX = gsap.quickTo(nearSkylineRef.current, "x", { duration: 0.65, ease: "power2.out" });
    const nearY = gsap.quickTo(nearSkylineRef.current, "y", { duration: 0.65, ease: "power2.out" });
    const cardRotX = gsap.quickTo(cardParallaxRef.current, "rotateX", { duration: 0.7, ease: "power2.out" });
    const cardRotY = gsap.quickTo(cardParallaxRef.current, "rotateY", { duration: 0.7, ease: "power2.out" });

    const handleMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      farX(-nx * 14);
      farY(-ny * 6);
      nearX(-nx * 28);
      nearY(-ny * 11);
      cardRotX(-ny * 3.5);
      cardRotY(nx * 4.5);
    };

    const handleLeave = () => {
      farX(0);
      farY(0);
      nearX(0);
      nearY(0);
      cardRotX(0);
      cardRotY(0);
    };

    hero.addEventListener("pointermove", handleMove, { passive: true });
    hero.addEventListener("pointerleave", handleLeave, { passive: true });
    return () => {
      hero.removeEventListener("pointermove", handleMove);
      hero.removeEventListener("pointerleave", handleLeave);
    };
  }, [isMobile, reducedMotion]);

  return (
    <Box
      ref={heroRef}
      component="section"
      aria-label="Midnight 2027 Hero"
      sx={{
        position: "relative",
        overflow: "hidden",
        minHeight: { xs: 560, sm: 640, md: 680 },
        display: "flex",
        alignItems: "center",
        pt: { xs: 3, sm: 4.5 },
        pb: { xs: 7, sm: 9 },
        background: `
          radial-gradient(ellipse 75% 55% at 50% 18%, rgba(32, 78, 216, 0.34) 0%, transparent 70%),
          radial-gradient(circle at 82% 24%, rgba(245, 208, 118, 0.14) 0%, transparent 45%),
          linear-gradient(180deg, #030712 0%, #08122c 55%, #0c1a3d 100%)
        `,
        perspective: "1200px",
      }}
    >
      {/* Twinkling canvas starfield */}
      <canvas
        ref={starCanvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Luminous horizon moon glow */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: { xs: "10%", sm: "12%" },
          right: { xs: "8%", md: "14%" },
          width: { xs: 78, md: 112 },
          height: { xs: 78, md: 112 },
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 35% 35%, #fffbeb 0%, #f5d076 52%, rgba(245, 208, 118, 0) 74%)",
          opacity: 0.42,
          filter: "blur(1px)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Far parallax skyline */}
      <Box
        ref={farSkylineRef}
        aria-hidden="true"
        sx={{
          position: "absolute",
          left: "-4%",
          right: "-4%",
          bottom: 24,
          height: { xs: 110, sm: 165, md: 195 },
          pointerEvents: "none",
          zIndex: 2,
          opacity: 0.55,
        }}
      >
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
          <path
            d="M0,200 L0,145 L45,145 L45,105 L90,105 L90,130 L145,130 L145,75 L200,75 L200,135 L255,135 L255,95 L320,95 L320,150 L390,150 L390,62 L445,62 L445,120 L520,120 L520,88 L590,88 L590,142 L665,142 L665,48 L720,48 L720,115 L790,115 L790,82 L860,82 L860,140 L930,140 L930,68 L995,68 L995,128 L1070,128 L1070,92 L1140,92 L1140,145 L1215,145 L1215,58 L1275,58 L1275,118 L1350,118 L1350,86 L1440,86 L1440,200 Z"
            fill="#11224d"
          />
        </svg>
      </Box>

      {/* Near parallax skyline with lit gold & blue windows */}
      <Box
        ref={nearSkylineRef}
        aria-hidden="true"
        sx={{
          position: "absolute",
          left: "-5%",
          right: "-5%",
          bottom: 0,
          height: { xs: 88, sm: 132, md: 158 },
          pointerEvents: "none",
          zIndex: 3,
        }}
      >
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
          <path
            d="M0,160 L0,112 L68,112 L68,74 L126,74 L126,118 L192,118 L192,52 L252,52 L252,102 L334,102 L334,68 L398,68 L398,125 L476,125 L476,40 L534,40 L534,98 L618,98 L618,64 L682,64 L682,118 L764,118 L764,34 L824,34 L824,96 L902,96 L902,58 L970,58 L970,122 L1054,122 L1054,48 L1120,48 L1120,104 L1196,104 L1196,72 L1276,72 L1276,116 L1346,116 L1346,60 L1412,60 L1412,106 L1440,106 L1440,160 Z"
            fill="#050b1c"
          />
          {/* Subtle lit city windows */}
          <rect x="208" y="68" width="6" height="9" fill="#f5d076" opacity="0.65" />
          <rect x="224" y="68" width="6" height="9" fill="#60a5fa" opacity="0.55" />
          <rect x="492" y="58" width="7" height="10" fill="#f5d076" opacity="0.72" />
          <rect x="510" y="76" width="7" height="10" fill="#93c5fd" opacity="0.5" />
          <rect x="782" y="52" width="7" height="11" fill="#f5d076" opacity="0.78" />
          <rect x="798" y="52" width="7" height="11" fill="#f5d076" opacity="0.5" />
          <rect x="1072" y="66" width="6" height="9" fill="#fbbf24" opacity="0.68" />
          <rect x="1364" y="76" width="6" height="9" fill="#60a5fa" opacity="0.62" />
        </svg>
      </Box>

      {/* Foreground interactive HTML content for strong readability and SEO */}
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 5 }}>
        <Box
          ref={cardParallaxRef}
          sx={{
            maxWidth: 880,
            mx: "auto",
            textAlign: "center",
            transformStyle: "preserve-3d",
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 2,
              py: 0.7,
              mb: 2.5,
              borderRadius: "999px",
              bgcolor: "rgba(32, 78, 216, 0.22)",
              border: `1px solid ${MIDNIGHT_PALETTE.glassBorder}`,
              backdropFilter: "blur(10px)",
            }}
          >
            <Sparkles size={15} color={MIDNIGHT_PALETTE.champagneGold} />
            <Typography
              component="span"
              sx={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: { xs: "0.7rem", sm: "0.8rem" },
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: MIDNIGHT_PALETTE.champagneGold,
              }}
            >
              F2 Fintech • New Year 2027 Edition
            </Typography>
          </Box>

          {/* Real HTML Headline for SEO & Accessibility */}
          <Typography
            component="h1"
            sx={{
              fontFamily: "Poppins",
              fontWeight: 800,
              fontSize: { xs: "2.1rem", sm: "3.1rem", md: "3.85rem" },
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#ffffff",
              mb: 2,
              textShadow: "0 10px 34px rgba(2, 6, 23, 0.75)",
            }}
          >
            <Box
              component="span"
              sx={{
                background: "linear-gradient(135deg, #fde68a 0%, #f5d076 55%, #fbbf24 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              2027:
            </Box>{" "}
            Your Year Begins Here
          </Typography>

          <Typography
            sx={{
              fontFamily: "Poppins",
              fontSize: { xs: "0.95rem", sm: "1.12rem" },
              color: MIDNIGHT_PALETTE.textMuted,
              maxWidth: 640,
              mx: "auto",
              mb: 4,
              lineHeight: 1.65,
            }}
          >
            Structured Home, Business, and Personal financing across India with dedicated guidance tailored to your next milestone.
          </Typography>

          {/* Live Flip-Clock Countdown (IST) */}
          <Box sx={{ mb: 4.5 }}>
            {countdown.reachedMidnight ? (
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1.5,
                  px: { xs: 3, sm: 4.5 },
                  py: 1.6,
                  borderRadius: "18px",
                  background: "rgba(15, 28, 63, 0.78)",
                  border: `1.5px solid ${MIDNIGHT_PALETTE.champagneGold}`,
                  backdropFilter: "blur(14px)",
                  boxShadow: "0 16px 42px rgba(245, 208, 118, 0.24)",
                }}
              >
                <Sparkles size={20} color={MIDNIGHT_PALETTE.champagneGold} />
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 800,
                    fontSize: { xs: "1.15rem", sm: "1.55rem" },
                    background: "linear-gradient(90deg, #ffffff 0%, #f5d076 55%, #93c5fd 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Happy New Year 2027
                </Typography>
              </Box>
            ) : (
              <Stack
                direction="row"
                spacing={{ xs: 1.25, sm: 2.25 }}
                justifyContent="center"
                alignItems="center"
                role="timer"
                aria-label="Countdown to 1 January 2027 12:00 AM IST"
              >
                <FlipDigitTile value={pad2(countdown.days)} label="Days" />
                <FlipDigitTile value={pad2(countdown.hours)} label="Hours" />
                <FlipDigitTile value={pad2(countdown.minutes)} label="Mins" />
                <FlipDigitTile value={pad2(countdown.seconds)} label="Secs" />
              </Stack>
            )}
          </Box>

          {children}
        </Box>
      </Container>
    </Box>
  );
}

NightSkyHero.propTypes = {
  isMobile: PropTypes.bool.isRequired,
  reducedMotion: PropTypes.bool.isRequired,
  forceMidnightPreview: PropTypes.bool.isRequired,
  onMidnightReached: PropTypes.func,
  children: PropTypes.node,
};
