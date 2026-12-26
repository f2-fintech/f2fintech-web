import { Suspense, lazy, useRef, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import {
  ArrowRight,
  Building2,
  EyeOff,
  Home,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { MIDNIGHT_PALETTE } from "./midnightTheme";
import { MagneticGoldCard, ScrollGoldJourney } from "./MagneticGoldEffects";
import NightSkyHero from "./NightSkyHero";
import SkyLanternGoals from "./SkyLanternGoals";

const OpeningParticleScene = lazy(() => import("./OpeningParticleScene.jsx"));

const INTRO_SESSION_KEY = "f2_midnight_2027_intro_seen";

const JOURNEY_STEPS = [
  {
    id: "home-solutions",
    badge: "01 • Residential",
    title: "Home Financing Support",
    description:
      "Guidance across leading banks and housing finance institutions for home purchase, construction, and balance transfers.",
    to: "/application-form?loanType=home-loan",
    Icon: Home,
  },
  {
    id: "business-solutions",
    badge: "02 • Enterprise & Practice",
    title: "Business & Professional Growth",
    description:
      "Working capital, expansion, and equipment solutions tailored around your business profile and documentation.",
    to: "/application-form?loanType=business-loan",
    Icon: Building2,
  },
  {
    id: "personal-solutions",
    badge: "03 • Personal Milestones",
    title: "Personal Loan Assistance",
    description:
      "Structured personal financing pathways with transparent tracking from application submission to sanction.",
    to: "/application-form?loanType=personal-loan",
    Icon: UserCheck,
  },
];

/**
 * Isolated Preview Experience for F2 Fintech "Midnight 2027".
 * Zero modifications are made to the live homepage until approved.
 */
export default function Midnight2027Preview() {
  const isMobile = useMediaQuery("(max-width: 767.95px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const journeyRef = useRef(null);

  const [themeEnabled, setThemeEnabled] = useState(true);
  const [showOpening, setShowOpening] = useState(() => {
    try {
      return !window.sessionStorage.getItem(INTRO_SESSION_KEY);
    } catch {
      return true;
    }
  });
  const [openingKey, setOpeningKey] = useState(0);
  const [forceMidnight, setForceMidnight] = useState(false);
  const [midnightShowTrigger, setMidnightShowTrigger] = useState(0);

  const handleOpeningComplete = () => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setShowOpening(false);
  };

  const handleReplayOpening = () => {
    setThemeEnabled(true);
    setOpeningKey((k) => k + 1);
    setShowOpening(true);
  };

  const handleTriggerMidnight = () => {
    setThemeEnabled(true);
    setForceMidnight(true);
    setMidnightShowTrigger((c) => c + 1);
  };

  const handleResetCountdown = () => {
    setForceMidnight(false);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: themeEnabled ? MIDNIGHT_PALETTE.bgDeep : "#f4faff",
        color: themeEnabled ? "#ffffff" : "#0f172a",
        transition: "background-color 0.45s ease, color 0.45s ease",
        position: "relative",
        pb: 10,
      }}
    >
      {/* Floating Preview Control Bar (Preview Mode Only) */}
      <Paper
        elevation={8}
        sx={{
          position: "sticky",
          top: 8,
          zIndex: 2200,
          maxWidth: 960,
          mx: "auto",
          px: { xs: 1.5, sm: 2.5 },
          py: 1,
          borderRadius: "16px",
          background: themeEnabled
            ? "rgba(9, 18, 43, 0.88)"
            : "rgba(255, 255, 255, 0.94)",
          backdropFilter: "blur(14px)",
          border: `1.5px solid ${
            themeEnabled ? MIDNIGHT_PALETTE.glassBorder : "#cbd5e1"
          }`,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <Chip
            icon={<Sparkles size={13} />}
            label="Midnight 2027 Preview"
            size="small"
            sx={{
              fontFamily: "Poppins",
              fontWeight: 700,
              fontSize: "0.7rem",
              bgcolor: "rgba(32, 78, 216, 0.25)",
              color: themeEnabled ? MIDNIGHT_PALETTE.champagneGold : "#204ed8",
              border: `1px solid ${MIDNIGHT_PALETTE.glassBorder}`,
            }}
          />
          <Typography
            sx={{
              display: { xs: "none", md: "block" },
              fontFamily: "Poppins",
              fontSize: "0.72rem",
              color: themeEnabled ? MIDNIGHT_PALETTE.textMuted : "#475569",
            }}
          >
            Schedule: 26 Dec 2026 – 7 Jan 2027 (IST)
          </Typography>
        </Stack>

        <Stack direction="row" spacing={0.8} flexWrap="wrap" alignItems="center">
          <Button
            size="small"
            startIcon={<RotateCcw size={13} />}
            onClick={handleReplayOpening}
            sx={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "0.72rem",
              textTransform: "none",
              color: themeEnabled ? "#e2e8f0" : "#1e293b",
              borderColor: MIDNIGHT_PALETTE.glassBorder,
            }}
            variant="outlined"
          >
            Replay 2027 Intro
          </Button>

          <Button
            size="small"
            startIcon={<Sparkles size={13} />}
            onClick={forceMidnight ? handleResetCountdown : handleTriggerMidnight}
            sx={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "0.72rem",
              textTransform: "none",
              bgcolor: "#204ed8",
              color: "#ffffff",
              "&:hover": { bgcolor: "#1d4ed8" },
            }}
            variant="contained"
          >
            {forceMidnight ? "Resume Countdown" : "Test 12:00 AM Show"}
          </Button>

          <Button
            size="small"
            startIcon={<EyeOff size={13} />}
            onClick={() => setThemeEnabled((prev) => !prev)}
            sx={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "0.72rem",
              textTransform: "none",
              color: themeEnabled ? MIDNIGHT_PALETTE.champagneGold : "#204ed8",
            }}
          >
            {themeEnabled ? "Theme: On" : "Theme: Off"}
          </Button>

          <Button
            component={Link}
            to="/"
            size="small"
            sx={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "0.72rem",
              textTransform: "none",
              color: themeEnabled ? "#93c5fd" : "#204ed8",
            }}
          >
            Live Page →
          </Button>
        </Stack>
      </Paper>

      {themeEnabled ? (
        <>
          {/* 1. Opening Scene (2-3s, once per session, skippable) */}
          {showOpening && (
            <Suspense fallback={null}>
              <OpeningParticleScene
                key={openingKey}
                onComplete={handleOpeningComplete}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          )}

          {/* 2. Night Sky Hero with layered city skyline, stars, 3D parallax & flip clock */}
          <NightSkyHero
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            forceMidnightPreview={forceMidnight}
            onMidnightReached={() => setMidnightShowTrigger((c) => c + 1)}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              justifyContent="center"
              alignItems="center"
            >
              <MagneticGoldCard
                disabled={isMobile || reducedMotion}
                borderRadius="999px"
                strength={5}
              >
                <Button
                  component={Link}
                  to="/application-form"
                  variant="contained"
                  endIcon={<ArrowRight size={17} />}
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    textTransform: "none",
                    px: 3.5,
                    py: 1.25,
                    borderRadius: "999px",
                    background: "linear-gradient(90deg, #204ed8 0%, #3b82f6 100%)",
                    color: "#ffffff",
                  }}
                >
                  Apply Now
                </Button>
              </MagneticGoldCard>

              <MagneticGoldCard
                disabled={isMobile || reducedMotion}
                borderRadius="999px"
                strength={5}
              >
                <Button
                  component={Link}
                  to="/eligibility-checker"
                  variant="outlined"
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    textTransform: "none",
                    px: 3.2,
                    py: 1.25,
                    borderRadius: "999px",
                    bgcolor: "rgba(9, 18, 43, 0.72)",
                    borderColor: "transparent",
                    color: MIDNIGHT_PALETTE.champagneGold,
                    "&:hover": {
                      borderColor: "transparent",
                      bgcolor: "rgba(15, 28, 63, 0.9)",
                    },
                  }}
                >
                  Check Eligibility
                </Button>
              </MagneticGoldCard>
            </Stack>

            {/* 3 & 6. Signature Feature "Launch Your Dream" Sky Lanterns + Midnight Fireworks */}
            <SkyLanternGoals
              isMobile={isMobile}
              reducedMotion={reducedMotion}
              midnightShowTrigger={midnightShowTrigger}
            />
          </NightSkyHero>

          {/* 4 & 5. Scroll Journey Golden Trail + Magnetic 3D Gold-Bordered Section Cards */}
          <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
            <Box ref={journeyRef} sx={{ position: "relative", py: 2 }}>
              <ScrollGoldJourney
                containerRef={journeyRef}
                reducedMotion={reducedMotion}
              />

              <Stack spacing={5} sx={{ position: "relative", zIndex: 2 }}>
                {JOURNEY_STEPS.map((item, idx) => {
                  const ItemIcon = item.Icon;
                  const alignLeft = idx % 2 === 0;
                  return (
                    <Box
                      key={item.id}
                      data-scroll-step="true"
                      sx={{
                        display: "flex",
                        justifyContent: {
                          xs: "flex-end",
                          md: alignLeft ? "flex-start" : "flex-end",
                        },
                        pl: { xs: 4.5, md: 0 },
                      }}
                    >
                      <MagneticGoldCard
                        disabled={isMobile || reducedMotion}
                        sx={{
                          width: { xs: "100%", md: "46%" },
                        }}
                      >
                        <Paper
                          elevation={0}
                          sx={{
                            p: { xs: 2.5, sm: 3.5 },
                            borderRadius: "18.5px",
                            background: MIDNIGHT_PALETTE.glassBg,
                            backdropFilter: "blur(16px)",
                            color: "#ffffff",
                          }}
                        >
                          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
                            <Box
                              sx={{
                                width: 42,
                                height: 42,
                                borderRadius: "12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                bgcolor: "rgba(32, 78, 216, 0.28)",
                                border: `1px solid ${MIDNIGHT_PALETTE.glassBorder}`,
                              }}
                            >
                              <ItemIcon size={20} color={MIDNIGHT_PALETTE.champagneGold} />
                            </Box>
                            <Typography
                              sx={{
                                fontFamily: "Poppins",
                                fontWeight: 700,
                                fontSize: "0.74rem",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                color: MIDNIGHT_PALETTE.champagneGold,
                              }}
                            >
                              {item.badge}
                            </Typography>
                          </Stack>

                          <Typography
                            component="h3"
                            sx={{
                              fontFamily: "Poppins",
                              fontWeight: 700,
                              fontSize: "1.25rem",
                              color: "#ffffff",
                              mb: 1,
                            }}
                          >
                            {item.title}
                          </Typography>

                          <Typography
                            sx={{
                              fontFamily: "Poppins",
                              fontSize: "0.9rem",
                              color: MIDNIGHT_PALETTE.textMuted,
                              lineHeight: 1.65,
                              mb: 2.2,
                            }}
                          >
                            {item.description}
                          </Typography>

                          <Button
                            component={Link}
                            to={item.to}
                            size="small"
                            endIcon={<ArrowRight size={15} />}
                            sx={{
                              fontFamily: "Poppins",
                              fontWeight: 600,
                              textTransform: "none",
                              color: MIDNIGHT_PALETTE.champagneGold,
                              px: 0,
                              "&:hover": { bgcolor: "transparent", color: "#ffffff" },
                            }}
                          >
                            Apply Now
                          </Button>
                        </Paper>
                      </MagneticGoldCard>
                    </Box>
                  );
                })}
              </Stack>
            </Box>
          </Container>

          {/* Trust Note */}
          <Container maxWidth="md" sx={{ textAlign: "center", pt: 2 }}>
            <Stack direction="row" spacing={1} justifyContent="center" alignItems="center">
              <ShieldCheck size={17} color={MIDNIGHT_PALETTE.champagneGold} />
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "0.82rem",
                  color: MIDNIGHT_PALETTE.textMuted,
                }}
              >
                Live page menus, forms, chatbot, and call button remain completely active and usable.
              </Typography>
            </Stack>
          </Container>
        </>
      ) : (
        <Container maxWidth="sm" sx={{ py: 14, textAlign: "center" }}>
          <Typography
            variant="h5"
            sx={{ fontFamily: "Poppins", fontWeight: 700, color: "#0f172a", mb: 1.5 }}
          >
            Midnight 2027 Theme Turned Off
          </Typography>
          <Typography sx={{ fontFamily: "Poppins", color: "#475569", mb: 3 }}>
            This demonstrates how toggling off or passing 7 January 2027 cleanly restores F2 Fintech&apos;s normal theme.
          </Typography>
          <Button
            variant="contained"
            onClick={() => setThemeEnabled(true)}
            sx={{ fontFamily: "Poppins", textTransform: "none", bgcolor: "#204ed8" }}
          >
            Re-enable Midnight 2027 Preview
          </Button>
        </Container>
      )}
    </Box>
  );
}
