"use client";

import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Paper,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Menu,
  MenuItem,
  Slider,
  InputAdornment,
  FilledInput,
} from "@mui/material";
import {
  ExpandMore as ExpandMoreIcon,
  Calculate as CalculateIcon,
  Download as DownloadIcon,
  ArrowDropDown as ArrowDropDownIcon,
} from "@mui/icons-material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import ButtonComp from "../common/button/Button";
import LoanComparisonSection from "../offer/LoanComparisonSection";
import LoanHeroBanner from "../common/LoanHeroBanner";

const theme = createTheme({
  palette: {
    primary: {
      main: "#3244e6",
    },
    secondary: {
      main: "#3244e6",
    },
  },
  typography: {
    fontFamily: "'Poppins', sans-serif",
  },
});

const MIN_AMOUNT = 500000;
const MAX_AMOUNT = 300000000; // 30 Crore
const MIN_TENURE = 12;
const MAX_TENURE = 360; // 30 years
const MIN_RATE = 7.5;
const MAX_RATE = 12.75;

const UPDATED_HOME_LOAN_SLAB_RATES = [
  { bank: "Central Bank of India", slug: "central-bank-of-india-home-loans", upto30: "7.75 – 9.9", slab30to75: "7.75 – 9.9", above75: "7.75 – 9.9" },
  { bank: "Bank of Maharashtra", slug: "bank-of-maharashtra-home-loans", upto30: "7.75 – 10.4", slab30to75: "7.75 – 10.4", above75: "7.75 – 10.4" },
  { bank: "Union Bank of India", slug: "union-bank-of-india-home-loans", upto30: "7.85 – 10.35", slab30to75: "7.85 – 10.35", above75: "7.85 – 10.35" },
  { bank: "Bank of India", slug: "bank-of-india-home-loans", upto30: "7.85 – 10.75", slab30to75: "7.85 – 10.75", above75: "7.85 – 11.0" },
  { bank: "Indian Bank", slug: "indian-bank-home-loans", upto30: "7.85 onwards", slab30to75: "7.85 onwards", above75: "7.85 onwards" },
  { bank: "Bank of Baroda", slug: "bank-of-baroda-home-loans", upto30: "7.90 onwards", slab30to75: "7.90 onwards", above75: "7.90 onwards" },
  { bank: "UCO Bank", slug: "uco-bank-home-loans", upto30: "7.90 – 10.0", slab30to75: "7.90 – 10.0", above75: "7.90 – 10.0" },
  { bank: "Indian Overseas Bank", slug: "indian-overseas-bank-home-loans", upto30: "7.95 onwards", slab30to75: "7.95 onwards", above75: "7.95 onwards" },
  { bank: "SBI (State Bank of India)", slug: "state-bank-of-india-home-loans", upto30: "8.00 onwards", slab30to75: "8.00 onwards", above75: "8.00 onwards" },
  { bank: "Punjab National Bank (PNB)", slug: "punjab-national-bank-home-loans", upto30: "8.00 – 10.0", slab30to75: "7.95 – 9.9", above75: "7.95 – 9.9" },
  { bank: "Canara Bank", slug: "canara-bank-home-loans", upto30: "8.00 – 10.75", slab30to75: "8.00 – 10.75", above75: "7.90 – 10.65" },
  { bank: "Punjab & Sind Bank", slug: "punjab-and-sind-bank-home-loans", upto30: "8.10 – 12.0", slab30to75: "8.10 – 12.0", above75: "8.10 – 12.0" },
];

const PRIMARY = "#3244e6";
const TEAL = "#3DC8BA";

const sliderSx = {
  color: PRIMARY,
  height: 8,
  padding: "13px 0",
  "& .MuiSlider-rail": { backgroundColor: "#E2E5FF", opacity: 1 },
  "& .MuiSlider-track": { backgroundColor: PRIMARY, border: "none" },
  "& .MuiSlider-thumb": {
    width: 24,
    height: 24,
    backgroundColor: "#fff",
    border: `2px solid ${PRIMARY}`,
    boxShadow: "0 0 0 4px rgba(50, 68, 230, 0.1)",
    "&::before": {
      display: "none",
    },
    "&:hover, &.Mui-active": {
      boxShadow: "0 0 0 8px rgba(50, 68, 230, 0.2)",
    },
  },
};

