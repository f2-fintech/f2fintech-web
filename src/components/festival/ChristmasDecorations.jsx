import { Box, IconButton, Tooltip } from "@mui/material";
import PropTypes from "prop-types";

/**
 * Subtle snowflake on/off button placed cleanly inside the navbar.
 */
export function ChristmasToggleButton({ active, onToggle, sx = {} }) {
  return (
    <Tooltip title={active ? "Christmas Effects: On (Click to turn off)" : "Christmas Effects: Off (Click to turn on)"}>
      <IconButton
        onClick={onToggle}
        size="small"
        aria-label={active ? "Disable Christmas snow and decorations" : "Enable Christmas snow and decorations"}
        aria-pressed={active}
        sx={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          border: active ? "1.5px solid #204ed8" : "1.5px solid #cbd5e1",
          bgcolor: active ? "rgba(50, 68, 230, 0.1)" : "#ffffff",
          color: active ? "#204ed8" : "#64748b",
          transition: "all 0.2s ease",
          flexShrink: 0,
          "&:hover": {
            bgcolor: active ? "rgba(50, 68, 230, 0.18)" : "#f1f5f9",
            color: "#204ed8",
            borderColor: "#204ed8",
          },
          ...sx,
        }}
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="12" y1="2" x2="12" y2="22" />
          <path d="M17 5l-5 3-5-3" />
          <path d="M17 19l-5-3-5 3" />
          <line x1="3.34" y1="7" x2="20.66" y2="17" />
          <path d="M5 11.5l1.2-5.2L1.5 5" />
          <path d="M22.5 19l-4.7-1.3 1.2-5.2" />
          <line x1="20.66" y1="7" x2="3.34" y2="17" />
          <path d="M22.5 5l-4.7 1.3 1.2 5.2" />
          <path d="M1.5 19l4.7-1.3-1.2-5.2" />
        </svg>
      </IconButton>
    </Tooltip>
  );
}

ChristmasToggleButton.propTypes = {
  active: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  sx: PropTypes.object,
};

/**
 * Soft, uneven white snow cap overlay using pure SVG + CSS.
 * Always pointer-events: none so buttons, banners, and ticker text stay 100% interactive.
 */
export function SnowCapOverlay({ variant = "banner" }) {
  if (variant === "button") {
    return (
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: -4,
          left: 14,
          right: 14,
          height: 11,
          pointerEvents: "none",
          zIndex: 3,
          overflow: "visible",
        }}
      >
        <svg
          viewBox="0 0 220 14"
          preserveAspectRatio="none"
          style={{ width: "100%", height: "100%", display: "block", filter: "drop-shadow(0 1px 2px rgba(15, 23, 42, 0.16))" }}
        >
          <path
            d="M4,8 C18,1 32,0 48,3 C65,0 82,2 104,4 C122,0 140,1 158,3 C176,0 198,2 216,8 C206,12 190,8 175,11 C158,13 145,8 128,10 C110,13 94,8 74,10 C56,13 38,8 22,10 C12,11 6,10 4,8 Z"
            fill="#ffffff"
          />
          <path
            d="M12,7 C30,2 50,3 72,5 C96,2 126,2 152,5 C175,3 196,4 209,7"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </Box>
    );
  }

  const isTicker = variant === "ticker";
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: isTicker ? { xs: 8, md: 11 } : { xs: 10, md: 16 },
        pointerEvents: "none",
        zIndex: 4,
      }}
    >
      <svg
        viewBox="0 0 1440 24"
        preserveAspectRatio="none"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          filter: "drop-shadow(0 2px 3px rgba(15, 23, 42, 0.12))",
        }}
      >
        <path
          d="M0,0 L1440,0 L1440,10 C1380,20 1315,6 1255,15 C1195,23 1130,8 1060,15 C990,22 925,7 860,14 C795,21 720,6 645,15 C570,23 505,8 430,14 C355,20 285,7 215,15 C145,22 70,8 0,14 Z"
          fill="rgba(255, 255, 255, 0.94)"
        />
        <path
          d="M0,12 C75,18 145,7 215,13 C290,19 360,7 430,12 C505,18 575,6 645,13 C720,20 795,7 860,12 C925,17 990,6 1060,13 C1130,19 1195,7 1255,13 C1315,19 1380,8 1440,10"
          fill="none"
          stroke="#dbeafe"
          strokeWidth="1.6"
        />
      </svg>
    </Box>
  );
}

SnowCapOverlay.propTypes = {
  variant: PropTypes.oneOf(["banner", "ticker", "button"]),
};

/**
 * Warm gently twinkling fairy lights string anchored seamlessly below the navbar.
 * Zero layout impact (position: absolute; top: 100%) and pointer-events: none.
 */
