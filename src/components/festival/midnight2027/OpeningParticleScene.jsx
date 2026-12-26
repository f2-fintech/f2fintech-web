import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { Box, Button, Typography } from "@mui/material";
import gsap from "gsap";
import { MIDNIGHT_PALETTE } from "./midnightTheme";

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

/**
 * Samples pixel coordinates from bold "2027" text to drive the particle swirl convergence.
 */
function sample2027Targets(vw, vh, maxCount) {
  const off = document.createElement("canvas");
  const sampleW = Math.min(vw, 900);
  const sampleH = Math.min(vh, 360);
  off.width = sampleW;
  off.height = sampleH;
  const octx = off.getContext("2d");
  if (!octx) return [];

  const fontSize = clamp(Math.round(sampleW * 0.28), 86, 210);
  octx.clearRect(0, 0, sampleW, sampleH);
  octx.fillStyle = "#ffffff";
  octx.textAlign = "center";
  octx.textBaseline = "middle";
  octx.font = `900 ${fontSize}px Poppins, Inter, sans-serif`;
  octx.fillText("2027", sampleW / 2, sampleH / 2);

  const imgData = octx.getImageData(0, 0, sampleW, sampleH).data;
  const step = vw < 640 ? 5 : 4;
  const rawPts = [];
  const offsetX = (vw - sampleW) / 2;
  const offsetY = (vh - sampleH) / 2;

  for (let y = 0; y < sampleH; y += step) {
    for (let x = 0; x < sampleW; x += step) {
      const alpha = imgData[(y * sampleW + x) * 4 + 3];
      if (alpha > 140) {
        rawPts.push({ x: offsetX + x, y: offsetY + y });
      }
    }
  }

  if (rawPts.length <= maxCount) return rawPts;
  const stride = rawPts.length / maxCount;
  const sampled = [];
  for (let i = 0; i < maxCount; i += 1) {
    sampled.push(rawPts[Math.floor(i * stride)]);
  }
  return sampled;
}

/**
 * 2.5-second skippable opening particle swirl forming "2027", bursting to reveal the page.
 */