const inputSx = (width = 130) => ({
  width,
  background: "#fff",
  borderRadius: "8px",
  border: "1.5px solid #EAEAEA",
  "& input": {
    padding: "7px 10px",
    fontWeight: 700,
    fontSize: "1.05rem",
    color: PRIMARY,
    textAlign: "right",
  },
});

function DonutChart({ principal, interestAmt, total, size = 220 }) {
  const r = size * 0.35;
  const sw = size * 0.07;
  const circ = 2 * Math.PI * r;
  const safe = total > 0 ? total : 1;
  const pDash = (principal / safe) * circ;
  const iDash = (interestAmt / safe) * circ;
  const cx = size / 2;
  const cy = size / 2;

  return (
    <Box sx={{ position: "relative", width: size, height: size, mx: "auto" }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: "rotate(-90deg)", display: "block" }}
      >
        {/* grey background ring */}
        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke="#F1F3F9"
          strokeWidth={sw}
        />
        {/* principal arc */}
        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={PRIMARY}
          strokeWidth={sw}
          strokeDasharray={`${Math.max(0, pDash - 2)} ${circ}`}
          strokeLinecap="butt"
        />
        {/* interest arc */}
        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={TEAL}
          strokeWidth={sw}
          strokeDasharray={`${Math.max(0, iDash - 2)} ${circ}`}
          strokeDashoffset={-pDash}
          strokeLinecap="butt"
        />
      </svg>
      {/* center label */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          px: 1,
        }}
      >
        <Typography sx={{ fontSize: "0.75rem", color: "text.secondary", fontWeight: 500, textTransform: "uppercase", letterSpacing: 0.5 }}>
          Total Payable
        </Typography>
        <Typography
          sx={{
            fontSize: size > 250 ? "1.4rem" : "1.15rem",
            fontWeight: 700,
            color: "#1e293b",
            mt: 0.5,
          }}
        >
          ₹{Number(total).toLocaleString("en-IN")}
        </Typography>
      </Box>
    </Box>
  );
}

function SliderRow({ label, value, min, max, step, minLabel, maxLabel, onChange, onInputChange, adornStart, adornEnd, inputWidth = 140 }) {
  return (
    <Box sx={{ mb: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5, flexWrap: "wrap", gap: 1 }}>
        <Typography sx={{ fontWeight: 600, fontSize: "1rem", color: "#1e293b" }}>
          {label}
        </Typography>
        <FilledInput
          value={value === 0 ? "" : value}
          onChange={onInputChange}
          disableUnderline
          startAdornment={adornStart && <InputAdornment position="start" sx={{ color: PRIMARY, fontWeight: 600, mr: 0.5 }}>{adornStart}</InputAdornment>}
          endAdornment={adornEnd && <InputAdornment position="end" sx={{ color: "#555", ml: 0.5, fontSize: "0.9rem" }}>{adornEnd}</InputAdornment>}
          inputProps={{ "aria-label": label, style: { textAlign: "right", padding: "7px 8px" } }}
          sx={inputSx(inputWidth)}
        />
      </Box>
      <Slider
        value={typeof value === 'string' ? (parseFloat(value) || 0) : value}
        min={min}
        max={max}
        step={step}
        onChange={onChange}
        aria-label={label}
        sx={sliderSx}
      />
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 0.2 }}>
        <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 500 }}>{minLabel}</Typography>
        <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 500 }}>{maxLabel}</Typography>
      </Box>
    </Box>
  );
}