const LIGHT_COLORS = [
  { fill: "#fde047", glow: "rgba(253, 224, 71, 0.72)" }, // brand warm yellow
  { fill: "#fef08a", glow: "rgba(254, 240, 138, 0.7)" }, // soft warm white-gold
  { fill: "#fbbf24", glow: "rgba(251, 191, 36, 0.68)" }, // golden amber
  { fill: "#f87171", glow: "rgba(248, 113, 113, 0.58)" }, // subtle red accent
  { fill: "#fef08a", glow: "rgba(254, 240, 138, 0.7)" },
  { fill: "#60a5fa", glow: "rgba(96, 165, 250, 0.58)" }, // brand soft blue accent
];

export function NavbarFairyLights() {
  const desktopCount = 24;
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        top: "100%",
        left: 0,
        right: 0,
        height: { xs: 18, md: 24 },
        pointerEvents: "none",
        zIndex: 9,
        overflow: "hidden",
        "@keyframes f2FairyTwinkle": {
          "0%, 100%": { opacity: 0.96, transform: "scale(1)" },
          "50%": { opacity: 0.48, transform: "scale(0.88)" },
        },
        "@media (prefers-reduced-motion: reduce)": {
          "& .f2-bulb": { animation: "none !important", opacity: 0.85 },
        },
      }}
    >
      {/* Draped wire SVG */}
      <svg
        viewBox="0 0 1200 26"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
      >
        <path
          d="M0,1 Q50,15 100,2 Q150,15 200,2 Q250,15 300,2 Q350,15 400,2 Q450,15 500,2 Q550,15 600,2 Q650,15 700,2 Q750,15 800,2 Q850,15 900,2 Q950,15 1000,2 Q1050,15 1100,2 Q1150,15 1200,1"
          fill="none"
          stroke="rgba(30, 58, 138, 0.32)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Bulbs distributed evenly */}
      <Box
        sx={{
          position: "relative",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          px: { xs: 1.5, sm: 3 },
          height: "100%",
        }}
      >
        {Array.from({ length: desktopCount }).map((_, idx) => {
          const theme = LIGHT_COLORS[idx % LIGHT_COLORS.length];
          const isMobileHidden = idx % 2 === 1;
          const dropY = idx % 2 === 0 ? 7 : 10;
          const dur = (2.1 + (idx % 4) * 0.55).toFixed(2);
          const delay = ((idx % 5) * 0.35).toFixed(2);
          return (
            <Box
              key={idx}
              sx={{
                display: isMobileHidden ? { xs: "none", sm: "flex" } : "flex",
                flexDirection: "column",
                alignItems: "center",
                mt: `${dropY}px`,
              }}
            >
              {/* Tiny socket */}
              <Box
                sx={{
                  width: 4,
                  height: 3,
                  borderRadius: "1px 1px 0 0",
                  bgcolor: "#1e3a8a",
                }}
              />
              {/* Warm bulb */}
              <Box
                className="f2-bulb"
                sx={{
                  width: { xs: 6, md: 7 },
                  height: { xs: 8, md: 10 },
                  borderRadius: "50% 50% 60% 60%",
                  bgcolor: theme.fill,
                  boxShadow: `0 0 8px 2px ${theme.glow}`,
                  animation: `f2FairyTwinkle ${dur}s ease-in-out ${delay}s infinite`,
                }}
              />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

/**
 * Festive Santa Hat placed on top-left corner of Chatbot launcher button.
 * Does not cover the robot face or emerald status dot, and ignores pointer events.
 */
export function ChatbotSantaHat() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        top: { xs: -13, sm: -15, md: -16 },
        left: { xs: -7, sm: -8, md: -9 },
        width: { xs: 34, sm: 38, md: 42 },
        height: { xs: 30, sm: 34, md: 36 },
        zIndex: 4,
        pointerEvents: "none",
        transform: "rotate(-18deg)",
        filter: "drop-shadow(0 3px 6px rgba(15, 23, 42, 0.25))",
      }}
    >
      <svg viewBox="0 0 64 52" width="100%" height="100%" aria-hidden="true">
        {/* Red velvet body */}
        <path
          d="M12,38 C13,18 28,6 46,10 C53,12 56,20 53,27 C49,21 43,19 37,22 C35,28 38,34 42,38 Z"
          fill="#dc2626"
        />
        {/* Subtle gold highlight stitch */}
        <path
          d="M18,34 C20,21 31,12 45,14"
          fill="none"
          stroke="#facc15"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          opacity="0.7"
        />
        {/* Fluffy white trim */}
        <rect x="7" y="34" width="38" height="10" rx="5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
        {/* Pom-pom */}
        <circle cx="53" cy="26" r="5.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
      </svg>
    </Box>
  );
}
