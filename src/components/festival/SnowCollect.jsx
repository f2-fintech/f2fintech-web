import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { Box } from "@mui/material";

const MIN_SAMPLES = 48;
const MAX_SAMPLES = 320;
const BUILD_DURATION_SEC = 10;
const COOLDOWN_SEC = 0.85;
const GRAVITY = 640;
const PARTICLE_GRAVITY = 440;
const PAD_TOP = 20;
const PAD_BOTTOM = 72;
const PAD_SIDE = 32;

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

const smoothstep = (edge0, edge1, x) => {
  if (edge1 <= edge0) return x >= edge1 ? 1 : 0;
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

function computeSampleCount(width) {
  return clamp(Math.round(width / 4), MIN_SAMPLES, MAX_SAMPLES);
}

/**
 * Parses left and right top corner radii for a target DOM element,
 * clamped to half the element's height/width so pill buttons match physically.
 */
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

/**
 * Detects whether an element sits inside a fixed or sticky stacking ancestor
 * so its canvas uses the matching positioning mode (fixed vs document-absolute).
 */
function isInFixedContext(el) {
  let curr = el;
  while (curr && curr !== document.body && curr !== document.documentElement) {
    const pos = window.getComputedStyle(curr).position;
    if (pos === "fixed" || pos === "sticky") return true;
    curr = curr.parentElement;
  }
  return false;
}

/**
 * Computes the vertical offset of the button's top border at local x in [0, width].
 */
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

/**
 * Builds an organic uneven height target profile (up to 8px) that tapers cleanly
 * along rounded corners so snow hugs both compact buttons and wide marquees.
 */
function buildTargetProfile(width, rL, rR, seed, sampleCount) {
  const targets = new Float32Array(sampleCount);
  const fadeL = rL > 2 ? Math.max(8, rL * 0.72) : 0;
  const fadeR = rR > 2 ? Math.max(8, rR * 0.72) : 0;

  for (let i = 0; i < sampleCount; i += 1) {
    const u = i / (sampleCount - 1);
    const x = u * width;
    const wL = fadeL > 0 ? smoothstep(1.5, fadeL, x) : 1;
    const wR = fadeR > 0 ? smoothstep(1.5, fadeR, width - x) : 1;
    const wave =
      0.72 +
      0.14 * Math.sin(x * 0.055 + seed) +
      0.09 * Math.cos(x * 0.125 + seed * 1.6) +
      0.05 * Math.sin(x * 0.23 + seed * 0.4);
    targets[i] = clamp(8 * wave * wL * wR, 0, 8);
  }
  return targets;
}

function createTargetCanvas(isFixed) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.position = isFixed ? "fixed" : "absolute";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "990";
  canvas.style.left = "0px";
  canvas.style.top = "0px";
  return canvas;
}

function createTargetState(el, hostEl, initialFilled = false) {
  const rect = el.getBoundingClientRect();
  const width = Math.max(rect.width, 1);
  const height = Math.max(rect.height, 1);
  const seed = Math.random() * Math.PI * 2;
  const sampleCount = computeSampleCount(width);
  const { rL, rR } = readCornerRadii(el, width, height);
  const targets = buildTargetProfile(width, rL, rR, seed, sampleCount);
  const heights = new Float32Array(sampleCount);
  if (initialFilled) {
    heights.set(targets);
  }

  const isFixed = isInFixedContext(el);
  const canvas = createTargetCanvas(isFixed);
  hostEl.appendChild(canvas);

  return {
    el,
    canvas,
    ctx: canvas.getContext("2d"),
    isFixed,
    seed,
    sampleCount,
    width,
    height,
    rL,
    rR,
    padLeft: 0,
    padRight: 0,
    canvasW: 0,
    canvasH: 0,
    dpr: 1,
    targets,
    heights,
    cooldowns: new Float32Array(sampleCount),
    ball: null,
    fallingBalls: [],
    particles: [],
    prevCursor: null,
    lastMoveAt: 0,
    lastTouchCrumbleAt: 0,
    dirty: true,
    followUntil: 0,
  };
}

/**
 * Keeps the local canvas locked cleanly to its button in document coordinates
 * (or viewport coordinates when fixed/sticky), preventing scroll lag or drift.
 */
