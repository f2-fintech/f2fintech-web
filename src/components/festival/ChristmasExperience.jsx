import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Dialog,
  DialogContent,
  IconButton,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { ArrowRight, Briefcase, Gift, Home, Sparkles, User, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { SnowCollectManager } from "./SnowCollect";

const SLEIGH_SESSION_KEY = "f2_christmas_sleigh_played";

const DREAM_LOAN_OPTIONS = [
  {
    title: "Home Loan",
    subtitle: "Build or buy your dream home with confidence",
    to: "/application-form?loanType=home-loan",
    Icon: Home,
    accent: "#3244e6",
  },
  {
    title: "Personal Loan",
    subtitle: "Quick financial support for life milestones",
    to: "/application-form?loanType=personal-loan",
    Icon: User,
    accent: "#0284c7",
  },
  {
    title: "Business Loan",
    subtitle: "Fuel working capital and business expansion",
    to: "/application-form?loanType=business-loan",
    Icon: Briefcase,
    accent: "#d97706",
  },
];

const CONFETTI_COLORS = ["#3244e6", "#fbbf24", "#dc2626", "#d4af37", "#ffffff"];

function LayeredSnowCanvas({ isMobile, reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let mouseTargetX = 0; // normalized -1 to 1
    let mouseCurrentX = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // 3 depth layers: back (0), mid (1), front (2)
    const layerCounts = isMobile ? [10, 9, 6] : [28, 22, 16];
    const layerConfig = [
      { rMin: 1.0, rMax: 1.6, vyMin: 0.25, vyMax: 0.45, alphaMin: 0.25, alphaMax: 0.42, mouseScale: 6 },
      { rMin: 1.7, rMax: 2.5, vyMin: 0.55, vyMax: 0.9, alphaMin: 0.45, alphaMax: 0.68, mouseScale: 16 },
      { rMin: 2.6, rMax: 3.8, vyMin: 1.0, vyMax: 1.55, alphaMin: 0.68, alphaMax: 0.88, mouseScale: 28 },
    ];

    const flakes = [];
    layerCounts.forEach((count, layerIdx) => {
      const cfg = layerConfig[layerIdx];
      for (let i = 0; i < count; i++) {
        flakes.push({
          layer: layerIdx,
          x: Math.random() * width,
          y: Math.random() * height,
          r: cfg.rMin + Math.random() * (cfg.rMax - cfg.rMin),
          vy: cfg.vyMin + Math.random() * (cfg.vyMax - cfg.vyMin),
          vx: (Math.random() - 0.5) * (0.25 + layerIdx * 0.14),
          wobblePhase: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.008 + Math.random() * 0.012,
          alpha: cfg.alphaMin + Math.random() * (cfg.alphaMax - cfg.alphaMin),
          tint: layerIdx === 2 ? "#ffffff" : layerIdx === 1 ? "#eef6ff" : "#dbeafe",
        });
      }
    });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      mouseCurrentX += (mouseTargetX - mouseCurrentX) * 0.04;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const cfg = layerConfig[f.layer];

        if (!reducedMotion) {
          f.wobblePhase += f.wobbleSpeed;
          const sway = Math.sin(f.wobblePhase) * (0.18 + f.layer * 0.12);
          const mouseWind = mouseCurrentX * (cfg.mouseScale * 0.04);
          f.y += f.vy;
          f.x += f.vx + sway + mouseWind;

          if (f.y > height + 8) {
            f.y = -8;
            f.x = Math.random() * width;
          }
          if (f.x > width + 8) f.x = -8;
          if (f.x < -8) f.x = width + 8;
        }

        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = f.tint;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!document.hidden && !reducedMotion) {
        drawFrame();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMouseMove = (e) => {
      if (isMobile || reducedMotion) return;
      mouseTargetX = (e.clientX / Math.max(width, 1) - 0.5) * 2;
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (!reducedMotion && !rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    drawFrame();
    if (!reducedMotion && !document.hidden) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isMobile, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 999,
      }}
    />
  );
}

LayeredSnowCanvas.propTypes = {
  isMobile: PropTypes.bool.isRequired,
  reducedMotion: PropTypes.bool.isRequired,
};

function OncePerSessionSleigh({ reducedMotion }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return undefined;
    try {
      if (window.sessionStorage.getItem(SLEIGH_SESSION_KEY) === "1") {
        return undefined;
      }
      window.sessionStorage.setItem(SLEIGH_SESSION_KEY, "1");
    } catch {
      // Allow single run if sessionStorage is unavailable
    }

    const startTimer = window.setTimeout(() => setVisible(true), 900);
    const stopTimer = window.setTimeout(() => setVisible(false), 12500);
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(stopTimer);
    };
  }, [reducedMotion]);

  if (!visible) return null;

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "fixed",
        top: { xs: 108, md: 132 },
        left: 0,
        width: 240,
        height: 110,
        pointerEvents: "none",
        zIndex: 1005,
        "@keyframes f2SleighRun": {
          "0%": { transform: "translateX(-260px)", opacity: 0 },
          "6%": { opacity: 1 },
          "92%": { opacity: 1 },
          "100%": { transform: "translateX(calc(100vw + 260px))", opacity: 0 },
        },
        animation: "f2SleighRun 11.2s linear forwards",
      }}
    >
      {/* Compact refined SVG Santa Sleigh */}
      <svg viewBox="0 0 240 66" width="215" height="58" aria-hidden="true" style={{ filter: "drop-shadow(0 5px 12px rgba(15,23,42,0.22))" }}>
        <defs>
          <linearGradient id="f2SleighGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>
        {/* Reindeer silhouette */}
        <g transform="translate(138, 12)">
          <ellipse cx="26" cy="24" rx="15" ry="7" fill="#78350f" />
          <path d="M35,20 L44,11 L49,14 L40,23 Z" fill="#78350f" />
          <circle cx="48" cy="11" r="4.5" fill="#78350f" />
          <circle cx="53" cy="11" r="1.8" fill="#dc2626" />
          <path d="M46,7 L43,2 M46,7 L50,2" stroke="#facc15" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="15" y="29" width="3" height="12" fill="#451a03" rx="1" />
          <rect x="31" y="29" width="3" height="12" fill="#451a03" rx="1" />
        </g>
        {/* Subtle golden rein */}
        <path d="M88,36 Q120,40 165,28" fill="none" stroke="#fde047" strokeWidth="1.2" strokeDasharray="3 3" />
        {/* Sleigh body */}
        <path d="M12,48 L82,48 C94,48 98,40 98,32" fill="none" stroke="url(#f2SleighGold)" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M16,22 C10,22 6,27 6,34 C6,42 14,44 30,44 L76,44 C84,44 88,36 88,28 L66,28 L62,22 Z" fill="#dc2626" />
        <path d="M16,22 C10,22 6,27 6,34 C6,42 14,44 30,44 L76,44 C84,44 88,36 88,28" fill="none" stroke="url(#f2SleighGold)" strokeWidth="1.8" />
        {/* Mini Santa */}
        <circle cx="34" cy="17" r="5" fill="#fed7aa" />
        <path d="M29,15 C30,10 38,9 41,14 Z" fill="#dc2626" />
        <circle cx="42" cy="14" r="2" fill="#ffffff" />
        <path d="M26,28 C27,21 41,21 42,28 Z" fill="#dc2626" />
        <rect x="52" y="18" width="11" height="11" rx="2" fill="#3244e6" />
        <rect x="56.5" y="18" width="2" height="11" fill="#fbbf24" />
      </svg>

      {/* Dropped mini gift parcels fading smoothly */}
      {[0, 1, 2].map((idx) => (
        <Box
          key={idx}
          sx={{
            position: "absolute",
            left: `${42 + idx * 14}px`,
            top: 44,
            width: 14,
            height: 14,
            borderRadius: "3px",
            bgcolor: idx % 2 === 0 ? "#dc2626" : "#3244e6",
            border: "1px solid #fbbf24",
            boxShadow: "0 2px 6px rgba(15, 23, 42, 0.25)",
            "@keyframes f2DropParcel": {
              "0%": { opacity: 0, transform: "translateY(0) scale(0.7) rotate(0deg)" },
              "20%": { opacity: 1 },
              "100%": { opacity: 0, transform: `translate(${idx * 6 - 6}px, 145px) scale(1) rotate(${idx % 2 === 0 ? 18 : -18}deg)` },
            },
            animation: `f2DropParcel 2.8s ease-in ${1.6 + idx * 2.2}s both`,
            "&::after": {
              content: '""',
              position: "absolute",
              top: 0,
              bottom: 0,
              left: "50%",
              width: "2px",
              transform: "translateX(-50%)",
              bgcolor: "#fbbf24",
            },
          }}
        />
      ))}
    </Box>
  );
}

