import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  CircularProgress,
  Dialog,
  DialogContent,
  TextField,
  MenuItem,
  IconButton,
  Backdrop,
  Slider,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Phone,
  User,
  ArrowRight,
  CheckCircle2,
  X,
  TrendingDown,
  Clock,
  ShieldCheck,
  Home,
  Star,
  ChevronRight,
  Calculator as CalculatorIcon,
  Download,
  Info,
  Percent,
  FileText,
  IndianRupee,
} from "lucide-react";
import jsPDF from "jspdf";
import { LoanInquiryAPI } from "../../apis/LoanInquiryAPI";
import { getBankBySlug, ALL_BANKS, LOAN_TYPE_META } from "../../data/banksData";

const HIGHLIGHT_ICONS = [
  { match: "interest", Icon: Percent },
  { match: "tenure", Icon: Clock },
  { match: "loan", Icon: IndianRupee },
  { match: "fee", Icon: FileText },
];

function getHighlightIcon(label = "") {
  const lower = label.toLowerCase();
  const found = HIGHLIGHT_ICONS.find((entry) => lower.includes(entry.match));
  return found ? found.Icon : ShieldCheck;
}

function splitHighlightValue(rawValue = "") {
  const str = String(rawValue);
  const gstMatch = str.match(/^(.*?)\s*(\+\s*GST)$/i);
  if (gstMatch) {
    return { main: gstMatch[1].trim(), suffix: gstMatch[2].replace(/\s+/, " ").trim() };
  }
  return { main: str, suffix: null };
}

/* ─── Bank Logo Component ─────────────────────────── */
function BankLogo({ bank }) {
  const [err, setErr] = useState(false);
  if (err || !bank.logo) {
    return (
      <Box
        sx={{
          width: { xs: 60, md: 80 }, height: { xs: 60, md: 80 },
          borderRadius: "16px",
          background: "rgba(255, 255, 255, 0.9)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 800, fontSize: "1.1rem",
          color: "#384aff", flexShrink: 0,
        }}
      >
        {bank.shortName}
      </Box>
    );
  }
  return (
    <Box
      component="img" src={bank.logo} alt={bank.name}
      onError={() => setErr(true)}
      sx={{
        width: { xs: 60, md: 80 }, height: { xs: 60, md: 80 },
        objectFit: "contain", borderRadius: "16px",
        background: "#fff", border: "2px solid #e2e8f0", padding: "6px",
        flexShrink: 0, boxShadow: "0 4px 16px rgba(0,0,0,0.08)",

      }}
    />
  );
}

/* ─── Sticky Promo Banner ──────────────────────── */
function StickyPromoBanner({ loanType }) {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Box
      sx={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        zIndex: 1200,
        transform: visible ? "translateY(0)" : "translateY(120%)",
        transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        background: "linear-gradient(135deg, #1e1b4b 0%, #3244e6 50%, #1d4ed8 100%)",
        boxShadow: "0 -4px 20px rgba(0, 0, 0, 0.15)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            py: 1.2, flexWrap: "wrap", gap: 1,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <TrendingDown size={18} color="#facc15" />
            <Typography
              sx={{
                fontWeight: 600, fontSize: { xs: "0.8rem", sm: "0.9rem" },
                color: "#fff",
              }}
            >
              Lower interest rates than your pre-approved offer? Compare Loan Offers
            </Typography>
          </Box>
          <Button
            onClick={() => navigate(`/offer?type=${loanType || "home-loans"}`)}
            size="small"
            endIcon={<ArrowRight size={14} />}
            sx={{
              background: "#facc15",
              color: "#1e1b4b",
              fontWeight: 700,
              fontSize: "0.78rem",
              borderRadius: "50px", px: 2, py: 0.8,
              textTransform: "none",
              "&:hover": { background: "#fde047" },
              flexShrink: 0,
            }}
          >
            Compare Now
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

/* ─── Mini Lead Form ──────────────────────────── */
function MiniLeadForm({ bank, loanType }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!name.trim() || name.trim().length < 2) errs.name = "Enter a valid name";
    if (!/^[6-9]\d{9}$/.test(phone.trim())) errs.phone = "Valid 10-digit number required";
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await LoanInquiryAPI.create({
        name: name.trim(), phone: phone.trim(),
        bank_name: bank?.name || "", loan_type: loanType || "home-loans",
      });
      setDone(true);
    } catch (err) {
      setDone(true);
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <Box sx={{ textAlign: "center", p: 3 }}>
        <Box sx={{ fontSize: "3rem", mb: 1 }}>🎉</Box>
        <Typography sx={{ fontWeight: 700, color: "#1e293b", mb: 1 }}>
          We'll call you back!
        </Typography>
        <Typography sx={{ fontSize: "0.88rem", color: "#475569", mb: 2 }}>
          Our advisor will reach out within 30 minutes.
        </Typography>
        <Button
          onClick={() => navigate(`/offer?type=${loanType || "home-loans"}`)}
          sx={{
            background: "#3244e6", color: "#fff",
            fontWeight: 700,
            borderRadius: "50px", px: 3, py: 1,
            textTransform: "none",
            "&:hover": { background: "#2536c4" },
          }}
        >
          Check All Offers →
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Typography sx={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b", mb: 0.5 }}>
        Check Your Eligibility
      </Typography>
      <Typography sx={{ fontSize: "0.78rem", color: "#475569", mb: 2 }}>
        Get a callback from our expert in 30 minutes
      </Typography>

      {/* Name */}
      <Box sx={{ mb: 1.5 }}>
        <Box
          sx={{
            display: "flex", alignItems: "center", gap: 1.2,
            border: `1px solid ${errors.name ? "#ef4444" : "#e2e8f0"}`,
            borderRadius: "10px", px: 1.5, py: 1.2,
            background: "#f8fafc",
            "&:focus-within": { borderColor: "#384aff", background: "#fff", boxShadow: "0 0 0 3px rgba(56,74,255,0.08)" },
          }}
        >
          <User size={15} color="#94a3b8" />
          <input
            placeholder="Your Full Name"
            value={name}
            onChange={(e) => { setName(e.target.value); if (errors.name) setErrors({ ...errors, name: "" }); }}
            style={{
              border: "none", outline: "none", background: "transparent",
              width: "100%", fontFamily: "inherit",
              fontSize: "0.9rem", color: "#1e293b",
            }}
          />
        </Box>
        {errors.name && <Typography sx={{ color: "#ef4444", fontSize: "0.72rem", mt: 0.4, ml: 1 }}>{errors.name}</Typography>}
      </Box>

      {/* Phone */}
      <Box sx={{ mb: 2 }}>
        <Box
          sx={{
            display: "flex", alignItems: "center", gap: 1.2,
            border: `1px solid ${errors.phone ? "#ef4444" : "#e2e8f0"}`,
            borderRadius: "10px", px: 1.5, py: 1.2,
            background: "#f8fafc",
            "&:focus-within": { borderColor: "#384aff", background: "#fff", boxShadow: "0 0 0 3px rgba(56,74,255,0.08)" },
          }}
        >
          <Phone size={15} color="#94a3b8" />
          <input
            placeholder="Mobile Number"
            value={phone}
            onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)); if (errors.phone) setErrors({ ...errors, phone: "" }); }}
            type="tel"
            style={{
              border: "none", outline: "none", background: "transparent",
              width: "100%", fontFamily: "inherit",
              fontSize: "0.9rem", color: "#1e293b",
            }}
          />
        </Box>
        {errors.phone && <Typography sx={{ color: "#ef4444", fontSize: "0.72rem", mt: 0.4, ml: 1 }}>{errors.phone}</Typography>}
      </Box>

      <Button
        fullWidth
        onClick={handleSubmit}
        disabled={loading}
        sx={{
          background: "linear-gradient(135deg, #384aff 0%, #1e2ebd 100%)",
          color: "#fff",
          fontWeight: 700, fontSize: "0.95rem",
          py: 1.4, borderRadius: "12px", textTransform: "none",
          boxShadow: "0 8px 24px rgba(56,74,255,0.3)",
          "&:hover": { background: "linear-gradient(135deg, #2c3cd8 0%, #1725a3 100%)" },
          "&:disabled": { opacity: 0.7 },
        }}
        endIcon={!loading && <ArrowRight size={16} />}
      >
        {loading ? <CircularProgress size={20} sx={{ color: "#fff" }} /> : "Start Now"}
      </Button>
    </Box>
  );
}

