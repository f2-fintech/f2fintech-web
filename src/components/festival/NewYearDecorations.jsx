import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { Sparkles } from "lucide-react";
import {
  NEW_YEAR_MIDNIGHT_2027_TIMESTAMP,
  NEW_YEAR_MIDNIGHT_EVENT,
  NEW_YEAR_PREVIEW_AT_MIDNIGHT,
} from "../../config/festivalConfig";

function computeRemainingParts(nowMs) {
  const diff = Math.max(0, NEW_YEAR_MIDNIGHT_2027_TIMESTAMP - nowMs);
  if (diff <= 0) {
    return { isMidnightOrPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { isMidnightOrPast: false, days, hours, minutes, seconds };
}

const pad2 = (n) => String(n).padStart(2, "0");

/**
 * Slim glass-style countdown bar rendered right below the navbar.
 * Counts down to 1 January 2027, 12:00 AM IST, then celebrates "Happy New Year 2027!".
 */
export function NewYearCountdownBar() {
  const [parts, setParts] = useState(() =>
    NEW_YEAR_PREVIEW_AT_MIDNIGHT
      ? { isMidnightOrPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
      : computeRemainingParts(Date.now())
  );
  const midnightFiredRef = useRef(parts.isMidnightOrPast);

  useEffect(() => {
    if (NEW_YEAR_PREVIEW_AT_MIDNIGHT) {
      setParts({ isMidnightOrPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 });
      return undefined;
    }

    const tick = () => {
      const next = computeRemainingParts(Date.now());
      setParts(next);
      if (next.isMidnightOrPast && !midnightFiredRef.current) {
        midnightFiredRef.current = true;
        window.dispatchEvent(new CustomEvent(NEW_YEAR_MIDNIGHT_EVENT));
      }
    };

    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        width: "100%",
        height: { xs: "30px", sm: "34px" },
        px: { xs: 1.5, sm: 3 },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: { xs: 0.75, sm: 1.5 },
        background:
          "linear-gradient(90deg, rgba(239, 246, 255, 0.84) 0%, rgba(255, 255, 255, 0.86) 50%, rgba(239, 246, 255, 0.84) 100%)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(32, 78, 216, 0.12)",
        borderBottom: "1px solid rgba(251, 191, 36, 0.52)",
        boxShadow: "0 4px 16px rgba(32, 78, 216, 0.08)",
        overflow: "hidden",
      }}
    >
      <Sparkles
        size={14}
        color="#d97706"
        style={{ flexShrink: 0 }}
        aria-hidden="true"
      />

      {parts.isMidnightOrPast ? (
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontWeight: 700,
            fontSize: { xs: "0.75rem", sm: "0.86rem" },
            letterSpacing: "0.04em",
            background: "linear-gradient(90deg, #204ed8 0%, #d97706 55%, #204ed8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            whiteSpace: "nowrap",
          }}
        >
          Happy New Year 2027!
        </Typography>
      ) : (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 0.7, sm: 1.25 },
            minWidth: 0,
          }}
        >
          <Typography
            component="span"
            sx={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: { xs: "0.66rem", sm: "0.76rem" },
              color: "#1e3a8a",
              letterSpacing: "0.03em",
              whiteSpace: "nowrap",
            }}
          >
            New Year 2027 in
          </Typography>

          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: { xs: 0.5, sm: 0.85 },
            }}
          >
            {[
              { val: pad2(parts.days), label: "D" },
              { val: pad2(parts.hours), label: "H" },
              { val: pad2(parts.minutes), label: "M" },
              { val: pad2(parts.seconds), label: "S" },
            ].map((item) => (
              <Box
                key={item.label}
                sx={{
                  display: "inline-flex",
                  alignItems: "baseline",
                  gap: 0.25,
                  px: { xs: 0.55, sm: 0.8 },
                  py: 0.15,
                  borderRadius: "6px",
                  bgcolor: "rgba(32, 78, 216, 0.08)",
                  border: "1px solid rgba(251, 191, 36, 0.45)",
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    fontSize: { xs: "0.68rem", sm: "0.78rem" },
                    color: "#204ed8",
                    fontVariantNumeric: "tabular-nums",
                    lineHeight: 1.1,
                  }}
                >
                  {item.val}
                </Typography>
                <Typography
                  component="span"
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    fontSize: { xs: "0.55rem", sm: "0.62rem" },
                    color: "#b45309",
                    lineHeight: 1.1,
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      <Sparkles
        size={14}
        color="#204ed8"
        style={{ flexShrink: 0 }}
        aria-hidden="true"
      />
    </Box>
  );
}

/**
 * Classy compact New Year 2027 on/off toggle button for the navbar.
 */
export function NewYearToggleButton() {
  return null;
}

/* eslint-disable-next-line no-unused-vars */
function _OriginalNewYearToggleButton({ active, onToggle, sx = {} }) {
  return (
    <Tooltip
      title={
        active
          ? "New Year 2027 Theme: On (Click to turn off)"
          : "New Year 2027 Theme: Off (Click to turn on)"
      }
    >
      <IconButton
        onClick={onToggle}
        size="small"
        aria-label={active ? "Turn off New Year 2027 theme" : "Turn on New Year 2027 theme"}
        aria-pressed={active}
        sx={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: active ? "1.5px solid #fbbf24" : "1.5px solid #cbd5e1",
          bgcolor: active ? "rgba(32, 78, 216, 0.1)" : "#ffffff",
          color: active ? "#204ed8" : "#64748b",
          boxShadow: active ? "0 2px 8px rgba(251, 191, 36, 0.25)" : "none",
          transition: "all 0.2s ease",
          flexShrink: 0,
          "&:hover": {
            bgcolor: active ? "rgba(32, 78, 216, 0.18)" : "#f1f5f9",
            color: "#204ed8",
            borderColor: "#fbbf24",
          },
          ...sx,
        }}
      >
        <Sparkles size={16} aria-hidden="true" />
      </IconButton>
    </Tooltip>
  );
}

