import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export const BADGE_VIDEO_BY_ID = {
  logoGlow: { id: "v1", label: "Logo Montage", src: "/ai-badge-clean/optimized/Creating_logo_montage_video_01ae9638.mp4", cropBiasY: 0.5, objectPosition: "center" },
  neonBlue: { id: "v2", label: "Logo Montage", src: "/ai-badge-clean/optimized/Creating_logo_montage_video_01ae9638.mp4", cropBiasY: 0.5, objectPosition: "center" },
  cleanLight: { id: "v3", label: "Clean Light", src: "/ai-badge-clean/optimized/IMG_8339.MP4", cropBiasY: 0.5, objectPosition: "center" },
  butterfly: { id: "v4", label: "Butterfly", src: "/ai-badge-clean/optimized/IMG_8344.MP4", cropBiasY: 0.58, objectPosition: "center 58%" },
  happy: { id: "happy", label: "Happy", src: "/ai-badge-clean/optimized/anim-happy.mp4", objectPosition: "center", scale: 1.04 },
  onBreak: { id: "break", label: "On Break", src: "/ai-badge-clean/optimized/anim-break.mp4", objectPosition: "center", scale: 1.04 },
  busy: { id: "busy", label: "Don't Disturb", src: "/ai-badge-clean/optimized/anim-busy.mp4", objectPosition: "center", scale: 1.04 },
  sad: { id: "sad", label: "Sad", src: "/ai-badge-clean/optimized/anim-sad.mp4", objectPosition: "center", scale: 1.04 },
};

export const BADGE_VIDEOS = [
  BADGE_VIDEO_BY_ID.logoGlow,
  BADGE_VIDEO_BY_ID.cleanLight,
  BADGE_VIDEO_BY_ID.butterfly,
];

export const PRODUCT_IMAGES = [
  {
    id: "handbag",
    src: "/ai-badge-clean/product-images/Fintech%20Badge%20on%20Handbag.webp",
    tag: "Identity on Handbag",
    title: "Your Smart Identity in Motion",
    caption: "Crisp circular F2 FinTech digital emblem clipped cleanly onto everyday bags.",
    badgeSpec: "1.8\" IPS · Metallic Bezel",
    objectPosition: "center",
    fullImage: true,
    aspectRatio: "1199 / 1312",
    aspectNum: 1199 / 1312,
    badgeOverlay: {
      leftPct: 35.35,
      topPct: 46.3,
      widthPct: 18.6,
      heightPct: 17.6,
      videos: [BADGE_VIDEO_BY_ID.logoGlow, BADGE_VIDEO_BY_ID.cleanLight],
    },
  },
  {
    id: "workplace",
    src: "/ai-badge-clean/product-images/Workplace.webp",
    showcaseSrc: "/ai-badge-clean/product-images/showcase-workplace.webp",
    tag: "Compact 50g Ergonomics",
    title: "Built to Fit Right In",
    caption: "Palm-sized lightweight silhouette weighing just 50g for comfortable all-day carry.",
    badgeSpec: "50g · 360 × 360 PX",
    objectPosition: "center center",
    aspectRatio: "1199 / 1312",
    aspectNum: 1199 / 1312,
    badgeOverlay: {
      leftPct: 52.8,
      topPct: 39.8,
      widthPct: 19.5,
      heightPct: 17.65,
      videos: [BADGE_VIDEO_BY_ID.happy, BADGE_VIDEO_BY_ID.neonBlue],
    },
  },
  {
    id: "shirt",
    src: "/ai-badge-clean/product-images/Shirt%20Close%20shot.webp",
    showcaseSrc: "/ai-badge-clean/product-images/showcase-shirt.webp",
    tag: "Apparel & Events",
    title: "Clip to Your Outfit or Jacket",
    caption: "Express moods, animations, GIFs, and custom visuals at meetups and events.",
    badgeSpec: "Round Touchscreen · GIFs",
    objectPosition: "center center",
    aspectRatio: "1199 / 1312",
    aspectNum: 1199 / 1312,
    badgeOverlay: {
      leftPct: 42.45,
      topPct: 50.25,
      widthPct: 20.15,
      heightPct: 18.45,
      videos: [BADGE_VIDEO_BY_ID.busy, BADGE_VIDEO_BY_ID.sad],
    },
  },
  {
    id: "table",
    src: "/ai-badge-clean/product-images/Fintech-Badge-on-Desk.jpg",
    showcaseSrc: "/ai-badge-clean/product-images/showcase-desk.webp",
    tag: "Desk & Studio Companion",
    title: "Vivid 283 PPI Clarity",
    caption: "Stand it on your desk as a vibrant smart visual display with 5–7 hours runtime.",
    badgeSpec: "500mAh · 283 PPI",
    objectPosition: "center",
    fullImage: true,
    aspectRatio: "935 / 1024",
    aspectNum: 935 / 1024,
    badgeOverlay: {
      leftPct: 35.3,
      topPct: 42.55,
      widthPct: 33.7,
      heightPct: 30.9,
      videos: [BADGE_VIDEO_BY_ID.onBreak, BADGE_VIDEO_BY_ID.butterfly],
    },
  },
];