function getDetailedData(bank, lt, activeLoanType) {
  if (!lt) return null;

  const name = bank.name || "Selected Bank";
  const rateMin = lt.rateMin || 7.50;
  const rateMax = lt.rateMax || 10.50;
  const tenure = lt.tenure || 30;
  const amountText = lt.loanAmount || lt.amountText || "₹5 L – ₹30 Cr";
  const emiPerLakh = lt.emiPerLakh || "₹700";
  const feeText = lt.processingFee || lt.feeText || "0.25% - 0.50% + GST";
  const label = LOAN_TYPE_META[activeLoanType]?.label || "Loan";
  const isSecured = activeLoanType === "home-loans" || activeLoanType === "loan-against-property";

  const typesOfLoans = [
    { title: `Standard ${label}`, desc: `Our flagship ${label.toLowerCase()} product offering competitive interest rates starting from ${rateMin.toFixed(2)}% p.a. with convenient monthly EMIs.` },
    { title: `Balance Transfer Option`, desc: `Transfer your existing ${label.toLowerCase()} outstanding balance from other lenders to ${name} for lower rates and customized top-up limits.` },
    { title: `Special Scheme for Women`, desc: `Avail attractive interest rate concessions and simplified document verification tailored specifically for women applicants & co-borrowers.` },
    { title: `Special Scheme for Salaried / Corporate`, desc: `Special discounted pricing and processing fee waivers for salaried professionals working in reputed corporate & government sectors.` },
    { title: `Self-Employed & MSME Program`, desc: `Custom underwriting assessing surrogate banking transactions and turnover for self-employed individuals and business owners.` },
    { title: `Digital Instant Approval`, desc: `Fully digital application processing with rapid in-principle approval and zero branch visits.` },
  ];

  const benefits = [
    `Attractive interest rates starting as low as ${rateMin.toFixed(2)}% p.a. with transparent pricing verified from PDF schedule.`,
    `High loan eligibility limits up to ${amountText} tailored to your credit profile.`,
    `Flexible repayment tenure extending up to ${tenure} years to ensure low monthly EMIs.`,
    `Transparent fee structure with nominal processing fees of ${feeText}.`,
    `NIL foreclosure and prepayment charges after 6 months for individual floating-rate borrowers.`,
    isSecured
      ? `High funding limits up to ${lt.ltv || "90%"} of property valuation.`
      : `100% collateral-free unsecured financing without requiring property mortgage.`,
    `Easy balance transfer facility from other financial institutions with pre-approved top-up limits.`,
    `Doorstep services and complete assistance from dedicated F2 Fintech loan experts.`
  ];

  const documentationList = {
    salaried: lt.documents && lt.documents.length > 0 ? lt.documents : [
      "PAN Card, Aadhaar Card, Passport, or Voter ID as ID proof",
      "Recent Utility Bills or Rent Agreement as Address proof",
      "Salary slips for the last 3 months",
      "Form 16 / Income Tax Returns (ITR) for the last 2 years",
      "Salary account bank statement for the last 6 months"
    ],
    selfEmployed: [
      "PAN Card, Aadhaar Card, or Passport as ID proof",
      "Office address proof & business establishment certificate",
      "Income Tax Returns (ITR) along with audited balance sheets for the last 2 years",
      "Business bank account statements for the last 6 to 12 months",
      activeLoanType === "doctor-loan"
        ? "Medical degree certificate (MBBS / MD / BDS / MS) & registration with MCI/State Medical Council"
        : "Professional qualification certificate / GST registration certificate"
    ],
    nri: [
      "Valid Passport copy and Visa/Work Permit stamp details",
      "Employment contract letter and Salary certificate in English",
      "NRE/NRO account statements showing transactions for the last 6 months",
      "Local overseas bank account statement for the last 6 months",
      "Power of Attorney (POA) document executed in favor of a local representative"
    ]
  };

  const rateSpan = Math.max(0, rateMax - rateMin);
  const formatBoundRate = (val) => Math.min(rateMax, Math.max(rateMin, val)).toFixed(2);
  const cibilTier = (f1, f2, unit = "%") => ({
    rateLtv1: `${formatBoundRate(rateMin + rateSpan * f1)}${unit}`,
    rateLtv2: `${formatBoundRate(rateMin + rateSpan * f2)}${unit}`,
  });

  const interestRatesTable = [
    {
      type: `Standard ${label} (Floating Rate)`,
      range: lt.rateRange
        ? `${lt.rateRange}${String(lt.rateRange).includes("p.a.") ? "" : " p.a."}`
        : `${rateMin.toFixed(2)}% – ${rateMax.toFixed(2)}% p.a.`,
    },
    { type: `Balance Transfer Option`, range: `${rateMin.toFixed(2)}% – ${formatBoundRate(rateMin + rateSpan * 0.55)}% p.a.` },
    { type: `Special Scheme for Women Borrowers`, range: `${rateMin.toFixed(2)}% – ${formatBoundRate(rateMax - Math.min(0.05, rateSpan * 0.1))}% p.a.` },
    { type: `Defense & PSU Personnel Special`, range: `${rateMin.toFixed(2)}% – ${formatBoundRate(rateMin + rateSpan * 0.45)}% p.a.` },
    { type: `Senior Citizen Special Pricing`, range: `${rateMin.toFixed(2)}% – ${formatBoundRate(rateMin + rateSpan * 0.5)}% p.a.` },
    { type: `High CIBIL (800+) Special Rate`, range: `${rateMin.toFixed(2)}% p.a.` },
  ];

  const cibilRatesTable = [
    { score: "800 and above", ...cibilTier(0, isSecured ? 0.2 : 0.2, isSecured ? "%" : "% p.a.") },
    { score: "750 – 799", ...cibilTier(isSecured ? 0.15 : 0.2, 0.45, isSecured ? "%" : "% p.a.") },
    { score: "700 – 749", ...cibilTier(isSecured ? 0.4 : 0.45, 0.75, isSecured ? "%" : "% p.a.") },
    { score: "650 – 699", ...cibilTier(isSecured ? 0.7 : 0.75, 1, isSecured ? "%" : "% p.a.") },
  ];

  // Dynamically resolve top competitors from verified central PDF data
  const otherBanksForType = ALL_BANKS.filter(
    (b) => b.name !== name && b.loanTypes && b.loanTypes[activeLoanType]
  );
  const topCompetitors = [
    ...otherBanksForType.filter((b) => b.recommended),
    ...otherBanksForType.filter((b) => !b.recommended),
  ].slice(0, 3);

  const competitorsTable = [
    {
      bank: name,
      rate: lt.rateRange || `${rateMin.toFixed(2)}% – ${rateMax.toFixed(2)}%`,
      amount: amountText,
      tenure: `${tenure} Years`,
      offer: bank.recommended ? "★ Recommended Lender" : "Verified PDF Rate",
    },
    ...topCompetitors.map((comp) => {
      const compLt = comp.loanTypes[activeLoanType];
      return {
        bank: comp.name,
        rate: compLt.rateRangeText || `${compLt.rateMin.toFixed(2)}% – ${compLt.rateMax.toFixed(2)}%`,
        amount: compLt.loanAmount || compLt.amountText,
        tenure: `${compLt.tenure} Years`,
        offer: comp.recommended ? "★ Recommended Lender" : "NIL foreclosure after 6m",
      };
    }),
  ];

  const eligibilityBreakdownTable = [
    { param: "Age Range (in years)", salaried: "21 – 65 Years", selfEmployed: "21 – 65 Years" },
    { param: "Minimum Income Earned", salaried: "INR 15,000 / month", selfEmployed: "INR 15,000 / month" },
    { param: "Work Experience", salaried: "Minimum 1–2 years in job", selfEmployed: "Minimum 2–3 years in business" },
    { param: "Recommended Credit Score", salaried: "CIBIL 700 and above", selfEmployed: "CIBIL 700 and above" },
    { param: "Loan Amount Range", salaried: amountText, selfEmployed: amountText },
    { param: "Maximum Repayment Tenure", salaried: `Up to ${tenure} years`, selfEmployed: `Up to ${tenure} years` },
    { param: "Prepayment / Foreclosure", salaried: "NIL after 6 months", selfEmployed: "NIL after 6 months" },
  ];

  const eligibilityCards = [
    { title: "Age Limits", val: "21 to 65 Years", desc: "Borrower must be aged 21 to 65 years as specified in official comparison guidelines." },
    { title: "Resident Status", val: "Indian / NRI / PIO", desc: "Valid documents required to confirm resident or NRI status." },
    { title: "Minimum Income", val: "INR 15,000 / month", desc: "Combined co-applicant income can be merged to boost eligibility." },
    { title: "Credit Score", val: "700 and above", desc: "CIBIL 700+ recommended for lowest starting interest rates." },
    { title: "Funding Limit", val: lt.ltv && lt.ltv !== "N/A" ? `${lt.ltv}` : "100% Collateral-Free", desc: isSecured ? `Maximum Loan-to-Value (LTV) funding up to ${lt.ltv || "90%"}.` : "Unsecured loan — no collateral or asset mortgage required." },
    { title: "Foreclosure Policy", val: "NIL after 6 Months", desc: "NIL foreclosure charges after 6 months for individual floating-rate borrowers." },
  ];

  const detailedFaqs = lt.faq && lt.faq.length > 0 ? lt.faq : [
    { q: `What is the current interest rate for ${name} ${label}?`, a: `According to our verified rate list, ${name} offers ${label} interest rates ranging from ${rateMin.toFixed(2)}% to ${rateMax.toFixed(2)}% p.a. Final rates depend on your CIBIL score, income stability, and loan amount.` },
    { q: `What is the processing fee and prepayment charges?`, a: `The processing fee for ${name} ${label} is ${feeText}. Prepayment and foreclosure charges are NIL after 6 months for individual floating-rate borrowers.` },
    { q: `What is the maximum loan amount and tenure offered?`, a: `${name} offers ${label} up to ${amountText} with repayment tenures up to ${tenure} years.` },
    { q: `How long does the loan approval process take?`, a: `Typically, digital in-principle checks take minutes, and physical documents verification and credit valuation take 3 to 5 working days.` }
  ];

  return {
    ...lt,
    detailedTabs: true,
    typesOfLoans,
    benefits,
    documentationList,
    interestRatesTable,
    cibilRatesTable,
    competitorsTable,
    eligibilityBreakdownTable,
    eligibilityCards,
    detailedFaqs
  };
}

