import { useState } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Button,
  Chip,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { ArrowBack, ArrowForward, AutoAwesome } from "@mui/icons-material";

const EMPLOYMENT_CHOICES = [
  { value: "salaried", label: "Salaried" },
  { value: "business", label: "Business" },
  { value: "professional", label: "Professional" },
  { value: "self_employed", label: "Self Employed" },
];

const CIBIL_CHOICES = [
  { value: "750", label: "750+" },
  { value: "715", label: "700–749" },
  { value: "675", label: "650–699" },
  { value: "", label: "Not Known" },
];

const SUPPORT_EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export default function GuidedMenuCard({
  data,
  isCompact = false,
  onSelectTopic,
  onSelectPrompt,
  onNavigate,
  onSubmitFinancialHistory,
  onSubmitSupportQuery,
}) {
  const [customAmount, setCustomAmount] = useState("");
  const [amountError, setAmountError] = useState("");

  const [employmentType, setEmploymentType] = useState("");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [existingEmi, setExistingEmi] = useState("");
  const [cibilScore, setCibilScore] = useState("");
  const [historySubmitted, setHistorySubmitted] = useState(false);

  const [supportName, setSupportName] = useState("");
  const [supportPhone, setSupportPhone] = useState("");
  const [supportEmail, setSupportEmail] = useState("");
  const [supportQuery, setSupportQuery] = useState("");
  const [supportError, setSupportError] = useState("");
  const [supportSubmitting, setSupportSubmitting] = useState(false);
  const [supportSubmitted, setSupportSubmitted] = useState(false);

  const options = Array.isArray(data?.options) ? data.options : [];
  const actions = Array.isArray(data?.actions) ? data.actions : [];
  const backLinks = Array.isArray(data?.backLinks) ? data.backLinks : [];
  const allowCustomAmount = Boolean(data?.allowCustomAmount);
  const customAmountPrefix = data?.customAmountTopicPrefix || "emi_amt:";
  const allowFinancialHistory = Boolean(data?.allowFinancialHistory);
  const financialContext = data?.financialContext || null;
  const allowSupportForm = Boolean(data?.allowSupportForm);
  const supportContext = data?.supportContext || null;

  if (
    options.length === 0 &&
    actions.length === 0 &&
    backLinks.length === 0 &&
    !allowCustomAmount &&
    !allowFinancialHistory &&
    !allowSupportForm
  ) {
    return null;
  }

  const handleSupportSubmit = async (e) => {
    e?.preventDefault?.();
    if (!onSubmitSupportQuery || !supportContext || supportSubmitting || supportSubmitted) return;

    const name = supportName.trim();
    const rawDigits = supportPhone.replace(/\D/g, "");
    const phone = rawDigits.length === 12 && rawDigits.startsWith("91") ? rawDigits.slice(2) : rawDigits;
    const email = supportEmail.trim().toLowerCase();
    const query = supportQuery.trim();

    if (name.length < 2) {
      setSupportError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (phone.length < 10 || phone.length > 15) {
      setSupportError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!SUPPORT_EMAIL_REGEX.test(email)) {
      setSupportError("Please enter a valid email address.");
      return;
    }
    if (query.length < 5) {
      setSupportError("Please describe your query (at least 5 characters).");
      return;
    }

    setSupportError("");
    setSupportSubmitting(true);
    try {
      const result = await onSubmitSupportQuery({
        ...supportContext,
        name,
        phone,
        email,
        query,
      });
      if (result?.success === false) {
        setSupportError(result.error || "Unable to submit your query. Please try again.");
      } else {
        setSupportSubmitted(true);
      }
    } catch (err) {
      setSupportError(err?.message || "Unable to submit your query. Please try again.");
    } finally {
      setSupportSubmitting(false);
    }
  };

  const handleCustomAmountSubmit = () => {
    const cleanNum = Number(String(customAmount).replace(/[^0-9]/g, ""));
    if (!Number.isFinite(cleanNum) || cleanNum < 50000) {
      setAmountError("Please enter at least ₹50,000");
      return;
    }
    if (cleanNum > 300000000) {
      setAmountError("Maximum amount is ₹30 Crore");
      return;
    }
    setAmountError("");
    setCustomAmount("");
    onSelectTopic?.(`${customAmountPrefix}${Math.round(cleanNum)}`);
  };

  const handleHistoryAction = (skipped = false) => {
    if (!onSubmitFinancialHistory || !financialContext || historySubmitted) return;
    setHistorySubmitted(true);
    if (skipped) {
      onSubmitFinancialHistory({ ...financialContext, skipped: true });
      return;
    }
    onSubmitFinancialHistory({
      ...financialContext,
      employmentType: employmentType || null,
      monthlyIncome: monthlyIncome ? Number(monthlyIncome) : null,
      existingEmi: existingEmi !== "" ? Number(existingEmi) : null,
      cibilScore: cibilScore ? Number(cibilScore) : null,
      skipped: !employmentType && !monthlyIncome && existingEmi === "" && !cibilScore,
    });
  };

  return (
    <Box sx={{ mt: 1 }}>
      {options.length > 0 && (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 0.75,
            mb: allowCustomAmount || allowFinancialHistory || actions.length > 0 || backLinks.length > 0 ? 1 : 0,
          }}
        >
          {options.map((opt) => (
            <Chip
              key={opt.id}
              size="small"
              clickable
              label={opt.label}
              onClick={() => {
                if (opt.prompt) {
                  onSelectPrompt?.(opt.prompt);
                } else {
                  onSelectTopic?.(opt.id);
                }
              }}
              sx={{
                fontWeight: 600,
                fontSize: isCompact ? "0.66rem" : "0.7rem",
                bgcolor: "#eff6ff",
                color: "#1e3a8a",
                border: "1px solid #bfdbfe",
                "&:hover": {
                  bgcolor: "#3244e6",
                  color: "#ffffff",
                  borderColor: "#3244e6",
                },
              }}
            />
          ))}
        </Box>
      )}

      {allowCustomAmount && (
        <Box sx={{ mb: actions.length > 0 || backLinks.length > 0 ? 1 : 0 }}>
          <Stack direction="row" spacing={0.8} alignItems="center">
            <TextField
              size="small"
              placeholder="Or enter custom amount (e.g. 750000)"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value.replace(/[^0-9]/g, ""));
                if (amountError) setAmountError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleCustomAmountSubmit();
                }
              }}
              inputProps={{ inputMode: "numeric" }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ mr: 0.4 }}>
                    <Typography variant="caption" fontWeight={700} color="#475569">
                      ₹
                    </Typography>
                  </InputAdornment>
                ),
              }}
              sx={{
                flex: 1,
                maxWidth: 260,
                bgcolor: "#ffffff",
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  fontSize: "0.68rem",
                },
                "& .MuiOutlinedInput-input": { py: 0.75 },
              }}
            />
            <Button
              size="small"
              variant="contained"
              disableElevation
              onClick={handleCustomAmountSubmit}
              disabled={!customAmount.trim()}
              sx={{
                bgcolor: "#3244e6",
                color: "#ffffff",
                textTransform: "none",
                fontWeight: 700,
                fontSize: "0.66rem",
                borderRadius: 2,
                px: 1.6,
                py: 0.65,
                "&:hover": { bgcolor: "#1d2ebd" },
                "&.Mui-disabled": { bgcolor: "#e2e8f0", color: "#94a3b8" },
              }}
            >
              Next
            </Button>
          </Stack>
          {amountError && (
            <Typography variant="caption" color="#dc2626" sx={{ display: "block", mt: 0.35, fontSize: "0.61rem" }}>
              {amountError}
            </Typography>
          )}
        </Box>
      )}

      {allowFinancialHistory && financialContext && (
        <Paper
          elevation={0}
          sx={{
            p: isCompact ? 1.3 : 1.6,
            mb: actions.length > 0 || backLinks.length > 0 ? 1 : 0,
            borderRadius: 2.5,
            border: "1px solid #dbeafe",
            bgcolor: "#ffffff",
          }}
        >
          <Stack spacing={1.1}>
            <Box>
              <Typography variant="caption" fontWeight={700} color="#475569" sx={{ display: "block", mb: 0.5 }}>
                Employment Type (Optional)
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6 }}>
                {EMPLOYMENT_CHOICES.map((emp) => {
                  const selected = employmentType === emp.value;
                  return (
                    <Chip
                      key={emp.value}
                      size="small"
                      clickable
                      disabled={historySubmitted}
                      label={emp.label}
                      onClick={() => setEmploymentType(selected ? "" : emp.value)}
                      sx={{
                        fontWeight: 600,
                        fontSize: "0.64rem",
                        bgcolor: selected ? "#3244e6" : "#f1f5f9",
                        color: selected ? "#ffffff" : "#1e293b",
                        border: selected ? "1px solid #3244e6" : "1px solid #e2e8f0",
                        "&:hover": {
                          bgcolor: selected ? "#1d2ebd" : "#e0e7ff",
                        },
                      }}
                    />
                  );
                })}
              </Box>
            </Box>

            <Stack direction={isCompact ? "column" : "row"} spacing={0.9}>
              <TextField
                size="small"
                fullWidth
                disabled={historySubmitted}
                label="Monthly Income (Optional)"
                placeholder="e.g. 80000"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(e.target.value.replace(/[^0-9]/g, ""))}
                inputProps={{ inputMode: "numeric" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ mr: 0.3 }}>
                      <Typography variant="caption" fontWeight={700} color="#475569">
                        ₹
                      </Typography>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  bgcolor: "#f8fafc",
                  "& .MuiOutlinedInput-root": { borderRadius: 2, fontSize: "0.68rem" },
                }}
              />
              <TextField
                size="small"
                fullWidth
                disabled={historySubmitted}
                label="Existing Monthly EMIs (Optional)"
                placeholder="e.g. 0 or 15000"
                value={existingEmi}
                onChange={(e) => setExistingEmi(e.target.value.replace(/[^0-9]/g, ""))}
                inputProps={{ inputMode: "numeric" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ mr: 0.3 }}>
                      <Typography variant="caption" fontWeight={700} color="#475569">
                        ₹
                      </Typography>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  bgcolor: "#f8fafc",
                  "& .MuiOutlinedInput-root": { borderRadius: 2, fontSize: "0.68rem" },
                }}
              />
            </Stack>

            <Box>
              <Typography variant="caption" fontWeight={700} color="#475569" sx={{ display: "block", mb: 0.5 }}>
                CIBIL / Credit Score (If Known)
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6 }}>
                {CIBIL_CHOICES.map((cibil) => {
                  const isActive = cibil.value === "" ? cibilScore === "unknown" : cibilScore === cibil.value;
                  return (
                    <Chip
                      key={cibil.label}
                      size="small"
                      clickable
                      disabled={historySubmitted}
                      label={cibil.label}
                      onClick={() => {
                        const targetVal = cibil.value === "" ? "unknown" : cibil.value;
                        setCibilScore(isActive ? "" : targetVal);
                      }}
                      sx={{
                        fontWeight: 600,
                        fontSize: "0.64rem",
                        bgcolor: isActive ? "#3244e6" : "#f1f5f9",
                        color: isActive ? "#ffffff" : "#1e293b",
                        border: isActive ? "1px solid #3244e6" : "1px solid #e2e8f0",
                        "&:hover": {
                          bgcolor: isActive ? "#1d2ebd" : "#e0e7ff",
                        },
                      }}
                    />
                  );
                })}
              </Box>
            </Box>

            <Stack direction="row" flexWrap="wrap" gap={0.8} sx={{ pt: 0.3 }}>
              <Button
                size="small"
                variant="contained"
                disableElevation
                disabled={historySubmitted}
                endIcon={<AutoAwesome sx={{ fontSize: "0.71rem !important" }} />}
                onClick={() => handleHistoryAction(false)}
                sx={{
                  bgcolor: "#3244e6",
                  color: "#ffffff",
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: isCompact ? "0.65rem" : "0.68rem",
                  borderRadius: 2,
                  px: 1.5,
                  py: 0.55,
                  "&:hover": { bgcolor: "#1d2ebd" },
                }}
              >
                Find Best Loan Options
              </Button>
              <Button
                size="small"
                variant="outlined"
                disabled={historySubmitted}
                onClick={() => handleHistoryAction(true)}
                sx={{
                  borderColor: "#cbd5e1",
                  color: "#475569",
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: isCompact ? "0.64rem" : "0.67rem",
                  borderRadius: 2,
                  px: 1.3,
                  py: 0.5,
                  "&:hover": { borderColor: "#94a3b8", bgcolor: "#f8fafc" },
                }}
              >
                No History / Skip
              </Button>
            </Stack>
          </Stack>
        </Paper>
      )}

      {allowSupportForm && supportContext && (
        <Paper
          component="form"
          onSubmit={handleSupportSubmit}
          elevation={0}
          sx={{
            p: isCompact ? 1.3 : 1.6,
            mb: actions.length > 0 || backLinks.length > 0 ? 1 : 0,
            borderRadius: 2.5,
            border: "1px solid #dbeafe",
            bgcolor: "#ffffff",
          }}
        >
          <Stack spacing={1.05}>
            <Stack direction="row" spacing={0.75} alignItems="center" flexWrap="wrap">
              <Chip
                size="small"
                label={
                  supportContext.loanType
                    ? `${supportContext.supportField} • ${supportContext.loanType}`
                    : supportContext.supportField
                }
                sx={{
                  height: 22,
                  fontSize: "0.61rem",
                  fontWeight: 700,
                  bgcolor: "#eff6ff",
                  color: "#1e3a8a",
                  border: "1px solid #bfdbfe",
                }}
              />
            </Stack>

            <Stack direction={isCompact ? "column" : "row"} spacing={0.9}>
              <TextField
                size="small"
                fullWidth
                required
                disabled={supportSubmitting || supportSubmitted}
                label="Full Name"
                placeholder="Enter your name"
                value={supportName}
                onChange={(e) => {
                  setSupportName(e.target.value);
                  if (supportError) setSupportError("");
                }}
                sx={{
                  bgcolor: "#f8fafc",
                  "& .MuiOutlinedInput-root": { borderRadius: 2, fontSize: "0.68rem" },
                }}
              />
              <TextField
                size="small"
                fullWidth
                required
                disabled={supportSubmitting || supportSubmitted}
                label="Mobile Number"
                placeholder="10-digit mobile number"
                value={supportPhone}
                onChange={(e) => {
                  setSupportPhone(e.target.value.replace(/[^0-9+ -]/g, ""));
                  if (supportError) setSupportError("");
                }}
                inputProps={{ inputMode: "tel", maxLength: 15 }}
                sx={{
                  bgcolor: "#f8fafc",
                  "& .MuiOutlinedInput-root": { borderRadius: 2, fontSize: "0.68rem" },
                }}
              />
            </Stack>

            <TextField
              size="small"
              fullWidth
              required
              type="email"
              disabled={supportSubmitting || supportSubmitted}
              label="Email Address"
              placeholder="name@example.com"
              value={supportEmail}
              onChange={(e) => {
                setSupportEmail(e.target.value);
                if (supportError) setSupportError("");
              }}
              sx={{
                bgcolor: "#f8fafc",
                "& .MuiOutlinedInput-root": { borderRadius: 2, fontSize: "0.68rem" },
              }}
            />

            <TextField
              size="small"
              fullWidth
              required
              multiline
              minRows={2}
              maxRows={4}
              disabled={supportSubmitting || supportSubmitted}
              label="Your Query"
              placeholder="Describe how we can help you..."
              value={supportQuery}
              onChange={(e) => {
                setSupportQuery(e.target.value);
                if (supportError) setSupportError("");
              }}
              sx={{
                bgcolor: "#f8fafc",
                "& .MuiOutlinedInput-root": { borderRadius: 2, fontSize: "0.68rem" },
              }}
            />

            {supportError && (
              <Typography variant="caption" color="#dc2626" sx={{ display: "block", fontSize: "0.63rem", fontWeight: 600 }}>
                {supportError}
              </Typography>
            )}

            <Box>
              <Button
                type="submit"
                size="small"
                variant="contained"
                disableElevation
                disabled={supportSubmitting || supportSubmitted}
                endIcon={<ArrowForward sx={{ fontSize: "0.73rem !important" }} />}
                sx={{
                  bgcolor: "#3244e6",
                  color: "#ffffff",
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: isCompact ? "0.65rem" : "0.68rem",
                  borderRadius: 2,
                  px: 1.8,
                  py: 0.6,
                  "&:hover": { bgcolor: "#1d2ebd" },
                  "&.Mui-disabled": { bgcolor: "#e2e8f0", color: "#94a3b8" },
                }}
              >
                {supportSubmitting
                  ? "Submitting..."
                  : supportSubmitted
                    ? "Query Submitted"
                    : "Submit Query"}
              </Button>
            </Box>
          </Stack>
        </Paper>
      )}

      {actions.length > 0 && (
        <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mb: backLinks.length > 0 ? 1 : 0 }}>
          {actions.map((action) => {
            const isNav = action.type === "navigate";
            return (
              <Button
                key={`${action.type}-${action.label}`}
                size="small"
                variant={isNav ? "outlined" : "contained"}
                disableElevation
                endIcon={
                  isNav ? (
                    <ArrowForward sx={{ fontSize: "0.74rem !important" }} />
                  ) : (
                    <AutoAwesome sx={{ fontSize: "0.71rem !important" }} />
                  )
                }
                onClick={() => {
                  if (isNav) {
                    onNavigate?.(action.route);
                  } else if (action.type === "topic" && action.topicId) {
                    onSelectTopic?.(action.topicId);
                  } else if (action.prompt) {
                    onSelectPrompt?.(action.prompt);
                  }
                }}
                sx={{
                  textTransform: "none",
                  borderRadius: 2,
                  px: isCompact ? 1.15 : 1.4,
                  py: isCompact ? 0.45 : 0.55,
                  fontWeight: 700,
                  fontSize: isCompact ? "0.64rem" : "0.68rem",
                  lineHeight: 1.25,
                  ...(isNav
                    ? {
                        borderColor: "#bfdbfe",
                        bgcolor: "#ffffff",
                        color: "#1e3a8a",
                        "&:hover": {
                          bgcolor: "#1d2ebd",
                          borderColor: "#1d2ebd",
                          color: "#ffffff",
                        },
                      }
                    : {
                        bgcolor: "#3244e6",
                        color: "#ffffff",
                        "&:hover": {
                          bgcolor: "#1d2ebd",
                        },
                      }),
                }}
              >
                {action.label}
              </Button>
            );
          })}
        </Stack>
      )}

      {backLinks.length > 0 && (
        <Stack direction="row" flexWrap="wrap" gap={0.7}>
          {backLinks.map((link) => (
            <Chip
              key={link.id}
              size="small"
              clickable
              icon={<ArrowBack sx={{ fontSize: "0.71rem !important" }} />}
              label={link.label.replace(/^←\s*/, "")}
              onClick={() => onSelectTopic?.(link.id)}
              sx={{
                fontWeight: 600,
                fontSize: "0.63rem",
                bgcolor: "#f1f5f9",
                color: "#475569",
                border: "1px solid #e2e8f0",
                "& .MuiChip-icon": { color: "#64748b" },
                "&:hover": {
                  bgcolor: "#e2e8f0",
                  color: "#0f172a",
                },
              }}
            />
          ))}
        </Stack>
      )}
    </Box>
  );
}