function syncTargetGeometry(state, hostRect) {
  const rect = state.el.getBoundingClientRect();
  const width = Math.max(rect.width, 0);
  const height = Math.max(rect.height, 0);

  if (width <= 0 || height <= 0) {
    if (state.canvas.style.display !== "none") {
      state.canvas.style.display = "none";
    }
    return null;
  }

  if (state.canvas.style.display === "none") {
    state.canvas.style.display = "block";
    state.dirty = true;
  }

  const clientW = document.documentElement.clientWidth || window.innerWidth;
  const padLeft = Math.min(PAD_SIDE, Math.max(0, rect.left));
  const padRight = Math.min(PAD_SIDE, Math.max(0, clientW - rect.right));
  const canvasW = Math.ceil(width + padLeft + padRight);
  const canvasH = Math.ceil(height + PAD_TOP + PAD_BOTTOM);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  if (Math.abs(width - state.width) > 0.5 || Math.abs(height - state.height) > 0.5) {
    const prevSampleCount = state.sampleCount;
    const prevHeights = state.heights;
    const prevCooldowns = state.cooldowns;
    const nextSampleCount = computeSampleCount(width);
    const { rL, rR } = readCornerRadii(state.el, width, height);
    const nextTargets = buildTargetProfile(width, rL, rR, state.seed, nextSampleCount);

    const nextHeights = new Float32Array(nextSampleCount);
    const nextCooldowns = new Float32Array(nextSampleCount);
    for (let i = 0; i < nextSampleCount; i += 1) {
      const srcIdx = Math.min(
        prevSampleCount - 1,
        Math.round((i / (nextSampleCount - 1)) * (prevSampleCount - 1))
      );
      nextHeights[i] = Math.min(prevHeights[srcIdx], nextTargets[i]);
      nextCooldowns[i] = prevCooldowns[srcIdx];
    }

    state.width = width;
    state.height = height;
    state.rL = rL;
    state.rR = rR;
    state.sampleCount = nextSampleCount;
    state.targets = nextTargets;
    state.heights = nextHeights;
    state.cooldowns = nextCooldowns;
    state.dirty = true;
  }

  if (
    canvasW !== state.canvasW ||
    canvasH !== state.canvasH ||
    dpr !== state.dpr ||
    padLeft !== state.padLeft ||
    padRight !== state.padRight
  ) {
    state.padLeft = padLeft;
    state.padRight = padRight;
    state.canvasW = canvasW;
    state.canvasH = canvasH;
    state.dpr = dpr;
    state.canvas.width = Math.round(canvasW * dpr);
    state.canvas.height = Math.round(canvasH * dpr);
    state.canvas.style.width = `${canvasW}px`;
    state.canvas.style.height = `${canvasH}px`;
    if (state.ctx) {
      state.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    state.dirty = true;
  }

  const baseX = state.isFixed ? rect.left : rect.left - hostRect.left;
  const baseY = state.isFixed ? rect.top : rect.top - hostRect.top;
  const targetLeft = `${Math.round((baseX - padLeft) * 100) / 100}px`;
  const targetTop = `${Math.round((baseY - PAD_TOP) * 100) / 100}px`;

  if (state.canvas.style.left !== targetLeft) state.canvas.style.left = targetLeft;
  if (state.canvas.style.top !== targetTop) state.canvas.style.top = targetTop;

  return rect;
}

function spawnParticles(state, vxCenter, x, y, count, baseSpread = 85) {
  for (let i = 0; i < count; i += 1) {
    const angle = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
    const speed = 28 + Math.random() * baseSpread;
    state.particles.push({
      x: x + (Math.random() - 0.5) * 6,
      y: y + (Math.random() - 0.5) * 4,
      vx: vxCenter * 0.35 + Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1),
      vy: Math.sin(angle) * speed - Math.random() * 25,
      r: 1.1 + Math.random() * 2.1,
      life: 0,
      maxLife: 0.45 + Math.random() * 0.38,
    });
  }
}