export default function OpeningParticleScene({ onComplete, isMobile, reducedMotion }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const subtitleRef = useRef(null);
  const finishedRef = useRef(false);

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    const el = containerRef.current;
    if (!el || reducedMotion) {
      onComplete();
      return;
    }

    gsap.to(el, {
      opacity: 0,
      scale: 1.03,
      duration: 0.45,
      ease: "power2.out",
      onComplete,
    });
  };

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return undefined;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      onComplete();
      return undefined;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      onComplete();
      return undefined;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    canvas.style.width = `${vw}px`;
    canvas.style.height = `${vh}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const maxParticles = isMobile ? 750 : 2200;
    const targets = sample2027Targets(vw, vh, maxParticles);
    const cx = vw * 0.5;
    const cy = vh * 0.5;

    const colors = [
      MIDNIGHT_PALETTE.champagneGold,
      MIDNIGHT_PALETTE.amberGold,
      "#ffffff",
      "#fde68a",
      MIDNIGHT_PALETTE.brightBlue,
    ];

    const particles = targets.map((t, idx) => {
      const startAngle = Math.random() * Math.PI * 2;
      const startRadius = 90 + Math.random() * Math.max(vw, vh) * 0.55;
      const sx = cx + Math.cos(startAngle) * startRadius;
      const sy = cy + Math.sin(startAngle) * startRadius * 0.72;
      const dx = t.x - cx;
      const dy = t.y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const burstSpeed = 240 + Math.random() * 520;

      return {
        sx,
        sy,
        tx: t.x,
        ty: t.y,
        x: sx,
        y: sy,
        vx: (dx / dist) * burstSpeed + (Math.random() - 0.5) * 90,
        vy: (dy / dist) * burstSpeed + (Math.random() - 0.5) * 90,
        size: isMobile ? 1.5 + Math.random() * 1.4 : 1.3 + Math.random() * 1.7,
        color: colors[idx % colors.length],
        alpha: 0.9,
      };
    });

    const state = { gather: 0, burst: 0 };
    let rafId = null;

    const renderFrame = () => {
      ctx.clearRect(0, 0, vw, vh);

      // Subtle central radial aurora behind "2027"
      const aura = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.min(vw, vh) * 0.45);
      aura.addColorStop(0, "rgba(32, 78, 216, 0.24)");
      aura.addColorStop(0.5, "rgba(245, 208, 118, 0.08)");
      aura.addColorStop(1, "rgba(4, 8, 22, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, vw, vh);

      const g = state.gather;
      const b = state.burst;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        let x;
        let y;
        let alpha = 0.92;

        if (b <= 0.001) {
          const swirlAngle = (1 - g) * Math.PI * 1.75;
          const rawX = p.sx + (p.tx - p.sx) * g;
          const rawY = p.sy + (p.ty - p.sy) * g;
          const rx = rawX - cx;
          const ry = rawY - cy;
          x = cx + rx * Math.cos(swirlAngle) - ry * Math.sin(swirlAngle);
          y = cy + rx * Math.sin(swirlAngle) + ry * Math.cos(swirlAngle);
        } else {
          x = p.tx + p.vx * b;
          y = p.ty + p.vy * b;
          alpha = clamp(1 - b * 1.15, 0, 1);
        }

        if (alpha <= 0.02) continue;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(x, y, p.size, p.size);
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      renderFrame();
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const tl = gsap.timeline();
    tl.to(state, {
      gather: 1,
      duration: 1.25,
      ease: "power3.out",
    })
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
        "-=0.35"
      )
      .to({}, { duration: 0.42 })
      .to(
        subtitleRef.current,
        { opacity: 0, duration: 0.25 },
        "burstStart"
      )
      .to(
        state,
        {
          burst: 1,
          duration: 0.72,
          ease: "power2.in",
          onComplete: finishIntro,
        },
        "burstStart"
      );

    return () => {
      tl.kill();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile, reducedMotion]);

  return (
    <Box
      ref={containerRef}
      role="dialog"
      aria-label="Midnight 2027 Opening Scene"
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 3500,
        background: `radial-gradient(circle at 50% 45%, ${MIDNIGHT_PALETTE.bgNavy} 0%, ${MIDNIGHT_PALETTE.bgDeep} 72%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
        }}
      />

      <Typography
        ref={subtitleRef}
        sx={{
          position: "relative",
          zIndex: 2,
          mt: { xs: 14, sm: 22 },
          fontFamily: "Poppins",
          fontWeight: 600,
          fontSize: { xs: "0.78rem", sm: "0.95rem" },
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: MIDNIGHT_PALETTE.champagneGold,
          textShadow: "0 2px 14px rgba(245, 208, 118, 0.45)",
          opacity: 0,
        }}
      >
        F2 Fintech • Midnight 2027
      </Typography>

      <Button
        onClick={finishIntro}
        size="small"
        sx={{
          position: "absolute",
          top: { xs: 18, sm: 24 },
          right: { xs: 18, sm: 28 },
          zIndex: 3,
          px: 2,
          py: 0.7,
          borderRadius: "999px",
          fontFamily: "Poppins",
          fontWeight: 600,
          fontSize: "0.76rem",
          textTransform: "none",
          color: MIDNIGHT_PALETTE.champagneGold,
          bgcolor: "rgba(15, 28, 63, 0.65)",
          border: `1px solid ${MIDNIGHT_PALETTE.glassBorder}`,
          backdropFilter: "blur(10px)",
          "&:hover": {
            bgcolor: "rgba(32, 78, 216, 0.45)",
            borderColor: MIDNIGHT_PALETTE.champagneGold,
          },
        }}
      >
        Skip Intro →
      </Button>
    </Box>
  );
}

OpeningParticleScene.propTypes = {
  onComplete: PropTypes.func.isRequired,
  isMobile: PropTypes.bool.isRequired,
  reducedMotion: PropTypes.bool.isRequired,
};