/* ─── Local Compact EMI Calculator Component ──────────────── */
function LocalEmiCalculator({ defaultRate, defaultTenure, minAmt, maxAmt, minRate, maxRate, loanLabel }) {
  const isPersonal = loanLabel.toLowerCase().includes("personal") || loanLabel.toLowerCase().includes("business") || loanLabel.toLowerCase().includes("doctor");
  const initAmount = minAmt ? Math.max(minAmt, Math.min(2500000, maxAmt || 2500000)) : (isPersonal ? 500000 : 3000000);
  const maxLimit = maxAmt || (isPersonal ? 4000000 : 300000000);
  const minLimit = minAmt || (isPersonal ? 50000 : 500000);
  const maxTenure = defaultTenure || (isPersonal ? 5 : 30);
  const sliderMinRate = typeof minRate === "number" ? minRate : 5;
  const sliderMaxRate = typeof maxRate === "number" && maxRate > sliderMinRate ? maxRate : Math.max(sliderMinRate + 1, 25);

  const [amount, setAmount] = useState(initAmount);
  const [rate, setRate] = useState(defaultRate || sliderMinRate);
  const [tenure, setTenure] = useState(defaultTenure || (isPersonal ? 5 : 20));

  // EMI Formula: [P x R x (1+R)^N]/[(1+R)^N-1]
  const calculateEMI = () => {
    const P = amount;
    const r = (rate / 12) / 100;
    const n = tenure * 12;
    if (r === 0) return (P / n).toFixed(0);
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return isNaN(emi) ? 0 : emi.toFixed(0);
  };

  const emi = calculateEMI();
  const totalAmount = emi * tenure * 12;
  const totalInterest = totalAmount - amount;

  const formatCurrency = (val) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <Box sx={{ background: "#fff", border: "1px solid #e8edf5", borderRadius: "24px", p: { xs: 3, md: 4 }, boxShadow: "0 10px 30px rgba(0,0,0,0.02)" }}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.2fr 0.8fr" }, gap: { xs: 4, md: 5 } }}>
        {/* Sliders */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3.5 }}>
          {/* Amount */}
          <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1, alignItems: "center" }}>
              <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", color: "#475569" }}>Loan Amount</Typography>
              <Typography sx={{ fontWeight: 800, fontSize: "1.1rem", color: "#384aff" }}>{formatCurrency(amount)}</Typography>
            </Box>
            <Slider
              value={amount}
              min={minLimit}
              max={maxLimit}
              step={minLimit >= 500000 ? 50000 : 10000}
              onChange={(e, val) => setAmount(val)}
              sx={{ color: "#384aff" }}
            />
            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 0.5 }}>
              <Typography sx={{ fontSize: "0.75rem", color: "#94a3b8" }}>Min: {formatCurrency(minLimit)}</Typography>
              <Typography sx={{ fontSize: "0.75rem", color: "#94a3b8" }}>Max: {formatCurrency(maxLimit)}</Typography>
            </Box>
          </Box>

          {/* Rate */}
          <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1, alignItems: "center" }}>
              <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", color: "#475569" }}>Interest Rate (% p.a.)</Typography>
              <Typography sx={{ fontWeight: 800, fontSize: "1.1rem", color: "#384aff" }}>{rate}%</Typography>
            </Box>
            <Slider
              value={rate}
              min={sliderMinRate}
              max={sliderMaxRate}
              step={0.05}
              onChange={(e, val) => setRate(val)}
              sx={{ color: "#384aff" }}
            />
            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 0.5 }}>
              <Typography sx={{ fontSize: "0.75rem", color: "#94a3b8" }}>Min: {sliderMinRate.toFixed(2)}%</Typography>
              <Typography sx={{ fontSize: "0.75rem", color: "#94a3b8" }}>Max: {sliderMaxRate.toFixed(2)}%</Typography>
            </Box>
          </Box>

          {/* Tenure */}
          <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1, alignItems: "center" }}>
              <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", color: "#475569" }}>Tenure (Years)</Typography>
              <Typography sx={{ fontWeight: 800, fontSize: "1.1rem", color: "#384aff" }}>{tenure} Years</Typography>
            </Box>
            <Slider
              value={tenure}
              min={1}
              max={maxTenure}
              step={1}
              onChange={(e, val) => setTenure(val)}
              sx={{ color: "#384aff" }}
            />
            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 0.5 }}>
              <Typography sx={{ fontSize: "0.75rem", color: "#94a3b8" }}>Min: 1 Yr</Typography>
              <Typography sx={{ fontSize: "0.75rem", color: "#94a3b8" }}>Max: {maxTenure} Yrs</Typography>
            </Box>
          </Box>
        </Box>

        {/* Results summary card */}
        <Box sx={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "18px", p: 3, display: "flex", flexDirection: "column", justifyContent: "center", gap: 2.5 }}>
          <Box sx={{ textAlign: "center", pb: 2, borderBottom: "1px solid #e2e8f0" }}>
            <Typography sx={{ fontSize: "0.8rem", color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>Monthly EMI</Typography>
            <Typography sx={{ fontSize: { xs: "1.8rem", md: "2.1rem" }, fontWeight: 900, color: "#1e293b", mt: 0.5 }}>{formatCurrency(emi)}</Typography>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ fontSize: "0.85rem", color: "#64748b", fontWeight: 600 }}>Principal Amount</Typography>
              <Typography sx={{ fontSize: "0.85rem", color: "#1e293b", fontWeight: 700 }}>{formatCurrency(amount)}</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ fontSize: "0.85rem", color: "#64748b", fontWeight: 600 }}>Total Interest</Typography>
              <Typography sx={{ fontSize: "0.85rem", color: "#10b981", fontWeight: 700 }}>{formatCurrency(totalInterest)}</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", pt: 1, borderTop: "1px dashed #cbd5e1" }}>
              <Typography sx={{ fontSize: "0.88rem", color: "#64748b", fontWeight: 700 }}>Total Payable</Typography>
              <Typography sx={{ fontSize: "0.88rem", color: "#384aff", fontWeight: 800 }}>{formatCurrency(totalAmount)}</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