function releaseRollingBall(state, fallbackDir = 1) {
  const ball = state.ball;
  if (!ball) return;
  state.ball = null;

  const surfaceY = getTopSurfaceY(ball.x, state.width, state.rL, state.rR);
  const startVx = Math.abs(ball.vx) > 18 ? clamp(ball.vx, -190, 190) : fallbackDir * 42;

  state.fallingBalls.push({
    x: state.padLeft + ball.x,
    y: PAD_TOP + surfaceY - ball.radius * 0.75,
    vx: startVx,
    vy: 14,
    radius: ball.radius,
    angle: ball.angle,
    spin: (startVx >= 0 ? 1 : -1) * (5 + Math.random() * 4),
    shatterY: PAD_TOP + state.height + 14 + Math.random() * 22,
  });
  state.dirty = true;
}

function crumbleOnTouch(state) {
  let hadSnow = false;
  const n = state.sampleCount;
  const stepX = state.width / (n - 1);

  for (let i = 0; i < n; i += 1) {
    const h = state.heights[i];
    if (h > 0.25) {
      hadSnow = true;
      const localX = i * stepX;
      const surfaceY = getTopSurfaceY(localX, state.width, state.rL, state.rR);
      const cx = state.padLeft + localX;
      const cy = PAD_TOP + surfaceY - h * 0.45;

      if (i % 7 === 0) {
        state.fallingBalls.push({
          x: cx,
          y: cy,
          vx: (Math.random() - 0.5) * 48,
          vy: -12 + Math.random() * 20,
          radius: clamp(2.1 + h * 0.32, 2.2, 4.8),
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 10,
          shatterY: PAD_TOP + state.height + 12 + Math.random() * 20,
        });
      } else if (i % 2 === 0) {
        spawnParticles(state, (Math.random() - 0.5) * 40, cx, cy, 1, 52);
      }
    }
    state.heights[i] = 0;
    state.cooldowns[i] = COOLDOWN_SEC;
  }

  if (state.ball) {
    releaseRollingBall(state, Math.random() > 0.5 ? 1 : -1);
  }
  state.dirty = true;
  return hadSnow;
}

function drawSnowball(ctx, x, y, radius, angle, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(angle);

  ctx.shadowColor = "rgba(96, 165, 250, 0.55)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 2;

  const grad = ctx.createRadialGradient(-radius * 0.3, -radius * 0.3, radius * 0.12, 0, 0, radius);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.75, "#f1f7ff");
  grad.addColorStop(1, "#dbeafe");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.fillStyle = "rgba(147, 197, 253, 0.72)";
  ctx.beginPath();
  ctx.arc(radius * 0.38, -radius * 0.12, Math.max(0.9, radius * 0.18), 0, Math.PI * 2);
  ctx.arc(-radius * 0.28, radius * 0.32, Math.max(0.8, radius * 0.14), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function renderTargetCanvas(state) {
  const { ctx, width, rL, rR, heights, sampleCount, padLeft, canvasW, canvasH } = state;
  if (!ctx || canvasW <= 0 || canvasH <= 0) return;

  ctx.clearRect(0, 0, canvasW, canvasH);

  const stepX = width / (sampleCount - 1);
  let i = 0;

  while (i < sampleCount) {
    while (i < sampleCount && heights[i] <= 0.12) i += 1;
    if (i >= sampleCount) break;

    const start = i;
    while (i < sampleCount && heights[i] > 0.12) i += 1;
    const end = i - 1;
    if (end - start < 1) continue;

    ctx.save();
    ctx.shadowColor = "rgba(96, 165, 250, 0.58)";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 2.5;

    const grad = ctx.createLinearGradient(0, PAD_TOP - 9, 0, PAD_TOP + 8);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.7, "#f8fbff");
    grad.addColorStop(1, "#dbeafe");
    ctx.fillStyle = grad;

    ctx.beginPath();
    const startX = padLeft + start * stepX;
    const startBaseY = PAD_TOP + getTopSurfaceY(start * stepX, width, rL, rR) + 1.2;
    ctx.moveTo(startX, startBaseY);

    for (let k = start; k <= end; k += 1) {
      const lx = k * stepX;
      const topX = padLeft + lx;
      const topY = PAD_TOP + getTopSurfaceY(lx, width, rL, rR) - heights[k];

      if (k === start) {
        ctx.lineTo(topX, topY);
      } else {
        const prevLx = (k - 1) * stepX;
        const prevTopX = padLeft + prevLx;
        const prevTopY = PAD_TOP + getTopSurfaceY(prevLx, width, rL, rR) - heights[k - 1];
        const midX = (prevTopX + topX) * 0.5;
        const midY = (prevTopY + topY) * 0.5;
        ctx.quadraticCurveTo(prevTopX, prevTopY, midX, midY);
        if (k === end) {
          ctx.lineTo(topX, topY);
        }
      }
    }

    for (let k = end; k >= start; k -= 1) {
      const lx = k * stepX;
      ctx.lineTo(padLeft + lx, PAD_TOP + getTopSurfaceY(lx, width, rL, rR) + 1.2);
    }
    ctx.closePath();
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.strokeStyle = "rgba(147, 197, 253, 0.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let k = start; k <= end; k += 1) {
      const lx = k * stepX;
      const bx = padLeft + lx;
      const by = PAD_TOP + getTopSurfaceY(lx, width, rL, rR) + 1;
      if (k === start) ctx.moveTo(bx, by);
      else ctx.lineTo(bx, by);
    }
    ctx.stroke();
    ctx.restore();
  }

  if (state.ball) {
    const bx = padLeft + state.ball.x;
    const by =
      PAD_TOP +
      getTopSurfaceY(state.ball.x, width, rL, rR) -
      state.ball.radius * 0.78;
    drawSnowball(ctx, bx, by, state.ball.radius, state.ball.angle);
  }

  for (let j = 0; j < state.fallingBalls.length; j += 1) {
    const fb = state.fallingBalls[j];
    drawSnowball(ctx, fb.x, fb.y, fb.radius, fb.angle);
  }

  for (let j = 0; j < state.particles.length; j += 1) {
    const p = state.particles[j];
    const alpha = clamp(1 - p.life / p.maxLife, 0, 1);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(96, 165, 250, 0.55)";
    ctx.shadowBlur = 3;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  state.dirty = false;
}