export const PRICING_TIERS = [
  {
    id: "single", quantity: "1 Piece", originalPrice: "₹3,200", price: "₹2,650",
    badge: "Save ₹550", featured: false,
    color: "#1E3A8A",
    highlights: ["1.8\" Round IPS Full-Colour Display", "Bluetooth iOS & Android App Control", "500mAh Rechargeable Battery · 50g Design"],
  },
  {
    id: "duo", quantity: "2 Pieces", originalPrice: null, price: "₹2,500",
    badge: "Duo Saver", featured: false,
    color: "#0284C7",
    highlights: ["Save ₹150 per piece vs single unit", "Photo, Video, GIF & Text Customization", "360 × 360 PX HD Clarity · 283 PPI"],
  },
  {
    id: "bulk", quantity: "3+ Pieces", originalPrice: null, price: "₹2,200",
    badge: "Best Value", featured: true,
    color: "#2962FF",
    highlights: ["Lowest rate per badge at ₹2,200 / piece", "Ideal for Teams, Events & Group Orders", "Instant App Sync & Touchscreen Control"],
  },
];

export const EBADGE_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap');

  .ebadge-root {
    --bg: #FFFFFF;
    --surface: rgba(0,0,0,0.03);
    --border: rgba(0,0,0,0.09);
    --border-strong: rgba(0,0,0,0.16);
    --cobalt: #2962FF;
    --cyan: #00F5FF;
    --gold: #D4AF37;
    --neon-pink: #FF2D78;
    --neon-yellow: #FFE000;
    --neon-orange: #FF6B00;
    --neon-purple: #7C4DFF;
    --neon-green: #00C853;
    --text: #0F172A;
    --muted: #64748B;
    font-family: 'Poppins', 'Space Grotesk', sans-serif;
    background-color: var(--bg);
    color: var(--text);
    position: relative;
    overflow-x: clip;
  }

  .ebadge-root * { box-sizing: border-box; }

  .ebadge-display { font-family: 'Poppins', 'Space Grotesk', sans-serif; }

  /* Clean subtle white-slate hero background */
  .ebadge-hero-bg {
    background: linear-gradient(135deg,
      #FFFFFF 0%,
      #F8FAFF 45%,
      #F1F5FF 100%
    );
  }

  /* Subtle architectural grid */
  .ebadge-grid-bg {
    background-image:
      linear-gradient(to right, rgba(41,98,255,0.045) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(41,98,255,0.045) 1px, transparent 1px);
    background-size: 64px 64px;
  }

  /* Neon badge pill */
  .ebadge-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 18px;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    border: 2px solid;
  }

  /* Premium section tag */
  .ebadge-section-tag {
    display: inline-block;
    padding: 5px 14px;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    margin-bottom: 12px;
  }

  /* Primary CTA button */
  .ebadge-btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 40px;
    padding: 10px 20px;
    box-sizing: border-box;
    border-radius: 999px;
    border: none;
    background: linear-gradient(135deg, #2962FF 0%, #1D4ED8 100%);
    color: #FFFFFF;
    font-family: 'Poppins', sans-serif;
    font-size: 0.85rem;
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: 0.02em;
    white-space: nowrap;
    text-decoration: none;
    cursor: pointer;
    box-shadow: 0 8px 22px rgba(41,98,255,0.24), 0 2px 6px rgba(15,23,42,0.08);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .ebadge-btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(41,98,255,0.34), 0 4px 10px rgba(15,23,42,0.12);
  }

  /* Secondary ghost button */
  .ebadge-btn-ghost {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-height: 40px;
    padding: 9px 18px;
    box-sizing: border-box;
    border-radius: 999px;
    border: 1.5px solid #0F172A;
    background: transparent;
    color: #0F172A;
    font-family: 'Poppins', sans-serif;
    font-size: 0.85rem;
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: 0.02em;
    white-space: nowrap;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.25s ease;
  }

  .ebadge-btn-ghost:hover {
    background: #0F172A;
    color: #FFFFFF;
    transform: translateY(-2px);
  }

  .ebadge-hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }

  /* Funky card */
  .ebadge-funky-card {
    border-radius: 24px;
    border: 2px solid;
    transition: transform 0.3s cubic-bezier(0.16,1,0.3,1), box-shadow 0.3s ease;
    cursor: pointer;
  }

  .ebadge-funky-card:hover {
    transform: translateY(-8px) rotate(0.5deg);
  }

  /* Holographic card sheen */
  .ebadge-tilt-wrap {
    position: relative;
    border-radius: 24px;
  }

  .ebadge-tilt-glare {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.25s ease;
    z-index: 3;
    mix-blend-mode: overlay;
  }

  .ebadge-tilt-wrap:hover .ebadge-tilt-glare {
    opacity: 1;
  }

  /* Neon pulse border */
  @keyframes neonPulse {
    0%, 100% { box-shadow: 0 0 18px rgba(255,45,120,0.28), 0 0 36px rgba(124,77,255,0.16); }
    50% { box-shadow: 0 0 28px rgba(0,245,255,0.38), 0 0 54px rgba(255,45,120,0.24); }
  }

  .ebadge-neon-pulse {
    animation: neonPulse 3.5s ease-in-out infinite;
  }

  /* Gallery card hover */
  .ebadge-gallery-img { transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1); }
  .ebadge-gallery-card:hover .ebadge-gallery-img { transform: scale(1.06); }

  /* Marquee */
  .ebadge-marquee {
    display: flex;
    width: max-content;
    animation: ebadgeTicker 28s linear infinite;
  }
  .ebadge-marquee:hover { animation-play-state: paused; }

  @keyframes ebadgeTicker {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  /* Sticker badge */
  .ebadge-sticker {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    border: 2.5px solid currentColor;
    animation: stickerPop 0.5s cubic-bezier(0.16,1,0.3,1);
  }

  @keyframes stickerPop {
    from { transform: scale(0.7) rotate(-10deg); opacity: 0; }
    to { transform: scale(1) rotate(0deg); opacity: 1; }
  }

  /* Premium Cobalt headline gradient */
  .ebadge-wave-banner {
    background: linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #2962FF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* Purchase form */
  .ebadge-form-input {
    width: 100%;
    padding: 14px 18px;
    border-radius: 14px;
    border: 2px solid rgba(0,0,0,0.1);
    background: #fff;
    font-family: 'Poppins', sans-serif;
    font-size: 0.95rem;
    font-weight: 500;
    color: #0F172A;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
    outline: none;
  }

  .ebadge-form-input:focus {
    border-color: #2962FF;
    box-shadow: 0 0 0 4px rgba(41,98,255,0.12);
  }

  .ebadge-form-label {
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #0F172A;
    margin-bottom: 7px;
    display: block;
  }

  /* Spinning ring decoration */
  @keyframes spinRing {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .ebadge-gallery-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 18px;
  }

  .ebadge-gallery-item {
    flex: 0 1 calc(25% - 14px);
    min-width: 240px;
  }

  .ebadge-spec-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }

  .ebadge-spec-card {
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease;
  }

  .ebadge-spec-card:hover {
    box-shadow: 0 22px 46px rgba(15, 23, 42, 0.12) !important;
  }

  .ebadge-spec-card:hover .ebadge-spec-icon {
    transform: scale(1.08) rotate(-3deg);
  }

  .ebadge-spec-icon {
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  /* Media queries */
  @media (max-width: 1100px) {
    .ebadge-gallery-item { flex: 0 1 calc(50% - 9px); min-width: 240px; }
    .ebadge-spec-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 960px) {
    .ebadge-hero-grid { grid-template-columns: 1fr !important; padding-top: 32px !important; }
    .ebadge-canvas-wrap { height: 400px !important; }
    .ebadge-story-grid { grid-template-columns: 1fr !important; }
    .ebadge-video-grid { grid-template-columns: 1fr !important; }
    .ebadge-buy-grid { grid-template-columns: 1fr !important; }
  }

  @media (max-width: 600px) {
    .ebadge-gallery-item { flex: 1 1 100%; min-width: 0; }
    .ebadge-spec-grid { grid-template-columns: 1fr; }
    .ebadge-btn-primary, .ebadge-btn-ghost { padding: 9px 16px; font-size: 0.82rem; min-height: 38px; }
  }
`;

export function useInViewport(ref, { rootMargin = "180px", initialInView = false } = {}) {
  const [inView, setInView] = useState(initialInView);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}

export function usePayUReturnListener() {
  const [paymentResult, setPaymentResult] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get("payment_status");
    const orderId = params.get("order_id");
    const txnid = params.get("txnid");
    if (status === "success") {
      setPaymentResult({ status: "success", orderId, txnid });
      toast.success(`Payment successful! Order ${orderId || ""} confirmed.`);
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (status === "failed") {
      setPaymentResult({ status: "failed", orderId, txnid });
      toast.error("PayU payment was declined or cancelled. Please try again.");
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  return [paymentResult, setPaymentResult];
}

