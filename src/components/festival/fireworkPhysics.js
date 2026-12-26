/**
 * Pooled 60fps Firework Physics Engine (CSS/Canvas, zero external libraries)
 * Supports: peony, willow, ring, crackle, and "2027" bursts + ambient flashes.
 */

const PALETTE = {
  gold: ["#f5d076", "#fde68a", "#fbbf24"],
  blue: ["#3b82f6", "#60a5fa", "#93c5fd"],
  white: ["#ffffff", "#f8fafc", "#e2e8f0"],
  red: ["#f87171", "#fb7185", "#fda4af"],
};

const ALL_SETS = [PALETTE.gold, PALETTE.blue, PALETTE.white, PALETTE.red];
const BURST_TYPES = ["peony", "willow", "ring", "crackle"];

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Samples normalized offsets in [-1, 1] forming crisp bold "2027" characters.
 */
function create2027ShapePoints(maxPts) {
  if (typeof document === "undefined") return [];
  const off = document.createElement("canvas");
  off.width = 320;
  off.height = 120;
  const octx = off.getContext("2d");
  if (!octx) return [];

  octx.clearRect(0, 0, 320, 120);
  octx.fillStyle = "#ffffff";
  octx.textAlign = "center";
  octx.textBaseline = "middle";
  octx.font = "900 92px Poppins, Arial, sans-serif";
  octx.fillText("2027", 160, 62);

  const data = octx.getImageData(0, 0, 320, 120).data;
  const pts = [];
  for (let y = 0; y < 120; y += 5) {
    for (let x = 0; x < 320; x += 5) {
      if (data[(y * 320 + x) * 4 + 3] > 140) {
        pts.push([(x - 160) / 145, (y - 62) / 55]);
      }
    }
  }
  if (pts.length <= maxPts) return pts;
  const step = pts.length / maxPts;
  const out = [];
  for (let i = 0; i < maxPts; i += 1) {
    out.push(pts[Math.floor(i * step)]);
  }
  return out;
}

/**
 * Creates a zero-allocation pooled firework simulation engine.
 */