function stepTargetPhysics(state, dt) {
  let stillActive = false;
  const n = state.sampleCount;

  for (let i = 0; i < n; i += 1) {
    if (state.cooldowns[i] > 0) {
      state.cooldowns[i] = Math.max(0, state.cooldowns[i] - dt);
      state.dirty = true;
      stillActive = true;
    } else if (state.heights[i] < state.targets[i] - 0.01) {
      const rate = Math.max(0.25, state.targets[i] / BUILD_DURATION_SEC);
      state.heights[i] = Math.min(state.targets[i], state.heights[i] + rate * dt);
      state.dirty = true;
      if (state.heights[i] < state.targets[i] - 0.01) {
        stillActive = true;
      } else {
        state.heights[i] = state.targets[i];
      }
    }
  }

  if (state.ball) {
    state.dirty = true;
    stillActive = true;
  }

  for (let i = state.fallingBalls.length - 1; i >= 0; i -= 1) {
    const fb = state.fallingBalls[i];
    fb.vy += GRAVITY * dt;
    fb.x += fb.vx * dt;
    fb.y += fb.vy * dt;
    fb.angle += fb.spin * dt;
    state.dirty = true;
    stillActive = true;

    if (fb.y >= fb.shatterY) {
      const pieces = Math.round(9 + fb.radius * 1.5);
      spawnParticles(state, fb.vx, fb.x, fb.shatterY, pieces, 105);
      state.fallingBalls.splice(i, 1);
    }
  }

  for (let i = state.particles.length - 1; i >= 0; i -= 1) {
    const p = state.particles[i];
    p.life += dt;
    state.dirty = true;
    if (p.life >= p.maxLife) {
      state.particles.splice(i, 1);
      continue;
    }
    p.vy += PARTICLE_GRAVITY * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    stillActive = true;
  }

  return stillActive;
}

/**
 * Reusable global controller powering interactive "collecting snow" physics
 * on any element with `.snow-collect` (including `<SnowCollect>`).
 * Anchors each element's pointer-events:none canvas in document coordinates
 * so page scroll tracks smoothly with zero lag or overflow clipping.
 */
