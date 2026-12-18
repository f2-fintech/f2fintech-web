"use client";

import { useState } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Paper,
  Divider,
  Slider,
  InputAdornment,
  FilledInput,
} from "@mui/material";
import {
  ExpandMore as ExpandMoreIcon,
  Calculate as CalculateIcon,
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

const MIN_AMOUNT = 100000;
const MAX_AMOUNT = 15000000; // 1.5 Crore
const MIN_TENURE = 12;
const MAX_TENURE = 180; // 15 years
const MIN_RATE = 7.9;
const MAX_RATE = 15.0;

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
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#F1F3F9"
          strokeWidth={sw}
        />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={PRIMARY}
          strokeWidth={sw}
          strokeDasharray={`${Math.max(0, pDash - 2)} ${circ}`}
          strokeLinecap="butt"
        />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={TEAL}
          strokeWidth={sw}
          strokeDasharray={`${Math.max(0, iDash - 2)} ${circ}`}
          strokeDashoffset={-pDash}
          strokeLinecap="butt"
        />
      </svg>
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
        <Typography
          sx={{
            fontSize: "0.75rem",
            color: "text.secondary",
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: 0.5,
          }}
        >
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

DonutChart.propTypes = {
  principal: PropTypes.number.isRequired,
  interestAmt: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  size: PropTypes.number,
};

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  minLabel,
  maxLabel,
  onChange,
  onInputChange,
  adornStart,
  adornEnd,
  inputWidth = 140,
}) {
  return (
    <Box sx={{ mb: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1.5,
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Typography sx={{ fontWeight: 600, fontSize: "1rem", color: "#1e293b" }}>
          {label}
        </Typography>
        <FilledInput
          value={value === 0 ? "" : value}
          onChange={onInputChange}
          disableUnderline
          startAdornment={
            adornStart && (
              <InputAdornment
                position="start"
                sx={{ color: PRIMARY, fontWeight: 600, mr: 0.5 }}
              >
                {adornStart}
              </InputAdornment>
            )
          }
          endAdornment={
            adornEnd && (
              <InputAdornment
                position="end"
                sx={{ color: "#555", ml: 0.5, fontSize: "0.9rem" }}
              >
                {adornEnd}
              </InputAdornment>
            )
          }
          inputProps={{
            "aria-label": label,
            style: { textAlign: "right", padding: "7px 8px" },
          }}
          sx={inputSx(inputWidth)}
        />
      </Box>
      <Slider
        value={typeof value === "string" ? parseFloat(value) || 0 : value}
        min={min}
        max={max}
        step={step}
        onChange={onChange}
        aria-label={label}
        sx={sliderSx}
      />
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 0.2 }}>
        <Typography
          variant="caption"
          sx={{ color: "text.secondary", fontWeight: 500 }}
        >
          {minLabel}
        </Typography>
        <Typography
          variant="caption"
          sx={{ color: "text.secondary", fontWeight: 500 }}
        >
          {maxLabel}
        </Typography>
      </Box>
    </Box>
  );
}

SliderRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  min: PropTypes.number.isRequired,
  max: PropTypes.number.isRequired,
  step: PropTypes.number.isRequired,
  minLabel: PropTypes.string.isRequired,
  maxLabel: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onInputChange: PropTypes.func.isRequired,
  adornStart: PropTypes.string,
  adornEnd: PropTypes.string,
  inputWidth: PropTypes.number,
};

