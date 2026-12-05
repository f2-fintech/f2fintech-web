import { useEffect } from "react";
import { Box, Chip } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { LOAN_TYPE_META } from "../../data/banksData";

const TAB_ACTIVE_COLOR = "#3244e6";

const LOAN_SWITCH_TABS = [
  { key: "personal-loan", label: "Personal Loan" },
  { key: "business-loan", label: "Business Loan" },
  { key: "doctor-loan", label: "Doctor Loan" },
  { key: "home-loans", label: "Home Loan" },
  { key: "loan-against-property", label: "Loan Against Property" },
  { key: "education-loan", label: "Education Loan" },
];

/**
 * Shared 5-loan pill switcher rendered in the Comparison Hub and above each calculator.
 */
export default function LoanSwitcherTabs({
  loanType,
  onLoanTypeChange,
  scrollTargetId,
  mb = 3.5,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (scrollTargetId && location.state?.scrollToId === scrollTargetId) {
      const el = document.getElementById(scrollTargetId);
      if (el) {
        el.scrollIntoView({ behavior: "instant", block: "start" });
      }
    }
  }, [location, scrollTargetId]);

  const handleTabClick = (nextType) => {
    if (nextType === loanType) return;
    if (onLoanTypeChange) {
      onLoanTypeChange(nextType, scrollTargetId);
      return;
    }
    const targetRoute = LOAN_TYPE_META[nextType]?.route || "/home-loan";
    navigate(targetRoute, {
      state: scrollTargetId ? { scrollToId: scrollTargetId } : { preserveScroll: true },
    });
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: { xs: "flex-start", md: "center" },
        gap: 1.2,
        flexWrap: { xs: "nowrap", md: "wrap" },
        overflowX: { xs: "auto", md: "visible" },
        whiteSpace: { xs: "nowrap", md: "normal" },
        mb,
        py: 0.5,
        width: "100%",
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": { display: "none" },
        msOverflowStyle: "none",
      }}
    >
      {LOAN_SWITCH_TABS.map((tab) => {
        const isSelected = loanType === tab.key;
        return (
          <Chip
            key={tab.key}
            label={tab.label}
            onClick={() => handleTabClick(tab.key)}
            sx={{
              fontFamily: "Poppins",
              fontWeight: 700,
              fontSize: "0.85rem",
              py: 2.3,
              px: 2,
              cursor: "pointer",
              borderRadius: "50px",
              background: isSelected ? TAB_ACTIVE_COLOR : "#f1f5f9",
              color: isSelected ? "#fff" : "#475569",
              border: isSelected ? `1.5px solid ${TAB_ACTIVE_COLOR}` : "1.5px solid #e2e8f0",
              boxShadow: isSelected ? `0 4px 14px ${TAB_ACTIVE_COLOR}35` : "none",
              transition: "all 0.25s",
              "&:hover": {
                background: isSelected ? TAB_ACTIVE_COLOR : "#e2e8f0",
                transform: "translateY(-1px)",
              },
            }}
          />
        );
      })}
    </Box>
  );
}