OncePerSessionSleigh.propTypes = {
  reducedMotion: PropTypes.bool.isRequired,
};

function UnwrapYourDreamGift({ reducedMotion }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState([]);

  const handleOpenGift = () => {
    setOpen(true);
    if (!reducedMotion) {
      const pieces = Array.from({ length: 28 }).map((_, i) => ({
        id: `${Date.now()}-${i}`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        left: 15 + Math.random() * 70,
        dx: (Math.random() - 0.5) * 180,
        dy: -40 - Math.random() * 140,
        rot: Math.round(Math.random() * 360),
        delay: (Math.random() * 0.22).toFixed(2),
      }));
      setConfettiPieces(pieces);
      window.setTimeout(() => setConfettiPieces([]), 2200);
    }
  };

  const handleSelectLoan = (to) => {
    setOpen(false);
    navigate(to);
  };

  return (
    <>
      {/* Bottom-left Signature Interactive Gift Trigger */}
      <Box
        sx={{
          position: "fixed",
          bottom: { xs: 14, sm: 24 },
          left: { xs: 10, sm: 24 },
          zIndex: 2400,
        }}
      >
        <Paper
          component="button"
          type="button"
          onClick={handleOpenGift}
          elevation={6}
          aria-label="Unwrap Your Dream - Open Christmas Gift"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: { xs: 0, sm: 1.1 },
            px: { xs: 0.45, sm: 1.65 },
            py: { xs: 0.45, sm: 1.05 },
            borderRadius: "999px",
            border: "1.5px solid #fbbf24",
            background: "linear-gradient(135deg, #1d2ebd 0%, #3244e6 100%)",
            color: "#ffffff",
            cursor: "pointer",
            boxShadow: {
              xs: "0 6px 16px rgba(29, 46, 189, 0.28), 0 0 0 2px rgba(251, 191, 36, 0.16)",
              sm: "0 10px 28px rgba(29, 46, 189, 0.32), 0 0 0 3px rgba(251, 191, 36, 0.16)",
            },
            transition: "transform 0.25s ease, box-shadow 0.25s ease",
            "@keyframes f2GiftBob": {
              "0%, 100%": { transform: "translateY(0)" },
              "50%": { transform: "translateY(-4px)" },
            },
            animation: reducedMotion ? "none" : "f2GiftBob 3.2s ease-in-out infinite",
            "&:hover": {
              animation: "none",
              transform: "translateY(-3px) scale(1.03)",
              boxShadow: "0 14px 32px rgba(29, 46, 189, 0.42), 0 0 0 4px rgba(251, 191, 36, 0.28)",
            },
          }}
        >
          <Box
            sx={{
              width: { xs: 30, sm: 30 },
              height: { xs: 30, sm: 30 },
              borderRadius: "50%",
              background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
              border: "1.5px solid #fde047",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              "& svg": {
                width: 16,
                height: 16,
              },
            }}
          >
            <Gift color="#fef08a" />
          </Box>
          <Box sx={{ display: { xs: "none", sm: "block" }, textAlign: "left" }}>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontWeight: 700,
                fontSize: "0.8rem",
                lineHeight: 1.15,
                color: "#ffffff",
                whiteSpace: "nowrap",
              }}
            >
              Unwrap Your Dream
            </Typography>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontWeight: 600,
                fontSize: "0.62rem",
                lineHeight: 1.15,
                color: "#fde047",
                whiteSpace: "nowrap",
              }}
            >
              Tap for Christmas surprise
            </Typography>
          </Box>
        </Paper>
      </Box>

      {/* Unwrapped Modal */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            position: "relative",
            overflow: "visible",
            borderRadius: "22px",
            border: "2px solid #fbbf24",
            boxShadow: "0 28px 70px rgba(15, 23, 42, 0.28)",
            fontFamily: "'Poppins', sans-serif",
          },
        }}
      >
        {/* Confetti burst layer */}
        {confettiPieces.length > 0 && (
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              overflow: "visible",
              zIndex: 10,
            }}
          >
            {confettiPieces.map((p) => (
              <Box
                key={p.id}
                sx={{
                  position: "absolute",
                  top: "26%",
                  left: `${p.left}%`,
                  width: 8,
                  height: 8,
                  borderRadius: "2px",
                  bgcolor: p.color,
                  "@keyframes f2GiftConfetti": {
                    "0%": { opacity: 1, transform: "translate(0, 0) rotate(0deg) scale(1)" },
                    "100%": { opacity: 0, transform: `translate(${p.dx}px, ${p.dy + 220}px) rotate(${p.rot}deg) scale(0.75)` },
                  },
                  animation: `f2GiftConfetti 1.7s cubic-bezier(0.2, 0.8, 0.3, 1) ${p.delay}s forwards`,
                }}
              />
            ))}
          </Box>
        )}

        <Box
          sx={{
            background: "linear-gradient(135deg, #1d2ebd 0%, #3244e6 100%)",
            color: "#ffffff",
            borderRadius: "20px 20px 0 0",
            px: 3,
            pt: 2.5,
            pb: 2,
            position: "relative",
          }}
        >
          <IconButton
            onClick={() => setOpen(false)}
            size="small"
            aria-label="Close Christmas gift modal"
            sx={{
              position: "absolute",
              top: 12,
              right: 12,
              color: "#ffffff",
              bgcolor: "rgba(255,255,255,0.14)",
              "&:hover": { bgcolor: "rgba(255,255,255,0.25)" },
            }}
          >
            <X size={17} />
          </IconButton>

          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: "10px",
                bgcolor: "#dc2626",
                border: "1.5px solid #fde047",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Sparkles size={17} color="#fef08a" />
            </Box>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontWeight: 700,
                fontSize: "0.72rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#fde047",
              }}
            >
              F2 Fintech Christmas Wishes
            </Typography>
          </Stack>

          <Typography
            variant="h6"
            sx={{
              fontFamily: "Poppins",
              fontWeight: 800,
              fontSize: "1.12rem",
              lineHeight: 1.35,
              color: "#ffffff",
              pr: 3,
            }}
          >
            Merry Christmas! Your dream home is the best gift
          </Typography>
        </Box>

        <DialogContent sx={{ p: 2.5, bgcolor: "#f8faff", borderRadius: "0 0 20px 20px" }}>
          <Typography
            sx={{
              fontFamily: "Poppins",
              fontSize: "0.82rem",
              color: "#475569",
              mb: 1.8,
              lineHeight: 1.5,
            }}
          >
            Choose your goal to start an application directly on F2 Fintech:
          </Typography>

          <Stack spacing={1.2}>
            {DREAM_LOAN_OPTIONS.map((opt) => {
              const OptionIcon = opt.Icon;
              return (
                <Paper
                  key={opt.title}
                  elevation={0}
                  onClick={() => handleSelectLoan(opt.to)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectLoan(opt.to);
                    }
                  }}
                  sx={{
                    p: 1.5,
                    borderRadius: "14px",
                    border: "1.5px solid #dbeafe",
                    bgcolor: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1.5,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      borderColor: "#3244e6",
                      boxShadow: "0 8px 20px rgba(50, 68, 230, 0.12)",
                      transform: "translateY(-1px)",
                    },
                  }}
                >
                  <Stack direction="row" spacing={1.4} alignItems="center">
                    <Box
                      sx={{
                        width: 38,
                        height: 38,
                        borderRadius: "10px",
                        bgcolor: `${opt.accent}14`,
                        color: opt.accent,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <OptionIcon size={19} />
                    </Box>
                    <Box>
                      <Typography
                        sx={{
                          fontFamily: "Poppins",
                          fontWeight: 700,
                          fontSize: "0.9rem",
                          color: "#0f172a",
                          lineHeight: 1.25,
                        }}
                      >
                        {opt.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: "Poppins",
                          fontSize: "0.73rem",
                          color: "#64748b",
                          lineHeight: 1.35,
                        }}
                      >
                        {opt.subtitle}
                      </Typography>
                    </Box>
                  </Stack>
                  <ArrowRight size={17} color="#3244e6" />
                </Paper>
              );
            })}
          </Stack>
        </DialogContent>
      </Dialog>
    </>
  );
}

UnwrapYourDreamGift.propTypes = {
  reducedMotion: PropTypes.bool.isRequired,
};

/**
 * Reusable interactive Christmas experience (deferred after initial render).
 * Includes: 3-depth mouse-reactive snowfall, once-per-session sleigh, and "Unwrap Your Dream" gift.
 */
export default function ChristmasExperience({ isHomePage }) {
  const isMobile = useMediaQuery("(max-width: 767.95px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <>
      <LayeredSnowCanvas isMobile={isMobile} reducedMotion={reducedMotion} />
      <SnowCollectManager reducedMotion={reducedMotion} />
      {isHomePage && (
        <>
          <OncePerSessionSleigh reducedMotion={reducedMotion} />
          <UnwrapYourDreamGift reducedMotion={reducedMotion} />
        </>
      )}
    </>
  );
}

ChristmasExperience.propTypes = {
  isHomePage: PropTypes.bool.isRequired,
};