export function createFireworkEngine({ isMobile = false } = {}) {
  const MAX_ROCKETS = 24;
  const MAX_PARTICLES = isMobile ? 280 : 720;
  const MAX_FLASHES = 20;

  const shape2027 = create2027ShapePoints(isMobile ? 56 : 115);

  const rockets = Array.from({ length: MAX_ROCKETS }, () => ({
    active: false,
    x: 0,
    y: 0,
    px: 0,
    py: 0,
    startX: 0,
    startY: 0,
    targetX: 0,
    targetY: 0,
    elapsed: 0,
    duration: 0.65,
    trailAccum: 0,
    burstType: "peony",
    colorSet: PALETTE.gold,
    color: "#f5d076",
  }));

  const particles = Array.from({ length: MAX_PARTICLES }, () => ({
    active: false,
    kind: "spark", // "spark" | "willow" | "trail" | "pattern" | "crackleSub"
    x: 0,
    y: 0,
    px: 0,
    py: 0,
    vx: 0,
    vy: 0,
    tx: 0,
    ty: 0,
    drag: 0.96,
    gravity: 110,
    size: 2,
    color: "#ffffff",
    life: 0,
    maxLife: 1,
    twinkleFreq: 14,
    twinklePhase: 0,
    canCrackle: false,
    crackled: false,
  }));

  const flashes = Array.from({ length: MAX_FLASHES }, () => ({
    active: false,
    x: 0,
    y: 0,
    radius: 160,
    color: "#f5d076",
    life: 0,
    maxLife: 0.32,
  }));

  const allocParticle = () => {
    for (let i = 0; i < MAX_PARTICLES; i += 1) {
      if (!particles[i].active) return particles[i];
    }
    return null;
  };

  const spawnFlash = (x, y, color, radius) => {
    for (let i = 0; i < MAX_FLASHES; i += 1) {
      const f = flashes[i];
      if (!f.active) {
        f.active = true;
        f.x = x;
        f.y = y;
        f.color = color;
        f.radius = radius;
        f.life = 0;
        f.maxLife = 0.32;
        return;
      }
    }
  };

  const initSpark = (p, x, y, vx, vy, opts) => {
    p.active = true;
    p.kind = opts.kind || "spark";
    p.x = x;
    p.y = y;
    p.px = x;
    p.py = y;
    p.vx = vx;
    p.vy = vy;
    p.tx = opts.tx || 0;
    p.ty = opts.ty || 0;
    p.drag = opts.drag ?? 0.962;
    p.gravity = opts.gravity ?? 108;
    p.size = opts.size ?? 2;
    p.color = opts.color || "#ffffff";
    p.life = 0;
    p.maxLife = opts.maxLife ?? 1.15;
    p.twinkleFreq = 12 + Math.random() * 14;
    p.twinklePhase = Math.random() * Math.PI * 2;
    p.canCrackle = Boolean(opts.canCrackle);
    p.crackled = false;
  };

  const detonate = (x, y, burstType, colorSet) => {
    const primaryColor = colorSet[0] || "#f5d076";
    spawnFlash(x, y, primaryColor, isMobile ? 130 : 210);

    if (burstType === "2027" && shape2027.length > 0) {
      const scaleW = isMobile ? 88 : 138;
      const scaleH = isMobile ? 38 : 58;
      for (let i = 0; i < shape2027.length; i += 1) {
        const p = allocParticle();
        if (!p) break;
        const [nx, ny] = shape2027[i];
        initSpark(p, x + nx * 6, y + ny * 6, 0, 0, {
          kind: "pattern",
          tx: x + nx * scaleW,
          ty: y + ny * scaleH,
          drag: 0.985,
          gravity: 24,
          size: isMobile ? 2.1 : 2.5,
          color: i % 4 === 0 ? "#ffffff" : i % 5 === 0 ? "#60a5fa" : "#f5d076",
          maxLife: 1.75 + Math.random() * 0.25,
        });
      }
      return;
    }

    if (burstType === "ring") {
      const count = isMobile ? 28 : 48;
      const tiltY = 0.45 + Math.random() * 0.35;
      const rot = (Math.random() - 0.5) * 0.7;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const ringSpeed = (isMobile ? 115 : 165) + Math.random() * 35;

      for (let i = 0; i < count; i += 1) {
        const p = allocParticle();
        if (!p) break;
        const theta = (Math.PI * 2 * i) / count;
        const rx = Math.cos(theta) * ringSpeed;
        const ry = Math.sin(theta) * ringSpeed * tiltY;
        const vx = rx * cosR - ry * sinR;
        const vy = rx * sinR + ry * cosR;
        initSpark(p, x, y, vx, vy, {
          kind: "spark",
          drag: 0.96,
          gravity: 88,
          size: isMobile ? 1.8 : 2.2,
          color: colorSet[i % colorSet.length],
          maxLife: 1.05 + Math.random() * 0.35,
        });
      }
      return;
    }

    if (burstType === "willow") {
      const count = isMobile ? 34 : 64;
      const willowPalette = Math.random() > 0.3 ? PALETTE.gold : colorSet;
      for (let i = 0; i < count; i += 1) {
        const p = allocParticle();
        if (!p) break;
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = (isMobile ? 75 : 110) + Math.random() * 115;
        initSpark(p, x, y, Math.cos(ang) * speed, Math.sin(ang) * speed - 18, {
          kind: "willow",
          drag: 0.955,
          gravity: 162,
          size: isMobile ? 1.7 : 2.1,
          color: willowPalette[i % willowPalette.length],
          maxLife: 1.75 + Math.random() * 0.65,
        });
      }
      return;
    }

    // "peony" or "crackle"
    const isCrackle = burstType === "crackle";
    const count = isMobile ? (isCrackle ? 26 : 36) : isCrackle ? 44 : 68;
    for (let i = 0; i < count; i += 1) {
      const p = allocParticle();
      if (!p) break;
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.32;
      const shellFactor = 0.55 + Math.random() * 0.6;
      const speed = ((isMobile ? 95 : 155) + Math.random() * 90) * shellFactor;
      initSpark(p, x, y, Math.cos(ang) * speed, Math.sin(ang) * speed - 14, {
        kind: "spark",
        drag: 0.958,
        gravity: 112,
        size: isMobile ? 1.8 : 2.2,
        color: colorSet[i % colorSet.length],
        maxLife: 0.95 + Math.random() * 0.45,
        canCrackle: isCrackle && i % 2 === 0,
      });
    }
  };

  const launchRocket = (startX, startY, targetX, targetY, opts = {}) => {
    for (let i = 0; i < MAX_ROCKETS; i += 1) {
      const r = rockets[i];
      if (!r.active) {
        const colorSet = opts.colorSet || pick(ALL_SETS);
        r.active = true;
        r.startX = startX;
        r.startY = startY;
        r.x = startX;
        r.y = startY;
        r.px = startX;
        r.py = startY;
        r.targetX = targetX;
        r.targetY = targetY;
        r.elapsed = 0;
        r.duration = opts.duration ?? 0.52 + Math.random() * 0.24;
        r.trailAccum = 0;
        r.burstType = opts.burstType || pick(BURST_TYPES);
        r.colorSet = colorSet;
        r.color = colorSet[0];
        return true;
      }
    }
    return false;
  };

  const step = (dt) => {
    let anyActive = false;
    const frameScale = dt * 60;

    // 1. Update rising rockets
    for (let i = 0; i < MAX_ROCKETS; i += 1) {
      const r = rockets[i];
      if (!r.active) continue;
      anyActive = true;
      r.px = r.x;
      r.py = r.y;
      r.elapsed += dt;
      const t = clamp(r.elapsed / r.duration, 0, 1);
      // Smooth ease-out climb (decelerating realistically as it nears apex)
      const easeY = 1 - Math.pow(1 - t, 2.2);
      const curveOffset = Math.sin(t * Math.PI) * ((r.targetX - r.startX) * -0.08);
      r.x = r.startX + (r.targetX - r.startX) * t + curveOffset;
      r.y = r.startY + (r.targetY - r.startY) * easeY;

      r.trailAccum += dt;
      if (r.trailAccum >= 0.018) {
        r.trailAccum = 0;
        const tp = allocParticle();
        if (tp) {
          initSpark(
            tp,
            r.x + (Math.random() - 0.5) * 2.5,
            r.y + 2,
            (Math.random() - 0.5) * 22,
            40 + Math.random() * 45,
            {
              kind: "trail",
              drag: 0.94,
              gravity: 95,
              size: 1.5,
              color: Math.random() > 0.35 ? "#fde68a" : r.color,
              maxLife: 0.24 + Math.random() * 0.14,
            }
          );
        }
      }

      if (t >= 1) {
        r.active = false;
        detonate(r.targetX, r.targetY, r.burstType, r.colorSet);
      }
    }

    // 2. Update sparks & crackles
    for (let i = 0; i < MAX_PARTICLES; i += 1) {
      const p = particles[i];
      if (!p.active) continue;
      anyActive = true;
      p.px = p.x;
      p.py = p.y;
      p.life += dt;

      if (p.life >= p.maxLife) {
        p.active = false;
        continue;
      }

      if (p.kind === "pattern") {
        const settleT = clamp(p.life / 0.42, 0, 1);
        if (settleT < 1) {
          p.x += (p.tx - p.x) * Math.min(1, dt * 8.5);
          p.y += (p.ty - p.y) * Math.min(1, dt * 8.5);
        } else {
          p.vy += p.gravity * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }
      } else {
        const dragPow = Math.pow(p.drag, frameScale);
        p.vx *= dragPow;
        p.vy = p.vy * dragPow + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      // Crackle secondary micro-bursts near end of life
      if (p.canCrackle && !p.crackled && p.life >= p.maxLife * 0.72) {
        p.crackled = true;
        const subCount = isMobile ? 2 : 3;
        for (let k = 0; k < subCount; k += 1) {
          const sp = allocParticle();
          if (!sp) break;
          const ang = Math.random() * Math.PI * 2;
          const spd = 45 + Math.random() * 70;
          initSpark(sp, p.x, p.y, Math.cos(ang) * spd, Math.sin(ang) * spd, {
            kind: "crackleSub",
            drag: 0.92,
            gravity: 70,
            size: 1.5,
            color: k % 2 === 0 ? "#ffffff" : "#fde68a",
            maxLife: 0.22 + Math.random() * 0.14,
          });
        }
      }
    }

    // 3. Update background flash blooms
    for (let i = 0; i < MAX_FLASHES; i += 1) {
      const f = flashes[i];
      if (!f.active) continue;
      anyActive = true;
      f.life += dt;
      if (f.life >= f.maxLife) f.active = false;
    }

    return anyActive;
  };

  const render = (ctx) => {
    // 1. Background flash blooms
    for (let i = 0; i < MAX_FLASHES; i += 1) {
      const f = flashes[i];
      if (!f.active) continue;
      const progress = f.life / f.maxLife;
      const alpha = (1 - progress) * 0.24;
      const curRadius = f.radius * (0.45 + 0.65 * progress);
      const grad = ctx.createRadialGradient(f.x, f.y, 4, f.x, f.y, curRadius);
      grad.addColorStop(0, f.color);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, curRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Rising rockets & glowing trails
    ctx.lineCap = "round";
    for (let i = 0; i < MAX_ROCKETS; i += 1) {
      const r = rockets[i];
      if (!r.active) continue;
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(r.px, r.py);
      ctx.lineTo(r.x, r.y);
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Burst sparks, willow trails, pattern & crackles
    for (let i = 0; i < MAX_PARTICLES; i += 1) {
      const p = particles[i];
      if (!p.active) continue;
      const ratio = p.life / p.maxLife;
      let alpha = 1 - Math.pow(ratio, 1.45);
      if (ratio > 0.52) {
        const twinkle = 0.55 + 0.45 * Math.sin(p.life * p.twinkleFreq + p.twinklePhase);
        alpha *= twinkle;
      }
      if (alpha <= 0.02) continue;

      ctx.globalAlpha = alpha;
      if (p.kind === "willow" || p.kind === "spark") {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size * 0.95;
        ctx.beginPath();
        const tailScale = p.kind === "willow" ? 2.2 : 1.5;
        ctx.moveTo(p.x - (p.x - p.px) * tailScale, p.y - (p.y - p.py) * tailScale);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  };

  return {
    launchRocket,
    step,
    render,
    paletteSets: ALL_SETS,
  };
}
