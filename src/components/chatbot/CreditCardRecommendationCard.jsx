import PropTypes from "prop-types";
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import {
  ArrowForward,
  CheckCircle,
  CreditCard,
  OpenInNew,
  VerifiedUser,
} from "@mui/icons-material";

const FALLBACK_CARD_IMAGE =
  "https://d2sriifpjiqv0p.cloudfront.net/admin/BankKaro_20260622_122010_AGB_SBI_Cashback.png1732257446742";

/**
 * Render matched live credit cards from BankKaro / CardGenius inside chat,
 * along with transparent beginner tips and direct detail links.
 */
export default function CreditCardRecommendationCard({
  data,
  isCompact = false,
  onNavigate,
}) {
  const cards = Array.isArray(data?.cards) ? data.cards : [];
  if (cards.length === 0) return null;

  const summaryPills = Array.isArray(data?.summaryPills) ? data.summaryPills : [];

  return (
    <Paper
      elevation={0}
      sx={{
        p: isCompact ? 1.4 : 1.8,
        mt: 1,
        borderRadius: 3,
        border: "1px solid #c7d2fe",
        bgcolor: "#ffffff",
      }}
    >
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
        <CreditCard sx={{ color: "#3244e6" }} fontSize="small" />
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle2" fontWeight={700} color="#0f172a">
            Recommended Credit Cards ({cards.length})
          </Typography>
          {data.subtitle && (
            <Typography variant="caption" color="#64748b" display="block">
              {data.subtitle}
            </Typography>
          )}
        </Box>
      </Stack>

      {summaryPills.length > 0 && (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6, mb: 1.2 }}>
          {summaryPills.map((pill) => (
            <Chip
              key={pill}
              size="small"
              label={pill}
              sx={{
                fontWeight: 600,
                fontSize: "0.61rem",
                height: 22,
                bgcolor: "#eff6ff",
                color: "#1e3a8a",
                border: "1px solid #bfdbfe",
              }}
            />
          ))}
        </Box>
      )}

      {data.note && (
        <Alert
          severity="info"
          sx={{
            mb: 1.25,
            py: 0.4,
            borderRadius: 2,
            fontSize: "0.64rem",
            "& .MuiAlert-message": { py: 0.3 },
          }}
        >
          {data.note}
        </Alert>
      )}

      <Stack spacing={1.15}>
        {cards.map((card, idx) => {
          const isBest = idx === 0;
          const cardRoute = card.slug ? `/cards/${card.slug}` : "/cards";
          return (
            <Paper
              key={card.id || card.slug || card.name}
              elevation={0}
              sx={{
                p: isCompact ? 1.25 : 1.5,
                borderRadius: 2.5,
                border: isBest ? "1.5px solid #10b981" : "1px solid #e2e8f0",
                bgcolor: isBest ? "#f0fdf4" : "#ffffff",
              }}
            >
              <Stack
                direction="row"
                spacing={1.2}
                alignItems="flex-start"
                justifyContent="space-between"
              >
                <Box
                  component="img"
                  src={card.image || FALLBACK_CARD_IMAGE}
                  alt={card.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_CARD_IMAGE;
                  }}
                  sx={{
                    width: isCompact ? 62 : 76,
                    height: isCompact ? 40 : 48,
                    borderRadius: 1.2,
                    objectFit: "contain",
                    bgcolor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    p: 0.3,
                    flexShrink: 0,
                  }}
                />

                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Stack
                    direction="row"
                    alignItems="center"
                    flexWrap="wrap"
                    gap={0.6}
                    sx={{ mb: 0.3 }}
                  >
                    <Chip
                      size="small"
                      label={isBest ? "#1 Best Fit" : `#${idx + 1} Match`}
                      color={isBest ? "success" : "primary"}
                      sx={{ fontWeight: 700, height: 20, fontSize: "0.58rem" }}
                    />
                    {card.bankName && (
                      <Typography variant="caption" fontWeight={700} color="#475569">
                        {card.bankName}
                      </Typography>
                    )}
                    {card.network && (
                      <Typography variant="caption" color="#64748b" sx={{ fontSize: "0.59rem" }}>
                        • {card.network}
                      </Typography>
                    )}
                  </Stack>

                  <Typography
                    variant="body2"
                    fontWeight={700}
                    color="#0f172a"
                    sx={{ fontSize: isCompact ? "0.71rem" : "0.77rem", lineHeight: 1.3 }}
                  >
                    {card.name}
                  </Typography>
                </Box>
              </Stack>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
                  gap: 0.8,
                  mt: 1,
                }}
              >
                <Box>
                  <Typography variant="caption" color="#64748b" display="block" sx={{ fontSize: "0.59rem" }}>
                    Joining Fee
                  </Typography>
                  <Typography
                    variant="caption"
                    fontWeight={700}
                    color={card.isFree ? "#047857" : "#0f172a"}
                  >
                    {card.joiningFeeLabel}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="caption" color="#64748b" display="block" sx={{ fontSize: "0.59rem" }}>
                    Annual Fee
                  </Typography>
                  <Typography
                    variant="caption"
                    fontWeight={700}
                    color={card.isFree ? "#047857" : "#0f172a"}
                  >
                    {card.annualFeeLabel}
                  </Typography>
                </Box>

                {card.estimatedSaving && (
                  <Box>
                    <Typography variant="caption" color="#64748b" display="block" sx={{ fontSize: "0.59rem" }}>
                      Est. Annual Savings
                    </Typography>
                    <Typography variant="caption" fontWeight={700} color="#1d2ebd">
                      {card.estimatedSaving}
                    </Typography>
                  </Box>
                )}
              </Box>

              {Array.isArray(card.reasons) && card.reasons.length > 0 && (
                <>
                  <Divider sx={{ my: 0.9 }} />
                  <Stack spacing={0.35}>
                    {card.reasons.slice(0, 3).map((reason, rIdx) => (
                      <Stack key={rIdx} direction="row" spacing={0.6} alignItems="flex-start">
                        <CheckCircle sx={{ color: "#10b981", fontSize: 13, mt: 0.25, flexShrink: 0 }} />
                        <Typography variant="caption" color="#334155" sx={{ lineHeight: 1.35, fontSize: "0.64rem" }}>
                          {reason}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </>
              )}

              <Box sx={{ mt: 1, display: "flex", justifyContent: "flex-end" }}>
                <Button
                  size="small"
                  variant="contained"
                  disableElevation
                  endIcon={<ArrowForward sx={{ fontSize: "0.71rem !important" }} />}
                  onClick={() => onNavigate?.(cardRoute)}
                  sx={{
                    bgcolor: "#3244e6",
                    color: "#ffffff",
                    textTransform: "none",
                    borderRadius: 2,
                    fontWeight: 700,
                    fontSize: "0.64rem",
                    px: 1.4,
                    py: 0.45,
                    "&:hover": { bgcolor: "#1d2ebd" },
                  }}
                >
                  View Details & Apply
                </Button>
              </Box>
            </Paper>
          );
        })}
      </Stack>

      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        gap={1}
        sx={{ mt: 1.25 }}
      >
        <Stack direction="row" spacing={0.5} alignItems="center">
          <VerifiedUser sx={{ color: "#64748b", fontSize: 14 }} />
          <Typography variant="caption" color="#64748b" sx={{ fontSize: "0.61rem" }}>
            Final card approval depends on issuer KYC & policy checks.
          </Typography>
        </Stack>

        <Button
          size="small"
          variant="outlined"
          endIcon={<OpenInNew sx={{ fontSize: "0.7rem !important" }} />}
          onClick={() => onNavigate?.("/cards")}
          sx={{
            textTransform: "none",
            borderRadius: 2,
            borderColor: "#bfdbfe",
            color: "#1e3a8a",
            fontWeight: 700,
            fontSize: "0.63rem",
            py: 0.35,
            "&:hover": {
              bgcolor: "#1d2ebd",
              borderColor: "#1d2ebd",
              color: "#ffffff",
            },
          }}
        >
          Browse All 130+ Cards
        </Button>
      </Stack>
    </Paper>
  );
}

CreditCardRecommendationCard.propTypes = {
  data: PropTypes.shape({
    subtitle: PropTypes.string,
    note: PropTypes.string,
    summaryPills: PropTypes.arrayOf(PropTypes.string),
    cards: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        slug: PropTypes.string,
        name: PropTypes.string.isRequired,
        bankName: PropTypes.string,
        network: PropTypes.string,
        image: PropTypes.string,
        isFree: PropTypes.bool,
        joiningFeeLabel: PropTypes.string,
        annualFeeLabel: PropTypes.string,
        estimatedSaving: PropTypes.string,
        reasons: PropTypes.arrayOf(PropTypes.string),
      })
    ),
  }),
  isCompact: PropTypes.bool,
  onNavigate: PropTypes.func,
};

