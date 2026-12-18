import { Box, Stack, Typography } from "@mui/material";
import { SHORT_GREETING_TEXT, SHORT_GREETING_TITLE } from "./chatbotQuickFlows";

const TITLE_WORDS = SHORT_GREETING_TITLE.trim().split(/\s+/);
const TAGLINE_WORDS = SHORT_GREETING_TEXT.trim().split(/\s+/);

/**
 * Clean, box-free animated introduction rendered when the chatbot home opens.
 * Reveals `Welcome to F2Fintech` word-by-word first, then `One step to your financial freedom`.
 */
export default function ChatWelcome() {
  const titleStepMs = 150;
  const titleStartMs = 140;
  const dividerDelayMs = titleStartMs + TITLE_WORDS.length * titleStepMs + 60;
  const taglineStartMs = dividerDelayMs + 140;
  const taglineStepMs = 115;

  return (
    <Box
      sx={{
        minHeight: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: 3,
        px: 2,
        textAlign: "center",
        "@keyframes f2WordReveal": {
          "0%": {
            opacity: 0,
            transform: "translateY(10px) scale(0.96)",
            filter: "blur(4px)",
          },
          "100%": {
            opacity: 1,
            transform: "translateY(0) scale(1)",
            filter: "blur(0px)",
          },
        },
        "@keyframes f2LogoDropIn": {
          "0%": {
            opacity: 0,
            transform: "translateY(-10px) scale(0.88)",
          },
          "100%": {
            opacity: 1,
            transform: "translateY(0) scale(1)",
          },
        },
        "@keyframes f2LogoFloat": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-4px)" },
        },
        "@keyframes f2LineExpand": {
          "0%": {
            opacity: 0,
            transform: "scaleX(0.15)",
          },
          "100%": {
            opacity: 1,
            transform: "scaleX(1)",
          },
        },
      }}
    >
      <Stack spacing={1.4} alignItems="center" sx={{ maxWidth: 340 }}>
        {/* Clean floating F2Fintech logo (no box around intro) */}
        <Box
          sx={{
            animation:
              "f2LogoDropIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both, f2LogoFloat 3.6s ease-in-out 0.55s infinite",
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
            },
          }}
        >
          <Box
            component="img"
            src="/f2Fintechlogo-old.webp"
            alt="F2Fintech Logo"
            sx={{
              width: { xs: 116, sm: 128 },
              height: { xs: 116, sm: 128 },
              mt: -2.2,
              mb: -1.8,
              objectFit: "contain",
              display: "block",
              filter: "drop-shadow(0 8px 18px rgba(29, 46, 189, 0.18))",
            }}
          />
        </Box>

        {/* Line 1: Welcome to F2Fintech (word by word) */}
        <Typography
          variant="h6"
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            columnGap: "0.3em",
            fontWeight: 800,
            fontSize: { xs: "1.12rem", sm: "1.22rem" },
            lineHeight: 1.25,
            letterSpacing: "-0.02em",
            color: "#0f172a",
          }}
        >
          {TITLE_WORDS.map((word, idx) => {
            const isBrand = /f2fintech/i.test(word);
            return (
              <Box
                key={`${word}-${idx}`}
                component="span"
                sx={{
                  display: "inline-block",
                  ...(isBrand && {
                    background: "linear-gradient(135deg, #1d2ebd 0%, #3244e6 55%, #0ea5e9 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }),
                  animation: `f2WordReveal 0.42s cubic-bezier(0.22, 1, 0.36, 1) ${
                    titleStartMs + idx * titleStepMs
                  }ms both`,
                  "@media (prefers-reduced-motion: reduce)": {
                    animation: "none",
                    opacity: 1,
                    filter: "none",
                  },
                }}
              >
                {word}
              </Box>
            );
          })}
        </Typography>

        {/* Accent Divider */}
        <Box
          sx={{
            width: 48,
            height: 3,
            borderRadius: 999,
            transformOrigin: "center",
            background: "linear-gradient(90deg, #1d2ebd 0%, #0ea5e9 100%)",
            animation: `f2LineExpand 0.38s cubic-bezier(0.22, 1, 0.36, 1) ${dividerDelayMs}ms both`,
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
              opacity: 1,
            },
          }}
        />

        {/* Line 2: One step to your financial freedom (word by word after title) */}
        <Typography
          variant="body1"
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            columnGap: "0.28em",
            rowGap: "0.15em",
            fontSize: { xs: "0.78rem", sm: "0.82rem" },
            fontWeight: 600,
            color: "#475569",
            lineHeight: 1.5,
          }}
        >
          {TAGLINE_WORDS.map((word, idx) => (
            <Box
              key={`${word}-${idx}`}
              component="span"
              sx={{
                display: "inline-block",
                animation: `f2WordReveal 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${
                  taglineStartMs + idx * taglineStepMs
                }ms both`,
                "@media (prefers-reduced-motion: reduce)": {
                  animation: "none",
                  opacity: 1,
                  filter: "none",
                },
              }}
            >
              {word}
            </Box>
          ))}
        </Typography>
      </Stack>
    </Box>
  );
}
