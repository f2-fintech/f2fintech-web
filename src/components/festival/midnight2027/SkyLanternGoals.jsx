import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { ArrowRight, Briefcase, Home, Sparkles, User, X } from "lucide-react";
import gsap from "gsap";
import { useNavigate } from "react-router-dom";
import {
  GOAL_LANTERNS,
  LANTERN_ICON_SHAPES,
  MIDNIGHT_PALETTE,
} from "./midnightTheme";
import { MagneticGoldCard } from "./MagneticGoldEffects";

const ICON_COMPONENTS = {
  home: Home,
  business: Briefcase,
  personal: User,
};

function drawStarSpark(ctx, x, y, r, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  const inner = r * 0.35;
  for (let i = 0; i < 4; i += 1) {
    const a1 = (i * Math.PI) / 2;
    const a2 = a1 + Math.PI / 4;
    const px = Math.cos(a1) * r;
    const py = Math.sin(a1) * r;
    const ix = Math.cos(a2) * inner;
    const iy = Math.sin(a2) * inner;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Signature feature "Launch Your Dream" sky lanterns + unified celebration canvas
 * that powers both lantern icon-constellation bursts and the 8-second midnight fireworks.
 */
export default function SkyLanternGoals({
  isMobile,
  reducedMotion,
  midnightShowTrigger,
  onMidnightBannerDone,
}) {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const lanternRefs = useRef({});
  const launchFnRef = useRef(null);
  const startMidnightFnRef = useRef(null);

  const [activeGoal, setActiveGoal] = useState(null);
  const [midnightBannerVisible, setMidnightBannerVisible] = useState(false);

  // Unified canvas: goal icon bursts + 8-second full-screen midnight fireworks
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const bursts = [];
    const iconParticles = [];
    let rafId = null;
    let lastTs = 0;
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

    const spawnFirework = (x, y, particleCount = 46) => {
      const palette = [
        MIDNIGHT_PALETTE.champagneGold,
        MIDNIGHT_PALETTE.amberGold,
        "#ffffff",
        MIDNIGHT_PALETTE.brightBlue,
        "#93c5fd",
      ];
      for (let i = 0; i < particleCount; i += 1) {
        const ang = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.2;
        const speed = (isMobile ? 75 : 105) + Math.random() * 145;
        bursts.push({
          x,
          y,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 20,
          r: 1.5 + Math.random() * 2.2,
          color: palette[i % palette.length],
          life: 0,
          maxLife: 0.95 + Math.random() * 0.55,
          isStar: i % 3 === 0,
        });
      }
      ensureLoop();
    };

    const spawnIconFormation = (x, y, goalId) => {
      spawnFirework(x, y, isMobile ? 26 : 42);
      const shape = LANTERN_ICON_SHAPES[goalId] || LANTERN_ICON_SHAPES.home;
      const scale = isMobile ? 34 : 48;

      shape.forEach(([nx, ny], idx) => {
        iconParticles.push({
          x: x + nx * 4,
          y: y + ny * 4,
          tx: x + nx * scale,
          ty: y + ny * scale,
          r: isMobile ? 2.6 : 3.3,
          color: idx % 3 === 0 ? "#93c5fd" : idx % 2 === 0 ? "#f5d076" : "#ffffff",
          life: 0,
          maxLife: 1.35,
        });
      });
      ensureLoop();
    };

    const drawFrame = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      ctx.clearRect(0, 0, vw, vh);

      for (let i = 0; i < bursts.length; i += 1) {
        const p = bursts[i];
        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 9;
        if (p.isStar) {
          drawStarSpark(ctx, p.x, p.y, p.r * 1.9, p.life * 2.8);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      for (let i = 0; i < iconParticles.length; i += 1) {
        const p = iconParticles[i];
        const t = p.life / p.maxLife;
        const alpha = t < 0.72 ? 1 : Math.max(0, 1 - (t - 0.72) / 0.28);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        drawStarSpark(ctx, p.x, p.y, p.r * 1.5, p.life * 2.2);
        ctx.restore();
      }
    };

    function tick(now) {
      rafId = null;
      if (document.hidden || reducedMotion) return;

      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      let alive = false;
      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const p = bursts[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        p.vx *= 0.965;
        p.vy = p.vy * 0.965 + 88 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        alive = true;
      }

      for (let i = iconParticles.length - 1; i >= 0; i -= 1) {
        const p = iconParticles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          iconParticles.splice(i, 1);
          continue;
        }
        p.x += (p.tx - p.x) * Math.min(1, dt * 8.5);
        p.y += (p.ty - p.y) * Math.min(1, dt * 8.5);
        alive = true;
      }

      drawFrame();
      if (alive) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function ensureLoop() {
      if (reducedMotion || document.hidden || rafId !== null) return;
      lastTs = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    launchFnRef.current = (goal) => {
      const lanternEl = lanternRefs.current[goal.id];
      if (reducedMotion || !lanternEl) {
        setActiveGoal(goal);
        return;
      }

      const rect = lanternEl.getBoundingClientRect();
      const burstX = Math.max(80, Math.min(window.innerWidth - 80, rect.left + rect.width * 0.5));
      const burstY = Math.max(110, Math.min(window.innerHeight * 0.36, rect.top - 95));

      gsap
        .timeline()
        .to(lanternEl, {
          y: -145,
          scale: 1.12,
          opacity: 0.15,
          duration: 0.62,
          ease: "power2.in",
        })
        .add(() => {
          spawnIconFormation(burstX, burstY, goal.id);
          setActiveGoal(goal);
        })
        .set(lanternEl, { y: 24, scale: 0.9, opacity: 0 })
        .to(lanternEl, {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          delay: 0.4,
          ease: "power2.out",
        });
    };

    // 8-second full-screen midnight firework show -> reveals "Happy New Year 2027"
    startMidnightFnRef.current = () => {
      if (reducedMotion) {
        setMidnightBannerVisible(true);
        return;
      }

      setMidnightBannerVisible(false);
      const waveCount = isMobile ? 10 : 18;
      const intervalMs = Math.floor(7600 / waveCount);

      for (let i = 0; i < waveCount; i += 1) {
        const t = window.setTimeout(() => {
          const x = window.innerWidth * (0.12 + Math.random() * 0.76);
          const y = window.innerHeight * (0.14 + Math.random() * 0.46);
          spawnFirework(x, y, isMobile ? 32 : 54);
        }, i * intervalMs);
        timers.push(t);
      }

      const endTimer = window.setTimeout(() => {
        setMidnightBannerVisible(true);
        onMidnightBannerDone?.();
      }, 8000);
      timers.push(endTimer);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      timers.forEach(window.clearTimeout);
      window.removeEventListener("resize", resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [isMobile, reducedMotion, onMidnightBannerDone]);

  useEffect(() => {
    if (midnightShowTrigger > 0) {
      startMidnightFnRef.current?.();
    }
  }, [midnightShowTrigger]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 2800,
        }}
      />

      {/* Signature Section: "Launch Your Dream" Three Glowing Sky Lanterns (visible in hero sky) */}
      <Box sx={{ mt: { xs: 3.5, sm: 4 }, position: "relative", zIndex: 6 }}>
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontWeight: 700,
            fontSize: { xs: "0.7rem", sm: "0.78rem" },
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: MIDNIGHT_PALETTE.champagneGold,
            mb: 0.4,
          }}
        >
          Launch Your Dream
        </Typography>
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontSize: { xs: "0.78rem", sm: "0.88rem" },
            color: MIDNIGHT_PALETTE.textMuted,
            mb: { xs: 2, sm: 2.5 },
          }}
        >
          Tap a glowing sky lantern to light up your 2027 goal
        </Typography>

        <Stack
          direction="row"
          spacing={{ xs: 1.5, sm: 3, md: 4 }}
          justifyContent="center"
          alignItems="flex-end"
          flexWrap="wrap"
        >
          {GOAL_LANTERNS.map((goal, idx) => {
            const GoalIcon = ICON_COMPONENTS[goal.id] || Sparkles;
            return (
              <MagneticGoldCard
                key={goal.id}
                disabled={isMobile || reducedMotion}
                borderRadius="18px"
                strength={6}
                sx={{
                  width: { xs: 100, sm: 146, md: 164 },
                }}
              >
                <Paper
                  component="button"
                  type="button"
                  onClick={() => launchFnRef.current?.(goal)}
                  elevation={0}
                  aria-label={`Launch ${goal.label} Sky Lantern`}
                  sx={{
                    width: "100%",
                    px: { xs: 1, sm: 1.8 },
                    py: { xs: 1.3, sm: 1.8 },
                    border: "none",
                    borderRadius: "16.5px",
                    background: "rgba(7, 15, 38, 0.72)",
                    backdropFilter: "blur(14px)",
                    color: "#ffffff",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    transition: "background 0.25s ease",
                    "&:hover": {
                      background: "rgba(15, 29, 68, 0.9)",
                    },
                    "&:hover .f2-lantern-glow": {
                      filter: "drop-shadow(0 0 22px rgba(245, 208, 118, 0.92)) drop-shadow(0 0 42px rgba(59, 130, 246, 0.5))",
                      transform: "scale(1.06)",
                    },
                  }}
                >
                  {/* Glowing Sky Lantern */}
                  <Box
                    ref={(el) => {
                      lanternRefs.current[goal.id] = el;
                    }}
                    className="f2-lantern-glow"
                    sx={{
                      width: { xs: 56, sm: 72, md: 78 },
                      height: { xs: 72, sm: 92, md: 98 },
                      mb: 1,
                      position: "relative",
                      filter: "drop-shadow(0 0 16px rgba(245, 208, 118, 0.72)) drop-shadow(0 0 28px rgba(59, 130, 246, 0.32))",
                      transition: "filter 0.3s ease, transform 0.3s ease",
                      "@keyframes f2LanternFloat": {
                        "0%, 100%": { transform: "translateY(0)" },
                        "50%": { transform: "translateY(-7px)" },
                      },
                      animation: reducedMotion
                        ? "none"
                        : `f2LanternFloat ${3.0 + idx * 0.45}s ease-in-out infinite`,
                    }}
                  >
                    <svg viewBox="0 0 80 102" width="100%" height="100%" aria-hidden="true">
                      <defs>
                        <radialGradient id={`lanternGlow-${goal.id}`} cx="50%" cy="58%" r="60%">
                          <stop offset="0%" stopColor="#ffffff" />
                          <stop offset="28%" stopColor="#fef08a" />
                          <stop offset="68%" stopColor={goal.glowColor} />
                          <stop offset="100%" stopColor="#d97706" />
                        </radialGradient>
                      </defs>
                      {/* Outer warm aura */}
                      <ellipse cx="40" cy="48" rx="35" ry="42" fill={goal.glowColor} opacity="0.24" />
                      {/* Glowing paper lantern body */}
                      <path
                        d="M22,16 C28,6 52,6 58,16 L66,54 C67,66 56,78 40,80 C24,78 13,66 14,54 Z"
                        fill={`url(#lanternGlow-${goal.id})`}
                        stroke="#fef9c3"
                        strokeWidth="1.6"
                      />
                      {/* Vertical lantern ribs */}
                      <path d="M40,9 L40,79" stroke="rgba(180, 83, 9, 0.35)" strokeWidth="1" />
                      <path d="M29,12 Q24,45 30,78" fill="none" stroke="rgba(180, 83, 9, 0.25)" strokeWidth="1" />
                      <path d="M51,12 Q56,45 50,78" fill="none" stroke="rgba(180, 83, 9, 0.25)" strokeWidth="1" />
                      {/* Base ring & inner candle light */}
                      <ellipse cx="40" cy="80" rx="14" ry="4" fill="#09122b" stroke="#f5d076" strokeWidth="1.5" />
                      <circle cx="40" cy="73" r="5.5" fill="#ffffff" />
                    </svg>
                    <Box
                      sx={{
                        position: "absolute",
                        top: { xs: 23, sm: 29, md: 31 },
                        left: "50%",
                        transform: "translateX(-50%)",
                        color: "#09122b",
                      }}
                    >
                      <GoalIcon size={isMobile ? 16 : 20} strokeWidth={2.4} />
                    </Box>
                  </Box>

                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: 700,
                      fontSize: { xs: "0.8rem", sm: "0.95rem" },
                      color: MIDNIGHT_PALETTE.champagneGold,
                      lineHeight: 1.2,
                    }}
                  >
                    {goal.label}
                  </Typography>
                  <Typography
                    sx={{
                      display: { xs: "none", sm: "block" },
                      fontFamily: "Poppins",
                      fontSize: "0.7rem",
                      color: MIDNIGHT_PALETTE.textMuted,
                      mt: 0.35,
                    }}
                  >
                    Tap to Launch
                  </Typography>
                </Paper>
              </MagneticGoldCard>
            );
          })}
        </Stack>
      </Box>

      {/* Midnight 2027 Celebration Toast Banner after 8s fireworks */}
      {midnightBannerVisible && (
        <Box
          role="status"
          sx={{
            position: "fixed",
            bottom: { xs: 78, sm: 28 },
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 2900,
            px: { xs: 2.5, sm: 4 },
            py: 1.5,
            borderRadius: "16px",
            background: "rgba(9, 18, 43, 0.9)",
            border: `1.5px solid ${MIDNIGHT_PALETTE.champagneGold}`,
            backdropFilter: "blur(16px)",
            boxShadow: "0 18px 46px rgba(2, 6, 23, 0.7)",
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Sparkles size={19} color={MIDNIGHT_PALETTE.champagneGold} />
          <Typography
            sx={{
              fontFamily: "Poppins",
              fontWeight: 800,
              fontSize: { xs: "0.95rem", sm: "1.15rem" },
              color: "#ffffff",
              whiteSpace: "nowrap",
            }}
          >
            Happy New Year 2027
          </Typography>
          <IconButton
            size="small"
            aria-label="Dismiss New Year banner"
            onClick={() => setMidnightBannerVisible(false)}
            sx={{ color: MIDNIGHT_PALETTE.champagneGold, ml: 0.5 }}
          >
            <X size={16} />
          </IconButton>
        </Box>
      )}

      {/* Glass Goal Card Modal after lantern burst */}
      <Dialog
        open={Boolean(activeGoal)}
        onClose={() => setActiveGoal(null)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "22px",
            background: "rgba(9, 18, 43, 0.92)",
            backdropFilter: "blur(18px)",
            border: `1.5px solid ${MIDNIGHT_PALETTE.champagneGold}`,
            boxShadow: "0 24px 64px rgba(2, 6, 23, 0.75)",
            color: "#ffffff",
          },
        }}
      >
        {activeGoal && (
          <DialogContent sx={{ p: 3, position: "relative" }}>
            <IconButton
              size="small"
              aria-label="Close lantern wish"
              onClick={() => setActiveGoal(null)}
              sx={{
                position: "absolute",
                top: 14,
                right: 14,
                color: MIDNIGHT_PALETTE.champagneGold,
                bgcolor: "rgba(255,255,255,0.08)",
              }}
            >
              <X size={17} />
            </IconButton>

            {(() => {
              const ActiveIcon = ICON_COMPONENTS[activeGoal.id] || Sparkles;
              return (
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "14px",
                    mb: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "linear-gradient(135deg, #204ed8 0%, #0f1c3f 100%)",
                    border: `1.5px solid ${MIDNIGHT_PALETTE.champagneGold}`,
                  }}
                >
                  <ActiveIcon size={22} color={MIDNIGHT_PALETTE.champagneGold} />
                </Box>
              );
            })()}

            <Typography
              sx={{
                fontFamily: "Poppins",
                fontWeight: 700,
                fontSize: "0.72rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: MIDNIGHT_PALETTE.champagneGold,
                mb: 0.6,
              }}
            >
              {activeGoal.label} • 2027 Wish
            </Typography>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontWeight: 700,
                fontSize: "1.2rem",
                color: "#ffffff",
                mb: 1.2,
              }}
            >
              {activeGoal.subtitle}
            </Typography>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "0.9rem",
                color: MIDNIGHT_PALETTE.textMuted,
                lineHeight: 1.65,
                mb: 2.8,
              }}
            >
              {activeGoal.wish}
            </Typography>

            <Button
              fullWidth
              variant="contained"
              endIcon={<ArrowRight size={17} />}
              onClick={() => {
                const dest = activeGoal.to;
                setActiveGoal(null);
                navigate(dest);
              }}
              sx={{
                fontFamily: "Poppins",
                fontWeight: 700,
                textTransform: "none",
                borderRadius: "12px",
                py: 1.2,
                background: "linear-gradient(90deg, #204ed8 0%, #3b82f6 100%)",
                border: `1px solid ${MIDNIGHT_PALETTE.champagneGold}`,
                "&:hover": {
                  background: "linear-gradient(90deg, #1d4ed8 0%, #2563eb 100%)",
                },
              }}
            >
              Apply Now
            </Button>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}

SkyLanternGoals.propTypes = {
  isMobile: PropTypes.bool.isRequired,
  reducedMotion: PropTypes.bool.isRequired,
  midnightShowTrigger: PropTypes.number.isRequired,
  onMidnightBannerDone: PropTypes.func,
};