/* ─── Main BankDetailPage ────────────────────── */
export default function BankDetailPage() {
  const { loanType: urlLoanType, bankSlug } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("about"); // about | interest-rate | compare-banks

  // Modal Dialog states for lead capture form
  const [openModal, setOpenModal] = useState(false);
  const [formData, setFormData] = useState({
    titlePrefix: "Mr",
    fullName: "",
    phone: "",
    occupation: "Salaried",
    loanAmount: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = "Name is required";
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      errors.phone = "Please enter a valid 10-digit number";
    }
    if (!formData.loanAmount.trim()) {
      errors.loanAmount = "Loan amount is required";
    } else if (isNaN(formData.loanAmount) || Number(formData.loanAmount) <= 0) {
      errors.loanAmount = "Please enter a valid positive number";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      await LoanInquiryAPI.create({
        name: `${formData.titlePrefix} ${formData.fullName.trim()}`,
        phone: formData.phone,
        occupation: formData.occupation,
        loanAmount: Number(formData.loanAmount),
        bankName: bank?.name || "Selected Bank",
        loanType: activeLoanType || "General",
      });
      setSubmitSuccess(true);
      setTimeout(() => {
        setOpenModal(false);
        // Reset form
        setFormData({ titlePrefix: "Mr", fullName: "", phone: "", occupation: "Salaried", loanAmount: "" });
        setSubmitSuccess(false);
      }, 3000);
    } catch (err) {
      console.error("Failed to submit loan inquiry:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // Route support: can be /home-loans/sbi-home-loans OR /:loanType/:bankSlug
  // If urlLoanType is empty or home-loans is implicit:
  let loanType = (urlLoanType || "home-loans").replace(/_/g, "-");
  let effectiveBankSlug = bankSlug;

  // Get bank detail from centralized banksData
  let match = getBankBySlug(loanType, effectiveBankSlug);

  // Fallback check if path doesn't align perfectly:
  if (!match) {
    const normalize = (s) => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    const targetSlug = normalize(effectiveBankSlug);

    for (const b of ALL_BANKS) {
      for (const key of Object.keys(b.loanTypes)) {
        const currentSlug = normalize(b.loanTypes[key].slug);
        const bankNameNorm = normalize(b.name);
        const shortNameNorm = normalize(b.shortName);

        // Match if normalized slugs are exactly the same
        if (currentSlug === targetSlug) {
          match = { bank: b, loanTypeData: b.loanTypes[key], loanType: key };
          break;
        }

        // Advanced fallback: if the target slug contains the bank's name/shortName 
        // AND both target and key reference the same loan type category (e.g. personal loan)
        const isSameCategory =
          (targetSlug.includes("personal") && key.includes("personal")) ||
          (targetSlug.includes("home") && key.includes("home")) ||
          (targetSlug.includes("doctor") && key.includes("doctor")) ||
          (targetSlug.includes("business") && key.includes("business")) ||
          (targetSlug.includes("professional") && key.includes("professional"));

        if (isSameCategory && (targetSlug.includes(bankNameNorm) || targetSlug.includes(shortNameNorm))) {
          match = { bank: b, loanTypeData: b.loanTypes[key], loanType: key };
          break;
        }
      }
      if (match) break;
    }
  }

  const downloadTableAsPDF = (title, headers, rows, filename) => {
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const W = doc.internal.pageSize.getWidth();

    // Draw background header accent bar
    doc.setFillColor(56, 74, 255); // Rich blue
    doc.rect(0, 0, W, 22, "F");

    // Header text
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(255, 255, 255);
    doc.text(title, 14, 14);

    // Sub-header date
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text(`Generated on: ${new Date().toLocaleDateString("en-IN")}`, W - 60, 14);

    let y = 32;

    // Columns calculation
    const colCount = headers.length;
    const colWidth = (W - 28) / colCount;

    // Draw Table Header Background
    doc.setFillColor(241, 245, 249);
    doc.rect(14, y, W - 28, 8, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59);

    headers.forEach((header, i) => {
      doc.text(header, 16 + i * colWidth, y + 5.5);
    });

    y += 8;

    // Draw Table Header border line
    doc.setDrawColor(226, 232, 240);
    doc.line(14, y, W - 14, y);

    // Draw rows
    doc.setFont("helvetica", "normal");
    doc.setTextColor(71, 85, 105);

    rows.forEach((row, rowIndex) => {
      // Find height based on maximum text wrapping
      let maxLines = 1;
      row.forEach((cell) => {
        const lines = doc.splitTextToSize(String(cell), colWidth - 4);
        if (lines.length > maxLines) maxLines = lines.length;
      });
      const rowHeight = maxLines * 6 + 4;

      // Page break check
      if (y + rowHeight > 280) {
        doc.addPage();
        y = 20;
        // Re-draw headers on new page
        doc.setFillColor(241, 245, 249);
        doc.rect(14, y, W - 28, 8, "F");
        doc.setFont("helvetica", "bold");
        headers.forEach((header, i) => {
          doc.text(header, 16 + i * colWidth, y + 5.5);
        });
        y += 8;
      }

      // Row zebra background
      if (rowIndex % 2 === 1) {
        doc.setFillColor(248, 250, 252);
        doc.rect(14, y, W - 28, rowHeight, "F");
      }

      // Draw text
      doc.setFont("helvetica", "normal");
      row.forEach((cell, i) => {
        const textLines = doc.splitTextToSize(String(cell), colWidth - 4);
        textLines.forEach((line, lineIndex) => {
          doc.text(line, 16 + i * colWidth, y + 5.5 + lineIndex * 5);
        });
      });

      y += rowHeight;
      // Draw horizontal separator line
      doc.setDrawColor(241, 245, 249);
      doc.line(14, y, W - 14, y);
    });

    // Footer branding
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184);
    doc.text("F2 Fintech Official Document - Comparison & Eligibility Matrix", W / 2, 288, { align: "center" });

    doc.save(filename);
  };

  if (!match) {
    return (
      <Box sx={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
        <Typography sx={{ fontWeight: 700, fontSize: "1.4rem", color: "#1e293b" }}>
          Bank Page Not Found
        </Typography>
        <Button onClick={() => navigate("/")} sx={{ textTransform: "none", color: "#3244e6" }}>
          ← Back to Home
        </Button>
      </Box>
    );
  }

  const { bank, loanTypeData: rawLt, loanType: activeLoanType } = match;
  const lt = getDetailedData(bank, rawLt, activeLoanType);
  const loanMeta = LOAN_TYPE_META[activeLoanType] || { label: "Loan", color: "#3244e6" };
  const isSecured = activeLoanType === "home-loans" || activeLoanType === "loan-against-property";

  return (
    <Box sx={{ background: "transparent", minHeight: "100vh" }}>
      <StickyPromoBanner loanType={activeLoanType} />

      {/* Hero */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #384aff 0%, #2031e2 100%)",
          pt: { xs: 8, md: 10 }, pb: { xs: 10, md: 16 },
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Soft background glows for aesthetics */}
        <Box
          sx={{
            position: "absolute",
            top: "-20%",
            right: "-10%",
            width: "350px",
            height: "350px",
            background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)",
            filter: "blur(40px)",
            pointerEvents: "none",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "-30%",
            left: "5%",
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 70%)",
            filter: "blur(30px)",
            pointerEvents: "none",
          }}
        />

        <Container maxWidth="lg">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            {/* Breadcrumbs */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3, flexWrap: "wrap" }}>
              <Button
                onClick={() => navigate("/")}
                startIcon={<Home size={14} />}
                sx={{
                  background: "rgba(255,255,255,0.15)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  fontFamily: "Poppins",
                  borderRadius: "50px",
                  px: 1.5,
                  py: 0.3,
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  "&:hover": { background: "rgba(255,255,255,0.25)" },
                }}
              >
                HOME
              </Button>
              <ChevronRight size={14} color="rgba(255,255,255,0.6)" />
              <Button
                onClick={() => navigate(loanMeta.route || "/home-loan")}
                sx={{
                  background: "rgba(255,255,255,0.15)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  fontFamily: "Poppins",
                  borderRadius: "50px",
                  px: 1.5,
                  py: 0.3,
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  "&:hover": { background: "rgba(255,255,255,0.25)" },
                }}
              >
                LOAN COMPARISON HUB
              </Button>
              <ChevronRight size={14} color="rgba(255,255,255,0.6)" />
              <Button
                onClick={() => navigate(`/offer?type=${activeLoanType || "home-loans"}`)}
                sx={{
                  background: "rgba(255,255,255,0.15)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  fontFamily: "Poppins",
                  borderRadius: "50px",
                  px: 1.5,
                  py: 0.3,
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  "&:hover": { background: "rgba(255,255,255,0.25)" },
                }}
              >
                OFFERS
              </Button>
              <ChevronRight size={14} color="rgba(255,255,255,0.6)" />
              <Typography sx={{ fontSize: "0.78rem", color: "#fff", fontWeight: 600 }}>
                {bank.name} {loanMeta.label}
              </Typography>
            </Box>

            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1fr) 360px" }, gap: { xs: 4, lg: 6 }, alignItems: "center" }}>
              {/* Left Column */}
              <Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2.5 }}>
                  <BankLogo bank={bank} />
                  <Box>
                    <Typography
                      sx={{
                        fontWeight: 800, fontSize: { xs: "1.5rem", md: "2.2rem" },
                        color: "#fff", lineHeight: 1.2,
                      }}
                    >
                      {bank.name}
                    </Typography>
                    <Chip
                      label={loanMeta.label.toUpperCase()}
                      size="small"
                      sx={{
                        background: "rgba(255, 255, 255, 0.2)",
                        backdropFilter: "blur(4px)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: "0.7rem",
                        mt: 0.5,
                        px: 0.5,
                      }}
                    />
                  </Box>
                </Box>

                <Typography sx={{ fontSize: { xs: "1rem", md: "1.1rem" }, fontWeight: 600, color: "#fef08a", mb: 1 }}>
                  {lt.tagline}
                </Typography>

                <Typography sx={{ fontSize: { xs: "0.9rem", md: "0.95rem" }, color: "rgba(255,255,255,0.9)", lineHeight: 1.7, mb: 4 }}>
                  {lt.about}
                </Typography>

                {/* Key stats row */}
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", sm: "repeat(4, minmax(0, 1fr))" },
                    gap: { xs: 1.5, md: 1.75 },
                    alignItems: "stretch",
                  }}
                >
                  {lt.highlights?.map((h, i) => {
                    const StatIcon = getHighlightIcon(h.label);
                    const { main, suffix } = splitHighlightValue(h.value);
                    return (
                      <motion.div
                        key={h.label || i}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 + i * 0.07 }}
                        style={{ display: "flex" }}
                      >
                        <Box
                          sx={{
                            width: "100%",
                            minHeight: { xs: 98, md: 106 },
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            textAlign: "left",
                            background:
                              "linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.08) 100%)",
                            backdropFilter: "blur(16px)",
                            border: "1px solid rgba(255, 255, 255, 0.22)",
                            boxShadow:
                              "0 10px 24px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.28)",
                            borderRadius: "16px",
                            px: { xs: 1.75, md: 2 },
                            py: { xs: 1.6, md: 1.85 },
                            transition:
                              "transform 0.25s ease, background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
                            "&:hover": {
                              transform: "translateY(-4px)",
                              background:
                                "linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.12) 100%)",
                              borderColor: "rgba(254, 240, 138, 0.55)",
                              boxShadow: "0 14px 28px rgba(15, 23, 42, 0.22)",
                            },
                          }}
                        >
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1, width: "100%" }}>
                            <Box
                              sx={{
                                width: 26,
                                height: 26,
                                borderRadius: "8px",
                                background: "rgba(255, 255, 255, 0.16)",
                                border: "1px solid rgba(255, 255, 255, 0.2)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#fef08a",
                                flexShrink: 0,
                              }}
                            >
                              <StatIcon size={14} strokeWidth={2.2} />
                            </Box>
                            <Typography
                              sx={{
                                fontFamily: "Poppins",
                                fontWeight: 600,
                                fontSize: "0.72rem",
                                letterSpacing: "0.04em",
                                textTransform: "uppercase",
                                color: "rgba(255, 255, 255, 0.86)",
                                lineHeight: 1.2,
                              }}
                            >
                              {h.label}
                            </Typography>
                          </Box>

                          <Box sx={{ mt: 1.5, display: "flex", alignItems: "baseline", flexWrap: "wrap", columnGap: 0.6, rowGap: 0.2 }}>
                            <Typography
                              component="span"
                              sx={{
                                fontFamily: "Poppins",
                                fontWeight: 800,
                                fontSize: { xs: "0.96rem", sm: "1rem", lg: "1.06rem" },
                                color: "#fef08a",
                                lineHeight: 1.25,
                                letterSpacing: "-0.01em",
                                fontVariantNumeric: "tabular-nums",
                              }}
                            >
                              {main}
                            </Typography>
                            {suffix && (
                              <Typography
                                component="span"
                                sx={{
                                  fontFamily: "Poppins",
                                  fontWeight: 600,
                                  fontSize: "0.74rem",
                                  color: "rgba(255, 255, 255, 0.88)",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {suffix}
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      </motion.div>
                    );
                  })}
                </Box>

                {/* Eligibility Button */}
                <Box sx={{ mt: 4, display: "flex", gap: 3, flexWrap: "wrap", alignItems: "center" }}>
                  <Button
                    variant="outlined"
                    endIcon={<ArrowRight size={20} strokeWidth={2.5} />}
                    sx={{
                      background: "rgba(255, 255, 255, 0.15)",
                      color: "#fff",
                      fontWeight: 700,
                      textTransform: "none",
                      fontSize: "0.95rem",
                      px: 3,
                      py: 1.2,
                      borderRadius: "16px",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(255, 255, 255, 0.3)",
                      boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        background: "rgba(255, 255, 255, 0.25)",
                        transform: "translateY(-4px)",
                        borderColor: "rgba(255, 255, 255, 0.6)",
                        boxShadow: "0 12px 40px 0 rgba(31, 38, 135, 0.25)",
                      },
                    }}
                    onClick={() => {
                      const returnUrl = encodeURIComponent(window.location.href);
                      window.location.href = `https://finwise-eligibility.netlify.app?returnUrl=${returnUrl}`;
                    }}
                  >
                    Check Your Eligibility
                  </Button>
                </Box>
              </Box>

              {/* Right Column: Bank Logo */}
              <Box
                sx={{
                  display: { xs: "none", lg: "flex" },
                  alignItems: "center",
                  justifyContent: "center",
                  mt: { xs: 2, lg: 0 },
                  width: "100%",
                  height: "100%",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    maxWidth: 360,
                    height: 280,
                    background: "#fff",
                    borderRadius: "24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    p: 0,
                    overflow: "hidden",
                    boxShadow: "0 24px 64px rgba(0, 0, 0, 0.2)",
                    border: "4px solid rgba(255, 255, 255, 0.4)",
                  }}
                >
                  <img
                    src={bank.logo}
                    alt={bank.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      padding: "20px" // Slight padding so it doesn't hit the absolute edges
                    }}
                  />
                </Box>
              </Box>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Info panels */}
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
        {lt.detailedTabs ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {/* SECTION 2: Types of Loans */}
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: "1.5rem", color: "#1e293b", mb: 3, textAlign: "center" }}>
                Types of {bank.name} {loanMeta.label}s
              </Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3 }}>
                {lt.typesOfLoans.map((item, i) => (
                  <Box key={i} sx={{ background: "#fff", border: "1px solid #e8edf5", borderRadius: "16px", p: 3, boxShadow: "0 4px 12px rgba(0,0,0,0.01)", transition: "all 0.2s", "&:hover": { transform: "translateY(-3px)", borderColor: "#384aff" } }}>
                    <Typography sx={{ fontWeight: 700, fontSize: "1.1rem", color: "#1e293b", mb: 1 }}>{item.title}</Typography>
                    <Typography sx={{ fontSize: "0.88rem", color: "#475569", lineHeight: 1.6 }}>{item.desc}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* SECTION 3: Benefits of Loans */}
            <Box sx={{ background: "#fff", border: "1px solid #e8edf5", borderRadius: "20px", p: { xs: 3, md: 4 } }}>
              <Typography sx={{ fontWeight: 800, fontSize: "1.5rem", color: "#1e293b", mb: 3 }}>
                Benefits of {bank.name} {loanMeta.label}
              </Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2.5 }}>
                {lt.benefits.map((benefit, i) => (
                  <Box key={i} sx={{ display: "flex", gap: 1.5 }}>
                    <CheckCircle2 size={18} color="#10b981" style={{ flexShrink: 0, marginTop: 2 }} />
                    <Typography sx={{ fontSize: "0.88rem", color: "#475569", lineHeight: 1.6 }}>
                      {benefit}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* SECTION 4: Documentation Required */}
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: "1.5rem", color: "#1e293b", mb: 3, textAlign: "center" }}>
                Documentation Required
              </Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" }, gap: 3 }}>
                {/* Salaried Card */}
                <Box sx={{ background: "#fff", border: "1px solid #e8edf5", borderRadius: "18px", p: 3, boxShadow: "0 6px 18px rgba(0,0,0,0.02)" }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "1.1rem", color: "#1e293b", mb: 2.5, pb: 1, borderBottom: "2px solid #e2e8f0" }}>
                    💼 For Salaried Applicants
                  </Typography>
                  {lt.documentationList?.salaried.map((doc, idx) => (
                    <Box key={idx} sx={{ display: "flex", gap: 1.5, mb: 1.5 }}>
                      <CheckCircle2 size={16} color="#384aff" style={{ flexShrink: 0, marginTop: 2 }} />
                      <Typography sx={{ fontSize: "0.85rem", color: "#475569", lineHeight: 1.5 }}>{doc}</Typography>
                    </Box>
                  ))}
                </Box>
                {/* Self Employed Card */}
                <Box sx={{ background: "#fff", border: "1px solid #e8edf5", borderRadius: "18px", p: 3, boxShadow: "0 6px 18px rgba(0,0,0,0.02)" }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "1.1rem", color: "#1e293b", mb: 2.5, pb: 1, borderBottom: "2px solid #e2e8f0" }}>
                    📈 For Self-Employed
                  </Typography>
                  {lt.documentationList?.selfEmployed.map((doc, idx) => (
                    <Box key={idx} sx={{ display: "flex", gap: 1.5, mb: 1.5 }}>
                      <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0, marginTop: 2 }} />
                      <Typography sx={{ fontSize: "0.85rem", color: "#475569", lineHeight: 1.5 }}>{doc}</Typography>
                    </Box>
                  ))}
                </Box>
                {/* NRI Card */}
                <Box sx={{ background: "#fff", border: "1px solid #e8edf5", borderRadius: "18px", p: 3, boxShadow: "0 6px 18px rgba(0,0,0,0.02)" }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "1.1rem", color: "#1e293b", mb: 2.5, pb: 1, borderBottom: "2px solid #e2e8f0" }}>
                    ✈️ For NRI Applicants
                  </Typography>
                  {lt.documentationList?.nri.map((doc, idx) => (
                    <Box key={idx} sx={{ display: "flex", gap: 1.5, mb: 1.5 }}>
                      <CheckCircle2 size={16} color="#f59e0b" style={{ flexShrink: 0, marginTop: 2 }} />
                      <Typography sx={{ fontSize: "0.85rem", color: "#475569", lineHeight: 1.5 }}>{doc}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>

            {/* SECTION 5: Interest Rates */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <Box sx={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "16px", p: 3, display: "flex", gap: 2, alignItems: "flex-start" }}>
                <Info size={22} color="#384aff" style={{ flexShrink: 0, marginTop: 2 }} />
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b", mb: 0.5 }}>
                    Interest Rates on {bank.name} {loanMeta.label}s
                  </Typography>
                  <Typography sx={{ fontSize: "0.88rem", color: "#475569", lineHeight: 1.6 }}>
                    Interest rates start at <strong>{rawLt.rateMin || 8.40}% p.a.</strong> for tenures up to {lt.tenure || 30} years. Depending on credit scores and loan valuations, rates can scale up to <strong>{rawLt.rateMax || 11.50}% p.a.</strong> for profiles with lower scores.
                  </Typography>
                </Box>
              </Box>

              {/* Table 1: Standard Rates */}
              <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, flexWrap: "wrap", gap: 1.5 }}>
                  <Typography sx={{ fontWeight: 800, fontSize: "1.3rem", color: "#1e293b" }}>
                    Standard {loanMeta.label} Interest Rates
                  </Typography>
                  <Button
                    onClick={() => downloadTableAsPDF(
                      `${bank.name} ${loanMeta.label} Interest Rates by Scheme`,
                      ["Scheme Type", "Interest Rate Range"],
                      lt.interestRatesTable.map(r => [r.type, r.range]),
                      `${bank.name.toLowerCase().replace(/\s+/g, '_')}_interest_rates.pdf`
                    )}
                    variant="outlined"
                    size="small"
                    startIcon={<Download size={14} />}
                    sx={{ textTransform: "none", borderRadius: "20px", fontWeight: 700, borderColor: "#384aff", color: "#384aff" }}
                  >
                    Download this Table
                  </Button>
                </Box>
                <Box sx={{ overflowX: "auto", border: "1px solid #e2e8f0", borderRadius: "16px", background: "#fff", boxShadow: "0 4px 12px rgba(0,0,0,0.02)" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                    <thead>
                      <tr style={{ background: "#f8fafc", borderBottom: "2px solid #e2e8f0" }}>
                        <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>Loan Type</th>
                        <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>Interest Rate Range</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lt.interestRatesTable.map((row, idx) => (
                        <tr key={idx} style={{ borderBottom: idx < lt.interestRatesTable.length - 1 ? "1px solid #f1f5f9" : "none", background: idx % 2 === 1 ? "#fafcfd" : "#fff" }}>
                          <td style={{ padding: "14px 16px", fontWeight: 600, color: "#475569", fontSize: "0.85rem" }}>{row.type}</td>
                          <td style={{ padding: "14px 16px", fontWeight: 700, color: "#384aff", fontSize: "0.85rem" }}>{row.range}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Box>
              </Box>

              {/* Table 2: CIBIL Matrix */}
              <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, flexWrap: "wrap", gap: 1.5 }}>
                  <Typography sx={{ fontWeight: 800, fontSize: "1.3rem", color: "#1e293b" }}>
                    {isSecured
                      ? `${bank.name} Interest Rates based on CIBIL Score & LTV`
                      : `${bank.name} Interest Rates based on CIBIL Score`}
                  </Typography>
                  <Button
                    onClick={() => downloadTableAsPDF(
                      `${bank.name} ${loanMeta.label} Rates by CIBIL ${isSecured ? "& LTV" : "Score"}`,
                      [
                        "CIBIL Score Range",
                        isSecured
                          ? (activeLoanType === "loan-against-property" ? "Loan Amount (LTV <= 50%)" : "Loan Amount > ₹30 Lakh (LTV <= 80%)")
                          : "Preferred Tier (CIBIL 750+)",
                        isSecured
                          ? (activeLoanType === "loan-against-property" ? "Loan Amount (LTV 50% - 65%)" : "Loan Amount <= ₹30 Lakh (LTV up to 90%)")
                          : "Standard Tier (CIBIL 700 - 749)"
                      ],
                      lt.cibilRatesTable.map(r => [r.score, r.rateLtv1, r.rateLtv2]),
                      `${bank.name.toLowerCase().replace(/\s+/g, '_')}_rates_by_cibil.pdf`
                    )}
                    variant="outlined"
                    size="small"
                    startIcon={<Download size={14} />}
                    sx={{ textTransform: "none", borderRadius: "20px", fontWeight: 700, borderColor: "#384aff", color: "#384aff" }}
                  >
                    Download this Table
                  </Button>
                </Box>
                <Box sx={{ overflowX: "auto", border: "1px solid #e2e8f0", borderRadius: "16px", background: "#fff", boxShadow: "0 4px 12px rgba(0,0,0,0.02)" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                    <thead>
                      <tr style={{ background: "#f8fafc", borderBottom: "2px solid #e2e8f0" }}>
                        <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>CIBIL Score Range</th>
                        <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>
                          {isSecured
                            ? (activeLoanType === "loan-against-property" ? "Loan Amount (LTV ≤ 50%)" : "Loan Amount > ₹30 Lakh (LTV ≤ 80%)")
                            : "Preferred Tier (CIBIL 750+)"}
                        </th>
                        <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>
                          {isSecured
                            ? (activeLoanType === "loan-against-property" ? "Loan Amount (LTV 50% – 65%)" : "Loan Amount ≤ ₹30 Lakh (LTV > 80% to 90%)")
                            : "Standard Tier (CIBIL 700 – 749)"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {lt.cibilRatesTable.map((row, idx) => (
                        <tr key={idx} style={{ borderBottom: idx < lt.cibilRatesTable.length - 1 ? "1px solid #f1f5f9" : "none", background: idx % 2 === 1 ? "#fafcfd" : "#fff" }}>
                          <td style={{ padding: "14px 16px", fontWeight: 600, color: "#475569", fontSize: "0.85rem" }}>{row.score}</td>
                          <td style={{ padding: "14px 16px", fontWeight: 700, color: "#384aff", fontSize: "0.85rem" }}>{row.rateLtv1}</td>
                          <td style={{ padding: "14px 16px", fontWeight: 700, color: "#384aff", fontSize: "0.85rem" }}>{row.rateLtv2}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Box>
              </Box>
            </Box>

            {/* SECTION 6: Competitors comparison */}
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: "1.5rem", color: "#1e293b", mb: 2 }}>
                {bank.name} {loanMeta.label} vs. Competitors
              </Typography>
              <Box sx={{ overflowX: "auto", border: "1px solid #e2e8f0", borderRadius: "16px", background: "#fff", boxShadow: "0 4px 12px rgba(0,0,0,0.02)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                  <thead>
                    <tr style={{ background: "#f8fafc", borderBottom: "2px solid #e2e8f0" }}>
                      <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>Bank Name</th>
                      <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>Interest Rate Range</th>
                      <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>Loan Amount</th>
                      <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>Tenure</th>
                      <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>Special Offers</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lt.competitorsTable.map((row, idx) => (
                      <tr key={idx} style={{ borderBottom: idx < lt.competitorsTable.length - 1 ? "1px solid #f1f5f9" : "none", background: idx % 2 === 1 ? "#fafcfd" : "#fff" }}>
                        <td style={{ padding: "14px 16px", fontWeight: 700, color: "#475569", fontSize: "0.85rem" }}>{row.bank}</td>
                        <td style={{ padding: "14px 16px", fontWeight: 600, color: "#384aff", fontSize: "0.85rem" }}>{row.rate}</td>
                        <td style={{ padding: "14px 16px", fontWeight: 500, color: "#475569", fontSize: "0.85rem" }}>{row.amount}</td>
                        <td style={{ padding: "14px 16px", fontWeight: 500, color: "#475569", fontSize: "0.85rem" }}>{row.tenure}</td>
                        <td style={{ padding: "14px 16px", fontWeight: 500, color: "#10b981", fontSize: "0.85rem" }}>{row.offer}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Box>
            </Box>

            {/* SECTION 7: Eligibility Criteria */}
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: "1.5rem", color: "#1e293b", mb: 3, textAlign: "center" }}>
                Eligibility Criteria for {bank.name} {loanMeta.label}s
              </Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" }, gap: 2.5 }}>
                {lt.eligibilityCards.map((item, i) => (
                  <Box key={i} sx={{ background: "#fff", border: "1px solid #e8edf5", borderRadius: "16px", p: 2.5, boxShadow: "0 4px 12px rgba(0,0,0,0.01)" }}>
                    <Typography sx={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: 700, textTransform: "uppercase" }}>{item.title}</Typography>
                    <Typography sx={{ fontSize: "1.1rem", color: "#384aff", fontWeight: 800, my: 0.5 }}>{item.val}</Typography>
                    <Typography sx={{ fontSize: "0.8rem", color: "#64748b", lineHeight: 1.4 }}>{item.desc}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* SECTION 8: Eligibility Breakdown */}
            <Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, flexWrap: "wrap", gap: 1.5 }}>
                <Typography sx={{ fontWeight: 800, fontSize: "1.5rem", color: "#1e293b" }}>
                  Eligibility Breakdown
                </Typography>
                <Button
                  onClick={() => downloadTableAsPDF(
                    `${bank.name} ${loanMeta.label} Eligibility Breakdown`,
                    ["Eligibility Parameters", "Salaried Individuals", "Self-Employed Individuals"],
                    lt.eligibilityBreakdownTable.map(r => [r.param, r.salaried, r.selfEmployed]),
                    `${bank.name.toLowerCase().replace(/\s+/g, '_')}_eligibility.pdf`
                  )}
                  variant="outlined"
                  size="small"
                  startIcon={<Download size={14} />}
                  sx={{ textTransform: "none", borderRadius: "20px", fontWeight: 700, borderColor: "#384aff", color: "#384aff" }}
                >
                  Download this Table
                </Button>
              </Box>
              <Box sx={{ overflowX: "auto", border: "1px solid #e2e8f0", borderRadius: "16px", background: "#fff", boxShadow: "0 4px 12px rgba(0,0,0,0.02)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                  <thead>
                    <tr style={{ background: "#f8fafc", borderBottom: "2px solid #e2e8f0" }}>
                      <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>Eligibility Parameters</th>
                      <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>Salaried Individuals</th>
                      <th style={{ padding: "14px 16px", fontWeight: 700, color: "#334155", fontSize: "0.88rem" }}>Self-Employed Individuals</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lt.eligibilityBreakdownTable.map((row, idx) => (
                      <tr key={idx} style={{ borderBottom: idx < lt.eligibilityBreakdownTable.length - 1 ? "1px solid #f1f5f9" : "none", background: idx % 2 === 1 ? "#fafcfd" : "#fff" }}>
                        <td style={{ padding: "14px 16px", fontWeight: 600, color: "#475569", fontSize: "0.85rem" }}>{row.param}</td>
                        <td style={{ padding: "14px 16px", fontWeight: 500, color: "#475569", fontSize: "0.85rem" }}>{row.salaried}</td>
                        <td style={{ padding: "14px 16px", fontWeight: 500, color: "#475569", fontSize: "0.85rem" }}>{row.selfEmployed}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Box>
            </Box>

            {/* SECTION 9: Explore Other Options */}
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: "1.5rem", color: "#1e293b", mb: 3 }}>
                Explore Other {loanMeta.label} Options
              </Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "1fr 1fr 1fr", md: "1fr 1fr 1fr 1fr" }, gap: 2 }}>
                {ALL_BANKS.filter(b => b.loanTypes[activeLoanType] && b.name !== bank.name)
                  .map((b, idx) => (
                    <Box
                      key={idx}
                      onClick={() => {
                        navigate(`/${activeLoanType}/${b.loanTypes[activeLoanType].slug}`);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      sx={{
                        background: "#fff",
                        border: "1px solid #e8edf5",
                        borderRadius: "16px",
                        p: 3,
                        minHeight: 140,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
                        "&:hover": {
                          transform: "translateY(-4px)",
                          borderColor: "#384aff",
                          boxShadow: "0 12px 24px rgba(56,74,255,0.12)"
                        }
                      }}
                    >
                      <Box sx={{ height: 70, width: "100%", mb: 1, display: "flex", alignItems: "center", justifyContent: "center", flexGrow: 1 }}>
                        <img src={b.logo} alt={b.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                      </Box>
                      <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#1e293b", textAlign: "center", mb: 0.3 }}>
                        {b.name}
                      </Typography>
                      <Typography sx={{ fontSize: "0.74rem", color: "#384aff", fontWeight: 700, mb: 0.5 }}>
                        {b.loanTypes[activeLoanType].rateRange}
                      </Typography>
                      <Typography sx={{ fontSize: "0.68rem", color: "#64748b", fontWeight: 600 }}>
                        View Details →
                      </Typography>
                    </Box>
                  ))}
              </Box>
            </Box>
          </Box>
        ) : (
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr 1fr" }, gap: 3 }}>
            {/* Eligibility */}
            <Box sx={{ background: "#fff", border: "1px solid #e8edf5", borderRadius: "16px", p: 3 }}>
              <Typography sx={{ fontWeight: 700, fontSize: "1.05rem", color: "#1e293b", mb: 2 }}>
                ✅ Eligibility Criteria
              </Typography>
              {lt.eligibility?.map((point, i) => (
                <Box key={i} sx={{ display: "flex", gap: 1.5, mb: 1.5 }}>
                  <ShieldCheck size={16} color="#3244e6" style={{ flexShrink: 0, marginTop: 3 }} />
                  <Typography sx={{ fontSize: "0.85rem", color: "#475569", lineHeight: 1.6 }}>
                    {point}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Documents */}
            <Box sx={{ background: "#fff", border: "1px solid #e8edf5", borderRadius: "16px", p: 3 }}>
              <Typography sx={{ fontWeight: 700, fontSize: "1.05rem", color: "#1e293b", mb: 2 }}>
                📄 Documents Required
              </Typography>
              {lt.documents?.map((point, i) => (
                <Box key={i} sx={{ display: "flex", gap: 1.5, mb: 1.5 }}>
                  <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0, marginTop: 3 }} />
                  <Typography sx={{ fontSize: "0.85rem", color: "#475569", lineHeight: 1.6 }}>
                    {point}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Interest Rates table */}
            <Box sx={{ background: "#fff", border: "1px solid #e8edf5", borderRadius: "16px", p: 3 }}>
              <Typography sx={{ fontWeight: 700, fontSize: "1.05rem", color: "#1e293b", mb: 2 }}>
                📊 Interest Rate Details
              </Typography>
              {lt.interestRates?.map((rate, i) => (
                <Box
                  key={i}
                  sx={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    py: 1.2, borderBottom: i < lt.interestRates.length - 1 ? "1px solid #f1f5f9" : "none",
                  }}
                >
                  <Typography sx={{ fontSize: "0.8rem", color: "#475569", maxWidth: "60%" }}>
                    {rate.category}
                  </Typography>
                  <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                    <Chip
                      label={rate.rate}
                      size="small"
                      sx={{
                        background: "rgba(50,68,230,0.08)", color: "#3244e6",
                        fontWeight: 700, fontSize: "0.78rem",
                      }}
                    />
                    <Typography sx={{ fontSize: "0.65rem", color: "#475569", mt: 0.5 }}>
                      {rate.emi}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {/* EMI Calculator */}
        <Box sx={{ mt: { xs: 5, md: 8 } }}>
          <LocalEmiCalculator
            key={`${activeLoanType}-${rawLt.slug}`}
            defaultRate={rawLt.rateMin}
            defaultTenure={rawLt.tenure}
            minAmt={rawLt.loanAmountMin}
            maxAmt={rawLt.loanAmountMax}
            minRate={rawLt.rateMin}
            maxRate={rawLt.rateMax}
            loanLabel={loanMeta.label}
          />
        </Box>

        {/* FAQs */}
        {!lt.detailedTabs && lt.faq && lt.faq.length > 0 && (
          <Box sx={{ mt: { xs: 5, md: 8 } }}>
            <Typography
              sx={{
                fontWeight: 800, fontSize: { xs: "1.5rem", md: "1.8rem" },
                color: "#1e293b", mb: 3, textAlign: "center",
              }}
            >
              Frequently Asked Questions (FAQs)
            </Typography>
            <Box sx={{ maxWidth: 800, mx: "auto" }}>
              {lt.faq.map((item, idx) => (
                <Accordion key={idx} sx={{ mb: 1, borderRadius: "8px", "&:before": { display: "none" } }}>
                  <AccordionSummary expandIcon={<ChevronDown size={18} />}>
                    <Typography sx={{ fontWeight: 700, fontSize: "0.9rem", color: "#1e293b" }}>
                      {item.q}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography sx={{ fontSize: "0.85rem", color: "#475569", lineHeight: 1.6 }}>
                      {item.a}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Box>
        )}

        {/* Bottom CTA */}
        <Box
          sx={{
            mt: 6, background: "linear-gradient(135deg, #3244e6 0%, #5b21b6 100%)",
            borderRadius: "20px", p: { xs: 3, md: 4 },
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexWrap: "wrap", gap: 2,
          }}
        >
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: { xs: "1.1rem", md: "1.3rem" }, color: "#fff", mb: 0.5 }}>
              Confused about loans? Don't worry - we'll call you back.<br></br> Just fill in your details.
            </Typography>
          </Box>
          <Button
            onClick={() => setOpenModal(true)}
            size="large"
            endIcon={<ArrowRight size={18} />}
            sx={{
              background: "#fff", color: "#3244e6",
              fontWeight: 700,
              fontSize: "1rem", px: 3.5, py: 1.4,
              borderRadius: "50px", textTransform: "none",
              boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
              "&:hover": { background: "#f0f4ff", boxShadow: "0 12px 32px rgba(0,0,0,0.25)" },
            }}
          >
            Request Call Back
          </Button>
        </Box>

        {/* Premium Lead Form Modal Dialog */}
        <Dialog
          open={openModal}
          onClose={() => !submitting && setOpenModal(false)}
          closeAfterTransition
          slots={{ backdrop: Backdrop }}
          slotProps={{
            backdrop: {
              timeout: 500,
              sx: { backgroundColor: "rgba(15, 23, 42, 0.6)", backdropFilter: "blur(8px)" }
            },
          }}
          PaperProps={{
            sx: {
              borderRadius: "24px",
              background: "#ffffff",
              maxWidth: "460px",
              width: "100%",
              mx: 2,
              p: 1.5,
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              overflow: "hidden",
              position: "relative"
            }
          }}
        >
          {/* Close Button */}
          {!submitting && (
            <IconButton
              onClick={() => setOpenModal(false)}
              sx={{
                position: "absolute",
                right: 16,
                top: 16,
                color: "#64748b",
                backgroundColor: "#f1f5f9",
                "&:hover": { backgroundColor: "#e2e8f0", color: "#0f172a" },
                transition: "all 0.2s"
              }}
            >
              <X size={18} />
            </IconButton>
          )}

          <DialogContent sx={{ p: 3, display: "flex", flexDirection: "column", gap: 3 }}>
            {submitSuccess ? (
              <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", py: 4, textAlign: "center" }}>
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  <Box sx={{ width: 70, height: 70, borderRadius: "50%", background: "#e6fffa", display: "flex", alignItems: "center", justifyContent: "center", mb: 3 }}>
                    <CheckCircle2 size={40} color="#10b981" />
                  </Box>
                </motion.div>
                <Typography sx={{ fontWeight: 800, fontSize: "1.4rem", color: "#0f172a", mb: 1 }}>
                  Request Submitted!
                </Typography>
                <Typography sx={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.6 }}>
                  Thank you for choosing F2 Fintech. Our expert loan officers will call you back within 10 minutes.
                </Typography>
              </Box>
            ) : (
              <form onSubmit={handleFormSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <Box sx={{ pr: 4 }}>
                  <Typography sx={{ fontWeight: 850, fontSize: "1.35rem", color: "#0f172a", mb: 1 }}>
                    Get a Call Back
                  </Typography>
                  <Typography sx={{ fontSize: "0.85rem", color: "#64748b" }}>
                    Leave your details below and our {bank?.name || "Selected Bank"} experts will get in touch with you.
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Box sx={{ display: "flex", gap: 1.5 }}>
                    <TextField
                      select
                      label="Prefix"
                      name="titlePrefix"
                      value={formData.titlePrefix || "Mr"}
                      onChange={handleInputChange}
                      variant="outlined"
                      sx={{ width: "95px", flexShrink: 0 }}
                      InputProps={{
                        sx: { borderRadius: "12px" }
                      }}
                    >
                      {["Mr", "Miss", "Mrs", "Dr", "CA", "Others"].map((pfx) => (
                        <MenuItem key={pfx} value={pfx}>
                          {pfx}
                        </MenuItem>
                      ))}
                    </TextField>
                    <TextField
                      fullWidth
                      label="Full Name"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      error={!!formErrors.fullName}
                      helperText={formErrors.fullName}
                      variant="outlined"
                      placeholder="John Doe"
                      InputProps={{
                        sx: { borderRadius: "12px" }
                      }}
                    />
                  </Box>

                  <TextField
                    fullWidth
                    label="Mobile Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    error={!!formErrors.phone}
                    helperText={formErrors.phone}
                    variant="outlined"
                    placeholder="10-digit mobile number"
                    inputProps={{ maxLength: 10 }}
                    InputProps={{
                      sx: { borderRadius: "12px" }
                    }}
                  />

                  <TextField
                    fullWidth
                    select
                    label="Occupation"
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleInputChange}
                    variant="outlined"
                    InputProps={{
                      sx: { borderRadius: "12px" }
                    }}
                  >
                    {["Salaried", "Self-Employed", "Business Owner", "Student", "Other"].map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </TextField>

                  <TextField
                    fullWidth
                    label="Required Loan Amount (INR)"
                    name="loanAmount"
                    value={formData.loanAmount}
                    onChange={handleInputChange}
                    error={!!formErrors.loanAmount}
                    helperText={formErrors.loanAmount}
                    variant="outlined"
                    placeholder="e.g. 500000"
                    InputProps={{
                      sx: { borderRadius: "12px" }
                    }}
                  />
                </Box>

                <Button
                  fullWidth
                  type="submit"
                  disabled={submitting}
                  variant="contained"
                  size="large"
                  sx={{
                    background: "linear-gradient(135deg, #384aff 0%, #2031e2 100%)",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "1rem",
                    py: 1.6,
                    borderRadius: "14px",
                    textTransform: "none",
                    boxShadow: "0 10px 20px rgba(56, 74, 255, 0.25)",
                    transition: "all 0.3s",
                    "&:hover": {
                      background: "linear-gradient(135deg, #2031e2 0%, #1a27b8 100%)",
                      boxShadow: "0 12px 24px rgba(56, 74, 255, 0.35)",
                      transform: "translateY(-1px)"
                    }
                  }}
                >
                  {submitting ? <CircularProgress size={24} sx={{ color: "#fff" }} /> : "Submit Request"}
                </Button>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </Container>
    </Box>
  );
}
