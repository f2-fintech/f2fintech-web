import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Container,
  Typography,
  Button,
  Chip,
  Collapse,
  Select,
  MenuItem,
  FormControl,
  Checkbox,
  FormControlLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ChevronDown,
  ChevronUp,
  Star,
  Zap,
  ShieldCheck,
  TrendingDown,
  SlidersHorizontal,
  CalendarDays,
  ExternalLink,
  Home,
  Search,
  X,
} from "lucide-react";
import { ALL_BANKS, getBanksByLoanType, LOAN_TYPE_META } from "../../data/banksData";
import LoanSwitcherTabs from "./LoanSwitcherTabs";

/* ─── Config ─────────────────────────────────────── */
const SORT_OPTIONS = [
  { value: "roi_asc", label: "Lowest Rate First" },
  { value: "emi_asc", label: "Lowest EMI First" },
  { value: "loan_desc", label: "Highest Loan Amount" },
];

const PRODUCT_TYPE_MAP = {
  "Home Loan": "home-loans",
  "Loan Against Property": "loan-against-property",
  "Doctor Loan": "doctor-loan",
  "Personal Loan": "personal-loan",
  "Business Loan": "business-loan",
  "Education Loan": "education-loan",
};

const PRODUCT_TYPE_GROUPS = [
  {
    heading: "Secured Loans",
    options: ["Home Loan", "Loan Against Property"],
  },
  {
    heading: "Unsecured Loans",
    options: ["Doctor Loan", "Personal Loan", "Business Loan", "Education Loan"],
  },
];

const ALL_PRODUCT_TYPES = PRODUCT_TYPE_GROUPS.flatMap((g) => g.options);

const FILTERS = {
  productType: ALL_PRODUCT_TYPES,
  employmentType: ["Salaried", "Self-Employed"],
  gender: ["Male", "Female", "Other"],
  city: [
    "Ahmedabad",
    "Bangalore",
    "Chennai",
    "Coimbatore",
    "Delhi",
    "Ghaziabad",
    "Gurgaon",
    "Hyderabad",
    "Mumbai",
    "Noida",
    "Pune",
  ],
  loanAmount: [
    "₹50,000",
    "₹5 Lakhs",
    "₹10 Lakhs",
    "₹25 Lakhs",
    "₹40 Lakhs",
    "₹50 Lakhs",
    "₹75 Lakhs",
    "₹1 Crore",
    "₹5 Crores",
    "₹10 Crores",
    "₹25 Crores",
    "₹30 Crores",
  ],
  ltvRatio: ["Up to 65% loan", "Up to 75% loan", "Up to 80% loan", "Up to 90% loan"],
  tenure: ["Up to 5 Years", "Up to 7 Years", "Up to 15 Years", "Up to 20 Years", "Up to 30 Years"],
  specialOffers: [
    "Recommended Lenders (★)",
    "Low Processing Fee (< 1%)",
    "Nil Foreclosure after 6 months",
  ],
};

const EMPTY_FILTERS = {
  productType: [],
  employmentType: [],
  gender: [],
  city: [],
  loanAmount: [],
  ltvRatio: [],
  tenure: [],
  specialOffers: [],
};