NewYearToggleButton.propTypes = {
  active: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  sx: PropTypes.object,
};

/**
 * Small festive New Year party hat perched on the top-left corner of the chatbot launcher.
 * Uses pointer-events: none and never covers the icon face or emerald status dot.
 */
export function ChatbotPartyHat() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        top: { xs: -15, sm: -17, md: -18 },
        left: { xs: -5, sm: -6, md: -7 },
        width: { xs: 28, sm: 31, md: 34 },
        height: { xs: 28, sm: 31, md: 34 },
        zIndex: 4,
        pointerEvents: "none",
        transform: "rotate(-18deg)",
        filter: "drop-shadow(0 3px 6px rgba(15, 23, 42, 0.24))",
      }}
    >
      <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">
        {/* Cone body */}
        <polygon points="24,6 8,40 40,40" fill="#204ed8" />
        {/* Gold celebration stripe */}
        <polygon points="20,15 28,15 33,27 15,27" fill="#fbbf24" opacity="0.92" />
        {/* Crisp white sparkle dots */}
        <circle cx="24" cy="21" r="1.5" fill="#ffffff" />
        <circle cx="17" cy="34" r="1.4" fill="#fde047" />
        <circle cx="30" cy="34" r="1.4" fill="#ffffff" />
        {/* Metallic gold rim */}
        <rect x="6" y="37" width="36" height="5" rx="2.5" fill="#fbbf24" stroke="#ffffff" strokeWidth="1" />
        {/* Starburst pom-pom */}
        <circle cx="24" cy="6" r="4" fill="#ffffff" stroke="#fbbf24" strokeWidth="1.2" />
        <circle cx="24" cy="6" r="1.6" fill="#fbbf24" />
      </svg>
    </Box>
  );
}

/**
 * Reusable wrapper component to add collecting gold glitter physics to any button
 * without altering button size, position, or clicks.
 */
export function GlitterCollect({ children, className = "", sx = {}, ...props }) {
  return (
    <Box
      component="span"
      className={`glitter-collect ${className}`.trim()}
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

GlitterCollect.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  sx: PropTypes.object,
};
