import PropTypes from "prop-types";
import { Box, Chip, Paper, Stack, Typography } from "@mui/material";
import {
  AutoAwesome,
  Balance,
  Calculate,
  Description,
  SupportAgent,
  TrackChanges,
} from "@mui/icons-material";
import { MAIN_CATEGORIES, SHORT_GREETING_TEXT, SHORT_GREETING_TITLE } from "./chatbotQuickFlows";

const QUICK_ACTIONS = [
  {
    title: "Recommend Best Loan",
    desc: "Personal, Doctor, Business & Home match",
    topicId: "rec_start",
    icon: <AutoAwesome fontSize="small" />,
    color: "#3244e6",
  },
  {
    title: "Compare Loan Rates",
    desc: "Side-by-side bank & NBFC comparison",
    topicId: "compare_rates",
    icon: <Balance fontSize="small" />,
    color: "#0284c7",
  },
  {
    title: "EMI & Prepayment Advisor",
    desc: "Calculate EMI & interest savings",
    topicId: "emi_advisor",
    icon: <Calculate fontSize="small" />,
    color: "#059669",
  },
  {
    title: "Apply for a Loan",
    desc: "Complete guided 7-step application here",
    prompt: "I want to apply for a loan now",
    icon: <Description fontSize="small" />,
    color: "#7c3aed",
  },
  {
    title: "Check Application Status",
    desc: "Track application or missing docs",
    prompt: "Check my loan application status",
    icon: <TrackChanges fontSize="small" />,
    color: "#d97706",
  },
  {
    title: "Customer Support",
    desc: "Policy help, corrections & escalation",
    topicId: "support_start",
    icon: <SupportAgent fontSize="small" />,
    color: "#dc2626",
  },
];

export default function ChatWelcome({ onSelectCategory, onSelectPrompt }) {
  return (
    <Box sx={{ py: 0.5 }}>
      {/* Short greeting before Explore Verified Categories */}
      <Paper
        elevation={0}
        sx={{
          px: 2,
          py: 1.5,
          mb: 1.8,
          borderRadius: "14px",
          bgcolor: "#ffffff",
          border: "1px solid #e2e8f0",
          boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
        }}
      >
        <Typography
          variant="subtitle2"
          color="#0f172a"
          sx={{ fontSize: "0.92rem", fontWeight: 700, mb: 0.6 }}
        >
          {SHORT_GREETING_TITLE}
        </Typography>
        <Typography
          variant="body2"
          color="#334155"
          sx={{ fontSize: "0.85rem", lineHeight: 1.5 }}
        >
          {SHORT_GREETING_TEXT}
        </Typography>
      </Paper>

      {/* Primary Interactive Categories shown first */}
      <Box sx={{ mb: 2.2 }}>
        <Typography
          variant="caption"
          fontWeight={700}
          color="#64748b"
          sx={{ display: "block", mb: 0.85 }}
        >
          Explore Verified Categories:
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
          {MAIN_CATEGORIES.map((cat) => (
            <Chip
              key={cat.id}
              size="small"
              clickable
              label={cat.label}
              onClick={() => onSelectCategory?.(cat.id)}
              sx={{
                fontWeight: 600,
                bgcolor: "#f1f5f9",
                color: "#1e293b",
                border: "1px solid #e2e8f0",
                "&:hover": {
                  bgcolor: "#e0e7ff",
                  color: "#3244e6",
                  borderColor: "#c7d2fe",
                },
              }}
            />
          ))}
        </Box>
      </Box>

      <Typography
        variant="caption"
        fontWeight={700}
        color="#64748b"
        sx={{ textTransform: "uppercase", letterSpacing: 0.6 }}
      >
        How can I assist you today?
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 1.2,
          mt: 0.5,
          mb: 1,
        }}
      >
        {QUICK_ACTIONS.map((item) => (
          <Paper
            key={item.title}
            elevation={0}
            onClick={() =>
              item.topicId ? onSelectCategory?.(item.topicId) : onSelectPrompt?.(item.prompt)
            }
            sx={{
              p: 1.4,
              borderRadius: 2.5,
              border: "1px solid #e2e8f0",
              bgcolor: "#ffffff",
              cursor: "pointer",
              transition: "all 0.2s ease",
              "&:hover": {
                borderColor: item.color,
                boxShadow: "0 4px 14px rgba(50, 68, 230, 0.1)",
                transform: "translateY(-1px)",
              },
            }}
          >
            <Stack direction="row" spacing={1.2} alignItems="flex-start">
              <Box
                sx={{
                  p: 0.8,
                  borderRadius: 2,
                  bgcolor: `${item.color}15`,
                  color: item.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body2" fontWeight={700} color="#0f172a" noWrap>
                  {item.title}
                </Typography>
                <Typography variant="caption" color="#64748b" sx={{ display: "block", lineHeight: 1.3 }}>
                  {item.desc}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}

ChatWelcome.propTypes = {
  onSelectCategory: PropTypes.func,
  onSelectPrompt: PropTypes.func,
};