const LOAN_DESCRIPTIONS = {
  "home-loans": {
    titleHighlight: "Loan Interest Rates",
    titleRest: " & Fees Across Banks And NBFCs - 2026",
    updatedText:
      "Updated on 9-6-2026 Written by Ramandeep Sadana, Credit Expert with over 10 years of experience",
    introText:
      "Find the best rates only with F2 Fintech. Looking for the best loan interest rates in 2026? Here's a complete list of current loan rates and processing fees offered by leading banks and NBFCs in India.",
    expandedText:
      " This table helps you easily compare loan offers across HDFC, SBI, ICICI, Axis Bank, LIC Housing Finance, and more. Whether you're a salaried or self-employed borrower, use this updated list to make an informed decision and find the most affordable home loan option for your needs.",
  },
  "personal-loan": {
    titleHighlight: "Personal Loan Interest Rates",
    titleRest: " & Charges Across Top Lenders - 2026",
    updatedText:
      "Updated on 10-6-2026 Written by Ramandeep Sadana, Credit Expert with over 10 years of experience",
    introText:
      "Find the best rates only with F2 Fintech. Looking for the best personal loan interest rates in 2026? Compare rates and processing fees offered by leading banks and NBFCs in India.",
    expandedText:
      " Whether you need funds for a medical emergency, wedding, travel, or debt consolidation, use this updated comparison list to find the most affordable personal loan options tailored to your eligibility.",
  },
  "doctor-loan": {
    titleHighlight: "Doctor Loan Interest Rates",
    titleRest: " & Special Offers for Medical Professionals - 2026",
    updatedText:
      "Updated on 12-6-2026 Written by Ramandeep Sadana, Credit Expert with over 10 years of experience",
    introText:
      "Get specialized financial support only with F2 Fintech. Looking for doctor loan interest rates in 2026? We bring you a compiled list of exclusive loan offers, minimal documentation requirements, and competitive interest rates offered by top banks and NBFCs in India.",
    expandedText:
      " Specifically designed for medical practitioners to expand clinics, purchase advanced medical equipment, or manage clinical operations efficiently.",
  },
  "loan-against-property": {
    titleHighlight: "Loan Against Property (LAP) Rates",
    titleRest: " & LTV Ratio Across Banks - 2026",
    updatedText:
      "Updated on 14-6-2026 Written by Ramandeep Sadana, Credit Expert with over 10 years of experience",
    introText:
      "Unlock the value of your property with F2 Fintech. Looking for the best Loan Against Property (LAP) interest rates in 2026? Here's an updated list of commercial and residential property loan options, interest rates, and processing fees.",
    expandedText:
      " Compare loan-to-value (LTV) ratios and flexible tenures offered by top lenders in India to meet your personal or business capital requirements.",
  },
  "business-loan": {
    titleHighlight: "Business Loan Interest Rates",
    titleRest: " & Collateral-Free Schemes - 2026",
    updatedText:
      "Updated on 15-6-2026 Written by Ramandeep Sadana, Credit Expert with over 10 years of experience",
    introText:
      "Fuel your business growth only with F2 Fintech. Compare collateral-free business loan interest rates, tenure options, and processing fees offered by leading banks and NBFCs in 2026.",
    expandedText:
      " Find the right working capital loan, machinery loan, or MSME loan scheme to take your business to the next level with customized repayment structures.",
  },
  "education-loan": {
    titleHighlight: "Education Loan Interest Rates",
    titleRest: " & Study Abroad Offers Across Banks - 2026",
    updatedText:
      "Updated on 16-6-2026 Written by Ramandeep Sadana, Credit Expert with over 10 years of experience",
    introText:
      "Invest in your future with F2 Fintech. Compare education loan interest rates starting at 7.90% p.a., moratorium benefits, and processing fees across SBI, Bank of Baroda, Axis, ICICI, and leading NBFCs in 2026.",
    expandedText:
      " Cover tuition fees, hostel accommodation, and essential study expenses for domestic and international programs with flexible repayment tenures up to 15 years.",
  },
};

/* ─── Bank Logo ──────────────────────────────────── */
function BankLogo({ bank }) {
  const [err, setErr] = useState(false);
  if (err || !bank.logo) {
    return (
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: "8px",
          background: `${bank.logoColor}18`,
          border: `1px solid ${bank.logoColor}30`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Poppins",
          fontWeight: 800,
          fontSize: "0.6rem",
          color: bank.logoColor,
          flexShrink: 0,
        }}
      >
        {bank.shortName}
      </Box>
    );
  }
  return (
    <Box
      component="img"
      src={bank.logo}
      alt={bank.name}
      onError={() => setErr(true)}
      sx={{
        width: 40,
        height: 40,
        objectFit: "contain",
        borderRadius: "8px",
        background: "#f8fafc",
        border: "1px solid #e2e8f0",
        padding: "3px",
        flexShrink: 0,
      }}
    />
  );
}