const HomeLoanPage = ({ onSwitchLoanType, isOfferView = false }) => {
  const [loanAmount, setLoanAmount] = useState(2500000);
  const [tenure, setTenure] = useState(240);
  const [interestRate, setInterestRate] = useState(7.75);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
  });

  // Safe Calculator functions
  const calculateEMI = (principal, rate, tenure) => {
    if (!principal || !rate || !tenure) return 0;
    const monthlyRate = rate / (12 * 100);
    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
      (Math.pow(1 + monthlyRate, tenure) - 1);
    return Math.round(emi) || 0;
  };

  const numericRate = typeof interestRate === "string" ? parseFloat(interestRate) || 0 : interestRate;
  const emi = calculateEMI(loanAmount, numericRate, tenure);
  const totalAmount = emi * tenure;
  const totalInterest = Math.max(0, totalAmount - loanAmount);

  // Generate amortization table (first 12 months for preview)
  const generateAmortizationTable = () => {
    const monthlyRate = numericRate / (12 * 100);
    let balance = loanAmount;
    const table = [];

    for (let i = 1; i <= Math.min(12, tenure); i++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = emi - interestPayment;
      balance = balance - principalPayment;

      table.push({
        month: i,
        emi: emi,
        principal: Math.round(principalPayment),
        interest: Math.round(interestPayment),
        balance: Math.max(0, Math.round(balance)),
      });
    }
    return table;
  };

  const amortizationTable = generateAmortizationTable();

  const handleAmountInput = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    const num = val === "" ? 0 : parseInt(val, 10);
    setLoanAmount(Math.min(num, MAX_AMOUNT));
  };

  const handleTenureInput = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    const num = val === "" ? 0 : parseInt(val, 10);
    setTenure(Math.min(num, MAX_TENURE));
  };

  const handleRateInput = (e) => {
    const val = e.target.value;
    if (val === "") {
      setInterestRate(0);
      return;
    }
    if (val.endsWith(".")) {
      setInterestRate(val);
      return;
    }
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setInterestRate(Math.min(num, MAX_RATE));
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const downloadCSV = () => {
    const monthlyRate = numericRate / (12 * 100);
    let balance = loanAmount;
    let csvContent = "Month,EMI,Principal,Interest,Balance\n";

    for (let i = 1; i <= tenure; i++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = emi - interestPayment;
      balance = balance - principalPayment;

      csvContent += `${i},${emi},${Math.round(principalPayment)},${Math.round(
        interestPayment
      )},${Math.max(0, Math.round(balance))}\n`;
    }

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "home-loan-amortization.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const lenders = [
    { name: "SBI Home Loans", specialty: "8.00% onwards, up to 90% LTV", logo: "/sbi_logo.webp" },
    { name: "HDFC Home Loans", specialty: "7.70% – 9.45% p.a., doorstep service", logo: "/hdfc.svg" },
    { name: "LIC Housing", specialty: "Long tenure up to 30 years", logo: "/lic_housing.webp" },
    { name: "PNB Housing", specialty: "Quick sanction TAT, up to 30 yrs", logo: "/pnb_housing.webp" },
    { name: "ICICI Home Loans", specialty: "7.75% – 9.75% p.a., balance transfer", logo: "/icici.svg" },
  ];

  const faqs = [
    {
      question: "How much can I borrow against my income?",
      answer:
        "Typically, you can borrow up to 80-90% of the property value. Your loan eligibility is calculated based on your income, existing obligations, and FOIR (typically 40-50% of net income). Higher income and good credit score can increase eligibility.",
    },
    {
      question: "What is FOIR and how does it affect me?",
      answer:
        "FOIR (Fixed Obligation to Income Ratio) is the percentage of your monthly income that goes towards loan EMIs. Most lenders prefer FOIR below 40-50%. Lower FOIR means higher loan eligibility and better interest rates.",
    },
    {
      question: "Balance transfer vs top-up - when to use?",
      answer:
        "Balance transfer helps reduce EMI with lower interest rates from a new lender. Top-up provides additional funds at home loan rates (lower than personal loans). Use BT for rate reduction, top-up for additional funding needs.",
    },
    {
      question: "What documents are needed for property verification?",
      answer:
        "Property documents include Agreement to Sell, Chain of Title, Approved Building Plan, NOC from Builder/Society, Property Tax receipts, and Encumbrance Certificate. Legal and technical verification is mandatory.",
    },
    {
      question: "Typical time for sanction and disbursal?",
      answer:
        "Home loan sanction typically takes 7-15 days with complete documentation. Disbursal happens in stages - after agreement execution, construction milestones, and final completion. Ready property loans disburse faster than under-construction.",
    },
  ];

  const homeLoanFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <ThemeProvider theme={theme}>
      <Helmet>
        <title>Home Loan | ₹5 Lakh – ₹30 Crore | Rates From 7.50% p.a. | F2 Fintech</title>
        <meta
          name="description"
          content="Apply for a home loan from ₹5 Lakh to ₹30 Crore with F2 Fintech. Up to 90% LTV, tenures up to 30 years, and interest rates starting 7.50% p.a. across leading banks and NBFCs."
        />
        <meta name="keywords" content="home loan, housing loan, home loan india, low interest home loan, home loan EMI calculator" />
        {!isOfferView && <link rel="canonical" href="https://f2fintech.com/home-loan" />}
        <meta property="og:title" content="Home Loan | ₹5 Lakh – ₹30 Crore | Rates From 7.50% p.a. | F2 Fintech" />
        <meta property="og:description" content="Apply for a home loan from ₹5 Lakh to ₹30 Crore with F2 Fintech. Up to 90% LTV, tenures up to 30 years, and interest rates starting 7.50% p.a. across leading banks and NBFCs." />
        {!isOfferView && <meta property="og:url" content="https://f2fintech.com/home-loan" />}
        <script type="application/ld+json">{JSON.stringify(homeLoanFaqSchema)}</script>
      </Helmet>
      <Box sx={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
        {/* Visually hidden H1 for SEO compliance */}
        <Typography
          variant="h1"
          sx={{
            position: "absolute",
            width: "1px",
            height: "1px",
            padding: 0,
            margin: "-1px",
            overflow: "hidden",
            clip: "rect(0, 0, 0, 0)",
            border: 0,
          }}
        >
          Home Loans Online - Lowest Interest Rates & Flexible Tenures
        </Typography>

        {/* Hero Section */}
        <LoanHeroBanner
          mobileImage="/new/home-loan-banner-mobile.webp"
          desktopImage="/new/home-loan-banner.webp"
          seoTitle="Home Loans Made Affordable - ₹5 Lakh to ₹30 Crore Across India"
          seoDescription="Compare home loan offers from leading banks and NBFCs starting 7.50% p.a., up to 90% LTV, and tenures up to 30 years."
        />

        {/* Loan Comparison Hub Section */}
        <LoanComparisonSection loanType="home-loans" embedded onLoanTypeChange={onSwitchLoanType} />

        {/* Updated Bank-Wise & Slab-Wise Home Loan Interest Rates Table */}
        <Box component="section" aria-labelledby="slab-rates-heading" sx={{ py: { xs: 4, md: 6 } }}>
          <Container maxWidth="lg">
            <Box sx={{ textAlign: "center", mb: { xs: 3, md: 4 } }}>
              <Typography
                variant="h2"
                id="slab-rates-heading"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1.6rem", md: "2.3rem" },
                  color: PRIMARY,
                  mb: 1,
                }}
              >
                Updated Home Loan Interest Rates (% p.a.)
              </Typography>
              <Typography sx={{ color: "text.secondary", fontSize: { xs: "0.9rem", md: "1rem" } }}>
                Compare slab-wise public sector bank home loan interest rates across loan amounts
              </Typography>
            </Box>

            <TableContainer
              component={Paper}
              sx={{
                borderRadius: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0px 10px 30px rgba(50, 68, 230, 0.06)",
                overflowX: "auto",
              }}
            >
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#0f2c64" }}>
                    <TableCell sx={{ color: "#ffffff", fontWeight: 700, fontSize: "0.95rem", py: 2 }}>
                      Bank / Lender
                    </TableCell>
                    <TableCell align="center" sx={{ color: "#ffffff", fontWeight: 700, fontSize: "0.9rem", py: 2 }}>
                      Upto ₹30 Lakh
                    </TableCell>
                    <TableCell align="center" sx={{ color: "#ffffff", fontWeight: 700, fontSize: "0.9rem", py: 2 }}>
                      ₹30 – 75 Lakh
                    </TableCell>
                    <TableCell align="center" sx={{ color: "#ffffff", fontWeight: 700, fontSize: "0.9rem", py: 2 }}>
                      Above ₹75 Lakh
                    </TableCell>
                    <TableCell align="right" sx={{ color: "#ffffff", fontWeight: 700, fontSize: "0.9rem", py: 2 }}>
                      Action
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {UPDATED_HOME_LOAN_SLAB_RATES.map((row, idx) => (
                    <TableRow
                      key={row.slug}
                      sx={{
                        backgroundColor: idx % 2 === 1 ? "#f8faff" : "#ffffff",
                        "&:hover": { backgroundColor: "#eef2ff" },
                      }}
                    >
                      <TableCell sx={{ fontWeight: 700, color: "#1e293b", fontSize: "0.92rem" }}>
                        <RouterLink
                          to={`/home-loans/${row.slug}`}
                          style={{ color: "#1e293b", textDecoration: "none" }}
                        >
                          {row.bank}
                        </RouterLink>
                      </TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600, color: "#0f172a", fontSize: "0.9rem", whiteSpace: "nowrap" }}>
                        {row.upto30}
                      </TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600, color: "#0f172a", fontSize: "0.9rem", whiteSpace: "nowrap" }}>
                        {row.slab30to75}
                      </TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600, color: "#0f172a", fontSize: "0.9rem", whiteSpace: "nowrap" }}>
                        {row.above75}
                      </TableCell>
                      <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                        <Button
                          component={RouterLink}
                          to={`/home-loans/${row.slug}`}
                          size="small"
                          variant="outlined"
                          sx={{
                            borderRadius: "999px",
                            textTransform: "none",
                            fontWeight: 600,
                            borderColor: PRIMARY,
                            color: PRIMARY,
                            fontSize: "0.78rem",
                            px: 1.8,
                          }}
                        >
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Container>
        </Box>

        {/* Calculator Section */}
        <Box component="section" id="calculator-section" aria-labelledby="calculator-heading" sx={{ py: { xs: 4, md: 8 } }}>
          <Container maxWidth="lg">
            <Typography
              variant="h2"
              id="calculator-heading"
              sx={{
                textAlign: "center",
                mb: { xs: 3, md: 6 },
                fontWeight: 650,
                fontSize: { xs: "1.8rem", md: "3rem" },
                color: PRIMARY,
              }}
            >
              <CalculateIcon sx={{ mr: 2, fontSize: "inherit", verticalAlign: "middle" }} />
              Home Loan Calculator
            </Typography>

            <Paper
              sx={{
                p: { xs: 3, md: 5 },
                boxShadow: "0px 10px 30px rgba(50, 68, 230, 0.06)",
                borderRadius: "24px",
                border: "1px solid #eef0fc",
              }}
            >
              <Grid container spacing={4} alignItems="center" sx={{ mb: 4 }}>
                <Grid item xs={12} md={7}>
                  <SliderRow
                    label="Loan Amount"
                    value={loanAmount}
                    min={MIN_AMOUNT}
                    max={MAX_AMOUNT}
                    step={500000}
                    adornStart="₹"
                    minLabel="₹5 Lakh"
                    maxLabel="₹30 Crore"
                    onChange={(_, v) => setLoanAmount(v)}
                    onInputChange={handleAmountInput}
                  />

                  <SliderRow
                    label="Tenure"
                    value={tenure}
                    min={MIN_TENURE}
                    max={MAX_TENURE}
                    step={12}
                    adornEnd="months"
                    minLabel="12 months"
                    maxLabel="360 months (30 Years)"
                    onChange={(_, v) => setTenure(v)}
                    onInputChange={handleTenureInput}
                  />

                  <SliderRow
                    label="Interest Rate"
                    value={interestRate}
                    min={MIN_RATE}
                    max={MAX_RATE}
                    step={0.05}
                    adornEnd="% p.a."
                    minLabel="7.50% p.a."
                    maxLabel="12.75% p.a."
                    onChange={(_, v) => setInterestRate(v)}
                    onInputChange={handleRateInput}
                  />
                </Grid>

                <Grid item xs={12} md={5}>
                  <Card
                    sx={{
                      backgroundColor: "#f8f9fe",
                      border: "1px solid #eef0fc",
                      p: { xs: 3, sm: 4 },
                      borderRadius: "20px",
                      boxShadow: "none",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 3,
                    }}
                  >
                    <Typography variant="h5" sx={{ fontWeight: 700, color: "#1e293b", alignSelf: "flex-start", fontSize: "1.25rem" }}>
                      EMI Breakdown
                    </Typography>

                    <DonutChart
                      principal={loanAmount}
                      interestAmt={totalInterest}
                      total={totalAmount}
                      size={220}
                    />

                    {/* Legend / Breakdown List */}
                    <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 1.5 }}>
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Box sx={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: PRIMARY, mr: 1.5 }} />
                          <Typography sx={{ color: "text.secondary", fontSize: "0.88rem", fontWeight: 500 }}>Principal Amount</Typography>
                        </Box>
                        <Typography sx={{ fontWeight: 700, color: "#1e293b", fontSize: "0.95rem" }}>
                          ₹{loanAmount.toLocaleString("en-IN")}
                        </Typography>
                      </Box>

                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Box sx={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: TEAL, mr: 1.5 }} />
                          <Typography sx={{ color: "text.secondary", fontSize: "0.88rem", fontWeight: 500 }}>Total Interest</Typography>
                        </Box>
                        <Typography sx={{ fontWeight: 700, color: "#1e293b", fontSize: "0.95rem" }}>
                          ₹{totalInterest.toLocaleString("en-IN")}
                        </Typography>
                      </Box>

                      <Divider sx={{ my: 0.5, borderColor: "#eef0fc" }} />

                      <Box sx={{ width: "100%", textAlign: "center", py: 2, px: 2, backgroundColor: "white", borderRadius: "12px", border: "1px dashed #3244e6" }}>
                        <Typography sx={{ color: "text.secondary", fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, mb: 0.5 }}>
                          Monthly EMI
                        </Typography>
                        <Typography variant="h4" sx={{ color: PRIMARY, fontWeight: 700 }}>
                          ₹{emi.toLocaleString("en-IN")}
                        </Typography>
                      </Box>
                    </Box>

                    <Button
                      variant="contained"
                      onClick={downloadCSV}
                      startIcon={<DownloadIcon />}
                      fullWidth
                      sx={{
                        py: 1.5,
                        fontWeight: 600,
                        borderRadius: "12px",
                        textTransform: "none",
                        backgroundColor: PRIMARY,
                        boxShadow: `0px 4px 12px ${PRIMARY}25`,
                        "&:hover": {
                          backgroundColor: "#2536c4",
                          boxShadow: `0px 6px 16px ${PRIMARY}40`,
                        }
                      }}
                    >
                      Download Amortization CSV
                    </Button>
                  </Card>
                </Grid>
              </Grid>

              {/* Amortization Table Preview */}
              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: "#1e293b" }}>
                  Amortization Table (First 12 Months)
                </Typography>
                <TableContainer component={Paper} sx={{ borderRadius: "12px", border: "1px solid #eef0fc", boxShadow: "none" }}>
                  <Table size="small">
                    <TableHead sx={{ backgroundColor: "#f8f9ff" }}>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 600 }}>Month</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 600 }}>EMI (₹)</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 600 }}>Principal (₹)</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 600 }}>Interest (₹)</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 600 }}>Balance (₹)</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {amortizationTable.map((row) => (
                        <TableRow key={row.month} sx={{ "&:hover": { backgroundColor: "#fbfbfe" } }}>
                          <TableCell>{row.month}</TableCell>
                          <TableCell align="right">
                            {row.emi.toLocaleString("en-IN")}
                          </TableCell>
                          <TableCell align="right">
                            {row.principal.toLocaleString("en-IN")}
                          </TableCell>
                          <TableCell align="right">
                            {row.interest.toLocaleString("en-IN")}
                          </TableCell>
                          <TableCell align="right">
                            {row.balance.toLocaleString("en-IN")}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            </Paper>
          </Container>
        </Box>

        {/* Partner Lenders */}
        <Container component="section" aria-labelledby="partner-lenders-heading" maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
          <Typography
            variant="h2"
            id="partner-lenders-heading"
            sx={{
              textAlign: "center",
              fontSize: { xs: "1.8rem", md: "3rem" },
              mb: { xs: 3, md: 6 },
              fontWeight: 650,
              color: PRIMARY,
            }}
          >
            Partner Lenders
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 3,
              justifyContent: "center",
              alignItems: "stretch",
            }}
          >
            {lenders.map((lender, index) => (
              <Box
                key={index}
                sx={{
                  flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 16px)", md: "1 1 calc(20% - 20px)" },
                  minWidth: { xs: "100%", sm: "240px", md: "180px" },
                  maxWidth: { md: "220px" },
                  p: 3,
                  border: "1px solid #eef0fc",
                  borderRadius: "16px",
                  backgroundColor: "white",
                  boxShadow: "0 4px 12px rgba(50, 68, 230, 0.02)",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 8px 24px rgba(50, 68, 230, 0.08)",
                    borderColor: PRIMARY,
                    transform: "translateY(-4px)",
                    "& img": {
                      transform: "scale(1.05)",
                    },
                    "& .lender-name": {
                      color: PRIMARY,
                    }
                  },
                }}
              >
                <Box
                  sx={{
                    height: "55px",
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 1.5,
                  }}
                >
                  <img
                    src={lender.logo}
                    alt={`${lender.name} logo`}
                    style={{
                      maxHeight: "100%",
                      maxWidth: "95%",
                      objectFit: "contain",
                      mixBlendMode: "multiply",
                      transition: "transform 0.3s ease",
                    }}
                  />
                </Box>
                <Typography
                  variant="h6"
                  className="lender-name"
                  sx={{
                    fontWeight: 700,
                    color: "#1e293b",
                    transition: "color 0.2s ease",
                    mb: 1,
                    fontSize: "1rem",
                  }}
                >
                  {lender.name}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.4 }}>
                  {lender.specialty}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>

        {/* Download Brochure Section */}
        {/* <Box component="section" aria-labelledby="brochure-heading" sx={{ py: { xs: 4, md: 8 } }}>
          <Container maxWidth="lg">
            <Card
              sx={{
                p: { xs: 4, md: 6 },
                boxShadow: "0px 15px 40px rgba(50, 68, 230, 0.08)",
                borderRadius: "24px",
                border: "1px solid #eef0fc",
                background: "linear-gradient(135deg, #ffffff 0%, #f9faff 100%)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Grid container spacing={4} alignItems="center">
                <Grid item xs={12} md={6} sx={{ textAlign: "left" }}>
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 1,
                      px: 2,
                      py: 0.5,
                      borderRadius: "20px",
                      backgroundColor: "#eef0fc",
                      color: PRIMARY,
                      fontWeight: 600,
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: 1,
                      mb: 2,
                    }}
                  >
                    <DownloadIcon sx={{ fontSize: "1rem" }} />
                    Free Handbook
                  </Box>
                  <Typography
                    variant="h2"
                    id="brochure-heading"
                    sx={{
                      fontSize: { xs: "1.75rem", md: "2.25rem" },
                      fontWeight: 700,
                      color: "#1e293b",
                      mb: 2,
                      lineHeight: 1.3,
                    }}
                  >
                    Download Home Loan Handbook
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ color: "text.secondary", mb: 3, lineHeight: 1.6 }}
                  >
                    Uncover critical insights, standard eligibility rules, essential checklist of documents, and expert guidance on interest optimization and balance transfer strategies.
                  </Typography>

                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                    {[
                      "Complete home loan eligibility rules",
                      "Full legal property checklist",
                      "How to save via balance transfers",
                    ].map((item, idx) => (
                      <Box key={idx} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <CheckCircleIcon sx={{ color: "#10b981", fontSize: "1.25rem" }} />
                        <Typography sx={{ color: "#334155", fontSize: "0.95rem", fontWeight: 500 }}>
                          {item}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Box
                    component="form"
                    sx={{
                      backgroundColor: "white",
                      p: { xs: 3, md: 4 },
                      borderRadius: "20px",
                      border: "1px solid #eef0fc",
                      boxShadow: "0px 8px 24px rgba(50, 68, 230, 0.02)",
                    }}
                  >
                    <Typography
                      variant="h3"
                      sx={{
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        color: "#1e293b",
                        mb: 3,
                        textAlign: "center",
                      }}
                    >
                      Fill details to download
                    </Typography>

                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Full Name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          variant="outlined"
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "12px",
                            }
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Email Address"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          variant="outlined"
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "12px",
                            }
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Phone Number"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          variant="outlined"
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "12px",
                            }
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="City"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          variant="outlined"
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "12px",
                            }
                          }}
                        />
                      </Grid>
                    </Grid>

                    <Button
                      component="a"
                      href="https://f2fintechcustomerdocs.s3.eu-north-1.amazonaws.com/assets/loan-against-property.pdf"
                      download="https://f2fintechcustomerdocs.s3.eu-north-1.amazonaws.com/assets/loan-against-property.pdf"
                      variant="contained"
                      fullWidth
                      startIcon={<DownloadIcon />}
                      sx={{
                        mt: 3,
                        py: 1.6,
                        fontWeight: 650,
                        borderRadius: "12px",
                        textTransform: "none",
                        backgroundColor: PRIMARY,
                        boxShadow: `0px 4px 12px ${PRIMARY}20`,
                        "&:hover": {
                          backgroundColor: "#2536c4",
                          boxShadow: `0px 6px 16px ${PRIMARY}35`,
                        }
                      }}
                    >
                      Download Free Handbook (PDF)
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Card>
          </Container>
        </Box> */}

        {/* FAQ Section */}
        <Container component="section" aria-labelledby="faq-heading" maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
          <Typography
            variant="h2"
            id="faq-heading"
            sx={{
              fontSize: { xs: "1.8rem", md: "3rem" },
              textAlign: "center",
              mb: { xs: 3, md: 6 },
              fontWeight: 650,
              color: PRIMARY,
            }}
          >
            FAQs - Home Loan
          </Typography>

          {faqs.map((faq, index) => (
            <Accordion
              key={index}
              disableGutters
              elevation={0}
              sx={{
                mb: 2,
                borderRadius: "16px !important",
                border: "1px solid #eef0fc",
                backgroundColor: "white",
                boxShadow: "0 4px 16px rgba(50, 68, 230, 0.02)",
                transition: "all 0.3s ease",
                overflow: "hidden",
                "&::before": {
                  display: "none",
                },
                "&:hover": {
                  borderColor: PRIMARY,
                  boxShadow: "0 8px 24px rgba(50, 68, 230, 0.05)",
                },
                "&.Mui-expanded": {
                  borderColor: PRIMARY,
                  boxShadow: "0 8px 24px rgba(50, 68, 230, 0.06)",
                },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: PRIMARY, fontSize: "1.5rem" }} />}
                sx={{
                  py: 2,
                  px: 4,
                  backgroundColor: "white",
                  transition: "all 0.3s ease",
                  "& .MuiAccordionSummary-content": {
                    my: 0,
                  },
                  "&.Mui-expanded": {
                    "& .faq-question": {
                      color: PRIMARY,
                    }
                  },
                  "&:hover": {
                    backgroundColor: "#f8fafc",
                  }
                }}
              >
                <Typography
                  variant="h3"
                  className="faq-question"
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "1rem", sm: "1.1rem" },
                    lineHeight: 1.5,
                    color: "#1e293b",
                    transition: "color 0.2s ease",
                  }}
                >
                  {faq.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  px: 4,
                  pb: 3,
                  pt: 0.5,
                  backgroundColor: "white",
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    lineHeight: 1.7,
                    fontSize: { xs: "0.88rem", sm: "0.95rem" },
                    color: "#475569",
                  }}
                >
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Container>

        {/* CTA Section */}
        <Box
          sx={{
            backgroundColor: "#3244e6",
            color: "white",
            py: { xs: 4, sm: 5, md: 6 },
            textAlign: "center",
            marginBottom: "1px",
          }}
        >
          <Container maxWidth="lg">
            <Typography
              variant="h3"
              sx={{
                mb: { xs: 2, sm: 3 },
                fontWeight: 600,
                fontSize: { xs: "1.75rem", sm: "2.25rem", md: "3rem" },
                lineHeight: { xs: 1.3, sm: 1.4, md: 1.5 },
              }}
            >
              Start Your Home Loan Application
            </Typography>
            <Typography
              variant="h6"
              sx={{
                mb: { xs: 3, sm: 4 },
                opacity: 0.9,
                fontSize: { xs: "1rem", sm: "1.25rem", md: "1.5rem" },
                lineHeight: { xs: 1.4, sm: 1.5 },
                px: { xs: 1, sm: 0 },
              }}
            >
              Submit your application and receive a preliminary offer at your convenience.
            </Typography>
            <Box
              sx={{
                display: "flex",
                gap: { xs: 1.5, sm: 2 },
                justifyContent: "center",
                flexWrap: "wrap",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: "center",
                width: "100%",
                maxWidth: { xs: "320px", sm: "600px", md: "none" },
                margin: "0 auto",
              }}
            >
              <Button
                variant="contained"
                onClick={() => (window.location.href = "/eligibility-checker")}
                sx={{
                  border: "2px solid white",
                  bgcolor: "rgba(255, 255, 255, 0.15)",
                  color: "#FFFFFF",
                  fontWeight: "500",
                  "&:hover": {
                    bgcolor: "rgba(255, 255, 255, 0.25)",
                    borderColor: "white",
                    color: "white",
                    border: "2px solid white",
                  },
                  px: { xs: "1.2rem", sm: "1.5rem", md: "2rem" },
                  py: { xs: "0.5rem", sm: "0.5rem", md: "0.6rem" },
                  fontSize: {
                    xs: "0.85rem",
                    sm: "0.95rem",
                    md: "1rem",
                  },
                  lineHeight: "1.5",
                  borderRadius: "30px",
                  textTransform: "none",
                  minHeight: { xs: "42px", sm: "44px" },
                  fontFamily: "Poppins",
                  width: { xs: "100%", sm: "auto" },
                  whiteSpace: "nowrap",
                }}
                fullWidth={false}
              >
                Check Eligibility
              </Button>
              <Box
                sx={{
                  border: "2px solid white",
                  borderRadius: 30,
                  width: { xs: "100%", sm: "auto" },
                  "& > *": {
                    width: { xs: "100%", sm: "auto" },
                  },
                }}
              >
                <ButtonComp />
              </Box>
            </Box>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default HomeLoanPage;
