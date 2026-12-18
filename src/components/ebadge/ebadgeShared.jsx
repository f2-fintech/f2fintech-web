import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { BADGE_VIDEOS, useInViewport } from "./ebadgeConstants";

export function CursorNeonAura() {
  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 });
  const auraX = useSpring(cursorX, { stiffness: 120, damping: 24, mass: 0.8 });
  const auraY = useSpring(cursorY, { stiffness: 120, damping: 24, mass: 0.8 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
      return undefined;
    }
    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const handleLeave = () => setVisible(false);
    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x: auraX,
          y: auraY,
          translateX: "-50%",
          translateY: "-50%",
          width: 340,
          height: 340,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 1,
          willChange: "transform",
          background:
            "radial-gradient(circle, rgba(41,98,255,0.12) 0%, rgba(56,189,248,0.08) 45%, transparent 72%)",
        }}
      />
      <motion.div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
          width: 28,
          height: 28,
          borderRadius: "50%",
          border: "1.5px solid rgba(41,98,255,0.6)",
          boxShadow: "0 0 14px rgba(41,98,255,0.3), 0 0 24px rgba(56,189,248,0.2)",
          pointerEvents: "none",
          willChange: "transform",
          zIndex: 9998,
        }}
      />
    </>
  );
}

export function BadgePhotoMedia({
  item,
  videos,
  showVideo = true,
  className = "",
  imgStyle,
  loading,
}) {
  const overlay = showVideo ? item.badgeOverlay : null;
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const isInView = useInViewport(wrapRef, { rootMargin: "160px", initialInView: false });
  const playlist = videos ?? overlay?.videos ?? BADGE_VIDEOS.slice(0, 2);
  const [slotIdx, setSlotIdx] = useState(0);
  const activeVideo = playlist[slotIdx % playlist.length];

  useEffect(() => {
    const video = videoRef.current;
    if (!overlay || !video) return;
    if (isInView) {
      video.play().catch(() => { });
    } else if (!video.paused) {
      video.pause();
    }
  }, [overlay, isInView, activeVideo.src]);

  if (!overlay) {
    return (
      <img
        src={item.src}
        alt={item.title}
        loading={loading}
        className={className}
        style={imgStyle}
      />
    );
  }

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
      }}
    >
      <img
        src={item.src}
        alt={item.title}
        loading={loading}
        style={{
          objectPosition: item.objectPosition || "center",
          ...imgStyle,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: `${overlay.leftPct}%`,
          top: `${overlay.topPct}%`,
          width: `${overlay.widthPct}%`,
          height: `${overlay.heightPct}%`,
          borderRadius: "50%",
          overflow: "hidden",
          background: "#040914",
          boxShadow: "inset 0 0 8px 2px rgba(0,0,0,0.72), 0 0 0 1.5px rgba(0,0,0,0.85)",
          pointerEvents: "none",
        }}
      >
        <video
          ref={videoRef}
          key={activeVideo.src}
          src={activeVideo.src}
          autoPlay={isInView}
          loop={playlist.length <= 1}
          muted
          playsInline
          preload={isInView ? "metadata" : "none"}
          onEnded={() => setSlotIdx((prev) => (prev + 1) % playlist.length)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: activeVideo.objectPosition || "center",
            transform: activeVideo.scale ? `scale(${activeVideo.scale})` : undefined,
            display: "block",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.03) 38%, transparent 55%)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}
BadgePhotoMedia.propTypes = {
  item: PropTypes.object.isRequired,
  videos: PropTypes.arrayOf(PropTypes.object),
  showVideo: PropTypes.bool,
  className: PropTypes.string,
  imgStyle: PropTypes.object,
  loading: PropTypes.string,
};

export function PaymentResultBanner({ paymentResult, onDismiss }) {
  if (!paymentResult) return null;

  return (
    <div
      style={{
        position: "relative",
        zIndex: 10,
        padding: "14px 24px",
        background:
          paymentResult.status === "success"
            ? "linear-gradient(90deg, #00C853, #10B981)"
            : "linear-gradient(90deg, #EF4444, #DC2626)",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        flexWrap: "wrap",
        fontWeight: 600,
        fontSize: "0.95rem",
      }}
    >
      <span>
        {paymentResult.status === "success"
          ? `🎉 Payment Successful! Order ${paymentResult.orderId || ""} confirmed (Txn: ${paymentResult.txnid || "PayU"}).`
          : `⚠️ Payment could not be completed${paymentResult.orderId ? ` for Order ${paymentResult.orderId}` : ""}. Please try again.`}
      </span>
      {paymentResult.status === "success" && (
        <Link
          to={
            paymentResult.orderId
              ? `/ebadge/track?order_id=${encodeURIComponent(paymentResult.orderId)}`
              : "/ebadge/track"
          }
          style={{
            background: "#fff",
            color: "#047857",
            borderRadius: 999,
            padding: "5px 14px",
            textDecoration: "none",
            fontWeight: 700,
            fontSize: "0.82rem",
            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
          }}
        >
          Track Order →
        </Link>
      )}
      <button
        type="button"
        onClick={onDismiss}
        style={{
          background: "rgba(255,255,255,0.2)",
          border: "1px solid rgba(255,255,255,0.5)",
          color: "#fff",
          borderRadius: 999,
          padding: "4px 12px",
          cursor: "pointer",
          fontWeight: 700,
          fontSize: "0.8rem",
        }}
      >
        Dismiss
      </button>
    </div>
  );
}
PaymentResultBanner.propTypes = {
  paymentResult: PropTypes.shape({
    status: PropTypes.string,
    orderId: PropTypes.string,
    txnid: PropTypes.string,
  }),
  onDismiss: PropTypes.func.isRequired,
};