/* ─── Offer Card ─────────────────────────────────── */
function OfferCard({ bank, lt, loanType }) {
  const [feeOpen, setFeeOpen] = useState(false);
  const navigate = useNavigate();

  const fmt = (n) =>
    n >= 10000000
      ? `₹${(n / 10000000).toFixed(2)} Cr`
      : n >= 100000
        ? `₹${(n / 100000).toFixed(2)} L`
        : `₹${n.toLocaleString("en-IN")}`;

  const viewDetailsRoute = `/${loanType}/${lt.slug}`;
  const applyRoute = `/application-form?loanType=${encodeURIComponent(loanType)}&provider=${encodeURIComponent(bank.name)}`;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "#fff",
        border: `1.5px solid ${bank.recommended ? "#c7d2fe" : "#e8edf5"}`,
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: bank.recommended
          ? "0 4px 20px rgba(50,68,230,0.10)"
          : "0 2px 10px rgba(0,0,0,0.05)",
        transition: "box-shadow 0.25s, transform 0.2s",
        "&:hover": {
          boxShadow: "0 8px 30px rgba(50,68,230,0.13)",
          transform: "translateY(-2px)",
        },
      }}
    >
      {/* Header */}
      <Box sx={{ p: { xs: 2, sm: 2.5 } }}>
        {bank.recommended && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1 }}>
            <Star size={13} fill="#f59e0b" color="#f59e0b" />
            <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#f59e0b", fontFamily: "Poppins" }}>
              Recommended
            </Typography>
          </Box>
        )}

        {/* Bank Name Row */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <BankLogo bank={bank} />
            <Typography
              sx={{
                fontSize: "0.85rem",
                fontWeight: 700,
                color: "#1e293b",
                fontFamily: "Poppins",
                lineHeight: 1.3,
                maxWidth: 110,
              }}
            >
              {bank.name}
            </Typography>
          </Box>
          <Chip
            icon={<CalendarDays size={11} />}
            label={`${lt.tenure} Years`}
            size="small"
            sx={{
              fontSize: "0.68rem",
              height: 22,
              fontFamily: "Poppins",
              background: "rgba(50,68,230,0.06)",
              color: "#3244e6",
              "& .MuiChip-icon": { color: "#3244e6", ml: 0.5 },
            }}
          />
        </Box>

        {/* Stats Row */}
        <Box sx={{ display: "grid", gridTemplateColumns: "0.95fr 1.35fr 1fr", gap: 1, mb: 2 }}>
          {[
            { label: "Loan amount", value: fmt(lt.maxLoanNum) },
            { label: "ROI", value: lt.rateRange || `${lt.interestRate}%`, blue: true },
            { label: "EMI", value: `₹${lt.emi.toLocaleString("en-IN")}/month` },
          ].map((s) => (
            <Box key={s.label}>
              <Typography sx={{ fontSize: "0.65rem", color: "#94a3b8", fontFamily: "Poppins", mb: 0.2 }}>
                {s.label}
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "0.78rem", sm: "0.84rem" },
                  fontWeight: 700,
                  color: s.blue ? "#3244e6" : "#1e293b",
                  fontFamily: "Poppins",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {s.value}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* LTV row (if applicable) */}
        {lt.ltv && lt.ltv !== "N/A" && (
          <Typography sx={{ fontSize: "0.75rem", color: "#3244e6", fontWeight: 700, fontFamily: "Poppins", mb: 1.5 }}>
            {lt.ltv.toLowerCase().startsWith("up to") ? `LTV ${lt.ltv.toLowerCase()}` : `LTV up to ${lt.ltv}`}
          </Typography>
        )}
      </Box>

      {/* Processing Fee - Expandable */}
      <Box
        onClick={() => setFeeOpen(!feeOpen)}
        sx={{
          mx: { xs: 2, sm: 2.5 },
          mb: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#f8faff",
          border: "1px solid #e2e8f0",
          borderRadius: "10px",
          px: 1.5,
          py: 1.1,
          cursor: "pointer",
          transition: "background 0.2s",
          "&:hover": { background: "#f0f4ff" },
        }}
      >
        <Typography sx={{ fontSize: "0.8rem", color: "#475569", fontFamily: "Poppins", fontWeight: 600 }}>
          {lt.processingFee}
        </Typography>
        {feeOpen ? <ChevronUp size={15} color="#64748b" /> : <ChevronDown size={15} color="#64748b" />}
      </Box>

      <Collapse in={feeOpen}>
        <Box sx={{ mx: { xs: 2, sm: 2.5 }, mb: 1.5, background: "#f8faff", borderRadius: "10px", p: 1.5 }}>
          {lt.feeDetails.map((fee, i) => (
            <Box
              key={i}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                py: 0.6,
                borderBottom: i < lt.feeDetails.length - 1 ? "1px solid #e8edf5" : "none",
              }}
            >
              <Typography sx={{ fontSize: "0.72rem", color: "#64748b", fontFamily: "Poppins" }}>
                {fee.label}
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.72rem",
                  color: "#1e293b",
                  fontFamily: "Poppins",
                  fontWeight: 600,
                  textAlign: "right",
                  maxWidth: "55%",
                }}
              >
                {fee.value}
              </Typography>
            </Box>
          ))}
        </Box>
      </Collapse>

      {/* Two Buttons */}
      <Box sx={{ px: { xs: 2, sm: 2.5 }, pb: 2.5, display: "flex", gap: 1.5, mt: "auto" }}>
        <Button
          onClick={() => navigate(viewDetailsRoute)}
          variant="outlined"
          fullWidth
          startIcon={<ExternalLink size={14} />}
          sx={{
            border: "1.5px solid #3244e6",
            color: "#3244e6",
            fontFamily: "Poppins",
            fontWeight: 700,
            fontSize: "0.82rem",
            py: 1.1,
            borderRadius: "50px",
            textTransform: "none",
            background: "transparent",
            transition: "all 0.2s",
            "&:hover": {
              background: "#f0f4ff",
              borderColor: "#1d31b8",
              color: "#1d31b8",
            },
          }}
        >
          View Details
        </Button>

        <Button
          onClick={() => navigate(applyRoute)}
          fullWidth
          sx={{
            background: "linear-gradient(135deg, #3244e6 0%, #4f46e5 100%)",
            color: "#fff",
            fontFamily: "Poppins",
            fontWeight: 700,
            fontSize: "0.82rem",
            py: 1.1,
            borderRadius: "50px",
            textTransform: "none",
            boxShadow: "0 4px 16px rgba(50,68,230,0.25)",
            "&:hover": {
              background: "linear-gradient(135deg, #2536c4 0%, #4338ca 100%)",
              boxShadow: "0 8px 24px rgba(50,68,230,0.35)",
            },
            transition: "all 0.2s",
          }}
        >
          Apply Now
        </Button>
      </Box>
    </Box>
  );
}