GuidedMenuCard.propTypes = {
  data: PropTypes.shape({
    topicId: PropTypes.string,
    allowCustomAmount: PropTypes.bool,
    customAmountTopicPrefix: PropTypes.string,
    allowFinancialHistory: PropTypes.bool,
    financialContext: PropTypes.shape({
      loanKey: PropTypes.string,
      loanLabel: PropTypes.string,
      amount: PropTypes.number,
      amountLabel: PropTypes.string,
    }),
    allowSupportForm: PropTypes.bool,
    supportContext: PropTypes.shape({
      supportKey: PropTypes.string,
      supportField: PropTypes.string,
      loanKey: PropTypes.string,
      loanType: PropTypes.string,
    }),
    options: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
        prompt: PropTypes.string,
      })
    ),
    actions: PropTypes.arrayOf(
      PropTypes.shape({
        type: PropTypes.oneOf(["prompt", "navigate", "topic"]).isRequired,
        label: PropTypes.string.isRequired,
        prompt: PropTypes.string,
        route: PropTypes.string,
        topicId: PropTypes.string,
      })
    ),
    backLinks: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
      })
    ),
  }),
  isCompact: PropTypes.bool,
  onSelectTopic: PropTypes.func,
  onSelectPrompt: PropTypes.func,
  onNavigate: PropTypes.func,
  onSubmitFinancialHistory: PropTypes.func,
  onSubmitSupportQuery: PropTypes.func,
};