export function SnowCollectManager({ reducedMotion }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const states = new Map();
    const listeners = new Map();
    let rafId = null;
    let lastTs = 0;

    const syncAllPositions = () => {
      const hostRect = host.getBoundingClientRect();
      states.forEach((state) => {
        if (!state.el.isConnected) return;
        const rect = syncTargetGeometry(state, hostRect);
        if (rect && state.dirty) {
          renderTargetCanvas(state);
        }
      });
    };

    const ensureLoop = () => {
      if (reducedMotion || document.hidden || rafId !== null) return;
      lastTs = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    function tick(now) {
      rafId = null;
      if (document.hidden || reducedMotion) return;

      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const hostRect = host.getBoundingClientRect();

      let needsMoreFrames = false;
      states.forEach((state) => {
        if (!state.el.isConnected) return;
        const rect = syncTargetGeometry(state, hostRect);
        if (!rect) return;
        if (stepTargetPhysics(state, dt)) {
          needsMoreFrames = true;
        }
        if (now < state.followUntil) {
          needsMoreFrames = true;
        }
        if (state.dirty) {
          renderTargetCanvas(state);
        }
      });

      if (needsMoreFrames) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    const bindElement = (el) => {
      if (states.has(el)) return;
      const state = createTargetState(el, host, reducedMotion);
      // Track initial CSS entrance animations cleanly for first ~1.3s
      state.followUntil = performance.now() + 1350;
      states.set(el, state);

      const rect0 = syncTargetGeometry(state, host.getBoundingClientRect());
      if (reducedMotion && rect0) {
        renderTargetCanvas(state);
        return;
      }

      const handlePointerMove = (e) => {
        if (e.pointerType === "touch") return;
        const rect = syncTargetGeometry(state, host.getBoundingClientRect());
        if (!rect) return;

        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;
        const snowBandMaxY = Math.min(rect.height * 0.78, 34);
        const insideBand = ly >= -10 && ly <= snowBandMaxY && lx >= -4 && lx <= rect.width + 4;

        if (!insideBand) {
          if (state.ball) {
            releaseRollingBall(state, state.ball.vx >= 0 ? 1 : -1);
            ensureLoop();
          }
          state.prevCursor = null;
          return;
        }

        const now = performance.now();
        if (!state.prevCursor) {
          state.prevCursor = { x: lx, y: ly };
          state.lastMoveAt = now;
          return;
        }

        const dx = lx - state.prevCursor.x;
        const dtMove = Math.max((now - state.lastMoveAt) / 1000, 0.008);
        state.prevCursor = { x: lx, y: ly };
        state.lastMoveAt = now;

        if (Math.abs(dx) < 0.6) return;

        const dir = dx >= 0 ? 1 : -1;
        const minX = clamp(Math.min(lx - dx, lx) - 5, 0, rect.width);
        const maxX = clamp(Math.max(lx - dx, lx) + 5, 0, rect.width);
        const n = state.sampleCount;
        const stepX = rect.width / (n - 1);
        const iStart = Math.max(0, Math.floor(minX / stepX));
        const iEnd = Math.min(n - 1, Math.ceil(maxX / stepX));

        let scrapedAmount = 0;
        for (let i = iStart; i <= iEnd; i += 1) {
          if (state.heights[i] > 0.1) {
            scrapedAmount += state.heights[i];
            state.heights[i] = 0;
            state.cooldowns[i] = COOLDOWN_SEC;
          }
        }

        if (scrapedAmount > 0 && !state.ball) {
          state.ball = {
            x: clamp(lx, 3, rect.width - 3),
            mass: 0,
            radius: 2.6,
            angle: 0,
            vx: 0,
          };
        }

        if (state.ball) {
          state.ball.x = clamp(lx, 0, rect.width);
          state.ball.mass += scrapedAmount;
          state.ball.radius = clamp(2.6 + Math.sqrt(state.ball.mass) * 0.56, 2.6, 10.8);
          state.ball.angle += dx / Math.max(state.ball.radius, 3);
          state.ball.vx = clamp(dx / dtMove, -210, 210);
          state.dirty = true;

          if (scrapedAmount > 0.4) {
            const sy = getTopSurfaceY(state.ball.x, rect.width, state.rL, state.rR);
            spawnParticles(
              state,
              -dir * 55,
              state.padLeft + state.ball.x,
              PAD_TOP + sy - 3,
              1,
              45
            );
          }

          const leftEdgeX = Math.max(4, state.rL * 0.28);
          const rightEdgeX = rect.width - Math.max(4, state.rR * 0.28);
          if ((lx <= leftEdgeX && dir < 0) || (lx >= rightEdgeX && dir > 0)) {
            releaseRollingBall(state, dir);
          }
          ensureLoop();
        } else if (scrapedAmount > 0) {
          state.dirty = true;
          ensureLoop();
        }
      };

      const handlePointerLeave = () => {
        state.prevCursor = null;
        state.followUntil = performance.now() + 450;
        if (state.ball) {
          releaseRollingBall(state, state.ball.vx >= 0 ? 1 : -1);
        }
        ensureLoop();
      };

      const handlePointerEnter = () => {
        state.followUntil = performance.now() + 450;
        syncTargetGeometry(state, host.getBoundingClientRect());
        ensureLoop();
      };

      const handlePointerDown = (e) => {
        if (e.pointerType !== "touch") return;
        const now = performance.now();
        if (now - state.lastTouchCrumbleAt < 180) return;
        state.lastTouchCrumbleAt = now;
        syncTargetGeometry(state, host.getBoundingClientRect());
        if (crumbleOnTouch(state)) {
          ensureLoop();
        }
      };

      el.addEventListener("pointerenter", handlePointerEnter, { passive: true });
      el.addEventListener("pointermove", handlePointerMove, { passive: true });
      el.addEventListener("pointerleave", handlePointerLeave, { passive: true });
      el.addEventListener("pointerdown", handlePointerDown, { passive: true });

      const ro = new ResizeObserver(() => syncAllPositions());
      ro.observe(el);

      listeners.set(el, () => {
        el.removeEventListener("pointerenter", handlePointerEnter);
        el.removeEventListener("pointermove", handlePointerMove);
        el.removeEventListener("pointerleave", handlePointerLeave);
        el.removeEventListener("pointerdown", handlePointerDown);
        ro.disconnect();
        if (state.canvas.parentNode) {
          state.canvas.parentNode.removeChild(state.canvas);
        }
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

    const isEligibleSnowTarget = (el) => {
      if (el.classList.contains("snow-collect") || el.id === "footer") return true;
      if (
        el.closest(
          '[role="menu"], [role="listbox"], [role="dialog"], .MuiMenu-paper, .MuiPopover-paper, .ProseMirror, .tiptap, [data-no-snow="true"]'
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
        '.snow-collect, button, .MuiButton-root, a[role="button"], #footer'
      );
      const found = new Set();
      candidates.forEach((el) => {
        if (isEligibleSnowTarget(el)) found.add(el);
      });

      states.forEach((_, el) => {
        if (!found.has(el) || !el.isConnected) {
          const cleanup = listeners.get(el);
          if (cleanup) cleanup();
          listeners.delete(el);
          states.delete(el);
        }
      });

      found.forEach((el) => bindElement(el));
      syncAllPositions();
    };

    syncDomTargets();

    const domObserver = new MutationObserver(syncDomTargets);
    domObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });

    const layoutObserver = new ResizeObserver(() => syncAllPositions());
    layoutObserver.observe(document.body);

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (!reducedMotion) {
        syncAllPositions();
        ensureLoop();
      }
    };

    window.addEventListener("resize", syncAllPositions, { passive: true });
    window.addEventListener("load", syncAllPositions, { passive: true });
    document.addEventListener("animationend", syncAllPositions, { passive: true });
    document.addEventListener("transitionend", syncAllPositions, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      domObserver.disconnect();
      layoutObserver.disconnect();
      window.removeEventListener("resize", syncAllPositions);
      window.removeEventListener("load", syncAllPositions);
      document.removeEventListener("animationend", syncAllPositions);
      document.removeEventListener("transitionend", syncAllPositions);
      document.removeEventListener("visibilitychange", handleVisibility);
      listeners.forEach((cleanup) => cleanup());
      listeners.clear();
      states.clear();
    };
  }, [reducedMotion]);

  return (
    <Box
      ref={hostRef}
      aria-hidden="true"
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 0,
        height: 0,
        overflow: "visible",
        pointerEvents: "none",
      }}
    />
  );
}

SnowCollectManager.propTypes = {
  reducedMotion: PropTypes.bool.isRequired,
};

/**
 * Reusable wrapper component to add collecting snow physics to any button
 * without altering its size, position, styling, or click behavior.
 */
export function SnowCollect({ children, className = "", sx = {}, ...props }) {
  return (
    <Box
      component="span"
      className={`snow-collect ${className}`.trim()}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "9999px",
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}

SnowCollect.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  sx: PropTypes.object,
};
