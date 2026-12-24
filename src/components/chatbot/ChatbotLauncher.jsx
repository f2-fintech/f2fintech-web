import PropTypes from "prop-types";
import { Avatar, Box, Fab, IconButton, Paper, Stack, Tooltip, Typography } from "@mui/material";
import { AutoAwesome, Close } from "@mui/icons-material";
import { useChristmasTheme } from "../../config/festivalConfig";
import { ChatbotSantaHat } from "../festival/ChristmasDecorations";

/**
 * Animated floating launcher button and proactive pop-up callout card
 * that grabs user attention when the website opens.
 */
export default function ChatbotLauncher({
  onOpen,
  onDismissTeaser,
  showTeaser = false,
  isTeaserClosing = false,
  isHomePage = false,
}) {
  const { isChristmasActive } = useChristmasTheme();

  return (
    <Box
      sx={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Proactive pop-up greeting speech bubble */}
      {showTeaser && (
        <Box
          sx={{
            position: "absolute",
            bottom: "calc(100% + 14px)",
            right: 0,
            zIndex: 4,
            transformOrigin: "bottom right",
            pointerEvents: isTeaserClosing ? "none" : "auto",
            "@keyframes chatbotTeaserPopIn": {
              "0%": {
                opacity: 0,
                transform: "translateY(16px) scale(0.8)",
              },
              "68%": {
                opacity: 1,
                transform: "translateY(-4px) scale(1.03)",
              },
              "100%": {
                opacity: 1,
                transform: "translateY(0) scale(1)",
              },
            },
            "@keyframes chatbotTeaserFadeOut": {
              "0%": {
                opacity: 1,
                transform: "translateY(0) scale(1)",
              },
              "100%": {
                opacity: 0,
                transform: "translateY(10px) scale(0.88)",
              },
            },
            animation: isTeaserClosing
              ? "chatbotTeaserFadeOut 0.22s ease forwards"
              : "chatbotTeaserPopIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) both",
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
            },
          }}
        >
          <Paper
            elevation={6}
            role="button"
            tabIndex={0}
            aria-label="Open F2Fintech AI Loan Advisor"
            onClick={onOpen}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpen?.();
              }
            }}
            sx={{
              position: "relative",
              width: { xs: 224, sm: 258 },
              maxWidth: isHomePage
                ? { xs: "calc(100vw - 104px)", sm: 264 }
                : { xs: "calc(100vw - 36px)", sm: 264 },
              px: 1.5,
              py: 1.15,
              borderRadius: "14px",
              bgcolor: "#ffffff",
              border: "1px solid rgba(50, 68, 230, 0.22)",
              boxShadow:
                "0 14px 34px rgba(29, 46, 189, 0.2), 0 4px 12px rgba(15, 23, 42, 0.08)",
              cursor: "pointer",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              "@keyframes chatbotTeaserFloat": {
                "0%, 100%": { transform: "translateY(0)" },
                "50%": { transform: "translateY(-4px)" },
              },
              animation: "chatbotTeaserFloat 3.4s ease-in-out 0.5s infinite",
              "&:hover": {
                animation: "none",
                transform: "translateY(-3px)",
                boxShadow:
                  "0 18px 38px rgba(29, 46, 189, 0.25), 0 6px 14px rgba(15, 23, 42, 0.1)",
              },
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: -6,
                right: { xs: 21, sm: 23, md: 25 },
                width: 12,
                height: 12,
                bgcolor: "#ffffff",
                borderRight: "1px solid rgba(50, 68, 230, 0.22)",
                borderBottom: "1px solid rgba(50, 68, 230, 0.22)",
                transform: "rotate(45deg)",
              },
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          >
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              spacing={0.5}
              sx={{ mb: 0.4 }}
            >
              <Stack direction="row" alignItems="center" spacing={0.55}>
                <AutoAwesome sx={{ fontSize: 13, color: "#3244e6" }} />
                <Typography
                  variant="caption"
                  sx={{
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    color: "#3244e6",
                    letterSpacing: 0.35,
                    textTransform: "uppercase",
                  }}
                >
                  AI Loan Advisor
                </Typography>
              </Stack>

              <IconButton
                size="small"
                aria-label="Dismiss chat suggestion"
                onClick={(e) => {
                  e.stopPropagation();
                  onDismissTeaser?.();
                }}
                sx={{
                  p: 0.25,
                  color: "#64748b",
                  "&:hover": {
                    color: "#0f172a",
                    bgcolor: "#f1f5f9",
                  },
                }}
              >
                <Close sx={{ fontSize: 14 }} />
              </IconButton>
            </Stack>

            <Typography
              variant="body2"
              sx={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "#0f172a",
                lineHeight: 1.32,
              }}
            >
              Hi! Looking for the best loan rate?
            </Typography>
            <Typography
              variant="caption"
              sx={{
                display: "block",
                fontSize: "0.66rem",
                color: "#475569",
                lineHeight: 1.4,
                mt: 0.3,
              }}
            >
              Compare 40+ banks, calculate EMI, or ask me anything in seconds.
            </Typography>

            <Typography
              variant="caption"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.4,
                mt: 0.55,
                fontSize: "0.67rem",
                fontWeight: 700,
                color: "#3244e6",
              }}
            >
              Chat with AI now →
            </Typography>
          </Paper>
        </Box>
      )}

      {/* Entrance spring wrapper for launcher button + concentric sonar rings */}
      <Box
        sx={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          transformOrigin: "center bottom",
          "@keyframes chatbotLauncherPopIn": {
            "0%": {
              opacity: 0,
              transform: "translateY(30px) scale(0.32) rotate(-14deg)",
            },
            "58%": {
              opacity: 1,
              transform: "translateY(-8px) scale(1.12) rotate(5deg)",
            },
            "80%": {
              opacity: 1,
              transform: "translateY(2px) scale(0.95) rotate(-2deg)",
            },
            "100%": {
              opacity: 1,
              transform: "translateY(0) scale(1) rotate(0deg)",
            },
          },
          animation: "chatbotLauncherPopIn 0.78s cubic-bezier(0.22, 1, 0.36, 1) 0.18s both",
          "@media (prefers-reduced-motion: reduce)": {
            animation: "none",
          },
        }}
      >
        {/* Dual expanding sonar pulse rings behind launcher */}
        {[0.35, 1.75].map((delaySec) => (
          <Box
            key={delaySec}
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "2px solid rgba(56, 74, 255, 0.52)",
              bgcolor: "rgba(50, 68, 230, 0.12)",
              pointerEvents: "none",
              "@keyframes chatbotSonarRing": {
                "0%": { transform: "scale(0.95)", opacity: 0.65 },
                "72%": { transform: "scale(1.62)", opacity: 0 },
                "100%": { transform: "scale(1.62)", opacity: 0 },
              },
              animation: `chatbotSonarRing 2.8s cubic-bezier(0.22, 1, 0.36, 1) ${delaySec}s infinite`,
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
                opacity: 0,
              },
            }}
          />
        ))}

        <Tooltip title={showTeaser ? "" : "F2Fintech AI Loan Advisor"}>
          <Fab
            aria-label="F2Fintech AI Loan Advisor"
            onClick={onOpen}
            sx={{
              position: "relative",
              zIndex: 2,
              width: { xs: 55, sm: 60, md: 65 },
              height: { xs: 55, sm: 60, md: 65 },
              minHeight: "unset",
              p: 0,
              overflow: "visible",
              background: "linear-gradient(135deg, #1d2ebd 0%, #3244e6 55%, #384aff 100%)",
              color: "#ffffff",
              boxShadow: "0 8px 24px rgba(50, 68, 230, 0.42)",
              "@keyframes chatbotLauncherNudge": {
                "0%, 66%, 100%": { transform: "translateY(0) scale(1) rotate(0deg)" },
                "73%": { transform: "translateY(-9px) scale(1.06) rotate(-5deg)" },
                "79%": { transform: "translateY(0) scale(0.98) rotate(0deg)" },
                "85%": { transform: "translateY(-5px) scale(1.04) rotate(5deg)" },
                "92%": { transform: "translateY(0) scale(1) rotate(0deg)" },
              },
              animation: "chatbotLauncherNudge 4.6s ease-in-out 1.2s infinite",
              "&:hover": {
                animation: "none",
                background: "linear-gradient(135deg, #1e293b 0%, #1d2ebd 100%)",
                transform: "scale(1.08) translateY(-2px)",
              },
              transition: "background 0.25s ease, transform 0.25s ease",
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          >
            <Avatar
              src="/ai-loan-advisor-logo.webp"
              alt="AI Loan Advisor"
              sx={{
                width: { xs: 42, sm: 46, md: 50 },
                height: { xs: 42, sm: 46, md: 50 },
                bgcolor: "#ffffff",
                boxShadow: "0 2px 8px rgba(15, 23, 42, 0.2)",
                "& img": { objectFit: "contain" },
              }}
            />
            {isHomePage && isChristmasActive && <ChatbotSantaHat />}
          </Fab>
        </Tooltip>

        {/* Live online emerald dot with ping ring */}
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            top: { xs: 1, sm: 2 },
            right: { xs: 1, sm: 2 },
            zIndex: 3,
            width: 13,
            height: 13,
            borderRadius: "50%",
            bgcolor: "#10b981",
            border: "2px solid #ffffff",
            boxShadow: "0 2px 6px rgba(15, 23, 42, 0.22)",
            pointerEvents: "none",
            "&::after": {
              content: '""',
              position: "absolute",
              inset: -3,
              borderRadius: "50%",
              bgcolor: "rgba(16, 185, 129, 0.55)",
              "@keyframes chatbotOnlinePing": {
                "0%": { transform: "scale(0.8)", opacity: 0.9 },
                "75%, 100%": { transform: "scale(2)", opacity: 0 },
              },
              animation: "chatbotOnlinePing 1.9s cubic-bezier(0, 0, 0.2, 1) infinite",
            },
            "@media (prefers-reduced-motion: reduce)": {
              "&::after": { animation: "none", opacity: 0 },
            },
          }}
        />
      </Box>
    </Box>
  );
}

ChatbotLauncher.propTypes = {
  onOpen: PropTypes.func.isRequired,
  onDismissTeaser: PropTypes.func,
  showTeaser: PropTypes.bool,
  isTeaserClosing: PropTypes.bool,
  isHomePage: PropTypes.bool,
};
