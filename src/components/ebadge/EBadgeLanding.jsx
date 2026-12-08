/* eslint-disable react/no-unknown-property */
import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Bluetooth,
  Check,
  ChevronLeft,
  ChevronRight,
  Feather,
  Fingerprint,
  ImagePlus,
  LayoutDashboard,
  Maximize2,
  Palette,
  Play,
  QrCode,
  ScanEye,
  ShoppingCart,
  Smartphone,
  Sparkles as SparklesIcon,
  Truck,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import { Utility } from "../utility";
import {
  BADGE_VIDEO_BY_ID,
  BADGE_VIDEOS,
  EBADGE_CSS,
  PRICING_TIERS,
  PRODUCT_IMAGES,
  useInViewport,
  usePayUReturnListener,
} from "./ebadgeConstants";
import {
  BadgePhotoMedia,
  CursorNeonAura,
  PaymentResultBanner,
} from "./ebadgeShared";

function checkIsAdminUser() {
  try {
    const { getLocalStorage } = Utility();
    const user =
      getLocalStorage?.("customerInfo") ||
      JSON.parse(localStorage.getItem("customerInfo") || localStorage.getItem("user") || sessionStorage.getItem("user") || "null");
    if (!user) return false;
    const role = user?.role?.toLowerCase()?.trim();
    return (
      role === "admin" ||
      role === "superadmin" ||
      user?.is_admin === true ||
      user?.isAdmin === true ||
      user?.email?.toLowerCase()?.includes("admin")
    );
  } catch {
    return false;
  }
}

/* ─────────────────────────────────────────────
   PRODUCT IMAGES, VIDEO & VERBATIM COPY
───────────────────────────────────────────── */
const EBADGE_DEMO_VIDEO_URL = "/ai-badge-clean/optimized/IMG_1903.MP4";

const HERO_MODE_VIDEOS = {
  identity: BADGE_VIDEOS,
  ambient: [BADGE_VIDEO_BY_ID.onBreak, BADGE_VIDEO_BY_ID.busy],
  mood: [BADGE_VIDEO_BY_ID.happy, BADGE_VIDEO_BY_ID.sad],
};

const FEATURES = [
  { Icon: ImagePlus, title: "Personalized Display", desc: "Upload your favourite photos, videos, GIFs and text.", metric: "Photo · Video · GIF · Text", color: "#2962FF", gradient: "linear-gradient(135deg, #2962FF 0%, #3B82F6 100%)" },
  { Icon: Palette, title: "Full-Colour Display", desc: "1.8-inch round IPS touchscreen for vibrant visuals.", metric: "1.8\" Round IPS", color: "#7C3AED", gradient: "linear-gradient(135deg, #7C3AED 0%, #6366F1 100%)" },
  { Icon: Fingerprint, title: "Touchscreen Functionality", desc: "Easy interaction through its round touch display.", metric: "Touch Display", color: "#0284C7", gradient: "linear-gradient(135deg, #0284C7 0%, #06B6D4 100%)" },
  { Icon: Bluetooth, title: "Bluetooth Connectivity", desc: "Connect seamlessly with iOS and Android smartphones.", metric: "iOS & Android BLE", color: "#2563EB", gradient: "linear-gradient(135deg, #1D4ED8 0%, #38BDF8 100%)" },
  { Icon: Smartphone, title: "Mobile App Control", desc: "Customize and update your badge directly through the dedicated app.", metric: "Dedicated Mobile App", color: "#059669", gradient: "linear-gradient(135deg, #059669 0%, #10B981 100%)" },
  { Icon: Feather, title: "Lightweight Design", desc: "Weighs just 50g for comfortable, all-day wear.", metric: "50g Ultra-Light", color: "#D97706", gradient: "linear-gradient(135deg, #D97706 0%, #F59E0B 100%)" },
  { Icon: BatteryCharging, title: "Rechargeable Battery", desc: "500mAh battery with 5–7 hours of continuous display.", metric: "500mAh · 5–7 Hours", color: "#DB2777", gradient: "linear-gradient(135deg, #DB2777 0%, #F43F5E 100%)" },
  { Icon: ScanEye, title: "HD Clarity", desc: "360 × 360 pixel resolution with 283 PPI.", metric: "360 × 360 · 283 PPI", color: "#4F46E5", gradient: "linear-gradient(135deg, #4338CA 0%, #6366F1 100%)" },
];

const STORY_PARAGRAPHS = [
  "A smart, customizable digital badge that lets you display your favourite photos, videos, GIFs and text on a vibrant 1.8-inch round touchscreen.",
  "Want to change what's on display? Simply scan the QR code, connect your badge to the dedicated mobile app via Bluetooth, and customize it directly from your iOS or Android device.",
  "Clip it to your outfit, jacket, bag or anywhere you like. Whether you're heading out, attending an event, networking or simply adding a little personality to your everyday look, the eBadge fits right in.",
  "With a lightweight 50g design, HD display and rechargeable battery, it's compact, convenient and made to stand out.",
];

const SCREEN_MODES = [
  { id: "identity", label: "F2 Identity", accent: "#2962FF" },
  { id: "ambient", label: "On Break", accent: "#00A8FF" },
  { id: "mood", label: "Mood & GIF", accent: "#38BDF8" },
  { id: "telemetry", label: "Specs HUD", accent: "#D4AF37" },
];

const WORKFLOW_STEPS = [
  { Icon: QrCode, title: "Scan the QR Code", desc: "Simply scan the QR code on your eBadge to launch the mobile pairing flow in seconds.", color: "#2962FF" },
  { Icon: Bluetooth, title: "Connect via Bluetooth", desc: "Connect your badge seamlessly to the dedicated mobile app from any iOS or Android device.", color: "#1D4ED8" },
  { Icon: SparklesIcon, title: "Customize & Clip Anywhere", desc: "Upload photos, videos, GIFs, or text and clip it to your outfit, jacket, or bag.", color: "#0284C7" },
];

/* ─────────────────────────────────────────────
   3D SCREEN ASSETS & VIDEO HELPERS
───────────────────────────────────────────── */

function drawCoverVideoFrame(canvas, video, cropBiasY = 0.5, scale = 1) {
  const vw = video.videoWidth;
  const vh = video.videoHeight;
  if (!vw || !vh) return false;
  const size = canvas.width;
  const ctx = canvas.getContext("2d");
  const cropDim = Math.min(vw, vh) / Math.max(1, scale);
  const sx = (vw - cropDim) / 2;
  const sy = (vh - cropDim) * cropBiasY;
  ctx.clearRect(0, 0, size, size);
  ctx.drawImage(video, sx, sy, cropDim, cropDim, 0, 0, size, size);
  return true;
}

function syncBadgeVideoTexture(video, screenTexture, mode, videoIdx, syncRef) {
  const playlist = HERO_MODE_VIDEOS[mode];
  if (!playlist || !video || video.readyState < 2) return;
  const now = performance.now();
  const state = syncRef.current;
  if (!state.force) {
    if (video.currentTime === state.lastTime) return;
    if (now - state.lastUploadAt < 32) return;
  }
  const clip = playlist[videoIdx % playlist.length];
  if (drawCoverVideoFrame(screenTexture.canvas, video, clip?.cropBiasY ?? 0.5, clip?.scale ?? 1)) {
    screenTexture.tex.needsUpdate = true;
    state.lastTime = video.currentTime;
    state.lastUploadAt = now;
    state.force = false;
  }
}

