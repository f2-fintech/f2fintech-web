import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { Box } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MIDNIGHT_PALETTE } from "./midnightTheme";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable interactive surface with magnetic hover pull, subtle 3D tilt,
 * and a moving champagne gold border shimmer.
 */
export function MagneticGoldCard({
  children,
  sx = {},
  disabled = false,
  strength = 7,
  borderRadius = "20px",
  ...props
}) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || disabled) return undefined;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    const rXTo = gsap.quickTo(el, "rotateX", { duration: 0.5, ease: "power2.out" });
    const rYTo = gsap.quickTo(el, "rotateY", { duration: 0.5, ease: "power2.out" });

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * strength * 2);
      yTo(ny * strength * 2);
      rXTo(-ny * 7);
      rYTo(nx * 7);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
      rXTo(0);
      rYTo(0);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [disabled, strength]);

  return (
    <Box
      ref={wrapRef}
      sx={{
        position: "relative",
        borderRadius,
        p: "1.5px",
        overflow: "hidden",
        transformStyle: "preserve-3d",
        "@keyframes f2GoldBorderSpin": {
          "0%": { transform: "translate(-50%, -50%) rotate(0deg)" },
          "100%": { transform: "translate(-50%, -50%) rotate(360deg)" },
        },
        "&::before": {
          content: '""',
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "220%",
          height: "220%",
          background: `conic-gradient(from 0deg, transparent 0deg 260deg, ${MIDNIGHT_PALETTE.champagneGold} 305deg, #ffffff 325deg, ${MIDNIGHT_PALETTE.brightBlue} 350deg, transparent 360deg)`,
          animation: disabled ? "none" : "f2GoldBorderSpin 5.5s linear infinite",
          pointerEvents: "none",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          border: `1px solid ${MIDNIGHT_PALETTE.glassBorder}`,
          pointerEvents: "none",
        },
        ...sx,
      }}
      {...props}
    >
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          borderRadius: `calc(${borderRadius} - 1.5px)`,
          height: "100%",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

MagneticGoldCard.propTypes = {
  children: PropTypes.node.isRequired,
  sx: PropTypes.object,
  disabled: PropTypes.bool,
  strength: PropTypes.number,
  borderRadius: PropTypes.string,
};

/**
 * GSAP ScrollTrigger golden light spine that flows down the page and illuminates
 * each `[data-scroll-step="true"]` section card as it enters the viewport.
 */
export function ScrollGoldJourney({ containerRef, reducedMotion }) {
  const lineFillRef = useRef(null);
  const orbRef = useRef(null);

  useEffect(() => {
    const scopeEl = containerRef.current;
    const fillEl = lineFillRef.current;
    const orbEl = orbRef.current;
    if (!scopeEl || !fillEl || !orbEl) return undefined;

    const cards = scopeEl.querySelectorAll('[data-scroll-step="true"]');
    if (reducedMotion) {
      fillEl.style.transform = "scaleY(1)";
      cards.forEach((c) => {
        c.style.opacity = "1";
      });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fillEl,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: scopeEl,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.35,
            onUpdate: (self) => {
              gsap.set(orbEl, { top: `${(self.progress * 100).toFixed(2)}%` });
            },
          },
        }
      );

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.45, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, scopeEl);

    return () => ctx.revert();
  }, [containerRef, reducedMotion]);

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        top: 20,
        bottom: 20,
        left: { xs: 14, md: "50%" },
        transform: { xs: "none", md: "translateX(-50%)" },
        width: "2px",
        bgcolor: "rgba(245, 208, 118, 0.14)",
        pointerEvents: "none",
        zIndex: 1,
      }}
    >
      <Box
        ref={lineFillRef}
        sx={{
          width: "100%",
          height: "100%",
          transformOrigin: "top center",
          background: `linear-gradient(180deg, ${MIDNIGHT_PALETTE.electricBlue} 0%, ${MIDNIGHT_PALETTE.champagneGold} 65%, #ffffff 100%)`,
          boxShadow: "0 0 12px rgba(245, 208, 118, 0.55)",
        }}
      />
      <Box
        ref={orbRef}
        sx={{
          position: "absolute",
          top: "0%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 11,
          height: 11,
          borderRadius: "50%",
          bgcolor: "#fffbeb",
          border: `2px solid ${MIDNIGHT_PALETTE.champagneGold}`,
          boxShadow: "0 0 16px 4px rgba(245, 208, 118, 0.78)",
        }}
      />
    </Box>
  );
}

ScrollGoldJourney.propTypes = {
  containerRef: PropTypes.shape({ current: PropTypes.any }).isRequired,
  reducedMotion: PropTypes.bool.isRequired,
};