/* ─── Filters Sidebar ──────────────────────────── */
function FiltersSidebar({ filters, setFilters, loanType }) {
  const [citySearch, setCitySearch] = useState("");

  const isOptionChecked = (key, opt) => {
    if (key === "productType") {
      if (filters.productType && filters.productType.length > 0) {
        return filters.productType.includes(opt);
      }
      return PRODUCT_TYPE_MAP[opt] === loanType;
    }
    return filters[key]?.includes(opt) || false;
  };

  const toggle = (key, val) => {
    setFilters((prev) => {
      let current = prev[key] || [];
      if (key === "productType" && current.length === 0) {
        const defaultLabel = ALL_PRODUCT_TYPES.find((lbl) => PRODUCT_TYPE_MAP[lbl] === loanType);
        current = defaultLabel ? [defaultLabel] : [];
      }
      const updated = current.includes(val)
        ? current.filter((item) => item !== val)
        : [...current, val];
      return {
        ...prev,
        [key]: updated,
      };
    });
  };

  const sections = [
    { key: "productType", label: "Product Type", options: FILTERS.productType },
    { key: "employmentType", label: "Employment Type", options: FILTERS.employmentType },
    { key: "gender", label: "Gender", options: FILTERS.gender },
    { key: "city", label: "City", options: FILTERS.city, isCity: true },
    { key: "loanAmount", label: "Loan Amount", options: FILTERS.loanAmount },
    { key: "ltvRatio", label: "LTV Ratio", options: FILTERS.ltvRatio },
    { key: "tenure", label: "Tenure", options: FILTERS.tenure },
    { key: "specialOffers", label: "Special Offers", options: FILTERS.specialOffers },
  ];

  return (
    <Box
      sx={{
        background: "#fff",
        border: "1px solid #e8edf5",
        borderRadius: "16px",
        p: 2.5,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <SlidersHorizontal size={18} color="#3244e6" />
          <Typography sx={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b", fontFamily: "Poppins" }}>
            Filters
          </Typography>
        </Box>
        {Object.values(filters).some((arr) => arr && arr.length > 0) && (
          <Button
            size="small"
            onClick={() => setFilters(EMPTY_FILTERS)}
            sx={{
              textTransform: "none",
              fontSize: "0.74rem",
              fontFamily: "Poppins",
              color: "#ef4444",
              p: 0,
              minWidth: 0,
              fontWeight: 700,
              "&:hover": { background: "transparent", textDecoration: "underline" },
            }}
          >
            Clear All
          </Button>
        )}
      </Box>
      {sections.map((sec) => (
        <Accordion
          key={sec.key}
          disableGutters
          elevation={0}
          sx={{ border: "none", background: "transparent", "&:before": { display: "none" }, mb: 0.5 }}
        >
          <AccordionSummary expandIcon={<ChevronDown size={16} />} sx={{ px: 0, minHeight: 44 }}>
            <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#1e293b", fontFamily: "Poppins" }}>
              {sec.label}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 0, pt: 0, pb: 1 }}>
            {sec.isCity ? (
              <Box sx={{ pt: 1 }}>
                <Box
                  component="input"
                  type="text"
                  placeholder="Search city"
                  value={citySearch}
                  onChange={(e) => setCitySearch(e.target.value)}
                  sx={{
                    width: "100%",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    border: "1px solid #e2e8f0",
                    fontSize: "0.82rem",
                    mb: 1.5,
                    outline: "none",
                    fontFamily: "Poppins, sans-serif",
                    "&:focus": {
                      borderColor: "#3244e6",
                    },
                  }}
                />
                <Box sx={{ maxHeight: 150, overflowY: "auto", pr: 0.5 }}>
                  {sec.options
                    .filter((c) => c.toLowerCase().includes(citySearch.toLowerCase()))
                    .map((opt) => (
                      <FormControlLabel
                        key={opt}
                        control={
                          <Checkbox
                            checked={filters[sec.key]?.includes(opt) || false}
                            onChange={() => toggle(sec.key, opt)}
                            size="small"
                            sx={{ color: "#3244e6", "&.Mui-checked": { color: "#3244e6" }, py: 0.3 }}
                          />
                        }
                        label={<Typography sx={{ fontSize: "0.8rem", color: "#475569", fontFamily: "Poppins" }}>{opt}</Typography>}
                        sx={{ display: "flex", ml: 0, mb: 0.3 }}
                      />
                    ))}
                </Box>
              </Box>
            ) : sec.key === "productType" ? (
              <Box>
                {PRODUCT_TYPE_GROUPS.map((group) => (
                  <Box key={group.heading} sx={{ mb: 1 }}>
                    <Typography
                      sx={{
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        color: "#94a3b8",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        mb: 0.5,
                        mt: 0.5,
                        pl: 0.5,
                        fontFamily: "Poppins",
                      }}
                    >
                      {group.heading}
                    </Typography>
                    {group.options.map((opt) => (
                      <FormControlLabel
                        key={opt}
                        control={
                          <Checkbox
                            checked={isOptionChecked(sec.key, opt)}
                            onChange={() => toggle(sec.key, opt)}
                            size="small"
                            sx={{ color: "#3244e6", "&.Mui-checked": { color: "#3244e6" }, py: 0.3 }}
                          />
                        }
                        label={<Typography sx={{ fontSize: "0.8rem", color: "#475569", fontFamily: "Poppins" }}>{opt}</Typography>}
                        sx={{ display: "flex", ml: 0, mb: 0.3 }}
                      />
                    ))}
                  </Box>
                ))}
              </Box>
            ) : (
              sec.options.map((opt) => (
                <FormControlLabel
                  key={opt}
                  control={
                    <Checkbox
                      checked={isOptionChecked(sec.key, opt)}
                      onChange={() => toggle(sec.key, opt)}
                      size="small"
                      sx={{ color: "#3244e6", "&.Mui-checked": { color: "#3244e6" }, py: 0.3 }}
                    />
                  }
                  label={<Typography sx={{ fontSize: "0.8rem", color: "#475569", fontFamily: "Poppins" }}>{opt}</Typography>}
                  sx={{ display: "flex", ml: 0, mb: 0.3 }}
                />
              ))
            )}
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}

/**
 * Full-width Loan Comparison Hub section with filters sidebar, sorting, and lender offer cards.
 */
export default function LoanComparisonSection({
  loanType = "home-loans",
  embedded = true,
  onLoanTypeChange,
}) {
  const [sortBy, setSortBy] = useState("roi_asc");
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [descExpanded, setDescExpanded] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const navigate = useNavigate();

  // Reset productType overrides, search query, mobile filter panel, and description toggle when loanType switches
  useEffect(() => {
    setSearchQuery("");
    setDescExpanded(false);
    setMobileFiltersOpen(false);
    setFilters((prev) => ({
      ...prev,
      productType: [],
    }));
  }, [loanType]);

  const activeFilterCount = Object.values(filters).reduce(
    (sum, arr) => sum + (arr ? arr.length : 0),
    0
  );

  const activeMeta = LOAN_TYPE_META[loanType] || { label: "Loan", color: "#3244e6" };

  let activeProductTypes = [];
  if (filters.productType && filters.productType.length > 0) {
    filters.productType.forEach((label) => {
      const mapped = PRODUCT_TYPE_MAP[label];
      if (mapped && !activeProductTypes.includes(mapped)) {
        activeProductTypes.push(mapped);
      }
    });
  }
  if (activeProductTypes.length === 0) {
    activeProductTypes.push(loanType);
  }

  let bankList = [];
  activeProductTypes.forEach((pType) => {
    const list = getBanksByLoanType(pType);
    list.forEach((item) => {
      bankList.push({
        ...item,
        loanTypeData: {
          ...item.loanTypeData,
          actualLoanType: pType,
        },
      });
    });
  });

  const validMinRates = bankList
    .map((item) => item.loanTypeData?.rateMin)
    .filter((r) => typeof r === "number" && !Number.isNaN(r));
  const lowestStartingRate =
    validMinRates.length > 0 ? Math.min(...validMinRates).toFixed(2) : "7.35";

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredList = bankList.filter(({ bank, loanTypeData }) => {
    if (normalizedSearch) {
      const bankName = (bank.name || "").toLowerCase();
      const shortName = (bank.shortName || "").toLowerCase();
      const fallback = (bank.logoFallback || "").toLowerCase();
      if (
        !bankName.includes(normalizedSearch) &&
        !shortName.includes(normalizedSearch) &&
        !fallback.includes(normalizedSearch)
      ) {
        return false;
      }
    }

    const currentPType = loanTypeData.actualLoanType;

    if (filters.employmentType && filters.employmentType.length > 0) {
      const isSalaried = filters.employmentType.includes("Salaried");
      const isSelfEmployed = filters.employmentType.includes("Self-Employed");
      if (isSalaried && !isSelfEmployed && currentPType === "business-loan") {
        return false;
      }
    }

    if (
      filters.gender &&
      filters.gender.length > 0 &&
      filters.gender.includes("Female") &&
      !filters.gender.includes("Male")
    ) {
      const bName = bank.name.toLowerCase();
      const hasFemaleConcession =
        bank.recommended ||
        bName.includes("state bank") ||
        bName.includes("sbi") ||
        bName.includes("hdfc") ||
        bName.includes("icici");
      if (!hasFemaleConcession) return false;
    }

    if (filters.loanAmount && filters.loanAmount.length > 0) {
      const matchesAmount = filters.loanAmount.some((amountStr) => {
        let val = 0;
        if (amountStr.includes("Lakh")) {
          val = parseFloat(amountStr.replace(/[^\d.]/g, "")) * 100000;
        } else if (amountStr.includes("Crore")) {
          val = parseFloat(amountStr.replace(/[^\d.]/g, "")) * 10000000;
        } else {
          val = parseFloat(amountStr.replace(/[^\d.]/g, ""));
        }
        return val >= loanTypeData.loanAmountMin && val <= loanTypeData.loanAmountMax;
      });
      if (!matchesAmount) return false;
    }

    if (filters.ltvRatio && filters.ltvRatio.length > 0) {
      const bankLtv = parseFloat((loanTypeData.ltv || "").replace(/[^\d.]/g, "")) || 0;
      if (bankLtv === 0) return false;
      const matchesLtv = filters.ltvRatio.some((ltvStr) => {
        const ltvVal = parseFloat(ltvStr.replace(/[^\d.]/g, "")) || 0;
        return bankLtv >= ltvVal;
      });
      if (!matchesLtv) return false;
    }

    if (filters.tenure && filters.tenure.length > 0) {
      const bankTenure = loanTypeData.tenure || 0;
      const matchesTenure = filters.tenure.some((tenureStr) => {
        const tenureVal = parseFloat(tenureStr.replace(/[^\d.]/g, "")) || 0;
        return bankTenure >= tenureVal;
      });
      if (!matchesTenure) return false;
    }

    if (filters.specialOffers && filters.specialOffers.length > 0) {
      const wantsRecommended = filters.specialOffers.some(
        (o) => o.includes("Recommended") || o.includes("special")
      );
      const wantsLowFee = filters.specialOffers.some((o) => o.includes("Low Processing Fee"));
      if (wantsRecommended && !bank.recommended) return false;
      if (wantsLowFee) {
        const feeStr = (loanTypeData.processingFee || "").toLowerCase();
        const hasLowFee =
          feeStr.includes("0.25") ||
          feeStr.includes("0.50") ||
          feeStr.includes("0.75") ||
          feeStr.includes("1%") ||
          feeStr.includes("nil");
        if (!hasLowFee) return false;
      }
    }

    return true;
  });

  const sorted = [...filteredList].sort((a, b) => {
    if (sortBy === "roi_asc")
      return parseFloat(a.loanTypeData.interestRate) - parseFloat(b.loanTypeData.interestRate);
    if (sortBy === "emi_asc") return a.loanTypeData.emi - b.loanTypeData.emi;
    if (sortBy === "loan_desc") return b.loanTypeData.maxLoanNum - a.loanTypeData.maxLoanNum;
    return 0;
  });

  const recommended = sorted.filter((x) => x.bank.recommended);
  const rest = sorted.filter((x) => !x.bank.recommended);
  const finalList = [...recommended, ...rest];

  const desc = LOAN_DESCRIPTIONS[loanType] || {
    titleHighlight: activeMeta.label,
    titleRest: " Interest Rates & Fees Across Banks - 2026",
    updatedText:
      "Updated on 9-6-2026 Written by Ramandeep Sadana, Credit Expert with over 10 years of experience",
    introText: `Find the best rates only with F2 Fintech. Looking for the best ${activeMeta.label.toLowerCase()} interest rates in 2026? Here is a list of current rates and fees offered by leading banks in India.`,
    expandedText:
      " Use this comparison table to compare different loan offers and make an informed decision for your financial needs.",
  };

  return (
    <Box
      id="loan-comparison-hub"
      component="section"
      sx={{
        background: "#f4f7fe",
        minHeight: embedded ? undefined : "100vh",
        pt: embedded ? { xs: 2.5, md: 3.5 } : { xs: 3, md: 4 },
        pb: embedded ? { xs: 5, md: 7 } : 8,
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <Container maxWidth="xl">
        <LoanSwitcherTabs
          loanType={loanType}
          onLoanTypeChange={onLoanTypeChange}
          mb={{ xs: 2.5, md: 3 }}
        />

        {/* Description Section */}
        <Box sx={{ mb: 3.5, mt: 1 }}>
          <Chip
            icon={<Home size={14} />}
            label="LOAN COMPARISON HUB"
            sx={{
              background: "rgba(50,68,230,0.08)",
              color: "#3244e6",
              fontWeight: 700,
              fontSize: "0.8rem",
              fontFamily: "Poppins",
              borderRadius: "50px",
              mb: 2,
              "& .MuiChip-icon": { color: "#3244e6" },
            }}
          />
          <Typography
            variant="h2"
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 800,
              fontSize: { xs: "1.6rem", sm: "2rem", md: "2.5rem" },
              color: "#1e293b",
              lineHeight: 1.2,
              mb: 1.5,
            }}
          >
            <Box component="span" sx={{ color: activeMeta.color, mr: 1, display: "inline-block" }}>
              {desc.titleHighlight}
            </Box>
            {desc.titleRest}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "0.75rem",
              mb: 2,
            }}
          >
            {desc.updatedText}
          </Typography>

          <Box>
            <Typography
              color="text.secondary"
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "0.88rem",
                lineHeight: 1.6,
                display: "inline",
              }}
            >
              {desc.introText}
              {descExpanded && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {desc.expandedText}
                </motion.span>
              )}
            </Typography>
            <Box sx={{ mt: 1.5 }}>
              <Button
                onClick={() => setDescExpanded(!descExpanded)}
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  color: activeMeta.color,
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  textTransform: "none",
                  p: 0,
                  minWidth: 0,
                  "&:hover": { background: "transparent", textDecoration: "underline" },
                }}
              >
                {descExpanded ? "Read less" : "Read more"}
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Top bar */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 3,
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography
            sx={{
              fontFamily: "Poppins",
              fontWeight: 700,
              fontSize: { xs: "1rem", md: "1.1rem" },
              color: "#1e293b",
            }}
          >
            {finalList.length} {activeMeta.label} Offers Found
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              flexWrap: "wrap",
              width: { xs: "100%", md: "auto" },
              justifyContent: { xs: "space-between", md: "flex-end" },
            }}
          >
            <TextField
              size="small"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bank or provider..."
              aria-label="Search banks or providers"
              sx={{
                minWidth: { xs: "100%", sm: 230 },
                width: { xs: "100%", sm: 250 },
                background: "#fff",
                borderRadius: "10px",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  fontFamily: "Poppins",
                  fontSize: "0.82rem",
                  "& input": { py: 0.85 },
                  "& fieldset": { borderColor: "#cbd5e1" },
                  "&:hover fieldset": { borderColor: "#94a3b8" },
                  "&.Mui-focused fieldset": { borderColor: "#3244e6", borderWidth: "1.5px" },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={15} color="#64748b" />
                  </InputAdornment>
                ),
                endAdornment: searchQuery ? (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      aria-label="Clear bank search"
                      onClick={() => setSearchQuery("")}
                      edge="end"
                    >
                      <X size={14} />
                    </IconButton>
                  </InputAdornment>
                ) : null,
              }}
            />

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography sx={{ fontFamily: "Poppins", fontSize: "0.85rem", color: "#64748b", whiteSpace: "nowrap" }}>
                Sort By
              </Typography>
              <FormControl size="small">
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  sx={{
                    fontFamily: "Poppins",
                    fontSize: "0.82rem",
                    borderRadius: "10px",
                    background: "#fff",
                    "& .MuiSelect-select": { py: 0.8, px: 1.5 },
                  }}
                >
                  {SORT_OPTIONS.map((o) => (
                    <MenuItem key={o.value} value={o.value} sx={{ fontFamily: "Poppins", fontSize: "0.82rem" }}>
                      {o.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "280px 1fr" },
            gap: 3,
            alignItems: "start",
          }}
        >
          {/* Left: Promo + Filters (Sticky on scroll) */}
          <Box
            sx={{
              position: { xs: "static", lg: "sticky" },
              top: { lg: 24 },
              maxHeight: { lg: "calc(100vh - 48px)" },
              overflowY: { lg: "auto" },
              pr: { lg: 0.5 },
              "&::-webkit-scrollbar": { width: "4px" },
              "&::-webkit-scrollbar-track": { background: "transparent" },
              "&::-webkit-scrollbar-thumb": { background: "#cbd5e1", borderRadius: "4px" },
              "&::-webkit-scrollbar-thumb:hover": { background: "#94a3b8" },
            }}
          >
            {/* Promo Card */}
            <Box
              sx={{
                background: "linear-gradient(135deg, #f8faff 0%, #eff3ff 100%)",
                border: "1.5px solid #c7d2fe",
                borderRadius: "16px",
                p: 2.5,
                mb: 2.5,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: 800,
                  fontSize: "1.05rem",
                  color: "#1e293b",
                  mb: 1,
                  lineHeight: 1.35,
                }}
              >
                Get the best{" "}
                <Box component="span" sx={{ color: "#3244e6" }}>
                  {activeMeta.label}
                </Box>{" "}
                Offers from{" "}
                <Box component="span" sx={{ color: "#f59e0b", fontStyle: "italic" }}>
                  {ALL_BANKS.length} partner Banks
                </Box>
              </Typography>
              <Typography sx={{ fontFamily: "Poppins", fontWeight: 700, fontSize: "0.78rem", color: "#475569", mb: 1 }}>
                Why Choose Us
              </Typography>
              {[
                "0% Commission - No extra cost",
                `Lowest rates starting ${lowestStartingRate}%`,
                "Support during & after loan",
              ].map((pt) => (
                <Box key={pt} sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                  <Box
                    sx={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      background: "#10b981",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Typography sx={{ fontSize: "0.6rem", color: "#fff", fontWeight: 800 }}>✓</Typography>
                  </Box>
                  <Typography sx={{ fontFamily: "Poppins", fontSize: "0.78rem", color: "#475569" }}>
                    {pt}
                  </Typography>
                </Box>
              ))}
              <Button
                onClick={() => navigate("/application-form")}
                fullWidth
                sx={{
                  mt: 2,
                  background: "linear-gradient(135deg, #3244e6 0%, #4f46e5 100%)",
                  color: "#fff",
                  fontFamily: "Poppins",
                  fontWeight: 700,
                  fontSize: "0.82rem",
                  py: 1.2,
                  borderRadius: "50px",
                  textTransform: "none",
                  boxShadow: "0 6px 20px rgba(50,68,230,0.3)",
                  "&:hover": { background: "linear-gradient(135deg, #2536c4 0%, #4338ca 100%)" },
                }}
                startIcon={<Zap size={15} />}
              >
                Schedule a call
              </Button>
            </Box>

            {/* Mobile & iPad (< lg): Collapsible Filters behind clickable Apply Filters button */}
            <Box sx={{ display: { xs: "block", lg: "none" } }}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                aria-expanded={mobileFiltersOpen}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: mobileFiltersOpen ? "#eef2ff" : "#fff",
                  border: "1.5px solid #c7d2fe",
                  borderRadius: "14px",
                  px: 2.2,
                  py: 1.35,
                  textTransform: "none",
                  fontFamily: "Poppins",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  color: "#1e293b",
                  boxShadow: "0 2px 10px rgba(50,68,230,0.06)",
                  "&:hover": {
                    background: "#eef2ff",
                    borderColor: "#3244e6",
                  },
                }}
              >
                <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 1 }}>
                  <SlidersHorizontal size={17} color="#3244e6" />
                  Apply Filters
                  {activeFilterCount > 0 && (
                    <Chip
                      label={activeFilterCount}
                      size="small"
                      sx={{
                        height: 20,
                        minWidth: 20,
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        fontFamily: "Poppins",
                        bgcolor: "#3244e6",
                        color: "#fff",
                      }}
                    />
                  )}
                </Box>
                {mobileFiltersOpen ? <ChevronUp size={18} color="#3244e6" /> : <ChevronDown size={18} color="#3244e6" />}
              </Button>
              <Collapse in={mobileFiltersOpen} unmountOnExit>
                <Box sx={{ mt: 1.5 }}>
                  <FiltersSidebar filters={filters} setFilters={setFilters} loanType={loanType} />
                </Box>
              </Collapse>
            </Box>

            {/* Desktop (lg+): Always show Filters sidebar directly */}
            <Box sx={{ display: { xs: "none", lg: "block" } }}>
              <FiltersSidebar filters={filters} setFilters={setFilters} loanType={loanType} />
            </Box>
          </Box>

          {/* Right: Advantage Banner + Offer Cards */}
          <Box>
            <Box sx={{ background: "#fff", border: "1px solid #e8edf5", borderRadius: "16px", p: 2.5, mb: 3 }}>
              <Typography sx={{ fontFamily: "Poppins", fontWeight: 700, fontSize: "1rem", color: "#1e293b", mb: 2 }}>
                F2 Fintech Advantage
              </Typography>
              <Box sx={{ display: "flex", gap: { xs: 2, sm: 4 }, flexWrap: "wrap" }}>
                {[
                  { icon: <TrendingDown size={18} color="#3244e6" />, label: "Lowest EMI Match" },
                  { icon: <Zap size={18} color="#f59e0b" />, label: "Fast Approval Support" },
                  { icon: <ShieldCheck size={18} color="#10b981" />, label: "No Hidden Charges" },
                ].map((a) => (
                  <Box key={a.label} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box
                      sx={{
                        width: 34,
                        height: 34,
                        borderRadius: "8px",
                        background: "#f8faff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      {a.icon}
                    </Box>
                    <Typography sx={{ fontFamily: "Poppins", fontSize: "0.82rem", color: "#475569", fontWeight: 600 }}>
                      {a.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {finalList.length === 0 ? (
              <Box
                sx={{
                  background: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "16px",
                  p: { xs: 4, md: 5 },
                  textAlign: "center",
                }}
              >
                <Typography sx={{ fontFamily: "Poppins", fontWeight: 700, fontSize: "1rem", color: "#1e293b", mb: 1 }}>
                  No matching banks or providers found
                </Typography>
                <Typography sx={{ fontFamily: "Poppins", fontSize: "0.85rem", color: "#64748b", mb: 2.5 }}>
                  Try searching with another bank name or reset your active filters.
                </Typography>
                <Button
                  variant="outlined"
                  onClick={() => {
                    setSearchQuery("");
                    setFilters(EMPTY_FILTERS);
                  }}
                  sx={{
                    borderRadius: "50px",
                    textTransform: "none",
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    fontSize: "0.82rem",
                    borderColor: "#3244e6",
                    color: "#3244e6",
                  }}
                >
                  Clear Search &amp; Filters
                </Button>
              </Box>
            ) : (
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", xl: "1fr 1fr 1fr" },
                  gap: 2,
                }}
              >
                {finalList.map(({ bank, loanTypeData }, idx) => (
                  <motion.div
                    key={`${bank.id}-${loanTypeData.slug}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(idx, 8) * 0.05 }}
                    style={{ height: "100%" }}
                  >
                    <OfferCard
                      bank={bank}
                      lt={loanTypeData}
                      loanType={loanTypeData.actualLoanType || loanType}
                    />
                  </motion.div>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

LoanComparisonSection.propTypes = {
  loanType: PropTypes.string,
  embedded: PropTypes.bool,
  onLoanTypeChange: PropTypes.func,
};