function paintScreenCanvas(canvas, mode) {
  const size = canvas.width;
  const cx = size / 2;
  const cy = size / 2;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, size, size);

  if (mode === "identity") {
    const grad = ctx.createRadialGradient(cx, cy * 0.8, size * 0.026, cx, cy, cx);
    grad.addColorStop(0, "#10286B");
    grad.addColorStop(0.65, "#08143A");
    grad.addColorStop(1, "#040914");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  } else if (mode === "ambient" || mode === "mood") {
    const grad = ctx.createRadialGradient(cx, cy * 0.85, size * 0.03, cx, cy, cx);
    grad.addColorStop(0, "#1AB3C8");
    grad.addColorStop(1, "#0F7F96");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  } else {
    ctx.fillStyle = "#06080F";
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = "rgba(212,175,55,0.65)";
    ctx.lineWidth = Math.max(2, size * 0.0052);
    ctx.beginPath();
    ctx.arc(cx, cy, cx * 0.96, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(56,189,248,0.3)";
    ctx.lineWidth = Math.max(1, size * 0.002);
    ctx.setLineDash([size * 0.008, size * 0.0065]);
    ctx.beginPath();
    ctx.arc(cx, cy, cx * 0.92, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#D4AF37";
    ctx.font = `600 ${Math.round(size * 0.034)}px 'Poppins', sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("F2-fintech eBADGE", cx, cy - size * 0.145);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 ${Math.round(size * 0.086)}px 'Poppins', sans-serif`;
    ctx.fillText("360 × 360", cx, cy - size * 0.028);
    ctx.fillStyle = "#38BDF8";
    ctx.font = `600 ${Math.round(size * 0.042)}px 'Poppins', sans-serif`;
    ctx.fillText("283 PPI · HD IPS", cx, cy + size * 0.05);
    ctx.fillStyle = "#CBD5E1";
    ctx.font = `500 ${Math.round(size * 0.034)}px 'Poppins', sans-serif`;
    ctx.fillText("50g  |  500mAh  |  BLE", cx, cy + size * 0.155);
  }
}

      class CanvasErrorBoundary extends Component {
        constructor(props) { super(props); this.state = { hasError: false }; }
        static getDerivedStateFromError() { return { hasError: true }; }
        render() {
          if (this.state.hasError) {
            return (
              <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 280, height: 280, borderRadius: "50%", padding: 12, background: "linear-gradient(145deg, #e2e8f0, #64748b, #f8fafc)", boxShadow: "0 24px 80px rgba(41,98,255,0.35)" }}>
                  <video src={BADGE_VIDEOS[0].src} autoPlay muted loop playsInline style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%", display: "block" }} />
                </div>
              </div>
            );
          }
          return this.props.children;
        }
      }
      CanvasErrorBoundary.propTypes = { children: PropTypes.node.isRequired };

      function createRealBadgeGeometries() {
        // Champagne-gold anodized unibody housing cross-section (r, z along rotated Lathe Y)
        const shellProfile = [
          new THREE.Vector2(0.0, -0.125),
          new THREE.Vector2(1.29, -0.125),
          new THREE.Vector2(1.325, -0.142),
          new THREE.Vector2(1.365, -0.155),
          new THREE.Vector2(1.42, -0.147),
          new THREE.Vector2(1.465, -0.120),
          new THREE.Vector2(1.490, -0.075),
          new THREE.Vector2(1.498, 0.0),
          new THREE.Vector2(1.490, 0.075),
          new THREE.Vector2(1.474, 0.112),
          new THREE.Vector2(1.454, 0.129),
          new THREE.Vector2(1.434, 0.127),
          new THREE.Vector2(1.426, 0.108),
        ];
        const shellGeo = new THREE.LatheGeometry(shellProfile, 72);

        // 2.5D curved piano-black front glass bevel (ordered outer->inner so normals face +Z)
        const glassProfile = [
          new THREE.Vector2(1.432, 0.108),
          new THREE.Vector2(1.416, 0.121),
          new THREE.Vector2(1.388, 0.128),
          new THREE.Vector2(1.340, 0.131),
          new THREE.Vector2(1.255, 0.131),
        ];
        const glassBezelGeo = new THREE.LatheGeometry(glassProfile, 72);

        // Continuous polished chrome safety-pin wire (local space on backplate: +Z outward, -X left coil, +X right catch)
        const pinCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.80, -0.41, 0.090),
          new THREE.Vector3(0.35, -0.48, 0.096),
          new THREE.Vector3(-0.25, -0.57, 0.090),
          new THREE.Vector3(-0.78, -0.63, 0.068),
          new THREE.Vector3(-0.91, -0.60, 0.062),
          new THREE.Vector3(-0.95, -0.69, 0.052),
          new THREE.Vector3(-0.86, -0.78, 0.044),
          new THREE.Vector3(-0.74, -0.73, 0.040),
          new THREE.Vector3(-0.77, -0.62, 0.042),
          new THREE.Vector3(-0.88, -0.65, 0.046),
          new THREE.Vector3(-0.84, -0.75, 0.048),
          new THREE.Vector3(-0.65, -0.74, 0.048),
          new THREE.Vector3(0.06, -0.68, 0.048),
          new THREE.Vector3(0.76, -0.61, 0.052),
          new THREE.Vector3(0.95, -0.58, 0.072),
          new THREE.Vector3(1.03, -0.47, 0.096),
          new THREE.Vector3(0.97, -0.37, 0.112),
          new THREE.Vector3(0.83, -0.37, 0.105),
          new THREE.Vector3(0.75, -0.44, 0.092),
        ]);
        const safetyPinGeo = new THREE.TubeGeometry(pinCurve, 84, 0.021, 10, false);

        return { shellGeo, glassBezelGeo, safetyPinGeo };
      }

      function createSandblastedBackTextures() {
        const size = 256;
        const colorCanvas = document.createElement("canvas");
        colorCanvas.width = size;
        colorCanvas.height = size;
        const cCtx = colorCanvas.getContext("2d");

        const bumpCanvas = document.createElement("canvas");
        bumpCanvas.width = size;
        bumpCanvas.height = size;
        const bCtx = bumpCanvas.getContext("2d");

        const grad = cCtx.createRadialGradient(size * 0.45, size * 0.4, 10, size * 0.5, size * 0.5, size * 0.6);
        grad.addColorStop(0, "#DECAAA");
        grad.addColorStop(1, "#C5AC85");
        cCtx.fillStyle = grad;
        cCtx.fillRect(0, 0, size, size);

        bCtx.fillStyle = "#808080";
        bCtx.fillRect(0, 0, size, size);

        // Deterministic pseudo-random frosted champagne stipple grain
        let seed = 1337;
        const rand = () => {
          seed = (seed * 16807) % 2147483647;
          return (seed - 1) / 2147483646;
        };
        for (let i = 0; i < 6500; i += 1) {
          const x = rand() * size;
          const y = rand() * size;
          const bright = rand() > 0.46;
          const alpha = 0.12 + rand() * 0.24;
          const dot = 1 + rand() * 1.4;
          cCtx.fillStyle = bright ? `rgba(246, 234, 210, ${alpha})` : `rgba(148, 122, 86, ${alpha})`;
          cCtx.fillRect(x, y, dot, dot);
          const bVal = bright ? Math.round(165 + rand() * 80) : Math.round(50 + rand() * 70);
          bCtx.fillStyle = `rgb(${bVal}, ${bVal}, ${bVal})`;
          bCtx.fillRect(x, y, dot, dot);
        }

        const map = new THREE.CanvasTexture(colorCanvas);
        map.colorSpace = THREE.SRGBColorSpace;
        map.needsUpdate = true;

        const bumpMap = new THREE.CanvasTexture(bumpCanvas);
        bumpMap.needsUpdate = true;

        return { map, bumpMap };
      }

      function BadgeHardwareMesh({ screenMode, isInView = true }) {
        const groupRef = useRef();
        const orbitRing1Ref = useRef();
        const orbitRing2Ref = useRef();
        const orbitRing3Ref = useRef();
        const gem1Ref = useRef();
        const gem2Ref = useRef();
        const gem3Ref = useRef();
        const gem4Ref = useRef();
        const videoRef = useRef(null);
        const activeVideoIdxRef = useRef(0);
        const videoSyncRef = useRef({ lastTime: -1, lastUploadAt: 0, force: true });
        const prevModeRef = useRef(screenMode);
        const activeModeRef = useRef(screenMode);
        const isInViewRef = useRef(isInView);
        activeModeRef.current = screenMode;
        isInViewRef.current = isInView;

        const hardwareGeos = useMemo(() => createRealBadgeGeometries(), []);
        const backTextures = useMemo(() => createSandblastedBackTextures(), []);

        useEffect(() => () => {
          hardwareGeos.shellGeo.dispose();
          hardwareGeos.glassBezelGeo.dispose();
          hardwareGeos.safetyPinGeo.dispose();
          backTextures.map.dispose();
          backTextures.bumpMap.dispose();
        }, [hardwareGeos, backTextures]);

        const screenTexture = useMemo(() => {
          const canvas = document.createElement("canvas");
          canvas.width = 512;
          canvas.height = 512;
          paintScreenCanvas(canvas, "identity");
          const tex = new THREE.CanvasTexture(canvas);
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = 1;
          tex.generateMipmaps = false;
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.needsUpdate = true;
          return { tex, canvas };
        }, []);

        useEffect(() => {
          const video = document.createElement("video");
          video.muted = true;
          video.playsInline = true;
          video.autoplay = true;
          video.preload = "metadata";
          video.setAttribute("muted", "");
          video.setAttribute("playsinline", "");
          videoRef.current = video;

          const handleLoaded = () =>
            syncBadgeVideoTexture(
              video,
              screenTexture,
              activeModeRef.current,
              activeVideoIdxRef.current,
              videoSyncRef
            );

          const handleCanPlay = () => {
            handleLoaded();
            if (HERO_MODE_VIDEOS[activeModeRef.current] && isInViewRef.current && video.paused) {
              video.play().catch(() => { });
            }
          };

          const handleEnded = () => {
            const playlist = HERO_MODE_VIDEOS[activeModeRef.current];
            if (!playlist?.length) return;
            const nextIdx = (activeVideoIdxRef.current + 1) % playlist.length;
            activeVideoIdxRef.current = nextIdx;
            videoSyncRef.current.force = true;
            videoSyncRef.current.lastTime = -1;
            videoSyncRef.current.lastUploadAt = 0;
            video.setAttribute("src", playlist[nextIdx].src);
            video.load();
            if (isInViewRef.current) {
              video.play().catch(() => { });
            }
          };

          video.addEventListener("loadeddata", handleLoaded);
          video.addEventListener("canplay", handleCanPlay);
          video.addEventListener("ended", handleEnded);

          return () => {
            video.removeEventListener("loadeddata", handleLoaded);
            video.removeEventListener("canplay", handleCanPlay);
            video.removeEventListener("ended", handleEnded);
            video.pause();
            video.removeAttribute("src");
            video.load();
            videoRef.current = null;
          };
        }, [screenTexture]);

        useEffect(() => {
          const video = videoRef.current;
          const modeChanged = prevModeRef.current !== screenMode;
          prevModeRef.current = screenMode;
          const playlist = HERO_MODE_VIDEOS[screenMode];

          if (playlist?.length) {
            if (modeChanged) {
              activeVideoIdxRef.current = 0;
              paintScreenCanvas(screenTexture.canvas, screenMode);
              screenTexture.tex.needsUpdate = true;
            }
            if (video) {
              const currentClip = playlist[activeVideoIdxRef.current % playlist.length];
              if (video.getAttribute("src") !== currentClip.src) {
                videoSyncRef.current.force = true;
                videoSyncRef.current.lastTime = -1;
                videoSyncRef.current.lastUploadAt = 0;
                video.setAttribute("src", currentClip.src);
                video.load();
              } else if (modeChanged) {
                videoSyncRef.current.force = true;
              }
              if (isInView) {
                video.play().catch(() => { });
              } else if (!video.paused) {
                video.pause();
              }
            }
          } else {
            if (video && !video.paused) video.pause();
            paintScreenCanvas(screenTexture.canvas, screenMode);
            screenTexture.tex.needsUpdate = true;
          }
        }, [screenMode, isInView, screenTexture]);

        useEffect(() => () => { screenTexture.tex.dispose(); }, [screenTexture]);

        useFrame((state) => {
          const t = state.clock.elapsedTime;
          if (isInViewRef.current) {
            syncBadgeVideoTexture(
              videoRef.current,
              screenTexture,
              activeModeRef.current,
              activeVideoIdxRef.current,
              videoSyncRef
            );
          }
          if (groupRef.current) {
            const targetX = state.pointer.y * 0.16;
            const targetY = state.pointer.x * 0.25 + Math.sin(t * 0.45) * 0.28;
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05);
          }
          if (orbitRing1Ref.current) {
            orbitRing1Ref.current.rotation.z = t * 0.14;
            orbitRing1Ref.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.3) * 0.06;
          }
          if (orbitRing2Ref.current) {
            orbitRing2Ref.current.rotation.z = -t * 0.11;
            orbitRing2Ref.current.rotation.y = Math.PI * 0.25 + Math.cos(t * 0.25) * 0.06;
          }
          if (orbitRing3Ref.current) {
            orbitRing3Ref.current.rotation.z = t * 0.08;
            orbitRing3Ref.current.rotation.x = -Math.PI * 0.28 + Math.cos(t * 0.35) * 0.05;
          }
          if (gem1Ref.current) {
            gem1Ref.current.rotation.x = t * 0.9;
            gem1Ref.current.rotation.y = t * 1.1;
            gem1Ref.current.position.y = 1.25 + Math.sin(t * 1.4) * 0.18;
          }
          if (gem2Ref.current) {
            gem2Ref.current.rotation.x = -t * 0.8;
            gem2Ref.current.rotation.z = t * 1.0;
            gem2Ref.current.position.y = -1.1 + Math.cos(t * 1.2) * 0.18;
          }
          if (gem3Ref.current) {
            gem3Ref.current.rotation.y = t * 1.2;
            gem3Ref.current.rotation.z = t * 0.7;
            gem3Ref.current.position.y = 0.85 + Math.sin(t * 1.6 + 1.5) * 0.16;
          }
          if (gem4Ref.current) {
            gem4Ref.current.rotation.x = t * 0.7;
            gem4Ref.current.rotation.y = -t * 0.9;
            gem4Ref.current.position.y = -0.75 + Math.cos(t * 1.3 + 2) * 0.16;
          }
        });

        return (
          <group>
            <mesh ref={orbitRing1Ref}>
              <torusGeometry args={[2.15, 0.01, 8, 64]} />
              <meshBasicMaterial color="#2962FF" transparent opacity={0.35} />
            </mesh>
            <mesh ref={orbitRing2Ref}>
              <torusGeometry args={[2.45, 0.008, 8, 64]} />
              <meshBasicMaterial color="#38BDF8" transparent opacity={0.32} />
            </mesh>
            <mesh ref={orbitRing3Ref}>
              <torusGeometry args={[2.7, 0.006, 8, 64]} />
              <meshBasicMaterial color="#1E3A8A" transparent opacity={0.22} />
            </mesh>

            {/* Floating 3D Geometric Accents */}
            <mesh ref={gem1Ref} position={[-2.05, 1.25, -0.35]}>
              <icosahedronGeometry args={[0.18, 0]} />
              <meshStandardMaterial color="#2962FF" emissive="#2962FF" emissiveIntensity={0.35} metalness={0.85} roughness={0.15} />
            </mesh>
            <mesh ref={gem2Ref} position={[2.1, -1.1, 0.25]}>
              <octahedronGeometry args={[0.2, 0]} />
              <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.3} metalness={0.85} roughness={0.15} />
            </mesh>
            <mesh ref={gem3Ref} position={[2.0, 0.85, -0.5]}>
              <torusKnotGeometry args={[0.13, 0.04, 36, 8]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.95} roughness={0.12} />
            </mesh>
            <mesh ref={gem4Ref} position={[-2.15, -0.75, 0.2]}>
              <dodecahedronGeometry args={[0.17, 0]} />
              <meshStandardMaterial color="#1E3A8A" emissive="#1D4ED8" emissiveIntensity={0.35} metalness={0.85} roughness={0.18} />
            </mesh>
            <Float speed={1.4} rotationIntensity={0.06} floatIntensity={0.16}>
              <group ref={groupRef}>
                {/* Anodized champagne-gold curved unibody chassis (front rim, barreled sides, raised back lip) */}
                <mesh geometry={hardwareGeos.shellGeo} rotation={[Math.PI / 2, 0, 0]}>
                  <meshStandardMaterial color="#D6BF9D" metalness={0.78} roughness={0.28} />
                </mesh>

                {/* Two rounded capsule physical side buttons on right edge */}
                {[0.48, -0.14].map((angle, idx) => (
                  <group key={idx}>
                    <mesh
                      position={[Math.cos(angle) * 1.488, Math.sin(angle) * 1.488, -0.008]}
                      rotation={[0, 0, angle]}
                      scale={[0.52, 1.06, 0.96]}
                    >
                      <capsuleGeometry args={[0.048, 0.18, 6, 12]} />
                      <meshStandardMaterial color="#8A765A" metalness={0.6} roughness={0.45} />
                    </mesh>
                    <mesh
                      position={[Math.cos(angle) * 1.495, Math.sin(angle) * 1.495, -0.008]}
                      rotation={[0, 0, angle]}
                      scale={[0.52, 1, 0.9]}
                    >
                      <capsuleGeometry args={[0.045, 0.17, 6, 14]} />
                      <meshStandardMaterial color="#DFCAAB" metalness={0.8} roughness={0.24} />
                    </mesh>
                  </group>
                ))}

                {/* Curved 2.5D piano-black glossy front glass bezel */}
                <mesh geometry={hardwareGeos.glassBezelGeo} rotation={[Math.PI / 2, 0, 0]}>
                  <meshPhysicalMaterial color="#050608" metalness={0.18} roughness={0.04} clearcoat={1} clearcoatRoughness={0.02} />
                </mesh>

                {/* Flush 1.8" circular IPS display */}
                <mesh position={[0, 0, 0.132]}>
                  <circleGeometry args={[1.272, 72]} />
                  <meshBasicMaterial map={screenTexture.tex} toneMapped={false} />
                </mesh>

                {/* Subtle full-face glass specular cover */}
                <mesh position={[0, 0, 0.135]}>
                  <circleGeometry args={[1.41, 72]} />
                  <meshPhysicalMaterial color="#ffffff" transparent opacity={0.035} roughness={0.03} metalness={0.05} clearcoat={1} clearcoatRoughness={0.03} />
                </mesh>

                {/* Real backplate assembly: frosted champagne texture, top chrome safety pin, and bottom pogo charging pins */}
                <group position={[0, 0, -0.127]} rotation={[0, Math.PI, 0]}>
                  <mesh>
                    <circleGeometry args={[1.298, 64]} />
                    <meshStandardMaterial
                      map={backTextures.map}
                      bumpMap={backTextures.bumpMap}
                      bumpScale={0.018}
                      metalness={0.7}
                      roughness={0.4}
                    />
                  </mesh>

                  {/* Dual gold pogo-pin magnetic charging contacts at 6 o'clock */}
                  {[-0.068, 0.068].map((px, idx) => (
                    <group key={idx} position={[px, -1.07, 0.002]}>
                      <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <cylinderGeometry args={[0.042, 0.042, 0.004, 24]} />
                        <meshStandardMaterial color="#3E3628" metalness={0.4} roughness={0.5} />
                      </mesh>
                      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.001]}>
                        <cylinderGeometry args={[0.024, 0.024, 0.006, 20]} />
                        <meshStandardMaterial color="#E5BE5C" metalness={0.9} roughness={0.2} />
                      </mesh>
                    </group>
                  ))}

                  {/* Top-mounted safety-pin clasp assembly */}
                  <group position={[0, 1.16, 0]}>
                    {/* Champagne-gold safety-pin hinge sleeve */}
                    <mesh position={[0.04, -0.68, 0.042]} rotation={[0, 0, Math.PI / 2 - 0.1]} scale={[0.85, 1, 0.72]}>
                      <cylinderGeometry args={[0.072, 0.072, 0.34, 20]} />
                      <meshStandardMaterial color="#D3BA96" metalness={0.76} roughness={0.28} />
                    </mesh>

                    {/* Continuous stainless-steel safety pin wire (left coil, needle shaft, right catch loop) */}
                    <mesh geometry={hardwareGeos.safetyPinGeo}>
                      <meshStandardMaterial color="#EDF1F7" metalness={0.96} roughness={0.09} />
                    </mesh>

                    {/* Catch-end guard lip & keeper collar */}
                    <mesh position={[0.92, -0.45, 0.098]} rotation={[0, 0, -0.25]}>
                      <boxGeometry args={[0.14, 0.14, 0.055]} />
                      <meshStandardMaterial color="#DCE2EA" metalness={0.94} roughness={0.12} />
                    </mesh>
                    <mesh position={[0.66, -0.43, 0.09]} rotation={[0, Math.PI / 2, 0]}>
                      <cylinderGeometry args={[0.032, 0.032, 0.045, 16]} />
                      <meshStandardMaterial color="#DCE2EA" metalness={0.95} roughness={0.1} />
                    </mesh>
                  </group>
                </group>
              </group>
            </Float>
          </group>
        );
      }
      BadgeHardwareMesh.propTypes = {
        screenMode: PropTypes.string.isRequired,
        isInView: PropTypes.bool,
      };

      function EBadge3DCanvas({ screenMode }) {
        const containerRef = useRef(null);
        const isInView = useInViewport(containerRef, { rootMargin: "120px", initialInView: true });

        return (
          <div ref={containerRef} style={{ width: "100%", height: "100%" }}>
            <CanvasErrorBoundary>
              <Canvas
                frameloop={isInView ? "always" : "never"}
                dpr={[1, 1.5]}
                camera={{ position: [0, 0.04, 5.8], fov: 36 }}
                gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
                style={{ width: "100%", height: "100%" }}
              >
                <ambientLight intensity={0.9} />
                <directionalLight position={[4, 6, 5]} intensity={1.7} color="#FFFDF8" />
                <directionalLight position={[-3, 4, -5]} intensity={1.45} color="#FFFBF2" />
                <directionalLight position={[-4, -2, 4]} intensity={0.8} color="#EEF4FF" />
                <pointLight position={[3, -2, -4]} intensity={0.75} color="#FFF3E0" />
                <BadgeHardwareMesh screenMode={screenMode} isInView={isInView} />
                <Sparkles count={24} scale={5.5} size={1.8} speed={0.25} opacity={0.45} color="#2962FF" />
                <Sparkles count={14} scale={5.0} size={1.5} speed={0.2} opacity={0.4} color="#38BDF8" />
                <ContactShadows frames={1} resolution={256} position={[0, -2.05, 0]} opacity={0.24} scale={7} blur={2.4} far={4} color="#1E3A8A" />
                <Environment resolution={256} frames={1}>
                  <mesh scale={20}>
                    <sphereGeometry args={[1, 16, 12]} />
                    <meshBasicMaterial side={THREE.BackSide} color="#EFE9DF" />
                  </mesh>
                  <group rotation={[-Math.PI / 3, 0, 0]}>
                    <Lightformer form="circle" intensity={2.8} position={[0, 5, -4]} scale={10} color="#FFFFFF" />
                    <Lightformer form="circle" intensity={2.2} position={[0, -4, 5]} scale={9} color="#FFF8EC" />
                    <Lightformer form="ring" intensity={1.8} position={[-5, 2, 2]} scale={8} color="#FFF7EC" />
                    <Lightformer form="rect" intensity={1.6} position={[5, -1, -3]} scale={[8, 4, 1]} color="#F8FAFC" />
                  </group>
                </Environment>
                <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI * 0.28} maxPolarAngle={Math.PI * 0.72} rotateSpeed={0.65} />
              </Canvas>
            </CanvasErrorBoundary>
          </div>
        );
      }
      EBadge3DCanvas.propTypes = {
        screenMode: PropTypes.string.isRequired,
      };

      function TiltCard({ children, style, className = "" }) {
        const ref = useRef(null);
        const glareRef = useRef(null);
        const mx = useMotionValue(0);
        const my = useMotionValue(0);
        const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 240, damping: 24 });
        const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 240, damping: 24 });
        const onMove = (e) => {
          if (!ref.current) return;
          const rect = ref.current.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          mx.set(px - 0.5);
          my.set(py - 0.5);
          if (glareRef.current) {
            glareRef.current.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
            glareRef.current.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
          }
        };
        const onLeave = () => { mx.set(0); my.set(0); };
        return (
          <motion.div
            ref={ref}
            className={`ebadge-tilt-wrap ${className}`}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            whileHover={{ scale: 1.028, y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 950, ...style }}
          >
            <div
              ref={glareRef}
              className="ebadge-tilt-glare"
              style={{
                background:
                  "radial-gradient(circle 220px at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,0.5), rgba(41,98,255,0.12) 45%, transparent 72%)",
              }}
            />
            {children}
          </motion.div>
        );
      }
      TiltCard.propTypes = { children: PropTypes.node.isRequired, style: PropTypes.object, className: PropTypes.string };

      function RevealBlock({ children, delay = 0, style }) {
        return (
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }} style={style}>
            {children}
          </motion.div>
        );
      }
      RevealBlock.propTypes = { children: PropTypes.node.isRequired, delay: PropTypes.number, style: PropTypes.object };

      function GalleryLightbox({ images, activeIndex, onClose, onSelect }) {
        useEffect(() => {
          if (activeIndex === null) return undefined;
          const handleKey = (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") onSelect((activeIndex + 1) % images.length);
            if (e.key === "ArrowLeft") onSelect((activeIndex - 1 + images.length) % images.length);
          };
          window.addEventListener("keydown", handleKey);
          return () => window.removeEventListener("keydown", handleKey);
        }, [activeIndex, images.length, onClose, onSelect]);

        if (activeIndex === null) return null;
        const current = images[activeIndex];
        return (
          <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
              style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.88)", backdropFilter: "blur(18px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
              <motion.div initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()}
                style={{ position: "relative", maxWidth: 920, width: "100%", background: "#fff", border: "2px solid rgba(41,98,255,0.25)", borderRadius: 24, overflow: "hidden", boxShadow: "0 30px 90px rgba(15,23,42,0.28)" }}>
                <button type="button" onClick={onClose} aria-label="Close preview"
                  style={{ position: "absolute", top: 16, right: 16, zIndex: 10, width: 40, height: 40, borderRadius: "50%", border: "1.5px solid #2962FF", background: "#fff", color: "#2962FF", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <X size={18} />
                </button>
                <div style={{ background: "#f8fafc", display: "flex", justifyContent: "center", alignItems: "center" }}>
                  <img src={current.showcaseSrc || current.src} alt={current.title} style={{ width: "100%", maxHeight: "68vh", objectFit: "contain", background: "#f8fafc", display: "block" }} />
                </div>
                <div style={{ padding: "20px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, borderTop: "1px solid rgba(15,23,42,0.08)", flexWrap: "wrap" }}>
                  <div>
                    <p style={{ margin: 0, fontSize: "0.75rem", letterSpacing: "0.18em", color: "#2962FF", textTransform: "uppercase", fontWeight: 700 }}>{current.tag}</p>
                    <h4 style={{ margin: "6px 0 4px", fontSize: "1.15rem", fontWeight: 700, color: "#0F172A" }}>{current.title}</h4>
                    <p style={{ margin: 0, fontSize: "0.9rem", color: "#64748B" }}>{current.caption}</p>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    {[{ label: "Previous", fn: () => onSelect((activeIndex - 1 + images.length) % images.length), Icon: ChevronLeft },
                    { label: "Next", fn: () => onSelect((activeIndex + 1) % images.length), Icon: ChevronRight }].map(({ label, fn, Icon }) => (
                      <button key={label} type="button" aria-label={`${label} image`} onClick={fn}
                        style={{ width: 40, height: 40, borderRadius: "50%", border: "2px solid #0F172A", background: "transparent", color: "#0F172A", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                        <Icon size={18} />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        );
      }
      GalleryLightbox.propTypes = { images: PropTypes.arrayOf(PropTypes.object).isRequired, activeIndex: PropTypes.number, onClose: PropTypes.func.isRequired, onSelect: PropTypes.func.isRequired };

      /* ─────────────────────────────────────────────
         MAIN LANDING PAGE
      ───────────────────────────────────────────── */
      export default function EBadgeLanding() {
        const navigate = useNavigate();
        const pageRef = useRef(null);
        const { scrollYProgress } = useScroll({ target: pageRef });
        const heroTextY = useTransform(scrollYProgress, [0, 0.25], [0, -65]);
        const heroCanvasY = useTransform(scrollYProgress, [0, 0.25], [0, 50]);
        const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
        const ringY = useTransform(scrollYProgress, [0, 0.3], [0, -90]);
        const [screenMode, setScreenMode] = useState("identity");
        const [lightboxIdx, setLightboxIdx] = useState(null);
        const [isVideoMuted, setIsVideoMuted] = useState(true);
        const [paymentResult, setPaymentResult] = usePayUReturnListener();
        const heroGlowRef = useRef(null);
        const demoVideoWrapRef = useRef(null);
        const demoVideoRef = useRef(null);
        const isDemoVideoInView = useInViewport(demoVideoWrapRef, { rootMargin: "160px", initialInView: false });
        const isAdmin = useMemo(() => checkIsAdminUser(), []);

        useEffect(() => {
          const video = demoVideoRef.current;
          if (!video) return;
          if (isDemoVideoInView) {
            video.play().catch(() => { });
          } else if (!video.paused) {
            video.pause();
          }
        }, [isDemoVideoInView]);

        const goToBuyPage = (tierId) => {
          navigate(tierId ? `/ebadge/buy?tier=${tierId}` : "/ebadge/buy");
        };

        const handleToggleVideoSound = () => {
          setIsVideoMuted((prev) => {
            const next = !prev;
            if (demoVideoRef.current) {
              demoVideoRef.current.muted = next;
              if (!next && demoVideoRef.current.paused) {
                demoVideoRef.current.play().catch(() => { });
              }
            }
            return next;
          });
        };

        const handleHeroPointer = (e) => {
          if (!heroGlowRef.current) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          heroGlowRef.current.style.setProperty("--mx", `${x.toFixed(1)}%`);
          heroGlowRef.current.style.setProperty("--my", `${y.toFixed(1)}%`);
        };

        return (
          <div id="top" ref={pageRef} className="ebadge-root">
            <style>{EBADGE_CSS}</style>
            <CursorNeonAura />

            <PaymentResultBanner paymentResult={paymentResult} onDismiss={() => setPaymentResult(null)} />

            {/* ── FUNKY HERO ── */}
            <section onMouseMove={handleHeroPointer} className="ebadge-hero-bg ebadge-grid-bg"
              style={{ position: "relative", minHeight: "calc(100vh - 80px)", display: "flex", alignItems: "center", borderBottom: "3px solid rgba(255,45,120,0.15)", overflow: "hidden" }}>

              {/* Top-Right Admin Dashboard Button (matching /realtor) */}
              {isAdmin && (
                <div
                  style={{
                    position: "absolute",
                    top: 16,
                    right: "clamp(16px, 4vw, 50px)",
                    zIndex: 10,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => navigate("/admin/ebadge")}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "10px 22px",
                      borderRadius: "50px",
                      border: "none",
                      background: "linear-gradient(135deg, #3244e6 0%, #1d2ebd 100%)",
                      color: "#ffffff",
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      cursor: "pointer",
                      boxShadow: "0 8px 20px rgba(50,68,230,0.3)",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 12px 25px -5px rgba(50,68,230,0.45)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 8px 20px rgba(50,68,230,0.3)";
                    }}
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </button>
                </div>
              )}

              {/* Cursor glow */}
              <div
                ref={heroGlowRef}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  "--mx": "50%",
                  "--my": "25%",
                  background:
                    "radial-gradient(circle 520px at var(--mx) var(--my), rgba(41,98,255,0.09), transparent 65%), radial-gradient(circle 420px at 78% 45%, rgba(56,189,248,0.08), transparent 70%)",
                }}
              />

              {/* Parallax decorative circles */}
              <motion.div aria-hidden="true" style={{ y: ringY, rotate: ringRotate, position: "absolute", width: 520, height: 520, borderRadius: "50%", border: "1.5px dashed rgba(41,98,255,0.16)", top: "-100px", right: "-100px", pointerEvents: "none" }} />
              <motion.div aria-hidden="true" style={{ y: heroCanvasY, rotate: ringRotate, position: "absolute", width: 320, height: 320, borderRadius: "50%", border: "1.5px dashed rgba(2,132,199,0.18)", bottom: "-80px", left: "-80px", pointerEvents: "none" }} />

              <div className="ebadge-hero-grid" style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 1360, margin: "0 auto", padding: "28px clamp(20px, 5vw, 64px) 40px", display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: "clamp(20px, 3.5vw, 48px)", alignItems: "center" }}>
                <motion.div style={{ y: heroTextY }}>
                  {/* Pill badge */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                    style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "7px 18px", borderRadius: 999, border: "1.5px solid rgba(41,98,255,0.28)", background: "rgba(41,98,255,0.06)", marginBottom: 24 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#2962FF", boxShadow: "0 0 8px rgba(41,98,255,0.6)" }} />
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#1E3A8A" }}>
                      F2 Digital Badges &nbsp;·&nbsp; Small Device. Big Impact.
                    </span>
                  </motion.div>

                  {/* Headline */}
                  <motion.h1 className="ebadge-display" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    style={{ fontSize: "clamp(2.6rem, 5.2vw, 4.8rem)", fontWeight: 800, lineHeight: 1.03, letterSpacing: "-0.03em", margin: "0 0 22px" }}>
                    <span style={{ color: "#0F172A" }}>Meet the</span>
                    <br />
                    <span style={{ background: "linear-gradient(135deg, #1E3A8A 0%, #2962FF 55%, #0284C7 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>F2-fintech eBadge</span>
                    <span style={{ display: "block", fontSize: "clamp(1.2rem, 2.4vw, 2rem)", fontWeight: 600, color: "#64748B", marginTop: 10, letterSpacing: "-0.01em", WebkitTextFillColor: "initial" }}>
                      - your regular badge, reimagined!
                    </span>
                  </motion.h1>

                  {/* Description */}
                  <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.25 }}
                    style={{ fontSize: "clamp(1rem, 1.3vw, 1.15rem)", lineHeight: 1.75, color: "#64748B", maxWidth: 540, margin: "0 0 28px" }}>
                    <strong style={{ color: "#0F172A", fontWeight: 700 }}>Display. Connect. Engage.</strong>{" "}
                    Your Smart Identity in a Digital Badge - crafted with a vibrant 1.8-inch round touchscreen in an ultra-light 50g aluminum silhouette.
                  </motion.p>

                  {/* Spec chips */}
                  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35 }}
                    style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                    {["1.8\" Round IPS", "360 × 360 PX", "50g Weight", "500mAh Battery"].map((label) => (
                      <span key={label} style={{ padding: "5px 12px", borderRadius: 999, border: "1.5px solid rgba(41,98,255,0.22)", background: "rgba(41,98,255,0.05)", fontSize: "0.75rem", fontWeight: 600, color: "#1E3A8A", letterSpacing: "0.02em", whiteSpace: "nowrap" }}>
                        {label}
                      </span>
                    ))}
                  </motion.div>

                  {/* CTA buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.45 }}
                    className="ebadge-hero-actions"
                  >
                    <a
                      href="/ebadge/buy"
                      onClick={(e) => {
                        e.preventDefault();
                        goToBuyPage();
                      }}
                      className="ebadge-btn-primary"
                    >
                      <ShoppingCart size={16} /> Buy Now
                    </a>
                    <a href="#ebadge-video" className="ebadge-btn-ghost"><Play size={15} /> Watch Video</a>
                    <a href="#showcase" className="ebadge-btn-ghost">Explore Gallery <ArrowRight size={15} /></a>
                    <a
                      href="/ebadge/track"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("/ebadge/track");
                      }}
                      className="ebadge-btn-ghost"
                    >
                      <Truck size={15} /> Track Order
                    </a>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => navigate("/admin/ebadge")}
                        className="ebadge-btn-ghost"
                        style={{
                          borderColor: "#2962FF",
                          color: "#1E3A8A",
                          background: "rgba(41,98,255,0.08)",
                        }}
                      >
                        <LayoutDashboard size={15} /> Sales &amp; Orders Dashboard
                      </button>
                    )}
                  </motion.div>
                </motion.div>

                {/* 3D Canvas with scroll parallax */}
                <motion.div style={{ y: heroCanvasY, display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div className="ebadge-canvas-wrap" style={{ width: "100%", height: "clamp(350px, 52vh, 490px)", position: "relative", cursor: "grab" }}>
                    <Suspense fallback={<div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#2962FF", fontSize: "0.85rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Loading 3D eBadge...</div>}>
                      <EBadge3DCanvas screenMode={screenMode} />
                    </Suspense>
                  </div>
                  <p style={{ margin: "0 0 10px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#94A3B8", textAlign: "center" }}>Drag to rotate · Interactive 3D</p>
                  {/* Screen mode switcher */}
                  <div role="group" aria-label="Switch 3D badge screen mode"
                    style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, padding: 8, borderRadius: 999, border: "2px solid rgba(0,0,0,0.1)", background: "rgba(255,255,255,0.96)", marginTop: 4 }}>
                    {SCREEN_MODES.map((m) => {
                      const active = screenMode === m.id;
                      return (
                        <button key={m.id} type="button" onClick={() => setScreenMode(m.id)}
                          style={{ padding: "8px 16px", borderRadius: 999, border: active ? `2px solid ${m.accent}` : "2px solid transparent", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.04em", background: active ? m.accent : "transparent", color: active ? "#FFFFFF" : "#64748B", transition: "all 0.2s ease" }}>
                          {m.label}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            </section>

            {/* ── PREMIUM MARQUEE TICKER ── */}
            <div aria-hidden="true" style={{ borderTop: "1px solid rgba(15,23,42,0.08)", borderBottom: "1px solid rgba(15,23,42,0.08)", background: "#F8FAFF", padding: "14px 0", overflow: "hidden" }}>
              <div className="ebadge-marquee">
                {[...Array(2)].map((_, loopIdx) => (
                  <div key={loopIdx} style={{ display: "flex", alignItems: "center" }}>
                    {["F2 Digital Badges", "Display. Connect. Engage.", "Your Smart Identity", "Small Device. Big Impact.", "360×360 HD Clarity", "283 PPI · Round IPS", "Bluetooth Pairing"].map((phrase, idx) => (
                      <span key={idx} style={{ display: "inline-flex", alignItems: "center", padding: "0 28px", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: idx % 2 === 0 ? "#0F172A" : "#2962FF" }}>
                        {phrase}
                        <span style={{ marginLeft: 56, color: "#94A3B8" }}>◆</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* ── SECTION 01 — STORY & PRODUCT IMAGES MOSAIC ── */}
            <section id="story" style={{ position: "relative", zIndex: 2, maxWidth: 1320, margin: "0 auto", padding: "clamp(52px, 6vw, 80px) clamp(20px, 5vw, 64px)" }}>
              <div className="ebadge-story-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: "clamp(36px, 6vw, 80px)", alignItems: "center" }}>
                <RevealBlock>
                  {/* IMAGE MOSAIC showing full primary handbag photo + lifestyle shots */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, position: "relative" }}>
                    <div style={{ gridColumn: "span 2", borderRadius: 24, overflow: "hidden", border: "1.5px solid rgba(15,23,42,0.08)", boxShadow: "0 20px 50px rgba(15,23,42,0.08)", cursor: "pointer", background: "#F5EFE7", aspectRatio: PRODUCT_IMAGES[0].aspectRatio }} onClick={() => setLightboxIdx(0)}>
                      <BadgePhotoMedia item={PRODUCT_IMAGES[0]} videos={[BADGE_VIDEO_BY_ID.cleanLight, BADGE_VIDEO_BY_ID.butterfly]} />
                    </div>
                    {[1, 2].map((i) => (
                      <div key={i} style={{ borderRadius: 18, overflow: "hidden", border: "1.5px solid rgba(15,23,42,0.08)", boxShadow: "0 12px 28px rgba(15,23,42,0.06)", cursor: "pointer", aspectRatio: PRODUCT_IMAGES[i].aspectRatio || "1199 / 1312", background: "#F5EFE7" }} onClick={() => setLightboxIdx(i)}>
                        <BadgePhotoMedia item={PRODUCT_IMAGES[i]} videos={i === 1 ? [BADGE_VIDEO_BY_ID.neonBlue, BADGE_VIDEO_BY_ID.happy] : [BADGE_VIDEO_BY_ID.sad, BADGE_VIDEO_BY_ID.busy]} />
                      </div>
                    ))}
                    {/* Premium overlay badge */}
                    <div style={{ position: "absolute", bottom: -14, right: -14, width: 84, height: 84, borderRadius: "50%", background: "linear-gradient(135deg, #1E3A8A, #2962FF)", border: "3px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", boxShadow: "0 12px 28px rgba(41,98,255,0.28)", zIndex: 3 }}>
                      <span style={{ fontSize: "0.62rem", fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", lineHeight: 1.25, textAlign: "center" }}>NEW<br />LAUNCH</span>
                    </div>
                  </div>
                </RevealBlock>

                <RevealBlock delay={0.1}>
                  <span className="ebadge-section-tag" style={{ background: "rgba(41,98,255,0.08)", color: "#2962FF" }}>The Experience</span>
                  <h2 className="ebadge-display" style={{ fontSize: "clamp(1.9rem, 3.6vw, 3.2rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", margin: "0 0 24px", color: "#0F172A" }}>
                    Meet the F2-fintech eBadge –{" "}
                    <span style={{ color: "#2962FF" }}>your regular badge, reimagined!</span>
                  </h2>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 28 }}>
                    {STORY_PARAGRAPHS.map((paragraph, i) => (
                      <p key={i} style={{ margin: 0, fontSize: "clamp(0.98rem, 1.2vw, 1.08rem)", lineHeight: 1.8, color: "#64748B", fontWeight: 400 }}>{paragraph}</p>
                    ))}
                  </div>
                  <div style={{ padding: "18px 22px", borderLeft: "4px solid #2962FF", background: "#F8FAFF", borderRadius: "0 14px 14px 0" }}>
                    <p style={{ margin: 0, fontSize: "clamp(1.05rem, 1.4vw, 1.2rem)", fontWeight: 700, lineHeight: 1.55, color: "#0F172A" }}>
                      Your badge. Your screen. Your rules.
                      <br />
                      <span style={{ color: "#2962FF" }}>Welcome to the F2-fintech eBadge experience.</span>
                    </p>
                  </div>
                </RevealBlock>
              </div>
            </section>

            {/* ── SECTION 02 — PRODUCT GALLERY SHOWCASE ── */}
            <section id="showcase" style={{ position: "relative", zIndex: 2, borderTop: "1px solid rgba(15,23,42,0.08)", borderBottom: "1px solid rgba(15,23,42,0.08)", background: "#F8FAFC", padding: "clamp(52px, 6vw, 80px) clamp(20px, 5vw, 64px)" }}>
              <div style={{ maxWidth: 1320, margin: "0 auto" }}>
                <RevealBlock>
                  <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 20, marginBottom: 48 }}>
                    <div>
                      <span className="ebadge-section-tag" style={{ background: "rgba(41,98,255,0.08)", color: "#2962FF", marginBottom: 16, display: "inline-block" }}>Visual Showcase</span>
                      <h2 className="ebadge-display" style={{ fontSize: "clamp(2rem, 3.8vw, 3.2rem)", fontWeight: 800, lineHeight: 1.08, margin: 0, color: "#0F172A" }}>
                        Wear Your Story{" "}
                        <span style={{ color: "#2962FF" }}>Everywhere.</span>
                      </h2>
                    </div>
                    <p style={{ margin: 0, maxWidth: 360, color: "#64748B", fontSize: "0.95rem", lineHeight: 1.7 }}>Click any photo to inspect high-resolution hardware finish, display clarity, and real-world styling.</p>
                  </div>
                </RevealBlock>

                <RevealBlock>
                  <div
                    id="ebadge-video"
                    className="ebadge-video-grid"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(260px, 340px) 1fr",
                      gap: "clamp(24px, 4vw, 48px)",
                      alignItems: "center",
                      padding: "clamp(20px, 3vw, 36px)",
                      marginBottom: 40,
                      borderRadius: 28,
                      background: "#FFFFFF",
                      border: "1.5px solid rgba(41,98,255,0.14)",
                      boxShadow: "0 20px 50px rgba(15,23,42,0.06)",
                    }}
                  >
                    <div
                      ref={demoVideoWrapRef}
                      style={{
                        position: "relative",
                        width: "100%",
                        maxWidth: 340,
                        margin: "0 auto",
                        aspectRatio: "9 / 16",
                        borderRadius: 22,
                        overflow: "hidden",
                        background: "#06080F",
                        border: "2px solid rgba(41,98,255,0.22)",
                        boxShadow: "0 18px 42px rgba(41,98,255,0.18)",
                      }}
                    >
                      <video
                        ref={demoVideoRef}
                        src={EBADGE_DEMO_VIDEO_URL}
                        poster={PRODUCT_IMAGES[0].src}
                        muted={isVideoMuted}
                        loop
                        playsInline
                        controls
                        preload={isDemoVideoInView ? "metadata" : "none"}
                        onVolumeChange={(e) => setIsVideoMuted(e.currentTarget.muted)}
                        aria-label="F2-fintech eBadge live product demonstration video"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          display: "block",
                        }}
                      />
                    </div>

                    <div>
                      <span
                        className="ebadge-section-tag"
                        style={{ background: "rgba(41,98,255,0.08)", color: "#2962FF", marginBottom: 14, display: "inline-block" }}
                      >
                        Live Hardware Reel
                      </span>
                      <h3
                        className="ebadge-display"
                        style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 800, lineHeight: 1.15, margin: "0 0 14px", color: "#0F172A" }}
                      >
                        See the F2-fintech eBadge{" "}
                        <span style={{ color: "#2962FF" }}>In Real Life.</span>
                      </h3>
                      <p style={{ margin: "0 0 22px", color: "#64748B", fontSize: "0.98rem", lineHeight: 1.75, maxWidth: 560 }}>
                        Watch how effortlessly the 1.8-inch round touchscreen clips onto everyday outfits and switches between animated moods, custom GIFs, and branded visuals with a single tap.
                      </p>

                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 24 }}>
                        {[
                          { Icon: SparklesIcon, title: "Tap-to-Switch", desc: "Cycle uploaded GIFs & faces right on the screen" },
                          { Icon: Smartphone, title: "Quick App Sync", desc: "Upload media via iOS & Android Bluetooth" },
                          { Icon: Feather, title: "50g All-Day Pin", desc: "Clips securely onto sweaters, blazers & totes" },
                        ].map(({ Icon: ItemIcon, title, desc }) => (
                          <div
                            key={title}
                            style={{
                              padding: "14px 16px",
                              borderRadius: 16,
                              background: "#F8FAFF",
                              border: "1px solid rgba(41,98,255,0.12)",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, color: "#2962FF", fontWeight: 700, fontSize: "0.86rem" }}>
                              <ItemIcon size={16} />
                              <span>{title}</span>
                            </div>
                            <p style={{ margin: 0, fontSize: "0.78rem", lineHeight: 1.5, color: "#64748B" }}>{desc}</p>
                          </div>
                        ))}
                      </div>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
                        <button
                          type="button"
                          onClick={handleToggleVideoSound}
                          className="ebadge-btn-ghost"
                          style={{ padding: "12px 22px", fontSize: "0.86rem" }}
                        >
                          {isVideoMuted ? <Volume2 size={16} /> : <VolumeX size={16} />}
                          {isVideoMuted ? "Play with Sound" : "Mute Audio"}
                        </button>
                        <a
                          href="/ebadge/buy"
                          onClick={(e) => {
                            e.preventDefault();
                            goToBuyPage();
                          }}
                          className="ebadge-btn-primary"
                          style={{ padding: "13px 26px", fontSize: "0.88rem" }}
                        >
                          <ShoppingCart size={16} /> Buy Now
                        </a>
                      </div>
                    </div>
                  </div>
                </RevealBlock>

                <div className="ebadge-gallery-grid">
                  {PRODUCT_IMAGES.map((item, index) => (
                    <div key={item.id} className="ebadge-gallery-item">
                      <RevealBlock delay={index * 0.06} style={{ height: "100%" }}>
                        <TiltCard className="ebadge-gallery-card" style={{ height: "100%" }}>
                          <div
                            onClick={() => setLightboxIdx(index)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === "Enter" && setLightboxIdx(index)}
                            style={{
                              position: "relative",
                              borderRadius: 20,
                              overflow: "hidden",
                              border: "1.5px solid rgba(15,23,42,0.1)",
                              cursor: "pointer",
                              boxShadow: "0 12px 36px rgba(15,23,42,0.08)",
                              background: "#FFFFFF",
                              height: "100%",
                              display: "flex",
                              flexDirection: "column",
                            }}
                          >
                            <div style={{ position: "relative", width: "100%", aspectRatio: "1199 / 1312", overflow: "hidden", background: "#F5EFE7" }}>
                              <BadgePhotoMedia
                                item={item.showcaseSrc ? { ...item, src: item.showcaseSrc } : item}
                                showVideo={false}
                                loading="lazy"
                                className="ebadge-gallery-img"
                                imgStyle={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  objectPosition: item.objectPosition || "center",
                                  display: "block",
                                }}
                              />
                              <span style={{ position: "absolute", top: 14, left: 14, padding: "5px 12px", borderRadius: 999, background: "rgba(255,255,255,0.96)", border: "1px solid rgba(15,23,42,0.1)", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em", color: "#0F172A" }}>
                                {item.badgeSpec}
                              </span>
                              <div style={{ position: "absolute", top: 14, right: 14, width: 36, height: 36, borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.65)", background: "rgba(15,23,42,0.45)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
                                <Maximize2 size={14} />
                              </div>
                            </div>
                            <div style={{ padding: "16px 18px 18px", borderTop: "1px solid rgba(15,23,42,0.06)", flex: 1 }}>
                              <p style={{ margin: "0 0 4px", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#2962FF" }}>{item.tag}</p>
                              <h3 style={{ margin: "0 0 4px", fontSize: "1.04rem", fontWeight: 700, color: "#0F172A" }}>{item.title}</h3>
                              <p style={{ margin: 0, fontSize: "0.82rem", lineHeight: 1.5, color: "#64748B" }}>{item.caption}</p>
                            </div>
                          </div>
                        </TiltCard>
                      </RevealBlock>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── SECTION 03 — 8 FEATURES ── */}
            <section
              id="features"
              style={{
                position: "relative",
                zIndex: 2,
                background:
                  "radial-gradient(circle at 12% 18%, rgba(41,98,255,0.06), transparent 44%), radial-gradient(circle at 88% 82%, rgba(124,58,237,0.06), transparent 44%), #FFFFFF",
                padding: "clamp(52px, 6vw, 80px) clamp(20px, 5vw, 64px)",
              }}
            >
              <div style={{ maxWidth: 1320, margin: "0 auto" }}>
                <RevealBlock>
                  <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 24, marginBottom: 48 }}>
                    <div style={{ maxWidth: 660 }}>
                      <span className="ebadge-section-tag" style={{ background: "rgba(41,98,255,0.1)", color: "#2962FF", marginBottom: 14, display: "inline-block" }}>What It Does</span>
                      <h2 className="ebadge-display" style={{ fontSize: "clamp(2rem, 3.8vw, 3.2rem)", fontWeight: 800, lineHeight: 1.08, margin: "0 0 12px", color: "#0F172A" }}>
                        F2-fintech eBadge{" "}
                        <span style={{ background: "linear-gradient(135deg, #2962FF 0%, #7C3AED 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Specifications.</span>
                      </h2>
                      <p style={{ margin: 0, color: "#64748B", fontSize: "0.98rem", lineHeight: 1.7 }}>
                        Eight precision-crafted capabilities packed into an ultra-compact 50g round touchscreen wearable.
                      </p>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {["1.8\" IPS", "360 × 360 HD", "50g Ultra-Light", "500mAh · BLE"].map((pill) => (
                        <span
                          key={pill}
                          style={{
                            padding: "7px 14px",
                            borderRadius: 999,
                            background: "#F8FAFF",
                            border: "1px solid rgba(41,98,255,0.18)",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            color: "#1E3A8A",
                            letterSpacing: "0.04em",
                          }}
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </RevealBlock>

                <div className="ebadge-spec-grid">
                  {FEATURES.map((feat, idx) => {
                    const IconComponent = feat.Icon;
                    return (
                      <RevealBlock key={feat.title} delay={idx * 0.05} style={{ height: "100%" }}>
                        <TiltCard style={{ height: "100%" }}>
                          <motion.div
                            whileHover={{ y: -7 }}
                            className="ebadge-spec-card"
                            style={{
                              position: "relative",
                              height: "100%",
                              padding: "26px 22px 22px",
                              borderRadius: 22,
                              border: `1.5px solid ${feat.color}24`,
                              background: `radial-gradient(circle at top right, ${feat.color}12, rgba(255,255,255,0.98) 60%)`,
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "space-between",
                              overflow: "hidden",
                              boxShadow: `0 10px 30px ${feat.color}12`,
                            }}
                          >
                            <div
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                height: 4,
                                background: feat.gradient,
                              }}
                            />

                            <div>
                              <div style={{ marginBottom: 20 }}>
                                <div
                                  className="ebadge-spec-icon"
                                  style={{
                                    width: 52,
                                    height: 52,
                                    borderRadius: 16,
                                    background: feat.gradient,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#FFFFFF",
                                    boxShadow: `0 10px 22px ${feat.color}36`,
                                  }}
                                >
                                  <IconComponent size={23} />
                                </div>
                              </div>
                              <h3 style={{ margin: "0 0 8px", fontSize: "1.08rem", fontWeight: 700, color: "#0F172A", lineHeight: 1.3 }}>{feat.title}</h3>
                              <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.65, color: "#475569" }}>{feat.desc}</p>
                            </div>

                            <div style={{ marginTop: 22 }}>
                              <span
                                style={{
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: 7,
                                  padding: "6px 12px",
                                  borderRadius: 999,
                                  background: `${feat.color}12`,
                                  border: `1px solid ${feat.color}26`,
                                  fontSize: "0.72rem",
                                  fontWeight: 800,
                                  letterSpacing: "0.06em",
                                  textTransform: "uppercase",
                                  color: feat.color,
                                }}
                              >
                                <span style={{ width: 6, height: 6, borderRadius: "50%", background: feat.color, boxShadow: `0 0 8px ${feat.color}` }} />
                                {feat.metric}
                              </span>
                            </div>
                          </motion.div>
                        </TiltCard>
                      </RevealBlock>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* ── SECTION 04 — HOW IT WORKS ── */}
            <section style={{ position: "relative", zIndex: 2, borderTop: "1px solid rgba(15,23,42,0.08)", borderBottom: "1px solid rgba(15,23,42,0.08)", background: "#F8FAFC", padding: "clamp(52px, 6vw, 80px) clamp(20px, 5vw, 64px)" }}>
              <div style={{ maxWidth: 1320, margin: "0 auto" }}>
                <RevealBlock>
                  <div style={{ textAlign: "center", marginBottom: 52 }}>
                    <span className="ebadge-section-tag" style={{ background: "rgba(41,98,255,0.08)", color: "#2962FF", marginBottom: 16, display: "inline-block" }}>How It Works</span>
                    <h2 className="ebadge-display" style={{ fontSize: "clamp(1.85rem, 3.5vw, 2.8rem)", fontWeight: 800, margin: 0, color: "#0F172A" }}>
                      Up &amp; Running in <span style={{ color: "#2962FF" }}>3 Easy Steps</span>
                    </h2>
                  </div>
                </RevealBlock>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
                  {WORKFLOW_STEPS.map((item, idx) => {
                    const IconComp = item.Icon;
                    return (
                      <RevealBlock key={item.title} delay={idx * 0.08}>
                        <TiltCard>
                          <div style={{ padding: "32px 28px", borderRadius: 22, border: "1.5px solid rgba(15,23,42,0.08)", background: "#fff", height: "100%", boxShadow: "0 8px 28px rgba(15,23,42,0.05)", position: "relative", overflow: "hidden" }}>
                            <div style={{ width: 48, height: 48, borderRadius: 14, background: `${item.color}12`, border: `1.5px solid ${item.color}30`, display: "flex", alignItems: "center", justifyContent: "center", color: item.color, marginBottom: 18 }}>
                              <IconComp size={22} />
                            </div>
                            <h3 style={{ margin: "0 0 10px", fontSize: "1.18rem", fontWeight: 700, color: "#0F172A" }}>{item.title}</h3>
                            <p style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.68, color: "#64748B" }}>{item.desc}</p>
                          </div>
                        </TiltCard>
                      </RevealBlock>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* ── SECTION 05 — PRICING ── */}
            <section id="pricing" style={{ position: "relative", zIndex: 2, maxWidth: 1320, margin: "0 auto", padding: "clamp(52px, 6vw, 80px) clamp(20px, 5vw, 64px) clamp(20px, 3vw, 32px)" }}>
              <RevealBlock>
                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 20, marginBottom: 48 }}>
                  <div>
                    <span className="ebadge-section-tag" style={{ background: "rgba(41,98,255,0.08)", color: "#2962FF", marginBottom: 16, display: "inline-block" }}>Launch Offer</span>
                    <h2 className="ebadge-display" style={{ fontSize: "clamp(2rem, 3.8vw, 3.2rem)", fontWeight: 800, lineHeight: 1.1, margin: 0, color: "#0F172A" }}>
                      F2-fintech eBadge –{" "}
                      <span style={{ color: "#2962FF" }}>Launch Pricing</span>
                    </h2>
                  </div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 18px", borderRadius: 999, border: "1.5px solid rgba(41,98,255,0.25)", background: "rgba(41,98,255,0.06)", fontSize: "0.86rem", fontWeight: 600, color: "#1E3A8A" }}>
                    Special Launch Offer - Limited Period
                  </div>
                </div>
              </RevealBlock>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 22 }}>
                {PRICING_TIERS.map((tier, idx) => (
                  <RevealBlock key={tier.id} delay={idx * 0.08}>
                    <TiltCard style={{ height: "100%" }}>
                      <div style={{ position: "relative", height: "100%", padding: "32px 28px", borderRadius: 24, border: tier.featured ? `2px solid ${tier.color}` : "1.5px solid rgba(15,23,42,0.1)", background: tier.featured ? "linear-gradient(155deg, #F8FAFF 0%, #FFFFFF 100%)" : "#fff", boxShadow: tier.featured ? "0 20px 50px rgba(41,98,255,0.14)" : "0 8px 28px rgba(15,23,42,0.05)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                        {tier.featured && (
                          <div style={{ position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)", background: tier.color, color: "#fff", padding: "4px 18px", borderRadius: 999, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                            MOST POPULAR
                          </div>
                        )}
                        <div>
                          <div style={{ marginBottom: 16 }}>
                            <span style={{ display: "inline-block", padding: "4px 12px", borderRadius: 999, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", background: `${tier.color}12`, border: `1px solid ${tier.color}30`, color: tier.color }}>{tier.badge}</span>
                          </div>
                          <h3 className="ebadge-display" style={{ margin: "0 0 20px", fontSize: "1.4rem", fontWeight: 800, color: "#0F172A" }}>{tier.quantity}</h3>
                          <div style={{ paddingBottom: 20, marginBottom: 20, borderBottom: "1px solid rgba(15,23,42,0.08)" }}>
                            <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
                              {tier.originalPrice && (
                                <span style={{ textDecoration: "line-through", fontSize: "1.2rem", fontWeight: 500, color: "#94A3B8" }}>{tier.originalPrice}</span>
                              )}
                              <span className="ebadge-display" style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)", fontWeight: 800, lineHeight: 1.05, color: tier.color }}>{tier.price}</span>
                            </div>
                            <p style={{ margin: "5px 0 0", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#64748B" }}>per piece</p>
                          </div>
                          <ul style={{ listStyle: "none", margin: "0 0 24px", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                            {tier.highlights.map((item) => (
                              <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: "0.88rem", lineHeight: 1.5, color: "#0F172A" }}>
                                <Check size={16} style={{ flexShrink: 0, marginTop: 3, color: tier.color }} />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <a
                          href={`/ebadge/buy?tier=${tier.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            goToBuyPage(tier.id);
                          }}
                          className="ebadge-btn-primary"
                          style={{ width: "100%", justifyContent: "center", background: `linear-gradient(135deg, ${tier.color}, #1D4ED8)`, boxShadow: "0 10px 24px rgba(41,98,255,0.22)" }}
                        >
                          Order {tier.quantity} <ArrowUpRight size={17} />
                        </a>
                      </div>
                    </TiltCard>
                  </RevealBlock>
                ))}
              </div>
            </section>

            {/* ── SECTION 07 — BRAND MANIFESTO CTA ── */}
            <section style={{ position: "relative", zIndex: 2, maxWidth: 1320, margin: "0 auto", padding: "clamp(12px, 2vw, 24px) clamp(20px, 5vw, 64px) clamp(56px, 7vw, 84px)" }}>
              <RevealBlock>
                <div style={{ position: "relative", padding: "clamp(48px, 7vw, 84px) clamp(24px, 5vw, 64px)", borderRadius: 32, border: "1.5px solid rgba(41,98,255,0.16)", background: "linear-gradient(135deg, #FFFFFF 0%, #F8FAFF 55%, #EFF6FF 100%)", textAlign: "center", overflow: "hidden", boxShadow: "0 20px 60px rgba(15,23,42,0.06)" }}>
                  <span className="ebadge-section-tag" style={{ background: "rgba(41,98,255,0.08)", color: "#2962FF", marginBottom: 20, display: "inline-block" }}>F2 Digital Badges · Display. Connect. Engage.</span>
                  <h2 className="ebadge-display" style={{ fontSize: "clamp(2.5rem, 6vw, 4.8rem)", fontWeight: 800, lineHeight: 1.04, letterSpacing: "-0.03em", margin: "0 0 20px" }}>
                    <span style={{ color: "#0F172A" }}>Small Device.</span>
                    <br />
                    <span style={{ background: "linear-gradient(135deg, #1E3A8A, #2962FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Big Impact.</span>
                  </h2>
                  <p style={{ margin: "0 auto 36px", maxWidth: 560, fontSize: "1.08rem", lineHeight: 1.75, color: "#64748B" }}>
                    Your Smart Identity in a Digital Badge. Ready to order custom F2-fintech eBadges for your events, teams, or everyday style?
                  </p>
                  <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
                    <a
                      href="/ebadge/buy"
                      onClick={(e) => {
                        e.preventDefault();
                        goToBuyPage();
                      }}
                      className="ebadge-btn-primary"
                    >
                      <Zap size={18} /> Order Your eBadge Now
                    </a>
                    <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="ebadge-btn-ghost">
                      Back to Top
                    </a>
                  </div>
                </div>
              </RevealBlock>
            </section>

            {/* Gallery Lightbox */}
            <GalleryLightbox images={PRODUCT_IMAGES} activeIndex={lightboxIdx} onClose={() => setLightboxIdx(null)} onSelect={setLightboxIdx} />
          </div>
        );
      }
