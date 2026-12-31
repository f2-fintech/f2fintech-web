import { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { ArrowRight, Briefcase, Home, Sparkles, User, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  NEW_YEAR_MIDNIGHT_2027_TIMESTAMP,
  NEW_YEAR_MIDNIGHT_EVENT,
  NEW_YEAR_PREVIEW_AT_MIDNIGHT,
} from "../../config/festivalConfig";

const GLITTER_BUILD_SEC = 10;
const GLITTER_COOLDOWN_SEC = 0.9;
const MAX_GLITTER_GRAINS_DESKTOP = 68;
const MAX_GLITTER_GRAINS_MOBILE = 28;
const MAX_CURSOR_SPARKLES = 26;

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

const smoothstep = (edge0, edge1, x) => {
  if (edge1 <= edge0) return x >= edge1 ? 1 : 0;
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

const GOAL_ITEMS = [
  {
    id: "home",
    label: "Dream Home",
    title: "2027 Dream Home Wish",
    wish: "May 2027 bring the keys to your dream home and lasting peace for your family.",
    to: "/application-form?loanType=home-loan",
    Icon: Home,
    accent: "#204ed8",
  },
  {
    id: "business",
    label: "Grow My Business",
    title: "2027 Business Growth Wish",
    wish: "Wishing your enterprise confident expansion and thriving milestones throughout 2027.",
    to: "/application-form?loanType=business-loan",
    Icon: Briefcase,
    accent: "#d97706",
  },
  {
    id: "personal",
    label: "Personal Goals",
    title: "2027 Personal Milestone Wish",
    wish: "Here is to achieving every personal milestone in 2027 with clarity and ease.",
    to: "/application-form?loanType=personal-loan",
    Icon: User,
    accent: "#0284c7",
  },
];

// Normalized constellation points [-1, 1] for icon-shaped rocket bursts
const ICON_CONSTELLATIONS = {
  home: [
    [0, -1], [-0.45, -0.55], [-0.9, -0.1], [0.45, -0.55], [0.9, -0.1],
    [-0.7, -0.05], [-0.7, 0.45], [-0.7, 0.9], [0.7, -0.05], [0.7, 0.45],
    [0.7, 0.9], [-0.3, 0.9], [0.3, 0.9], [0, 0.9], [-0.2, 0.45],
    [0.2, 0.45], [0, 0.3], [0.55, -0.85],
  ],
  business: [
    [-0.35, -0.9], [0.35, -0.9], [-0.35, -0.58], [0.35, -0.58],
    [-0.9, -0.5], [-0.3, -0.5], [0.3, -0.5], [0.9, -0.5],
    [-0.9, 0.15], [-0.9, 0.78], [0.9, 0.15], [0.9, 0.78],
    [-0.45, 0.78], [0, 0.78], [0.45, 0.78], [0, 0.05],
    [-0.4, 0.05], [0.4, 0.05],
  ],
  personal: [
    [0, -0.92], [-0.25, -0.78], [0.25, -0.78], [-0.28, -0.45], [0.28, -0.45],
    [0, -0.3], [-0.55, 0.05], [0.55, 0.05], [-0.78, 0.48], [0.78, 0.48],
    [-0.82, 0.88], [-0.4, 0.88], [0, 0.88], [0.4, 0.88], [0.82, 0.88],
    [0, 0.2], [-0.5, -0.6], [0.5, -0.6],
  ],
};

const GOLD_BLUE_PALETTE = [
  "#fde047",
  "#fbbf24",
  "#f59e0b",
  "#ffffff",
  "#60a5fa",
  "#3b82f6",
];

const GLITTER_PALETTE = [
  "#fde047",
  "#fbbf24",
  "#f59e0b",
  "#ffffff",
  "#fef08a",
  "#60a5fa",
];

function readCornerRadii(el, width, height) {
  const style = window.getComputedStyle(el);
  const parsePx = (v) => {
    const n = Number.parseFloat(v);
    return Number.isFinite(n) && n > 0 ? n : 0;
  };
  const maxR = Math.min(width / 2, height / 2);
  return {
    rL: Math.min(parsePx(style.borderTopLeftRadius), maxR),
    rR: Math.min(parsePx(style.borderTopRightRadius), maxR),
  };
}

function getTopSurfaceY(x, width, rL, rR) {
  if (rL > 0 && x < rL) {
    const dx = rL - x;
    return rL - Math.sqrt(Math.max(0, rL * rL - dx * dx));
  }
  if (rR > 0 && x > width - rR) {
    const dx = x - (width - rR);
    return rR - Math.sqrt(Math.max(0, rR * rR - dx * dx));
  }
  return 0;
}

function buildGlitterGrains(width, rL, rR, isMobile) {
  const baseCount = isMobile ? MAX_GLITTER_GRAINS_MOBILE : MAX_GLITTER_GRAINS_DESKTOP;
  const count = width > 600 ? Math.min(220, Math.round(width / 6)) : clamp(Math.round(width / 3.2), 24, baseCount);
  const fadeL = rL > 2 ? Math.max(8, rL * 0.72) : 0;
  const fadeR = rR > 2 ? Math.max(8, rR * 0.72) : 0;
  const grains = [];

  for (let i = 0; i < count; i += 1) {
    const u = (i + 0.15 + Math.random() * 0.7) / count;
    const x = clamp(u * width, 2, width - 2);
    const wL = fadeL > 0 ? smoothstep(2, fadeL, x) : 1;
    const wR = fadeR > 0 ? smoothstep(2, fadeR, width - x) : 1;
    if (wL * wR < 0.2) continue;

    const maxLift = 1.5 + Math.random() * 6.2 * wL * wR;
    grains.push({
      u,
      lift: maxLift,
      size: 1.2 + Math.random() * 1.9,
      isStar: Math.random() > 0.62,
      color: GLITTER_PALETTE[Math.floor(Math.random() * GLITTER_PALETTE.length)],
      appearAt: Math.random() * 0.85,
      progress: 0,
      cooldown: 0,
      phase: Math.random() * Math.PI * 2,
    });
  }
  return grains;
}

function isInFixedContext(el) {
  let curr = el;
  while (curr && curr !== document.body && curr !== document.documentElement) {
    const pos = window.getComputedStyle(curr).position;
    if (pos === "fixed" || pos === "sticky") return true;
    curr = curr.parentElement;
  }
  return false;
}

const SVG_NS = "http://www.w3.org/2000/svg";
const GLITTER_PAD_TOP = 14;

function populateGlitterSvgNodes(state) {
  const { svg, grains, width, rL, rR } = state;
  while (svg.firstChild) {
    svg.removeChild(svg.firstChild);
  }
  const nodes = [];
  for (let i = 0; i < grains.length; i += 1) {
    const g = grains[i];
    const lx = g.u * width;
    const baseSurfaceY = GLITTER_PAD_TOP + getTopSurfaceY(lx, width, rL, rR);
    let node;

    if (g.isStar) {
      node = document.createElementNS(SVG_NS, "polygon");
      const r = g.size * 1.45;
      const ir = r * 0.34;
      node.setAttribute(
        "points",
        `0,${-r} ${ir},${-ir} ${r},0 ${ir},${ir} 0,${r} ${-ir},${ir} ${-r},0 ${-ir},${-ir}`
      );
      node.setAttribute("transform", `translate(${lx.toFixed(1)}, ${(baseSurfaceY - g.lift * g.progress).toFixed(1)})`);
    } else {
      node = document.createElementNS(SVG_NS, "circle");
      node.setAttribute("cx", lx.toFixed(1));
      node.setAttribute("cy", (baseSurfaceY - g.lift * g.progress).toFixed(1));
      node.setAttribute("r", g.size.toFixed(2));
    }

    node.setAttribute("fill", g.color);
    node.style.opacity = g.progress > 0.05 ? String(g.progress) : "0";
    svg.appendChild(node);
    nodes.push({ node, lx, baseSurfaceY });
  }
  state.svgNodes = nodes;
}

function updateGlitterSvgPositions(state) {
  const { grains, svgNodes } = state;
  if (!svgNodes) return;
  for (let i = 0; i < grains.length; i += 1) {
    const g = grains[i];
    const item = svgNodes[i];
    if (!item) continue;
    if (g.progress <= 0.05) {
      if (item.node.style.opacity !== "0") item.node.style.opacity = "0";
      continue;
    }
    const cy = item.baseSurfaceY - g.lift * g.progress;
    const twinkle = 0.65 + 0.35 * Math.sin(g.phase);
    item.node.style.opacity = (g.progress * twinkle).toFixed(2);
    if (g.isStar) {
      const deg = ((g.phase * 12) % 360).toFixed(1);
      item.node.setAttribute("transform", `translate(${item.lx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${deg})`);
    } else {
      item.node.setAttribute("cy", cy.toFixed(1));
    }
  }
}

function drawFourPointStar(ctx, x, y, radius, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  const inner = radius * 0.34;
  for (let i = 0; i < 4; i += 1) {
    const a1 = (i * Math.PI) / 2;
    const a2 = a1 + Math.PI / 4;
    const px = Math.cos(a1) * radius;
    const py = Math.sin(a1) * radius;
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
 * Reusable interactive New Year 2027 overlay & goal celebration launcher.
 * Uses strictly CSS, SVG, and ONE unified canvas rendered after initial paint.
 */
export default function NewYearExperience() {
  const isMobile = useMediaQuery("(max-width: 767.95px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const showGoalDock = !pathname.startsWith("/admin") && pathname !== "/feedback" && pathname !== "/chatbot";

  const canvasRef = useRef(null);
  const glitterHostRef = useRef(null);
  const triggerLaunchRef = useRef(null);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const glitterHost = glitterHostRef.current;
    if (!canvas || !glitterHost) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const fireworks = [];
    const rockets = [];
    const iconParticles = [];
    const scatterParticles = [];
    const cursorSparkles = [];
    const glitterTargets = new Map();
    const glitterListeners = new Map();

    let rafId = null;
    let lastTs = 0;
    let lastPointerX = -999;
    let lastPointerY = -999;
    const fireworkTimers = [];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnFireworkBurst = (x, y, countMultiplier = 1) => {
      if (reducedMotion) return;
      const count = Math.round((isMobile ? 22 : 34) * countMultiplier);
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = (isMobile ? 55 : 75) + Math.random() * 115;
        fireworks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 18,
          r: 1.4 + Math.random() * 2.1,
          color: GOLD_BLUE_PALETTE[i % GOLD_BLUE_PALETTE.length],
          life: 0,
          maxLife: 0.75 + Math.random() * 0.45,
          isStar: i % 4 === 0,
        });
      }
      ensureLoop();
    };

    const triggerHeroFireworksWave = (burstCount) => {
      if (reducedMotion) return;
      const heroEl = document.querySelector('[data-hero-banner="true"]');
      const vw = window.innerWidth;
      const fallbackTop = 100;
      const fallbackHeight = Math.min(260, window.innerHeight * 0.35);

      for (let i = 0; i < burstCount; i += 1) {
        const tId = window.setTimeout(() => {
          const rect = heroEl?.getBoundingClientRect();
          const left = rect && rect.width > 40 ? rect.left + rect.width * 0.12 : vw * 0.15;
          const spanW = rect && rect.width > 40 ? rect.width * 0.76 : vw * 0.7;
          const top = rect && rect.height > 40 ? rect.top + rect.height * 0.18 : fallbackTop;
          const spanH = rect && rect.height > 40 ? rect.height * 0.5 : fallbackHeight;

          const bx = left + Math.random() * spanW;
          const by = clamp(top + Math.random() * spanH, 70, window.innerHeight * 0.65);
          spawnFireworkBurst(bx, by, isMobile ? 0.85 : 1);
        }, 120 + i * 480);
        fireworkTimers.push(tId);
      }
    };

    const spawnGoalIconExplosion = (apexX, apexY, goalId) => {
      spawnFireworkBurst(apexX, apexY, isMobile ? 0.75 : 1.05);
      const shapePts = ICON_CONSTELLATIONS[goalId] || ICON_CONSTELLATIONS.home;
      const scale = isMobile ? 28 : 38;

      shapePts.forEach(([nx, ny], idx) => {
        iconParticles.push({
          x: apexX + nx * 3,
          y: apexY + ny * 3,
          targetX: apexX + nx * scale,
          targetY: apexY + ny * scale,
          r: isMobile ? 2.4 : 2.9,
          color: idx % 3 === 0 ? "#60a5fa" : idx % 2 === 0 ? "#fde047" : "#ffffff",
          life: 0,
          maxLife: 1.15,
        });
      });
    };

    triggerLaunchRef.current = (goal, buttonEl) => {
      setMobileMenuOpen(false);

      if (reducedMotion) {
        setSelectedGoal(goal);
        return;
      }

      const btnRect = buttonEl?.getBoundingClientRect();
      const startX = btnRect ? btnRect.left + btnRect.width * 0.5 : 140;
      const startY = btnRect ? btnRect.top : window.innerHeight - 60;
      const apexX = clamp(window.innerWidth * 0.5 + (Math.random() - 0.5) * 140, 90, window.innerWidth - 90);
      const apexY = clamp(window.innerHeight * 0.28, 110, 260);

      rockets.push({
        startX,
        startY,
        x: startX,
        y: startY,
        apexX,
        apexY,
        goalId: goal.id,
        goal,
        progress: 0,
        duration: 0.42,
      });
      ensureLoop();
    };

    const renderScene = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      ctx.clearRect(0, 0, vw, vh);

      // 1. Scatter particles from button glitter hover/tap
      for (let i = 0; i < scatterParticles.length; i += 1) {
        const p = scatterParticles[i];
        const alpha = clamp(1 - p.life / p.maxLife, 0, 1);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = "rgba(251, 191, 36, 0.6)";
        ctx.shadowBlur = 4;
        drawFourPointStar(ctx, p.x, p.y, p.size, p.rot);
        ctx.restore();
      }

      // 3. Desktop cursor sparkle trail
      for (let i = 0; i < cursorSparkles.length; i += 1) {
        const s = cursorSparkles[i];
        const alpha = clamp(1 - s.life / s.maxLife, 0, 1) * 0.9;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        drawFourPointStar(ctx, s.x, s.y, s.size, s.rot);
        ctx.restore();
      }

      // 4. Hero & midnight soft gold/blue fireworks
      for (let i = 0; i < fireworks.length; i += 1) {
        const f = fireworks[i];
        const alpha = clamp(1 - f.life / f.maxLife, 0, 1);
        ctx.save();
        ctx.globalAlpha = alpha * 0.92;
        ctx.fillStyle = f.color;
        ctx.shadowColor = f.color;
        ctx.shadowBlur = 7;
        if (f.isStar) {
          drawFourPointStar(ctx, f.x, f.y, f.r * 1.9, f.life * 3);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 5. Goal celebration rockets
      for (let i = 0; i < rockets.length; i += 1) {
        const r = rockets[i];
        ctx.save();
        const tailGrad = ctx.createLinearGradient(r.x, r.y + 18, r.x, r.y);
        tailGrad.addColorStop(0, "rgba(32, 78, 216, 0)");
        tailGrad.addColorStop(0.6, "#60a5fa");
        tailGrad.addColorStop(1, "#fde047");
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(
          r.startX + (r.apexX - r.startX) * Math.max(0, r.progress - 0.12),
          r.startY + (r.apexY - r.startY) * Math.max(0, r.progress - 0.12)
        );
        ctx.lineTo(r.x, r.y);
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = "#fbbf24";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 6. Goal icon constellation burst sparkles
      for (let i = 0; i < iconParticles.length; i += 1) {
        const p = iconParticles[i];
        const t = p.life / p.maxLife;
        const alpha = t < 0.7 ? 1 : clamp(1 - (t - 0.7) / 0.3, 0, 1);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        drawFourPointStar(ctx, p.x, p.y, p.r * 1.4, p.life * 2.5);
        ctx.restore();
      }
    };

    function tick(now) {
      rafId = null;
      if (document.hidden || reducedMotion) return;

      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      let needsMoreFrames = false;

      // Update document-anchored SVG glitter accumulation
      const hostRect = glitterHost.getBoundingClientRect();
      glitterTargets.forEach((state) => {
        if (!state.el.isConnected) return;
        let changed = false;
        for (let i = 0; i < state.grains.length; i += 1) {
          const g = state.grains[i];
          g.phase += dt * 3.2;
          if (g.cooldown > 0) {
            g.cooldown = Math.max(0, g.cooldown - dt);
            needsMoreFrames = true;
          } else if (g.progress < 1) {
            const elapsedRatio = Math.max(0, state.elapsedSec / GLITTER_BUILD_SEC - g.appearAt);
            if (elapsedRatio > 0) {
              g.progress = Math.min(1, g.progress + dt * 0.45);
              changed = true;
            }
            if (g.progress < 1) needsMoreFrames = true;
          } else {
            changed = true;
          }
        }
        state.elapsedSec += dt;
        if (state.elapsedSec < GLITTER_BUILD_SEC + 1) {
          needsMoreFrames = true;
        }
        if (changed) {
          updateGlitterSvgPositions(state);
        }
        if (now < state.followUntil) {
          syncGlitterLayout(state, hostRect);
          needsMoreFrames = true;
        }
      });

      // Update scatter particles
      for (let i = scatterParticles.length - 1; i >= 0; i -= 1) {
        const p = scatterParticles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          scatterParticles.splice(i, 1);
          continue;
        }
        p.vy += 190 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.spin * dt;
        needsMoreFrames = true;
      }

      // Update cursor sparkles
      for (let i = cursorSparkles.length - 1; i >= 0; i -= 1) {
        const s = cursorSparkles[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          cursorSparkles.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rot += dt * 3.4;
        needsMoreFrames = true;
      }

      // Update hero fireworks
      for (let i = fireworks.length - 1; i >= 0; i -= 1) {
        const f = fireworks[i];
        f.life += dt;
        if (f.life >= f.maxLife) {
          fireworks.splice(i, 1);
          continue;
        }
        f.vx *= 0.96;
        f.vy = f.vy * 0.96 + 75 * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        needsMoreFrames = true;
      }

      // Update goal rockets
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.progress += dt / r.duration;
        const ease = 1 - Math.pow(1 - Math.min(1, r.progress), 2);
        r.x = r.startX + (r.apexX - r.startX) * ease;
        r.y = r.startY + (r.apexY - r.startY) * ease;
        needsMoreFrames = true;

        if (r.progress >= 1) {
          spawnGoalIconExplosion(r.apexX, r.apexY, r.goalId);
          setSelectedGoal(r.goal);
          rockets.splice(i, 1);
        }
      }

      // Update icon constellation burst
      for (let i = iconParticles.length - 1; i >= 0; i -= 1) {
        const p = iconParticles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          iconParticles.splice(i, 1);
          continue;
        }
        p.x += (p.targetX - p.x) * Math.min(1, dt * 8);
        p.y += (p.targetY - p.y) * Math.min(1, dt * 8);
        needsMoreFrames = true;
      }

      renderScene();

      if (needsMoreFrames) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function ensureLoop() {
      if (reducedMotion || document.hidden || rafId !== null) return;
      lastTs = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    const scatterTargetRange = (el, state, localCenterX = null) => {
      if (reducedMotion) return;
      const rect = el.getBoundingClientRect();
      let scattered = 0;

      for (let i = 0; i < state.grains.length; i += 1) {
        const g = state.grains[i];
        if (g.progress <= 0.1) continue;
        const lx = g.u * rect.width;
        if (localCenterX !== null && Math.abs(lx - localCenterX) > 28) continue;

        const gx = rect.left + lx;
        const gy = rect.top + getTopSurfaceY(lx, rect.width, state.rL, state.rR) - g.lift * g.progress;

        g.progress = 0;
        g.cooldown = GLITTER_COOLDOWN_SEC;
        scattered += 1;

        if (scatterParticles.length < 90 && (localCenterX !== null || i % 2 === 0)) {
          scatterParticles.push({
            x: gx,
            y: gy,
            vx: (Math.random() - 0.5) * 110,
            vy: -35 - Math.random() * 85,
            size: 2.2 + Math.random() * 2.4,
            color: g.color,
            rot: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 8,
            life: 0,
            maxLife: 0.5 + Math.random() * 0.35,
          });
        }
      }

      if (scattered > 0) {
        state.elapsedSec = 0;
        updateGlitterSvgPositions(state);
        ensureLoop();
      }
    };

    const syncGlitterLayout = (state, hostRect) => {
      const rect = state.el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        if (state.svg.style.display !== "none") state.svg.style.display = "none";
        return;
      }
      if (state.svg.style.display === "none") {
        state.svg.style.display = "block";
      }

      if (Math.abs(rect.width - state.width) > 1 || Math.abs(rect.height - state.height) > 1) {
        const radii = readCornerRadii(state.el, rect.width, rect.height);
        state.width = rect.width;
        state.height = rect.height;
        state.rL = radii.rL;
        state.rR = radii.rR;
        state.grains = buildGlitterGrains(rect.width, radii.rL, radii.rR, isMobile);
        if (reducedMotion) {
          state.grains.forEach((g) => {
            g.progress = 1;
          });
        }
        state.svg.setAttribute("width", String(Math.ceil(rect.width)));
        populateGlitterSvgNodes(state);
      }

      const baseX = state.isFixed ? rect.left : rect.left - hostRect.left;
      const baseY = state.isFixed ? rect.top : rect.top - hostRect.top;
      const leftPx = `${Math.round(baseX * 100) / 100}px`;
      const topPx = `${Math.round((baseY - GLITTER_PAD_TOP) * 100) / 100}px`;
      if (state.svg.style.left !== leftPx) state.svg.style.left = leftPx;
      if (state.svg.style.top !== topPx) state.svg.style.top = topPx;
    };

    const syncAllGlitterLayouts = () => {
      const hostRect = glitterHost.getBoundingClientRect();
      glitterTargets.forEach((state) => {
        if (state.el.isConnected) syncGlitterLayout(state, hostRect);
      });
    };

    const bindGlitterTarget = (el) => {
      if (glitterTargets.has(el)) return;
      const rect = el.getBoundingClientRect();
      const width = Math.max(rect.width, 1);
      const height = Math.max(rect.height, 1);
      const radii = readCornerRadii(el, width, height);
      const grains = buildGlitterGrains(width, radii.rL, radii.rR, isMobile);
      if (reducedMotion) {
        grains.forEach((g) => {
          g.progress = 1;
        });
      }

      const isFixed = isInFixedContext(el);
      const svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("width", String(Math.ceil(width)));
      svg.setAttribute("height", String(GLITTER_PAD_TOP + Math.ceil(Math.max(radii.rL, radii.rR)) + 6));
      svg.style.position = isFixed ? "fixed" : "absolute";
      svg.style.overflow = "visible";
      svg.style.pointerEvents = "none";
      svg.style.zIndex = "1120";
      svg.style.filter = "drop-shadow(0 1.5px 2px rgba(32, 78, 216, 0.38))";
      glitterHost.appendChild(svg);

      const state = {
        el,
        svg,
        svgNodes: [],
        isFixed,
        width,
        height,
        rL: radii.rL,
        rR: radii.rR,
        grains,
        elapsedSec: reducedMotion ? GLITTER_BUILD_SEC : 0,
        followUntil: performance.now() + 1350,
      };
      populateGlitterSvgNodes(state);
      syncGlitterLayout(state, glitterHost.getBoundingClientRect());
      glitterTargets.set(el, state);

      if (reducedMotion) {
        return;
      }

      const onPointerEnter = () => {
        state.followUntil = performance.now() + 450;
        syncGlitterLayout(state, glitterHost.getBoundingClientRect());
        ensureLoop();
      };

      const onPointerMove = (e) => {
        if (e.pointerType === "touch") return;
        const r = el.getBoundingClientRect();
        const ly = e.clientY - r.top;
        if (ly >= -10 && ly <= Math.min(r.height * 0.85, 36)) {
          scatterTargetRange(el, state, e.clientX - r.left);
        }
      };

      const onPointerDown = (e) => {
        if (e.pointerType === "touch") {
          scatterTargetRange(el, state, null);
        }
      };

      el.addEventListener("pointerenter", onPointerEnter, { passive: true });
      el.addEventListener("pointermove", onPointerMove, { passive: true });
      el.addEventListener("pointerdown", onPointerDown, { passive: true });

      const ro = new ResizeObserver(() => syncAllGlitterLayouts());
      ro.observe(el);

      glitterListeners.set(el, () => {
        el.removeEventListener("pointerenter", onPointerEnter);
        el.removeEventListener("pointermove", onPointerMove);
        el.removeEventListener("pointerdown", onPointerDown);
        ro.disconnect();
        if (svg.parentNode) svg.parentNode.removeChild(svg);
      });

      ensureLoop();
    };

    const hasVisualButtonBox = (el) => {
      const st = window.getComputedStyle(el);
      if (st.display === "none" || st.visibility === "hidden") return false;
      const hasBg =
        (st.backgroundColor &&
          st.backgroundColor !== "rgba(0, 0, 0, 0)" &&
          st.backgroundColor !== "transparent") ||
        (st.backgroundImage && st.backgroundImage !== "none");
      const hasBorder =
        parseFloat(st.borderTopWidth) >= 0.8 &&
        st.borderTopStyle !== "none" &&
        st.borderTopColor !== "rgba(0, 0, 0, 0)" &&
        st.borderTopColor !== "transparent";
      const hasShadow = st.boxShadow && st.boxShadow !== "none";
      return hasBg || hasBorder || hasShadow;
    };

    const isEligibleGlitterTarget = (el) => {
      if (el.classList.contains("glitter-collect") || el.id === "footer") return true;
      if (
        el.closest(
          '[role="menu"], [role="listbox"], [role="dialog"], .MuiMenu-paper, .MuiPopover-paper, .ProseMirror, .tiptap, [data-no-glitter="true"]'
        )
      ) {
        return false;
      }
      const r = el.getBoundingClientRect();
      if (r.width < 72 || r.height < 26 || r.height > 110) return false;
      return hasVisualButtonBox(el);
    };

    const syncDomTargets = () => {
      const candidates = document.querySelectorAll(
        '.glitter-collect, button, .MuiButton-root, a[role="button"], #footer'
      );
      const found = new Set();
      candidates.forEach((el) => {
        if (isEligibleGlitterTarget(el)) found.add(el);
      });
      glitterTargets.forEach((_, el) => {
        if (!found.has(el) || !el.isConnected) {
          const cleanup = glitterListeners.get(el);
          if (cleanup) cleanup();
          glitterListeners.delete(el);
          glitterTargets.delete(el);
        }
      });
      found.forEach((el) => bindGlitterTarget(el));
      syncAllGlitterLayouts();
    };

    const handleDesktopCursorMove = (e) => {
      if (isMobile || reducedMotion || e.pointerType !== "mouse") return;
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      if (dx * dx + dy * dy < 320) return;

      lastPointerX = e.clientX;
      lastPointerY = e.clientY;

      if (cursorSparkles.length < MAX_CURSOR_SPARKLES) {
        cursorSparkles.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 18,
          vy: 14 + Math.random() * 20,
          size: 2.2 + Math.random() * 2.1,
          color: Math.random() > 0.35 ? "#ffffff" : "#fbbf24",
          rot: Math.random() * Math.PI,
          life: 0,
          maxLife: 0.38 + Math.random() * 0.22,
        });
        ensureLoop();
      }
    };

    const handleMidnightEvent = () => {
      triggerHeroFireworksWave(isMobile ? 3 : 5);
    };

    const handleResize = () => {
      resizeCanvas();
      syncAllGlitterLayouts();
      renderScene();
    };
    const handleVisibility = () => {
      if (document.hidden && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !reducedMotion) {
        syncAllGlitterLayouts();
        ensureLoop();
      }
    };

    resizeCanvas();
    syncDomTargets();
    const isNewYearArrived =
      NEW_YEAR_PREVIEW_AT_MIDNIGHT || Date.now() >= NEW_YEAR_MIDNIGHT_2027_TIMESTAMP;
    if (!reducedMotion && isNewYearArrived) {
      triggerHeroFireworksWave(isMobile ? 3 : 5);
    }

    const domObserver = new MutationObserver(syncDomTargets);
    domObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });

    const layoutObserver = new ResizeObserver(() => syncAllGlitterLayouts());
    layoutObserver.observe(document.body);

    let lastScrollSyncAt = 0;
    const handleScrollTargets = () => {
      const now = performance.now();
      if (now - lastScrollSyncAt > 260) {
        lastScrollSyncAt = now;
        syncDomTargets();
      }
    };

    window.addEventListener("pointermove", handleDesktopCursorMove, { passive: true });
    window.addEventListener("scroll", handleScrollTargets, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("load", syncDomTargets, { passive: true });
    window.addEventListener(NEW_YEAR_MIDNIGHT_EVENT, handleMidnightEvent);
    document.addEventListener("animationend", syncDomTargets, { passive: true });
    document.addEventListener("transitionend", syncAllGlitterLayouts, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      fireworkTimers.forEach(window.clearTimeout);
      domObserver.disconnect();
      layoutObserver.disconnect();
      window.removeEventListener("pointermove", handleDesktopCursorMove);
      window.removeEventListener("scroll", handleScrollTargets);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("load", syncDomTargets);
      window.removeEventListener(NEW_YEAR_MIDNIGHT_EVENT, handleMidnightEvent);
      document.removeEventListener("animationend", syncDomTargets);
      document.removeEventListener("transitionend", syncAllGlitterLayouts);
      document.removeEventListener("visibilitychange", handleVisibility);
      glitterListeners.forEach((cleanup) => cleanup());
      glitterListeners.clear();
      glitterTargets.clear();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [isMobile, reducedMotion]);

  return (
    <>
      {/* Document-anchored SVG host for scroll-locked collecting gold glitter */}
      <Box
        ref={glitterHostRef}
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 0,
          height: 0,
          overflow: "visible",
          pointerEvents: "none",
          zIndex: 1120,
        }}
      />

      {/* Single unified canvas: hero fireworks, scattered glitter bursts, desktop sparkles & goal rocket */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1125,
        }}
      />

      {/* Signature Feature: "Light Up Your 2027 Goal" across public site */}
      {showGoalDock && (
        <Box
          data-no-glitter="true"
          sx={{
            position: "fixed",
            bottom: { xs: 14, sm: 22 },
            left: { xs: 10, sm: 20 },
            zIndex: 2400,
          }}
        >
          {isMobile ? (
            <Box sx={{ position: "relative" }}>
              {mobileMenuOpen && (
                <Paper
                  elevation={8}
                  sx={{
                    position: "absolute",
                    bottom: "calc(100% + 10px)",
                    left: 0,
                    p: 1.25,
                    borderRadius: "16px",
                    border: "1.5px solid #fbbf24",
                    bgcolor: "rgba(255, 255, 255, 0.96)",
                    backdropFilter: "blur(12px)",
                    minWidth: 205,
                    boxShadow: "0 14px 36px rgba(15, 23, 42, 0.22)",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                      color: "#1e3a8a",
                      mb: 0.9,
                    }}
                  >
                    Light Up Your 2027 Goal
                  </Typography>
                  <Stack spacing={0.75}>
                    {GOAL_ITEMS.map((goal) => {
                      const GoalIcon = goal.Icon;
                      return (
                        <Button
                          key={goal.id}
                          size="small"
                          onClick={(e) => triggerLaunchRef.current?.(goal, e.currentTarget)}
                          startIcon={<GoalIcon size={14} />}
                          sx={{
                            justifyContent: "flex-start",
                            fontFamily: "Poppins",
                            fontWeight: 600,
                            fontSize: "0.74rem",
                            textTransform: "none",
                            color: "#0f172a",
                            bgcolor: "#eff6ff",
                            borderRadius: "10px",
                            px: 1.2,
                            py: 0.65,
                            "&:hover": { bgcolor: "#dbeafe" },
                          }}
                        >
                          {goal.label}
                        </Button>
                      );
                    })}
                  </Stack>
                </Paper>
              )}

              <Paper
                component="button"
                type="button"
                elevation={6}
                aria-label="Light Up Your 2027 Goal"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  border: "1.5px solid #fbbf24",
                  background: "linear-gradient(135deg, #1d2ebd 0%, #3244e6 100%)",
                  color: "#fde047",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  boxShadow: "0 6px 18px rgba(29, 46, 189, 0.32)",
                }}
              >
                <Sparkles size={18} />
              </Paper>
            </Box>
          ) : (
            <Paper
              elevation={6}
              sx={{
                px: 1.4,
                py: 0.9,
                borderRadius: "18px",
                border: "1.5px solid #fbbf24",
                background: "linear-gradient(135deg, rgba(29, 46, 189, 0.95) 0%, rgba(50, 68, 230, 0.94) 100%)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 12px 30px rgba(29, 46, 189, 0.28)",
              }}
            >
              <Stack direction="row" alignItems="center" spacing={0.7} sx={{ mb: 0.65 }}>
                <Sparkles size={13} color="#fde047" />
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    fontSize: "0.7rem",
                    color: "#fde047",
                    letterSpacing: "0.03em",
                  }}
                >
                  Light Up Your 2027 Goal
                </Typography>
              </Stack>
              <Stack direction="row" spacing={0.75}>
                {GOAL_ITEMS.map((goal) => {
                  const GoalIcon = goal.Icon;
                  return (
                    <Button
                      key={goal.id}
                      size="small"
                      onClick={(e) => triggerLaunchRef.current?.(goal, e.currentTarget)}
                      startIcon={<GoalIcon size={13} />}
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: 600,
                        fontSize: "0.71rem",
                        textTransform: "none",
                        color: "#ffffff",
                        bgcolor: "rgba(255, 255, 255, 0.14)",
                        border: "1px solid rgba(251, 191, 36, 0.45)",
                        borderRadius: "999px",
                        px: 1.2,
                        py: 0.4,
                        minWidth: "auto",
                        whiteSpace: "nowrap",
                        "&:hover": {
                          bgcolor: "#ffffff",
                          color: "#1d2ebd",
                          borderColor: "#fbbf24",
                        },
                      }}
                    >
                      {goal.label}
                    </Button>
                  );
                })}
              </Stack>
            </Paper>
          )}
        </Box>
      )}

      {/* Goal Wish Dialog shown after rocket burst */}
      <Dialog
        open={Boolean(selectedGoal)}
        onClose={() => setSelectedGoal(null)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "20px",
            border: "2px solid #fbbf24",
            boxShadow: "0 24px 60px rgba(32, 78, 216, 0.28)",
            overflow: "visible",
          },
        }}
      >
        {selectedGoal && (
          <>
            <Box
              sx={{
                background: "linear-gradient(135deg, #1d2ebd 0%, #3244e6 100%)",
                color: "#ffffff",
                borderRadius: "18px 18px 0 0",
                px: 3,
                pt: 2.5,
                pb: 2,
                position: "relative",
              }}
            >
              <IconButton
                onClick={() => setSelectedGoal(null)}
                size="small"
                aria-label="Close New Year goal wish"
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
                    bgcolor: "rgba(251, 191, 36, 0.18)",
                    border: "1.5px solid #fde047",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <selectedGoal.Icon size={17} color="#fef08a" />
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
                  F2 Fintech New Year 2027
                </Typography>
              </Stack>

              <Typography
                variant="h6"
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: 800,
                  fontSize: "1.1rem",
                  color: "#ffffff",
                }}
              >
                {selectedGoal.title}
              </Typography>
            </Box>

            <DialogContent sx={{ p: 2.5, bgcolor: "#f8faff", borderRadius: "0 0 18px 18px" }}>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "0.86rem",
                  color: "#334155",
                  lineHeight: 1.6,
                  mb: 2.2,
                }}
              >
                {selectedGoal.wish}
              </Typography>

              <Button
                fullWidth
                variant="contained"
                endIcon={<ArrowRight size={17} />}
                onClick={() => {
                  const target = selectedGoal.to;
                  setSelectedGoal(null);
                  navigate(target);
                }}
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: 700,
                  textTransform: "none",
                  borderRadius: "12px",
                  py: 1.15,
                  bgcolor: "#204ed8",
                  "&:hover": { bgcolor: "#1d2ebd" },
                }}
              >
                Apply Now
              </Button>
            </DialogContent>
          </>
        )}
      </Dialog>
    </>
  );
}