const EducationLoanPage = ({ onSwitchLoanType, isOfferView = false }) => {
  const [loanAmount, setLoanAmount] = useState(1000000);
  const [tenure, setTenure] = useState(84);
  const [interestRate, setInterestRate] = useState(7.9);

  const calculateEMI = (principal, rate, months) => {
    if (!principal || !rate || !months) return 0;
    const monthlyRate = rate / (12 * 100);
    const emiVal =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(emiVal) || 0;
  };

  const numericRate =
    typeof interestRate === "string"
      ? parseFloat(interestRate) || 0
      : interestRate;
  const emi = calculateEMI(loanAmount, numericRate, tenure);
  const totalAmount = emi * tenure;
  const totalInterest = Math.max(0, totalAmount - loanAmount);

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

  const lenders = [
    {
      name: "State Bank of India",
      specialty: "7.90% – 8.50% p.a., India & abroad cover",
      logo: "/sbi_logo.webp",
    },
    {
      name: "Punjab National Bank",
      specialty: "7.90% – 8.50% p.a., premier institute offers",
      logo: "/eligibility_pnb.webp",
    },
    {
      name: "Axis Bank",
      specialty: "8.00% – 9.50% p.a., fast pre-admission sanction",
      logo: "/axis.svg",
    },
    {
      name: "ICICI Bank",
      specialty: "8.00% – 9.50% p.a., digital study loan processing",
      logo: "/icici.svg",
    },
    {
      name: "Bajaj Finance",
      specialty: "8.50% – 9.00% p.a., flexible tuition funding",
      logo: "/bajaj.webp",
    },
  ];

  const faqs = [
    {
      question: "What expenses are covered under an Education Loan?",
      answer:
        "Education loans cover tuition fees, hostel and accommodation charges, examination and library fees, books, laptop/study equipment, and travel expenses for overseas universities.",
    },
    {
      question: "Do I need a co-applicant or collateral?",
      answer:
        "A financially eligible co-applicant (parent or guardian) is required for student applications. Unsecured education loans are available based on university ranking and co-applicant income, while higher loan amounts may use collateral.",
    },
    {
      question: "What is the interest rate and maximum tenure?",
      answer:
        "Education loan interest rates across F2 Fintech partner banks start from 7.90% p.a. with flexible repayment tenures up to 15 years.",
    },
    {
      question: "When does repayment start (moratorium period)?",
      answer:
        "Most partner banks provide a moratorium period covering the course duration plus 6 to 12 months after graduation or securing employment before full EMIs begin.",
    },
    {
      question: "What documents are required to apply?",
      answer:
        "You will need Aadhaar and PAN cards for student and co-applicant, university admission offer letter, official fee structure, academic mark sheets, and co-applicant income proof with 6 months bank statements.",
    },
  ];

  const educationLoanFaqSchema = {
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
        <title>
          Education Loan India | Study in India &amp; Abroad from 7.90% p.a. | F2 Fintech
        </title>
        <meta
          name="description"
          content="Get an education loan in India for domestic & overseas higher studies. Compare rates starting 7.90% p.a. across SBI, Bank of Baroda, Axis Bank, ICICI & more with F2 Fintech."
        />
        <meta
          name="keywords"
          content="education loan India, study abroad education loan, student loan interest rate India, SBI education loan, MBBS education loan India, F2 Fintech education loan"
        />
        {!isOfferView && (
          <link rel="canonical" href="https://f2fintech.com/education-loan" />
        )}
        <meta
          property="og:title"
          content="Education Loan India | Study in India &amp; Abroad from 7.90% p.a. | F2 Fintech"
        />
        <meta
          property="og:description"
          content="Compare education loan rates starting 7.90% p.a. for tuition, hostel & essential study expenses in India and abroad."
        />
        {!isOfferView && (
          <meta
            property="og:url"
            content="https://f2fintech.com/education-loan"
          />
        )}
        <script type="application/ld+json">
          {JSON.stringify(educationLoanFaqSchema)}
        </script>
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
          Education Loan India - Tuition &amp; Study Abroad Funding Starting 7.90% p.a.
        </Typography>

        {/* Hero Section */}
        <LoanHeroBanner
          mobileImage="/new/education-loan-banner-mobile.webp"
          desktopImage="/new/education-loan-banner.webp"
          seoTitle="Education Loan - Invest in Your Future Across India & Abroad"
          seoDescription="Funding for tuition, essential study expenses, and flexible repayment options designed around your academic journey."
        />

        {/* Loan Comparison Hub Section */}
        <LoanComparisonSection
          loanType="education-loan"
          embedded
          onLoanTypeChange={onSwitchLoanType}
        />

        {/* Calculator Section */}
        <Box
          component="section"
          id="calculator-section"
          aria-labelledby="calculator-heading"
          sx={{ py: { xs: 4, md: 8 } }}
        >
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
              <CalculateIcon
                sx={{ mr: 2, fontSize: "inherit", verticalAlign: "middle" }}
              />
              Education Loan EMI Calculator
            </Typography>

            <Paper
              sx={{
                p: { xs: 3, md: 5 },
                boxShadow: "0px 10px 30px rgba(50, 68, 230, 0.06)",
                borderRadius: "24px",
                border: "1px solid #eef0fc",
              }}
            >
              <Grid container spacing={4} alignItems="center">
                <Grid item xs={12} md={7}>
                  <SliderRow
                    label="Loan Amount"
                    value={loanAmount}
                    min={MIN_AMOUNT}
                    max={MAX_AMOUNT}
                    step={50000}
                    adornStart="₹"
                    minLabel="₹1 Lakh"
                    maxLabel="₹1.5 Crore"
                    onChange={(_, v) => setLoanAmount(v)}
                    onInputChange={handleAmountInput}
                  />

                  <SliderRow
                    label="Tenure"
                    value={tenure}
                    min={MIN_TENURE}
                    max={MAX_TENURE}
                    step={6}
                    adornEnd="months"
                    minLabel="12 months"
                    maxLabel="180 months"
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
                    minLabel="7.90% p.a."
                    maxLabel="15.00% p.a."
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
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        color: "#1e293b",
                        alignSelf: "flex-start",
                        fontSize: "1.25rem",
                      }}
                    >
                      EMI Breakdown
                    </Typography>

                    <DonutChart
                      principal={loanAmount}
                      interestAmt={totalInterest}
                      total={totalAmount}
                      size={220}
                    />

                    <Box
                      sx={{
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        gap: 1.5,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Box
                            sx={{
                              width: 12,
                              height: 12,
                              borderRadius: "50%",
                              backgroundColor: PRIMARY,
                              mr: 1.5,
                            }}
                          />
                          <Typography
                            sx={{
                              color: "text.secondary",
                              fontSize: "0.88rem",
                              fontWeight: 500,
                            }}
                          >
                            Principal Amount
                          </Typography>
                        </Box>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            color: "#1e293b",
                            fontSize: "0.95rem",
                          }}
                        >
                          ₹{loanAmount.toLocaleString("en-IN")}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Box
                            sx={{
                              width: 12,
                              height: 12,
                              borderRadius: "50%",
                              backgroundColor: TEAL,
                              mr: 1.5,
                            }}
                          />
                          <Typography
                            sx={{
                              color: "text.secondary",
                              fontSize: "0.88rem",
                              fontWeight: 500,
                            }}
                          >
                            Total Interest
                          </Typography>
                        </Box>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            color: "#1e293b",
                            fontSize: "0.95rem",
                          }}
                        >
                          ₹{totalInterest.toLocaleString("en-IN")}
                        </Typography>
                      </Box>

                      <Divider sx={{ my: 0.5, borderColor: "#eef0fc" }} />

                      <Box
                        sx={{
                          width: "100%",
                          textAlign: "center",
                          py: 2,
                          px: 2,
                          backgroundColor: "white",
                          borderRadius: "12px",
                          border: "1px dashed #3244e6",
                        }}
                      >
                        <Typography
                          sx={{
                            color: "text.secondary",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            textTransform: "uppercase",
                            letterSpacing: 0.5,
                            mb: 0.5,
                          }}
                        >
                          Monthly EMI
                        </Typography>
                        <Typography
                          variant="h4"
                          sx={{ color: PRIMARY, fontWeight: 700 }}
                        >
                          ₹{emi.toLocaleString("en-IN")}
                        </Typography>
                      </Box>
                    </Box>

                    <Button
                      variant="contained"
                      component={Link}
                      to="/application-form?loanType=education+loan"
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
                        },
                      }}
                    >
                      Apply for Education Loan
                    </Button>
                  </Card>
                </Grid>
              </Grid>
            </Paper>
          </Container>
        </Box>

        {/* Partner Lenders */}
        <Container
          component="section"
          aria-labelledby="partner-lenders-heading"
          maxWidth="lg"
          sx={{ py: { xs: 4, md: 8 } }}
        >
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
                  flex: {
                    xs: "1 1 100%",
                    sm: "1 1 calc(50% - 16px)",
                    md: "1 1 calc(20% - 20px)",
                  },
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
                    },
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
                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary", lineHeight: 1.4 }}
                >
                  {lender.specialty}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>

        {/* FAQ Section */}
        <Container
          component="section"
          aria-labelledby="faq-heading"
          maxWidth="lg"
          sx={{ py: { xs: 4, md: 8 } }}
        >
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
            FAQs - Education Loan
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
                expandIcon={
                  <ExpandMoreIcon sx={{ color: PRIMARY, fontSize: "1.5rem" }} />
                }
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
                    },
                  },
                  "&:hover": {
                    backgroundColor: "#f8fafc",
                  },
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
              Invest in Your Academic Future Today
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
              Compare top banks and get fast sanction for your tuition and study expenses.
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

EducationLoanPage.propTypes = {
  onSwitchLoanType: PropTypes.func,
  isOfferView: PropTypes.bool,
};

export default EducationLoanPage;
