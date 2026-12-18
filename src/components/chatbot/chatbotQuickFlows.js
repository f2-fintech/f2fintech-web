export const SHORT_GREETING_TITLE = "Welcome to F2Fintech";

export const SHORT_GREETING_TEXT = "One step to your financial freedom";

export const GREETING_REPLY_TEXT =
  "Hello! Welcome to F2Fintech. I am your AI Loan Advisor.\n\nHow can I assist you today?";

export const MAIN_CATEGORIES = [
  { id: "loans", label: "Loans", color: "#3244e6" },
  { id: "careers", label: "Careers", color: "#059669" },
  { id: "channel_partner", label: "DSA Partner", color: "#7c3aed" },
  { id: "realtor", label: "Realtor", color: "#6d28d9" },
  { id: "cards", label: "Cards", color: "#0284c7" },
  { id: "ebadge", label: "F2 eBadge", color: "#2962ff" },
  { id: "cibil", label: "CIBIL Score", color: "#d97706" },
  { id: "eligibility", label: "Eligibility Checker", color: "#0f766e" },
  { id: "support", label: "Support & FAQs", color: "#dc2626" },
];

export const BOTTOM_SUGGESTED_ITEMS = [
  { id: "loans", label: "Loans", topicId: "loans" },
  {
    id: "check_status",
    label: "Check Application Status",
    prompt: "Check my loan application status",
  },
  { id: "support", label: "Support & FAQs", topicId: "support" },
  {
    id: "emi_advisor",
    label: "EMI & Prepayment Advisor",
    topicId: "emi_advisor",
  },
  ...MAIN_CATEGORIES.filter((cat) => cat.id !== "loans" && cat.id !== "support").map((cat) => ({
    id: cat.id,
    label: cat.label,
    topicId: cat.id,
  })),
];

export const CANONICAL_LOAN_OPTIONS = [
  { id: "home_loan", label: "Home Loan", matchKeys: ["home loan"] },
  { id: "business_loan", label: "Business Loan", matchKeys: ["business loan"] },
  { id: "personal_loan", label: "Personal Loan", matchKeys: ["personal loan"] },
  { id: "doctor_loan", label: "Doctor Loan", matchKeys: ["doctor"] },
  { id: "professional_loan", label: "Professional Loan", matchKeys: ["professional loan"] },
  { id: "lap", label: "Loan Against Property (LAP)", matchKeys: ["lap", "loan against property"] },
  { id: "education_loan", label: "Education Loan", matchKeys: ["education loan"] },
  { id: "auto_loan", label: "Auto Loan", matchKeys: ["auto loan"] },
  { id: "machinery_loan", label: "Machinery / Equipment Loan", matchKeys: ["machinery loan"] },
];

export const B2B_PROGRAM_OPTIONS = [
  { id: "realtor", label: "Realtor" },
  { id: "channel_partner", label: "Channel Partner/Broker" },
];

export const EMI_AMOUNT_PRESETS = [
  { amount: 200000, label: "₹2 Lakh" },
  { amount: 500000, label: "₹5 Lakh" },
  { amount: 1000000, label: "₹10 Lakh" },
  { amount: 2500000, label: "₹25 Lakh" },
  { amount: 5000000, label: "₹50 Lakh" },
  { amount: 10000000, label: "₹1 Crore" },
  { amount: 20000000, label: "₹2 Crore" },
];

export const EMI_LOAN_CONFIGS = {
  personal_loan: {
    label: "Personal Loan",
    formLoanType: "personal loan",
    catalogSlug: "personal-loan",
    defaultRatePercent: 11.5,
    tenureYears: [1, 2, 3, 4, 5, 6, 7],
    route: "/personal-loan",
    routeLabel: "Visit Personal Loan Page",
  },
  business_loan: {
    label: "Business Loan",
    formLoanType: "business loan",
    catalogSlug: "business-loan",
    defaultRatePercent: 14.5,
    tenureYears: [1, 2, 3, 4, 5],
    route: "/business-loan",
    routeLabel: "Visit Business Loan Page",
  },
  doctor_loan: {
    label: "Doctor Loan",
    formLoanType: "doctor",
    catalogSlug: "doctor-loan",
    defaultRatePercent: 11.5,
    tenureYears: [1, 2, 3, 4, 5, 6, 7],
    route: "/doctor-loan",
    routeLabel: "Visit Doctor Loan Page",
  },
  professional_loan: {
    label: "Professional Loan",
    formLoanType: "professional loan",
    catalogSlug: "professional-loan",
    fallbackCatalogSlug: "personal-loan",
    defaultRatePercent: 12.0,
    tenureYears: [1, 2, 3, 4, 5, 6, 7],
    route: "/professional-loan",
    routeLabel: "Visit Professional Loan Page",
  },
  education_loan: {
    label: "Education Loan",
    formLoanType: "education loan",
    catalogSlug: "education-loan",
    defaultRatePercent: 7.9,
    tenureYears: [1, 2, 3, 5, 7, 8, 10, 15],
    route: "/education-loan",
    routeLabel: "Visit Education Loan Page",
  },
  home_loan: {
    label: "Home Loan",
    formLoanType: "home loan",
    catalogSlug: "home-loans",
    defaultRatePercent: 8.5,
    tenureYears: [5, 10, 15, 20, 25, 30],
    route: "/home-loan",
    routeLabel: "Visit Home Loan Page",
  },
  lap: {
    label: "Loan Against Property (LAP)",
    formLoanType: "lap",
    catalogSlug: "loan-against-property",
    defaultRatePercent: 9.5,
    tenureYears: [3, 5, 8, 10, 12, 15],
    route: "/loan-against-property",
    routeLabel: "Visit LAP Page",
  },
  auto_loan: {
    label: "Auto Loan",
    formLoanType: "auto loan",
    catalogSlug: "auto-loan",
    defaultRatePercent: 9.5,
    tenureYears: [1, 2, 3, 4, 5, 7],
    route: null,
    routeLabel: null,
  },
  machinery_loan: {
    label: "Machinery / Equipment Loan",
    formLoanType: "machinery loan",
    catalogSlug: "machinery-loan",
    defaultRatePercent: 12.5,
    tenureYears: [1, 2, 3, 4, 5, 7],
    route: null,
    routeLabel: null,
  },
};

const LOAN_AMOUNT_PRESETS_BY_KEY = {
  home_loan: [500000, 1000000, 2500000, 5000000, 10000000, 20000000, 50000000],
  lap: [500000, 1000000, 2500000, 5000000, 10000000, 20000000, 50000000],
  business_loan: [200000, 500000, 1000000, 2500000, 5000000, 10000000, 20000000],
  doctor_loan: [200000, 500000, 1000000, 2500000, 5000000, 10000000, 20000000],
  machinery_loan: [200000, 500000, 1000000, 2500000, 5000000, 10000000, 20000000],
};

const DEFAULT_LOAN_AMOUNT_PRESETS = [100000, 200000, 500000, 1000000, 2500000, 5000000];

export function getLoanAmountPresets(loanKey) {
  return LOAN_AMOUNT_PRESETS_BY_KEY[loanKey] || DEFAULT_LOAN_AMOUNT_PRESETS;
}

export const LOAN_EXISTING_OPTIONS = [
  { key: "none", label: "No Existing Loans" },
  { key: "one", label: "Yes, 1 Existing Loan" },
  { key: "multi", label: "Yes, 2+ Existing Loans" },
];

export const LOAN_EXISTING_EMI_OPTIONS = [
  { key: "5000", amount: 5000, label: "Under ₹10,000 / mo" },
  { key: "17500", amount: 17500, label: "₹10,000 – ₹25,000 / mo" },
  { key: "35000", amount: 35000, label: "₹25,000 – ₹50,000 / mo" },
  { key: "75000", amount: 75000, label: "₹50,000 – ₹1 Lakh / mo" },
  { key: "125000", amount: 125000, label: "Above ₹1 Lakh / mo" },
];

export const LOAN_EMPLOYMENT_OPTIONS = [
  { key: "salaried", label: "Salaried" },
  { key: "business", label: "Business" },
  { key: "professional", label: "Professional" },
  { key: "self_employed", label: "Self Employed" },
];

export const LOAN_INCOME_OPTIONS = [
  { key: "20000", amount: 20000, label: "Below ₹25,000 / mo" },
  { key: "40000", amount: 40000, label: "₹25,000 – ₹50,000 / mo" },
  { key: "75000", amount: 75000, label: "₹50,000 – ₹1 Lakh / mo" },
  { key: "150000", amount: 150000, label: "₹1 Lakh – ₹2 Lakh / mo" },
  { key: "300000", amount: 300000, label: "₹2 Lakh – ₹5 Lakh / mo" },
  { key: "550000", amount: 550000, label: "Above ₹5 Lakh / mo" },
];

export const LOAN_CIBIL_OPTIONS = [
  { key: "750", label: "750+ (Excellent)" },
  { key: "720", label: "700 – 749 (Good)" },
  { key: "675", label: "650 – 699 (Fair)" },
  { key: "600", label: "Below 650 / Building" },
  { key: "unknown", label: "Not Known" },
];

export const SUPPORT_CATEGORIES = [
  { key: "loans", label: "Loans", hasLoanTypes: true },
  { key: "careers", label: "Careers" },
  { key: "dsa", label: "DSA" },
  { key: "channel_partner", label: "Channel Partner / Broker" },
  { key: "cards", label: "Credit Cards" },
  { key: "payment", label: "Payment" },
  { key: "cibil", label: "CIBIL Report" },
  { key: "other", label: "Other Query" },
];

export const CARD_PROFILE_OPTIONS = [
  { key: "student", label: "Student / Beginner" },
  { key: "salaried", label: "Salaried" },
  { key: "business", label: "Self-Employed / Business" },
];

export const CARD_SCORE_OPTIONS = [
  { key: "new", label: "No Credit History (New)" },
  { key: "750", label: "750+ (Excellent)" },
  { key: "700", label: "700–749 (Good)" },
  { key: "low", label: "Below 700 / Building" },
];

export const CARD_BANK_OPTIONS = [
  { key: "hdfc", label: "HDFC Bank", matchTerms: ["hdfc"] },
  { key: "sbi", label: "SBI", matchTerms: ["sbi"] },
  { key: "icici", label: "ICICI Bank", matchTerms: ["icici"] },
  { key: "axis", label: "Axis Bank", matchTerms: ["axis"] },
  { key: "kotak", label: "Kotak Bank", matchTerms: ["kotak"] },
  { key: "idfc", label: "IDFC FIRST Bank", matchTerms: ["idfc"] },
  { key: "indusind", label: "IndusInd Bank", matchTerms: ["indusind"] },
  { key: "any", label: "Any / Other Bank", matchTerms: [] },
];

export const CARD_LOAN_OPTIONS = [
  { key: "none", label: "No Existing Loans" },
  { key: "few", label: "Yes (1–2 EMIs)" },
  { key: "multi", label: "Yes (Multiple EMIs)" },
];

export const CARD_INTEREST_OPTIONS = [
  {
    key: "free",
    label: "Lifetime Free (₹0 Fee)",
    keywords: ["free", "lifetime", "nil", "zero"],
  },
  {
    key: "shopping",
    label: "Online Shopping & Cashback",
    keywords: ["shopping", "amazon", "flipkart", "cashback", "online", "reward"],
  },
  {
    key: "upi",
    label: "UPI / RuPay Payments",
    keywords: ["rupay", "upi"],
  },
  {
    key: "travel",
    label: "Travel & Airport Lounge",
    keywords: ["travel", "lounge", "flight", "hotel", "miles", "airport"],
  },
  {
    key: "dining",
    label: "Dining & Food Delivery",
    keywords: ["dining", "food", "swiggy", "zomato", "grocery", "movie"],
  },
  {
    key: "fuel",
    label: "Fuel Savings",
    keywords: ["fuel", "petrol", "diesel", "iocl", "bpcl", "hpcl"],
  },
  {
    key: "all",
    label: "Best Overall Match",
    keywords: [],
  },
];

function findCardOption(list, key) {
  return list.find((item) => item.key === key) || null;
}

export function buildWhatsAppSupportUrl(
  phone,
  prefillMessage = "Hi F2Fintech Team, I need urgent support assistance."
) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return "";
  const intlPhone = digits.length === 10 ? `91${digits}` : digits;
  const encodedText = prefillMessage
    ? encodeURIComponent(prefillMessage).replace(/[()]/g, (ch) =>
      ch === "(" ? "%28" : "%29"
    )
    : "";
  const qs = encodedText ? `?text=${encodedText}` : "";
  return `https://wa.me/${intlPhone}${qs}`;
}

export function buildGmailComposeUrl({
  to,
  subject = "F2Fintech Support Inquiry",
  body = "",
} = {}) {
  const params = new URLSearchParams({ view: "cm", fs: "1" });
  if (to) params.set("to", to);
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function formatEmiAmountLabel(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return "";
  const preset = EMI_AMOUNT_PRESETS.find((p) => p.amount === num);
  if (preset) return preset.label;
  if (num >= 10000000 && num % 100000 === 0) {
    const cr = num / 10000000;
    return `₹${Number.isInteger(cr) ? cr : Number(cr.toFixed(2))} Crore`;
  }
  if (num >= 100000 && num % 10000 === 0) {
    const lk = num / 100000;
    return `₹${Number.isInteger(lk) ? lk : Number(lk.toFixed(2))} Lakh`;
  }
  return `₹${Math.round(num).toLocaleString("en-IN")}`;
}

export function calculateRepaymentLocal({
  principal,
  annualRatePercent,
  tenureMonths,
  extraMonthlyPayment = 0,
  extraEmiPerYear = false,
}) {
  const P = Number(principal);
  const rate = Number(annualRatePercent);
  const n = Math.round(Number(tenureMonths));
  const r = rate / 12 / 100;
  const factor = Math.pow(1 + r, n);
  const exactEmi = rate > 0 ? (P * r * factor) / (factor - 1) : P / n;
  const monthlyEmi = Math.round(exactEmi);
  const totalRepaymentAmount = Math.round(exactEmi * n);
  const totalInterestPayable = Math.max(0, totalRepaymentAmount - P);

  let balance = P;
  const yearlyMap = new Map();
  for (let m = 1; m <= n && balance > 0.01; m++) {
    const interestPart = balance * r;
    let principalPart = exactEmi - interestPart;
    if (principalPart > balance) principalPart = balance;
    balance = Math.max(0, balance - principalPart);
    const yearIdx = Math.ceil(m / 12);
    if (!yearlyMap.has(yearIdx)) {
      yearlyMap.set(yearIdx, {
        year: yearIdx,
        principalPaid: 0,
        interestPaid: 0,
        totalPaid: 0,
        closingBalance: 0,
      });
    }
    const yr = yearlyMap.get(yearIdx);
    yr.principalPaid += principalPart;
    yr.interestPaid += interestPart;
    yr.totalPaid += principalPart + interestPart;
    yr.closingBalance = balance;
  }

  const yearlySchedule = Array.from(yearlyMap.values()).map((y) => ({
    year: y.year,
    principalPaid: Math.round(y.principalPaid),
    interestPaid: Math.round(y.interestPaid),
    totalPaid: Math.round(y.totalPaid),
    closingBalance: Math.round(y.closingBalance),
  }));

  let prepaymentSummary = null;
  const extraMonthly = Math.max(0, Number(extraMonthlyPayment) || 0);
  if (extraEmiPerYear || extraMonthly > 0) {
    let curBal = P;
    let totalIntWithPrepay = 0;
    let monthsTaken = 0;
    while (curBal > 0.01 && monthsTaken < n * 2) {
      monthsTaken++;
      const interestForMonth = curBal * r;
      totalIntWithPrepay += interestForMonth;
      let pmt = exactEmi + extraMonthly;
      if (extraEmiPerYear && monthsTaken % 12 === 0) {
        pmt += exactEmi;
      }
      const principalPaid = Math.min(curBal, pmt - interestForMonth);
      curBal = Math.max(0, curBal - principalPaid);
    }
    prepaymentSummary = {
      newTenureMonths: monthsTaken,
      monthsSaved: Math.max(0, n - monthsTaken),
      revisedTotalInterest: Math.round(totalIntWithPrepay),
      revisedTotalRepayment: Math.round(P + totalIntWithPrepay),
      interestSaved: Math.max(0, Math.round(totalInterestPayable - totalIntWithPrepay)),
      extraMonthlyPayment: extraMonthly,
      extraEmiPerYear: Boolean(extraEmiPerYear),
      lumpSumPrepayment: 0,
      lumpSumAtMonth: null,
    };
  }

  return {
    isEstimate: true,
    disclaimer:
      "Estimated calculation based on reducing-balance methodology using F2Fintech indicative rates. Official lender sanction schedules may vary.",
    inputs: {
      principal: P,
      annualRatePercent: rate,
      tenureMonths: n,
      tenureYears: Number((n / 12).toFixed(2)),
    },
    summary: {
      monthlyEmi,
      principalAmount: P,
      totalInterestPayable,
      totalRepaymentAmount,
    },
    prepaymentSummary,
    yearlySchedule,
  };
}

export function parseEmiCalcTopicId(topicId) {
  const match = String(topicId || "").match(/^emi_calc:(\d+):([a-z_]+):(\d+)$/);
  if (!match) return null;
  const amount = Number(match[1]);
  const loanKey = match[2];
  const tenureMonths = Number(match[3]);
  const cfg = EMI_LOAN_CONFIGS[loanKey];
  if (!cfg || !Number.isFinite(amount) || amount <= 0 || !Number.isFinite(tenureMonths) || tenureMonths <= 0) {
    return null;
  }
  return {
    amount,
    amountLabel: formatEmiAmountLabel(amount),
    loanKey,
    loanLabel: cfg.label,
    formLoanType: cfg.formLoanType,
    defaultRatePercent: cfg.defaultRatePercent,
    tenureMonths,
    tenureYears: Math.round(tenureMonths / 12),
  };
}

export function parseCompareRunTopicId(topicId) {
  const match = String(topicId || "").match(/^cmp_run:([a-z_]+):(none|\d+)$/);
  if (!match) return null;
  const loanKey = match[1];
  const rawAmount = match[2];
  const cfg = EMI_LOAN_CONFIGS[loanKey];
  if (!cfg) return null;

  const isWithoutAmount = rawAmount === "none";
  const amount = isWithoutAmount ? null : Number(rawAmount);
  if (!isWithoutAmount && (!Number.isFinite(amount) || amount <= 0)) return null;

  const tenureMonths =
    loanKey === "home_loan" ? 180 : loanKey === "lap" ? 120 : 60;

  return {
    loanKey,
    loanLabel: cfg.label,
    catalogSlug: cfg.catalogSlug,
    fallbackCatalogSlug: cfg.fallbackCatalogSlug || null,
    formLoanType: cfg.formLoanType,
    amount,
    amountLabel: amount ? formatEmiAmountLabel(amount) : null,
    withoutAmount: isWithoutAmount,
    tenureMonths,
  };
}

export function parseCardFetchTopicId(topicId) {
  const match = String(topicId || "").match(
    /^card_fetch:([a-z0-9_]+):([a-z0-9_]+):([a-z0-9_]+):([a-z0-9_]+):([a-z0-9_]+)$/
  );
  if (!match) return null;
  const [, profileKey, scoreKey, bankKey, loanKey, interestKey] = match;
  const profile = findCardOption(CARD_PROFILE_OPTIONS, profileKey);
  const score = findCardOption(CARD_SCORE_OPTIONS, scoreKey);
  const bank = findCardOption(CARD_BANK_OPTIONS, bankKey);
  const loans = findCardOption(CARD_LOAN_OPTIONS, loanKey);
  const interest = findCardOption(CARD_INTEREST_OPTIONS, interestKey);
  if (!profile || !score || !bank || !loans || !interest) return null;

  return {
    profileKey,
    profileLabel: profile.label,
    scoreKey,
    scoreLabel: score.label,
    bankKey,
    bankLabel: bank.label,
    bankMatchTerms: bank.matchTerms || [],
    loanKey,
    loanLabel: loans.label,
    interestKey,
    interestLabel: interest.label,
    interestKeywords: interest.keywords || [],
  };
}

function parseFeeValue(feeText) {
  const raw = String(feeText || "").trim();
  if (!raw || /^(?:0|free|nil|na|n\/a)$/i.test(raw)) return 0;
  const digits = Number(raw.replace(/[^0-9.]/g, ""));
  return Number.isFinite(digits) ? digits : 0;
}

function formatCardFeeLabel(feeText) {
  const raw = String(feeText || "").trim();
  if (!raw || /^(?:0|free|nil)$/i.test(raw)) return "₹0 (Free)";
  return raw.startsWith("₹") ? raw : `₹${raw}`;
}

function matchesCardInterest(card, interestKey, keywords, isFree) {
  if (interestKey === "all") return true;
  if (interestKey === "free") return isFree;

  const searchable = [
    card.name,
    card.card_type,
    ...(Array.isArray(card.tags) ? card.tags.flatMap((t) => [t?.name, t?.seo_alias]) : []),
    ...(Array.isArray(card.product_usps)
      ? card.product_usps.flatMap((u) => [u?.header, u?.description])
      : []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return keywords.some((kw) => searchable.includes(kw));
}

function matchesCardBank(card, bankKey, bankMatchTerms) {
  if (bankKey === "any" || !Array.isArray(bankMatchTerms) || bankMatchTerms.length === 0) {
    return true;
  }
  const bankHaystack = `${card.bank_name || ""} ${card.name || ""}`.toLowerCase();
  return bankMatchTerms.some((term) => bankHaystack.includes(term));
}

/**
 * Filter and rank live BankKaro cards using user's beginner profile, CIBIL range,
 * existing bank relationship, active loans, and primary card benefit.
 */
export function filterAndRankCreditCards(allCards, criteria, limit = 4) {
  if (!Array.isArray(allCards) || allCards.length === 0 || !criteria) {
    return { cards: [], note: "", summaryPills: [] };
  }

  const {
    profileKey,
    profileLabel,
    scoreKey,
    scoreLabel,
    bankKey,
    bankLabel,
    loanKey,
    loanLabel,
    interestKey,
    interestLabel,
    bankMatchTerms,
    interestKeywords,
  } = criteria;

  const isBeginnerProfile =
    profileKey === "student" || scoreKey === "new" || scoreKey === "low";
  const hasHeavyEmis = loanKey === "multi";

  let exactBankAndInterestCount = 0;

  const scored = allCards.map((card) => {
    const joiningFeeNum = parseFeeValue(card.joining_fee_text);
    const annualFeeNum = parseFeeValue(card.annual_fee_text);
    const isFree = joiningFeeNum === 0 && annualFeeNum === 0;
    const minIncome = Number(card.income) || 0;
    const ratingNum = parseFloat(card.rating) || 0;
    const savingsNum = parseFloat(card.annual_saving) || 0;

    const bankMatched = matchesCardBank(card, bankKey, bankMatchTerms);
    const interestMatched = matchesCardInterest(card, interestKey, interestKeywords, isFree);
    if (bankMatched && interestMatched) {
      exactBankAndInterestCount += 1;
    }

    let score = 0;
    if (bankKey !== "any" && bankMatched) score += 45;
    if (interestMatched) score += 40;
    if (bankMatched && interestMatched) score += 25;

    if (isBeginnerProfile || hasHeavyEmis) {
      if (isFree) score += 35;
      else if (joiningFeeNum <= 500 && annualFeeNum <= 500) score += 18;
      else if (joiningFeeNum >= 2500 || annualFeeNum >= 2500) score -= 45;

      if (minIncome === 0 || minIncome <= 300000) score += 18;
      else if (minIncome > 600000) score -= 22;

      if (/rupay|upi|student|fd|secured|basic|starter/i.test(`${card.name || ""} ${card.card_type || ""}`)) {
        score += 12;
      }
    } else {
      if (isFree && interestKey === "free") score += 25;
      score += Math.min(18, ratingNum * 3);
      score += Math.min(16, Math.round(savingsNum / 2500));
    }

    score += Math.min(10, ratingNum * 2);

    const reasons = [];
    if (bankKey !== "any" && bankMatched) {
      reasons.push(`From your preferred bank (${card.bank_name || bankLabel})`);
    }
    if (isFree) {
      reasons.push("₹0 Joining & Annual Fee (Lifetime Free)");
    } else if (joiningFeeNum <= 500 && isBeginnerProfile) {
      reasons.push("Low entry fee suitable for starter credit profiles");
    }
    if (interestKey !== "all" && interestMatched) {
      reasons.push(`Aligned with ${interestLabel}`);
    }

    const uspLines = (card.product_usps || [])
      .slice(0, 2)
      .map((u) => `${String(u?.header || "").trim()}: ${String(u?.description || "").trim()}`.replace(/^:\s*/, "").trim())
      .filter((txt) => txt.length > 4);
    for (const u of uspLines) {
      if (reasons.length < 3) reasons.push(u);
    }

    return {
      score,
      card: {
        id: card.id,
        slug: card.card_alias || card.seo_alias || String(card.id || ""),
        name: card.name,
        bankName: card.bank_name || "",
        network: card.card_type || "",
        image: card.image || card.card_bg_image || "",
        isFree,
        joiningFeeLabel: formatCardFeeLabel(card.joining_fee_text),
        annualFeeLabel: formatCardFeeLabel(card.annual_fee_text),
        estimatedSaving:
          savingsNum > 0 ? `Up to ₹${Math.round(savingsNum).toLocaleString("en-IN")}/yr` : null,
        reasons,
      },
    };
  });

  scored.sort((a, b) => b.score - a.score);
  const topCards = scored.slice(0, limit).map((item) => item.card);

  const noteParts = [];
  if (isBeginnerProfile) {
    noteParts.push(
      "Beginner / Student Tip: ₹0-fee, RuPay UPI, or FD-backed / pre-approved cards with your existing bank offer the highest approval chances with minimal credit history."
    );
  } else if (hasHeavyEmis) {
    noteParts.push(
      "Note: With multiple active EMIs, picking a ₹0-fee or low-commitment card helps maintain healthy credit utilization."
    );
  }
  if (bankKey !== "any" && interestKey !== "all" && exactBankAndInterestCount === 0) {
    noteParts.push(
      `No exact ${bankLabel} card matched "${interestLabel}" alone, so top overall matches for your profile & bank are shown below.`
    );
  }

  return {
    cards: topCards,
    note: noteParts.join(" "),
    summaryPills: [profileLabel, scoreLabel, bankLabel, loanLabel, interestLabel],
  };
}

const KNOWN_LOAN_KEYS = new Set(CANONICAL_LOAN_OPTIONS.flatMap((item) => item.matchKeys));

export function buildLoanMenuOptions(loanCategories = []) {
  const options = CANONICAL_LOAN_OPTIONS.map(({ id, label }) => ({
    id,
    label,
    kind: "loan",
  }));

  if (Array.isArray(loanCategories)) {
    for (const cat of loanCategories) {
      const key = String(cat?.loanType || "").toLowerCase().trim();
      const label = String(cat?.displayName || "").trim();
      if (!key || !label || KNOWN_LOAN_KEYS.has(key)) continue;
      options.push({
        id: `dynamic_loan:${key}`,
        label,
        kind: "loan",
      });
    }
  }

  return options;
}

const LOAN_BACK_LINKS = [
  { id: "loans", label: "← Other Loans", isBack: true },
  { id: "main_menu", label: "← Main Categories", isBack: true },
];

const B2B_BACK_LINKS = [
  { id: "b2b", label: "← B2B Programs", isBack: true },
  { id: "main_menu", label: "← Main Categories", isBack: true },
];

const MAIN_BACK_LINK = [{ id: "main_menu", label: "← Main Categories", isBack: true }];

const buildEligibilityBackLinks = (loanId, loanLabel) => [
  { id: loanId, label: `← Get ${loanLabel} Offers`, isBack: true },
  { id: `${loanId}_info`, label: `← ${loanLabel} Overview`, isBack: true },
  { id: "loans", label: "← Other Loans", isBack: true },
  { id: "main_menu", label: "← Main Categories", isBack: true },
];

const TOPIC_FLOWS = {
  main_menu: {
    botText: "Here are F2Fintech's verified categories — what would you like to explore?",
    getOptions: () => MAIN_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
    actions: [],
    backLinks: [],
    silentUserMessage: true,
  },
  loans: {
    userLabel: "Loans",
    botText: "Let's find the right loan for your needs. Which option interests you?",
    getOptions: (loanCategories) => buildLoanMenuOptions(loanCategories),
    actions: [],
    backLinks: MAIN_BACK_LINK,
  },
  b2b: {
    userLabel: "B2B Programs",
    botText:
      "F2Fintech offers dedicated B2B partnership programs to help you close deals and earn commissions. Which program would you like to explore?",
    getOptions: () => B2B_PROGRAM_OPTIONS,
    actions: [],
    backLinks: MAIN_BACK_LINK,
  },
  home_loan_info: {
    userLabel: "Home Loan Overview",
    botText: [
      "**Home Loan at F2Fintech (Secured)**",
      "- **Loan Amount:** ₹5 Lakh – ₹30 Crore across 26+ partner banks & NBFCs",
      "- **Tenure & LTV:** Up to 30 years | Up to 90% LTV | Fee: 0.25% – 0.50% + GST",
      "- **Highlight:** ₹0 F2Fintech platform fee and digital application support via Sammaan Capital",
    ].join("\n"),
    actions: [
      { type: "topic", label: "Find Best Home Loan", topicId: "home_loan" },
      { type: "prompt", label: "Compare Home Loan Rates", prompt: "Compare Home Loan interest rates and processing fees" },
      { type: "topic", label: "Eligibility & Documents", topicId: "home_loan_eligibility" },
      { type: "navigate", label: "Visit Home Loan Page", route: "/home-loan" },
    ],
    backLinks: LOAN_BACK_LINKS,
  },
  home_loan_eligibility: {
    userLabel: "Home Loan Eligibility & Documents",
    botText: [
      "**Home Loan — Eligibility & Required Documents**",
      "- **Eligibility:** Indian resident aged **21–65 years** (min 20 on form), stable salaried/business/professional income & **CIBIL 700+** preferred (up to 90% LTV)",
      "- **Mandatory Documents:** Aadhaar Card (Front), PAN Card, Last 6 Months Bank Statement, Property Title / Allotment Papers",
      "- **Supporting Documents:** Aadhaar Card (Back), Last 3 Months Salary Slips or Last 2 Years ITR, Passport Size Photo",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
      { type: "navigate", label: "Visit Home Loan Page", route: "/home-loan" },
    ],
    backLinks: buildEligibilityBackLinks("home_loan", "Home Loan"),
  },
  business_loan_info: {
    userLabel: "Business Loan Overview",
    botText: [
      "**Business & MSME Loan at F2Fintech**",
      "- **Loan Amount:** ₹5 Lakh – ₹1 Crore unsecured (up to ₹5 Crore with collateral) across 29+ lenders",
      "- **Formats:** Term Loan, Working Capital / OD & CC, CGTMSE, Women Business Loan & E-Commerce Loan",
      "- **Tenure & Fee:** Up to 5–8 years | Processing fee: 2% – 4% + GST",
    ].join("\n"),
    actions: [
      { type: "topic", label: "Find Best Business Loan", topicId: "business_loan" },
      { type: "prompt", label: "Compare Business Loan Rates", prompt: "Compare Business Loan interest rates and processing fees" },
      { type: "topic", label: "Eligibility & Documents", topicId: "business_loan_eligibility" },
      { type: "navigate", label: "Visit Business Loan Page", route: "/business-loan" },
    ],
    backLinks: LOAN_BACK_LINKS,
  },
  business_loan_eligibility: {
    userLabel: "Business Loan Eligibility & Documents",
    botText: [
      "**Business & MSME Loan — Eligibility & Required Documents**",
      "- **Eligibility:** Business vintage **1–3+ years**, annual turnover **₹15–25 Lakh+**, age **21–65**, **CIBIL 650–725+**",
      "- **Mandatory Documents:** Aadhaar Card (Front), PAN Card, Last 6–12 Months Business Bank Statement, Last 2 Years ITR",
      "- **Supporting Documents:** Aadhaar Card (Back), GST Registration / Returns, Udhyam Certificate, Audited Financials (P&L, Balance Sheet) & entity proofs (MOA/AOA/COI or Partnership Deed)",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
      { type: "navigate", label: "Visit Business Loan Page", route: "/business-loan" },
    ],
    backLinks: buildEligibilityBackLinks("business_loan", "Business Loan"),
  },
  personal_loan_info: {
    userLabel: "Personal Loan Overview",
    botText: [
      "**Personal Loan at F2Fintech (Unsecured)**",
      "- **Loan Amount:** ₹50,000 – ₹40 Lakh+ across 25+ banks & NBFCs",
      "- **Tenure & Fee:** Up to 5–8 years | Zero collateral | Fee: 1% – 2% + GST",
      "- **Highlight:** Instant pre-approved digital offers via BankKaro and ₹0 borrower platform fee",
    ].join("\n"),
    actions: [
      { type: "topic", label: "Find Best Personal Loan", topicId: "personal_loan" },
      { type: "prompt", label: "Compare Personal Loan Rates", prompt: "Compare Personal Loan interest rates and processing fees" },
      { type: "topic", label: "Eligibility & Documents", topicId: "personal_loan_eligibility" },
      { type: "navigate", label: "Visit Personal Loan Page", route: "/personal-loan" },
    ],
    backLinks: LOAN_BACK_LINKS,
  },
  personal_loan_eligibility: {
    userLabel: "Personal Loan Eligibility & Documents",
    botText: [
      "**Personal Loan — Eligibility & Required Documents**",
      "- **Eligibility:** Indian resident aged **21–65 years** (min 20 on form), stable salaried or self-employed income & **CIBIL 700+** ideal (select NBFCs consider lower/NTC profiles)",
      "- **Mandatory Documents:** Aadhaar Card (Front), PAN Card, Last 6 Months Bank Statement",
      "- **Supporting Documents:** Aadhaar Card (Back), Last 3 Months Salary Slips, Form 16 / Income Proof, Passport Size Photo",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
      { type: "navigate", label: "Visit Personal Loan Page", route: "/personal-loan" },
    ],
    backLinks: buildEligibilityBackLinks("personal_loan", "Personal Loan"),
  },
  doctor_loan_info: {
    userLabel: "Doctor Loan Overview",
    botText: [
      "**Doctor Loan at F2Fintech (Unsecured & OD)**",
      "- **Loan Amount:** ₹5 Lakh – ₹75 Lakh across 25+ doctor-loan partners (up to 7 years tenure)",
      "- **Eligible Degrees:** MBBS, BDS, BHMS, BAMS, BUMS, MD, MS, MDS & DM",
      "- **Highlight:** Ideal for clinic setup, medical equipment & practice expansion with White Coat Club access",
    ].join("\n"),
    actions: [
      { type: "topic", label: "Find Best Doctor Loan", topicId: "doctor_loan" },
      { type: "prompt", label: "Compare Doctor Loan Rates", prompt: "Compare Doctor Loan interest rates and processing fees" },
      { type: "topic", label: "Eligibility & Documents", topicId: "doctor_loan_eligibility" },
      { type: "navigate", label: "Visit Doctor Loan Page", route: "/doctor-loan" },
    ],
    backLinks: LOAN_BACK_LINKS,
  },
  doctor_loan_eligibility: {
    userLabel: "Doctor Loan Eligibility & Documents",
    botText: [
      "**Doctor Loan — Eligibility & Required Documents**",
      "- **Eligibility:** Qualified doctors (**MBBS, BDS, BHMS, BAMS, BUMS, MD, MS, MDS, DM**), typically **1–3+ years** practice/experience & **CIBIL 700+** preferred",
      "- **Mandatory Documents:** Aadhaar Card (Front), PAN Card, Medical Council Registration Certificate, Last 6–12 Months Bank Statement",
      "- **Supporting Documents:** Aadhaar Card (Back), UG/PG Medical Degree Certificate, Salary Slips / Form 16 (Salaried) or 2 Years ITR & Form 26AS (Self-Employed), Passport Size Photo",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
      { type: "navigate", label: "Visit Doctor Loan Page", route: "/doctor-loan" },
    ],
    backLinks: buildEligibilityBackLinks("doctor_loan", "Doctor Loan"),
  },
  professional_loan_info: {
    userLabel: "Professional Loan Overview",
    botText: [
      "**Professional Loan at F2Fintech (Unsecured)**",
      "- **Designed For:** Chartered Accountants (CA), CS, CMA/CWA, Architects, Lawyers & Consultants",
      "- **Amount & Tenure:** ₹2 Lakh – ₹50 Lakh | Up to 7 years | Zero collateral",
      "- **Documents:** PAN, Aadhaar, Bank Statements, Degree / Certificate of Practice (COP) & ITR",
    ].join("\n"),
    actions: [
      { type: "topic", label: "Find Best Professional Loan", topicId: "professional_loan" },
      { type: "prompt", label: "Compare Professional Rates", prompt: "Compare Professional Loan interest rates and processing fees" },
      { type: "topic", label: "Eligibility & Documents", topicId: "professional_loan_eligibility" },
      { type: "navigate", label: "Visit Professional Loan Page", route: "/professional-loan" },
    ],
    backLinks: LOAN_BACK_LINKS,
  },
  professional_loan_eligibility: {
    userLabel: "Professional Loan Eligibility & Documents",
    botText: [
      "**Professional Loan — Eligibility & Required Documents**",
      "- **Eligibility:** Practicing **CA, CS, CMA/CWA, Architects, Lawyers & Consultants** with valid Degree / Certificate of Practice (COP), age **21–65** & **CIBIL 700+** preferred",
      "- **Mandatory Documents:** Aadhaar Card (Front), PAN Card, Medical / Professional Registration Certificate (COP), Last 6–12 Months Bank Statement",
      "- **Supporting Documents:** Aadhaar Card (Back), UG/PG Degree Certificate, ITR / Practice Financials, Passport Size Photo",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
      { type: "navigate", label: "Visit Professional Loan Page", route: "/professional-loan" },
    ],
    backLinks: buildEligibilityBackLinks("professional_loan", "Professional Loan"),
  },
  lap_info: {
    userLabel: "LAP Overview",
    botText: [
      "**Loan Against Property (LAP) at F2Fintech (Secured)**",
      "- **Loan Amount:** ₹10 Lakh – ₹25 Crore across 25+ lending partners",
      "- **Tenure & LTV:** Up to 15 years | Up to 65% of property market value | Fee: 0.75% – 1% + GST",
      "- **Collateral:** Residential, commercial, or industrial property with low secured interest rates",
    ].join("\n"),
    actions: [
      { type: "topic", label: "Find Best LAP Offer", topicId: "lap" },
      { type: "prompt", label: "Compare LAP Rates", prompt: "Compare Loan Against Property interest rates and processing fees" },
      { type: "topic", label: "Eligibility & Documents", topicId: "lap_eligibility" },
      { type: "navigate", label: "Visit LAP Page", route: "/loan-against-property" },
    ],
    backLinks: LOAN_BACK_LINKS,
  },
  lap_eligibility: {
    userLabel: "LAP Eligibility & Documents",
    botText: [
      "**Loan Against Property (LAP) — Eligibility & Required Documents**",
      "- **Eligibility:** Indian resident aged **21–65 years** with salaried, business, or professional income and eligible residential/commercial/industrial property (up to **65% LTV**), **CIBIL 700+** preferred",
      "- **Mandatory Documents:** Aadhaar Card (Front), PAN Card, Last 6–12 Months Bank Statement, Property Title Deed / Chain of Ownership Papers",
      "- **Supporting Documents:** Aadhaar Card (Back), Property Ownership / Tax Proof, Last 2 Years ITR / Salary Slips, Passport Size Photo",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
      { type: "navigate", label: "Visit LAP Page", route: "/loan-against-property" },
    ],
    backLinks: buildEligibilityBackLinks("lap", "LAP"),
  },
  education_loan_info: {
    userLabel: "Education Loan Overview",
    botText: [
      "**Education Loan at F2Fintech (Unsecured)**",
      "- **Purpose:** Higher education funding for students with co-applicant support",
      "- **Key Documents:** Student & co-applicant KYC (Aadhaar, PAN), admission offer letter, fee structure & bank statements",
      "- **Highlight:** Dedicated application & advisory support with ₹0 F2Fintech platform fee",
    ].join("\n"),
    actions: [
      { type: "topic", label: "Find Best Education Loan", topicId: "education_loan" },
      { type: "topic", label: "Eligibility & Documents", topicId: "education_loan_eligibility" },
      { type: "navigate", label: "Visit Education Loan Page", route: "/education-loan" },
    ],
    backLinks: LOAN_BACK_LINKS,
  },
  education_loan_eligibility: {
    userLabel: "Education Loan Eligibility & Documents",
    botText: [
      "**Education Loan — Eligibility & Required Documents**",
      "- **Eligibility:** Indian students with confirmed higher-education admission and a financially eligible co-applicant (parent/guardian); applicant/co-applicant min age **20+**, stable co-applicant income & **CIBIL 700+** preferred",
      "- **Mandatory Documents:** Aadhaar Card (Front), PAN Card, University / College Admission Offer Letter",
      "- **Supporting Documents:** Aadhaar Card (Back), Fee Structure Document, Co-applicant Bank Statement (last 6 months) & Income Proof/ITR, Passport Size Photo",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
      { type: "navigate", label: "Visit Education Loan Page", route: "/education-loan" },
    ],
    backLinks: buildEligibilityBackLinks("education_loan", "Education Loan"),
  },
  auto_loan_info: {
    userLabel: "Auto Loan Overview",
    botText: [
      "**Auto / Car Loan at F2Fintech (Secured)**",
      "- **Purpose:** Vehicle financing with flexible secured repayment tenures",
      "- **Key Documents:** Aadhaar, PAN, last 6 months bank statements, salary slips / ITR & proforma vehicle invoice",
      "- **Highlight:** Quick digital submission and transparent lender matching",
    ].join("\n"),
    actions: [
      { type: "topic", label: "Find Best Auto Loan", topicId: "auto_loan" },
      { type: "topic", label: "Eligibility & Documents", topicId: "auto_loan_eligibility" },
      { type: "navigate", label: "Open Application Form", route: "/application-form?loanType=auto+loan" },
    ],
    backLinks: LOAN_BACK_LINKS,
  },
  auto_loan_eligibility: {
    userLabel: "Auto Loan Eligibility & Documents",
    botText: [
      "**Auto Loan — Eligibility & Required Documents**",
      "- **Eligibility:** Indian resident aged **21–65 years** (min 20 on form), stable salaried or self-employed income & **CIBIL 700+** preferred",
      "- **Mandatory Documents:** Aadhaar Card (Front), PAN Card, Last 6 Months Bank Statement",
      "- **Supporting Documents:** Aadhaar Card (Back), Salary Slips / ITR, Proforma Vehicle Invoice, Passport Size Photo",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
      { type: "navigate", label: "Open Application Form", route: "/application-form?loanType=auto+loan" },
    ],
    backLinks: buildEligibilityBackLinks("auto_loan", "Auto Loan"),
  },
  machinery_loan_info: {
    userLabel: "Machinery Loan Overview",
    botText: [
      "**Machinery / Equipment Loan at F2Fintech (Secured)**",
      "- **Purpose:** Industrial, commercial, or medical equipment financing for growing businesses",
      "- **Key Documents:** Aadhaar, PAN, 6–12 months bank statements, ITR / GST & machinery quotation",
      "- **Highlight:** Guided digital onboarding with minimal turnaround time",
    ].join("\n"),
    actions: [
      { type: "topic", label: "Find Best Machinery Loan", topicId: "machinery_loan" },
      { type: "topic", label: "Eligibility & Documents", topicId: "machinery_loan_eligibility" },
      { type: "navigate", label: "Open Application Form", route: "/application-form?loanType=machinery+loan" },
    ],
    backLinks: LOAN_BACK_LINKS,
  },
  machinery_loan_eligibility: {
    userLabel: "Machinery Loan Eligibility & Documents",
    botText: [
      "**Machinery / Equipment Loan — Eligibility & Required Documents**",
      "- **Eligibility:** Established businesses, MSMEs, or medical clinics purchasing equipment; stable turnover, banking vintage & **CIBIL 650–700+** preferred",
      "- **Mandatory Documents:** Aadhaar Card (Front), PAN Card, Last 6–12 Months Bank Statement, ITR / Business Financials",
      "- **Supporting Documents:** Aadhaar Card (Back), GST Certificate / Returns, Machinery Quotation / Invoice, Passport Size Photo",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
      { type: "navigate", label: "Open Application Form", route: "/application-form?loanType=machinery+loan" },
    ],
    backLinks: buildEligibilityBackLinks("machinery_loan", "Machinery Loan"),
  },
  realtor: {
    userLabel: "Realtor",
    botText: [
      "**F2Fintech Realtor Partner Program**",
      "- **Who It's For:** Real estate brokers, property agents, and builders looking to close property deals faster without buyer loan delays",
      "- **Benefits:** Access to 40+ banks & NBFCs (Home Loans, LAP, Unsecured Balance Payment & Personal Loans), dedicated loan support & referral payouts on every disbursal",
      "- **Eligible Properties:** RERA-approved projects, high-rise buildings, approved builder & map properties — verified in 24 hours (WhatsApp: +91 88606 00555)",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Open Realtor Page", route: "/realtor" },
      { type: "prompt", label: "Onboarding & Docs Guide", prompt: "Tell me the onboarding steps and documents for F2Fintech Realtor Partner Program" },
    ],
    backLinks: B2B_BACK_LINKS,
  },
  channel_partner: {
    userLabel: "Channel Partner/Broker",
    botText: [
      "**F2Fintech Channel Partner / Broker (DSA) Program**",
      "- **Who Can Join:** Brokers, DSAs, financial advisors, retired bankers, self-employed professionals & connectors",
      "- **Benefits:** 40+ lending partners on one platform, higher commission structure with fast settlements, real-time lead tracking & a dedicated Relationship Manager",
      "- **Onboarding:** Submit digital KYC (Aadhaar, PAN, Photo & optional GST) via `/dsa` or `/channel-partners` (WhatsApp: +91 88106 00135)",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Open DSA Partner Page", route: "/dsa" },
      { type: "navigate", label: "Channel Partner Inquiry", route: "/channel-partners" },
      { type: "prompt", label: "Joining Steps & Payouts", prompt: "Tell me about F2Fintech DSA and Channel Partner program benefits and onboarding steps" },
    ],
    backLinks: B2B_BACK_LINKS,
  },
  careers: {
    userLabel: "Careers",
    botText: [
      "**Careers at F2Fintech**",
      "- **Hiring Departments:** Sales, Marketing, HR, Product, Operations, Credit, IT & Infra, Data, Finance & Admin",
      "- **Culture & Benefits:** 24 paid leaves/year, fast-track 3–6 month performance reviews, quarterly bonuses & mentorship (Freshers & experienced professionals welcome)",
      "- **Apply Online:** Apply to live openings or join our Talent Waitlist directly on the Careers page",
    ].join("\n"),
    actions: [
      { type: "topic", label: "View Live Job Openings", topicId: "careers_openings" },
      { type: "navigate", label: "Visit Careers Page", route: "/careers" },
      { type: "prompt", label: "6-Step Hiring Process", prompt: "How do I apply for a job or join the waitlist at F2Fintech?" },
    ],
    backLinks: MAIN_BACK_LINK,
  },
  cibil: {
    userLabel: "CIBIL Score",
    botText: [
      "**CIBIL & Credit Report Services**",
      "- **Official Experian Report (₹50):** Download your authentic 24+ page Experian Credit Report PDF (300–900 score & full loan history) for **₹50** using your Name, Mobile & PAN",
      "- **100% Soft Inquiry:** Zero impact on your CIBIL / credit score",
      "- **5 Key Score Factors:** Payment History (35%), Credit Utilization below 30% (30%), Credit Age (15%), Credit Mix (10%) & Recent Inquiries (10%)",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Download CIBIL Report (₹50)", route: "/download-cibil" },
      { type: "topic", label: "CIBIL Tips for Loans", topicId: "cibil_tips" },
    ],
    backLinks: MAIN_BACK_LINK,
  },
  cibil_tips: {
    userLabel: "CIBIL Tips for Loans",
    botText: [
      "**CIBIL Score Guidelines for F2Fintech Loans**",
      "- **Recommended Score:** **700+** is preferred for Personal, Home, Doctor, Professional & LAP loans (**650–725+** for Business/MSME; select NBFCs consider lower or new-to-credit profiles)",
      "- **How to Improve Your Score:** Pay EMIs & card bills on time (35% weight), keep credit utilization below 30% (30% weight), maintain older credit accounts & avoid multiple frequent loan inquiries",
      "- **Check Your Official Report:** Download your Experian Credit Report PDF on `/download-cibil` for **₹50** with 0% score impact",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Download CIBIL Report (₹50)", route: "/download-cibil" },
      { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
    ],
    backLinks: [
      { id: "cibil", label: "← CIBIL Score", isBack: true },
      ...MAIN_BACK_LINK,
    ],
  },
  eligibility: {
    userLabel: "Eligibility Checker",
    botText: [
      "**Instant Loan Eligibility & EMI Tools**",
      "- **3-Step Check:** Share basic details, loan requirement & income to view matching bank/NBFC offers without affecting your credit score",
      "- **Typical Criteria:** Age 21–65 years, stable income, and CIBIL 700+ preferred (select NBFC partners consider 650+ or new-to-credit)",
      "- **Zero Platform Fee:** F2Fintech charges ₹0 upfront fee to borrowers",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
      { type: "topic", label: "AI Loan Recommendation", topicId: "rec_start" },
      { type: "topic", label: "Calculate EMI", topicId: "emi_advisor" },
    ],
    backLinks: MAIN_BACK_LINK,
  },
  about: {
    userLabel: "About F2Fintech",
    botText: [
      "**About F2Fintech Private Limited**",
      "- **Who We Are:** Founded on July 25, 2022 (`Financial Freedom`) and featured on **Shark Tank India Season 5** & recognized by **Startup India (DPIIT)**",
      "- **Scale:** 40+ partner banks & NBFCs, ₹1,100 Cr+ loans disbursed & 11,000+ happy clients across 1,200+ pincodes",
      "- **Promise:** 100% transparent advisory with ₹0 platform fee to borrowers",
    ].join("\n"),
    actions: [
      { type: "navigate", label: "About Us Page", route: "/about-us" },
      { type: "topic", label: "Explore F2 eBadge", topicId: "ebadge" },
      { type: "navigate", label: "Regulatory & Compliance", route: "/compliance" },
      { type: "navigate", label: "Explore SaaS Products", route: "/our-products" },
    ],
    backLinks: MAIN_BACK_LINK,
  },
  ebadge: {
    userLabel: "F2 eBadge",
    botText: [
      "**Meet the F2-fintech eBadge — Display. Connect. Engage.**",
      "- **What It Is:** Your Smart Identity in a Digital Badge — a **1.8-inch round IPS touchscreen** (`360 × 360 px`, **283 PPI**) inside an ultra-light **50g aluminum** silhouette.",
      "- **Display & Battery:** Show custom **photos, videos, GIFs & text** with a **500mAh rechargeable battery** (**5–7 hours** continuous display) and tap-to-switch screen control.",
      "- **App & Launch Price:** Pairs via **Bluetooth (iOS & Android)** using the QR code; special launch pricing starts from **₹2,650** (1 pc), **₹2,500/pc** (2 pcs), or **₹2,200/pc** (3+ pcs) + ₹100 Pan-India delivery.",
    ].join("\n"),
    getOptions: () => [
      { id: "ebadge_specs", label: "Specs & Features" },
      { id: "ebadge_pricing", label: "Pricing & Packs" },
      { id: "ebadge_how_it_works", label: "How It Works & App" },
      { id: "ebadge_delivery", label: "In the Box & Delivery" },
      { id: "ebadge_bulk", label: "Bulk / Corporate Orders" },
    ],
    actions: [
      { type: "navigate", label: "Explore eBadge Page", route: "/ebadge" },
      { type: "navigate", label: "Buy eBadge Now", route: "/ebadge/buy" },
    ],
    backLinks: MAIN_BACK_LINK,
  },
  ebadge_specs: {
    userLabel: "eBadge Specs & Features",
    botText: [
      "**F2-fintech eBadge — Specifications & 8 Core Features**",
      "- **Display & Clarity:** **1.8-inch** full-colour round **IPS touchscreen**, **360 × 360 px** HD resolution (**283 PPI**)",
      "- **Personalized Media:** Upload your favourite **photos, videos, GIFs & text**; tap right on the touchscreen to switch displays",
      "- **Connectivity & App:** **Bluetooth (BLE)** seamless pairing with dedicated **iOS & Android** mobile app",
      "- **Build & Battery:** Ultra-light **50g** aluminum silhouette with **500mAh rechargeable battery** (**5–7 hours** continuous runtime)",
    ].join("\n"),
    getOptions: () => [
      { id: "ebadge_pricing", label: "Pricing & Packs" },
      { id: "ebadge_how_it_works", label: "How It Works & App" },
      { id: "ebadge_delivery", label: "In the Box & Delivery" },
      { id: "ebadge_bulk", label: "Bulk / Corporate Orders" },
    ],
    actions: [
      { type: "navigate", label: "Buy eBadge Now", route: "/ebadge/buy" },
      { type: "navigate", label: "View eBadge Page", route: "/ebadge" },
    ],
    backLinks: [
      { id: "ebadge", label: "← F2 eBadge Overview", isBack: true },
      ...MAIN_BACK_LINK,
    ],
  },
  ebadge_pricing: {
    userLabel: "eBadge Pricing & Packs",
    botText: [
      "**F2-fintech eBadge — Special Launch Pricing**",
      "- **1 Piece:** **₹2,650** *(Save ₹550 off ₹3,200)* — 1.8\" Round IPS, Bluetooth App Control, 500mAh / 50g",
      "- **2 Pieces (Duo Saver):** **₹2,500 / piece** *(Save ₹150/pc vs single unit)*",
      "- **3+ Pieces (Best Value):** **₹2,200 / piece** *(Lowest rate per badge for teams, events & group orders)*",
      "- **Shipping & Checkout:** Flat **₹100 Pan-India delivery** with secure **PayU** checkout",
    ].join("\n"),
    getOptions: () => [
      { id: "ebadge_bulk", label: "Bulk / Corporate Enquiry" },
      { id: "ebadge_delivery", label: "In the Box & Delivery" },
      { id: "ebadge_specs", label: "Specs & Features" },
    ],
    actions: [
      { type: "navigate", label: "Order 1 Pc (₹2,650)", route: "/ebadge/buy?tier=single" },
      { type: "navigate", label: "Order 2 Pcs (₹2,500/pc)", route: "/ebadge/buy?tier=duo" },
      { type: "navigate", label: "Order 3+ Pcs (₹2,200/pc)", route: "/ebadge/buy?tier=bulk" },
    ],
    backLinks: [
      { id: "ebadge", label: "← F2 eBadge Overview", isBack: true },
      ...MAIN_BACK_LINK,
    ],
  },
  ebadge_how_it_works: {
    userLabel: "How eBadge Works",
    botText: [
      "**How F2-fintech eBadge Works — Up & Running in 3 Easy Steps**",
      "- **Step 1 — Scan the QR Code:** Scan the QR code on your eBadge to launch mobile pairing in seconds.",
      "- **Step 2 — Connect via Bluetooth:** Pair seamlessly with the dedicated **iOS or Android** mobile app.",
      "- **Step 3 — Customize & Clip Anywhere:** Upload photos, videos, GIFs, or text (e.g., Identity, On Break, Moods) and clip it securely onto outfits, jackets, sweaters, or bags. Tap on-screen anytime to switch faces.",
    ].join("\n"),
    getOptions: () => [
      { id: "ebadge_specs", label: "Specs & Features" },
      { id: "ebadge_pricing", label: "Pricing & Packs" },
      { id: "ebadge_delivery", label: "In the Box & Delivery" },
    ],
    actions: [
      { type: "navigate", label: "Try Interactive 3D eBadge", route: "/ebadge" },
      { type: "navigate", label: "Buy eBadge Now", route: "/ebadge/buy" },
    ],
    backLinks: [
      { id: "ebadge", label: "← F2 eBadge Overview", isBack: true },
      ...MAIN_BACK_LINK,
    ],
  },
  ebadge_delivery: {
    userLabel: "eBadge Box & Delivery",
    botText: [
      "**What's in the Box & Shipping Details**",
      "- **In the Box:** F2-fintech eBadge (50g), Magnetic Pin & Loop Mount, USB Charging Cable & QR App Pairing Guide.",
      "- **Fast Pan-India Dispatch:** Orders ship within **24–48 hours** with tracked Pan-India delivery at a flat **₹100 delivery charge**.",
      "- **Payment:** Secure encrypted checkout powered by **PayU**.",
    ].join("\n"),
    getOptions: () => [
      { id: "ebadge_pricing", label: "Pricing & Packs" },
      { id: "ebadge_how_it_works", label: "How It Works & App" },
      { id: "ebadge_bulk", label: "Bulk / Corporate Orders" },
    ],
    actions: [
      { type: "navigate", label: "Order Now (PayU)", route: "/ebadge/buy" },
      { type: "navigate", label: "Explore eBadge Page", route: "/ebadge" },
    ],
    backLinks: [
      { id: "ebadge", label: "← F2 eBadge Overview", isBack: true },
      ...MAIN_BACK_LINK,
    ],
  },
  ebadge_bulk: {
    userLabel: "eBadge Bulk & Corporate Orders",
    botText: [
      "**Bulk, Corporate & Custom Branding eBadge Enquiries**",
      "- **Ideal For:** **Corporate / Teams**, **Events & Conferences**, **Resellers / Partners** & **Custom Personal Orders**.",
      "- **Standard 3+ Pack Rate:** **₹2,200 / piece** (order 3–100 pieces directly online) or submit a custom branding/packaging enquiry for logos & event timelines.",
      "- **How to Request:** Visit the eBadge checkout page and switch to the **Bulk / Custom Enquiry** tab to submit your organization, quantity & requirements.",
    ].join("\n"),
    getOptions: () => [
      { id: "ebadge_pricing", label: "Pricing & Packs" },
      { id: "ebadge_specs", label: "Specs & Features" },
      { id: "ebadge_delivery", label: "In the Box & Delivery" },
    ],
    actions: [
      { type: "navigate", label: "Open Bulk Enquiry / Order", route: "/ebadge/buy?tier=bulk" },
      { type: "navigate", label: "Explore eBadge Page", route: "/ebadge" },
    ],
    backLinks: [
      { id: "ebadge", label: "← F2 eBadge Overview", isBack: true },
      ...MAIN_BACK_LINK,
    ],
  },
  support: {
    userLabel: "Support & FAQs",
    botText: [
      "**F2Fintech Customer Support & Grievance Desk**",
      "- **Support Email & Helpline:** `support@f2fintech.com` | **+91 81300 60135** / **+91 88106 00135**",
      "- **Grievance Officer (GRO):** Mr. Abhinav Awal — `wecare@f2fintech.com` | **+91 88606 00555**",
      "- **Headquarters:** Office 201, C-127, AGS Park, Sector 63, Noida, UP 201301",
    ].join("\n"),
    actions: [
      { type: "topic", label: "Submit a Support Query", topicId: "support_start" },
      { type: "prompt", label: "Track Application Status", prompt: "Check my loan application status" },
      { type: "navigate", label: "Contact Us Page", route: "/get-in-touch" },
      { type: "navigate", label: "Read FAQs", route: "/faq" },
    ],
    backLinks: MAIN_BACK_LINK,
  },
};

function buildSupportFormGuidedMessage({ userLabel, botText, supportContext, backLinks }) {
  return {
    userLabel,
    botMessage: {
      id: `guided-support-form-${Date.now()}`,
      from: "bot",
      text: botText,
      uiPayloads: [
        {
          type: "guided_options",
          data: {
            topicId: "support_form",
            allowSupportForm: true,
            supportContext,
            options: [],
            actions: [],
            backLinks,
          },
        },
      ],
    },
  };
}

export function isGreetingMessage(userQuery) {
  const normalized = String(userQuery || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) return false;

  const greetingCore =
    "(?:hi+|hey+|he+l+o+w*|hlo+|hlw+|hai+|hy+|hola|namaste|namaskar|greetings?|good\\s+(?:morning|afternoon|evening|night|day)|gm|morning|evening)";
  const addressee =
    "(?:there|team|f2|f2fintech|bot|ai|advisor|assistant|sir|ma'?am|mam|friend|buddy|bro)";
  const smallTalk =
    "(?:how\\s+(?:are|r)\\s+(?:you|u)(?:\\s+doing)?|kaise\\s+ho|kya\\s+hal\\s+hai|what'?s\\s+up|wassup|sup|anyone\\s+there|anybody\\s+there|are\\s+you\\s+there)";

  const patterns = [
    new RegExp(`^(?:${greetingCore}\\s+)*${greetingCore}(?:\\s+${addressee})?(?:\\s+${smallTalk})?$`),
    new RegExp(`^${smallTalk}$`),
    /^(?:can\s+you\s+help(?:\s+me)?|help\s+me|start|menu|main\s+menu)$/,
  ];

  return patterns.some((re) => re.test(normalized));
}

export function buildGreetingGuidedMessage() {
  return {
    id: `guided-greeting-${Date.now()}`,
    from: "bot",
    text: GREETING_REPLY_TEXT,
    uiPayloads: [
      {
        type: "guided_options",
        data: {
          topicId: "greeting",
          options: MAIN_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
          actions: [],
          backLinks: [],
        },
      },
    ],
  };
}

export function detectPreselectedCardProfile(userQuery) {
  const q = String(userQuery || "").toLowerCase();
  if (/\b(student|college|fresher|first[\s-]*time|beginner|no\s*income|without\s*income)\b/i.test(q)) {
    return "student";
  }
  if (/\b(self[\s-]*employed|business|freelancer|owner|proprietor)\b/i.test(q)) {
    return "business";
  }
  if (/\b(salaried|job|employee|salary)\b/i.test(q)) {
    return "salaried";
  }
  return null;
}

export function isCreditCardAdvisorQuery(userQuery) {
  const q = String(userQuery || "").toLowerCase().trim();
  if (!q) return false;
  if (
    /\b(aadhaar|aadhar|pan\s*card|voter|ration|visiting|debit\s*card|e[\s-]*badge|lead\s*status|track|cancel|block|lost|fraud|dispute|grievance|bill\s*payment)\b/i.test(
      q
    )
  ) {
    return false;
  }
  if (/\bcredit\s*cards?\b/i.test(q)) return true;
  return /\b(best|suggest|recommend|find|lifetime[\s-]*free|cashback|rupay|student|beginner)\b.*\bcards?\b/i.test(
    q
  );
}

export function buildCreditCardWizardStart(userQuery = "") {
  const detectedProfile = detectPreselectedCardProfile(userQuery);
  if (detectedProfile) {
    return buildGuidedTopicMessage(`card_prof:${detectedProfile}`, { silentUserMessage: true });
  }
  return buildGuidedTopicMessage("card_start", { silentUserMessage: true });
}

export function isLoansMenuQuery(userQuery) {
  const normalized = String(userQuery || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!normalized) return false;
  return /^(?:loans?|i\s+want\s+(?:a\s+)?loans?|i\s+need\s+(?:a\s+)?loans?|need\s+(?:a\s+)?loans?|want\s+(?:a\s+)?loans?|looking\s+for\s+(?:a\s+)?loans?|explore\s+loans?|show\s+(?:me\s+)?loans?|loan\s+options?)$/.test(
    normalized
  );
}

export function resolveLoanWizardConfig(loanKey, loanCategories = []) {
  const raw = String(loanKey || "").trim();
  if (!raw) return null;
  if (EMI_LOAN_CONFIGS[raw]) {
    return {
      loanKey: raw,
      isCanonical: true,
      ...EMI_LOAN_CONFIGS[raw],
    };
  }
  if (raw.startsWith("dynamic_loan:")) {
    const dynKey = raw.slice("dynamic_loan:".length).trim();
    const matched = Array.isArray(loanCategories)
      ? loanCategories.find((c) => String(c?.loanType || "").toLowerCase().trim() === dynKey)
      : null;
    const label =
      String(matched?.displayName || "").trim() ||
      dynKey.replace(/\b\w/g, (ch) => ch.toUpperCase());
    return {
      loanKey: raw,
      isCanonical: false,
      label,
      formLoanType: dynKey,
      catalogSlug: dynKey.replace(/\s+/g, "-"),
      defaultRatePercent: 12.0,
      tenureYears: [1, 2, 3, 4, 5, 7],
      route: null,
      routeLabel: null,
    };
  }
  return null;
}

export function parseLoanWizardResultTopicId(topicId, loanCategories = []) {
  const parts = String(topicId || "").split("|");
  if (parts.length !== 10 || parts[0] !== "lw" || parts[1] !== "result") return null;
  const [, , loanKey, rawAmount, rawTenureMonths, exCountKey, rawExistingEmi, empKey, rawIncome, cibilKey] = parts;
  const cfg = resolveLoanWizardConfig(loanKey, loanCategories);
  const amount = Number(rawAmount);
  const tenureMonths = Number(rawTenureMonths);
  const existingEmi = Number(rawExistingEmi);
  const monthlyIncome = Number(rawIncome);
  const existingOpt = LOAN_EXISTING_OPTIONS.find((o) => o.key === exCountKey);
  const existingEmiOpt = LOAN_EXISTING_EMI_OPTIONS.find((o) => o.amount === existingEmi);
  const empOpt = LOAN_EMPLOYMENT_OPTIONS.find((o) => o.key === empKey);
  const incomeOpt = LOAN_INCOME_OPTIONS.find((o) => o.amount === monthlyIncome);
  const cibilOpt = LOAN_CIBIL_OPTIONS.find((o) => o.key === cibilKey);

  if (
    !cfg ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    !Number.isFinite(tenureMonths) ||
    tenureMonths <= 0 ||
    !existingOpt ||
    !empOpt ||
    !cibilOpt
  ) {
    return null;
  }

  return {
    loanKey,
    cfg,
    loanLabel: cfg.label,
    amount,
    amountLabel: formatEmiAmountLabel(amount),
    tenureMonths,
    tenureYears: Math.max(1, Math.round(tenureMonths / 12)),
    exCountKey,
    existingLabel: existingOpt.label,
    existingEmi: Number.isFinite(existingEmi) && existingEmi >= 0 ? existingEmi : 0,
    existingEmiLabel:
      exCountKey === "none"
        ? "No Existing Loans"
        : existingEmiOpt?.label || `₹${Math.round(existingEmi).toLocaleString("en-IN")}/mo`,
    empKey,
    empLabel: empOpt.label,
    monthlyIncome: Number.isFinite(monthlyIncome) && monthlyIncome > 0 ? monthlyIncome : null,
    incomeLabel:
      incomeOpt?.label ||
      (Number.isFinite(monthlyIncome) && monthlyIncome > 0
        ? `₹${Math.round(monthlyIncome).toLocaleString("en-IN")}/mo`
        : "Not Specified"),
    cibilKey,
    cibilLabel: cibilOpt.label,
  };
}

function parseIndianCurrencyText(text) {
  const cleaned = String(text || "")
    .toLowerCase()
    .replace(/[₹,\s]+/g, " ")
    .trim();
  const match = cleaned.match(/^(\d+(?:\.\d+)?)\s*(cr|crore|crores|l|lac|lakh|lakhs|k|thousand)?$/i);
  if (!match) return null;
  const num = Number(match[1]);
  if (!Number.isFinite(num) || num <= 0) return null;
  const unit = (match[2] || "").toLowerCase();
  if (unit === "cr" || unit === "crore" || unit === "crores") return Math.round(num * 10000000);
  if (unit === "l" || unit === "lac" || unit === "lakh" || unit === "lakhs") return Math.round(num * 100000);
  if (unit === "k" || unit === "thousand") return Math.round(num * 1000);
  return Math.round(num);
}

export function matchGuidedWizardTextInput(lastBotMessage, userText, { loanCategories = [] } = {}) {
  const clean = String(userText || "").trim();
  if (!clean || !Array.isArray(lastBotMessage?.uiPayloads)) return null;
  const guidedPayload = lastBotMessage.uiPayloads.find((p) => p?.type === "guided_options");
  const topicId = String(guidedPayload?.data?.topicId || "");
  if (!topicId) return null;

  const q = clean.toLowerCase();

  if (topicId === "loans" || topicId === "rec_start") {
    const options = buildLoanMenuOptions(loanCategories);
    const exact = options.find((o) => o.label.toLowerCase() === q);
    if (exact) return exact.id;
    const simpleLoanMatch = q.match(
      /^(?:home|business|personal|doctor|professional|education|auto|car|machinery|equipment|lap|loan against property)(?:\s+loan)?$/
    );
    if (simpleLoanMatch) {
      const matched = options.find((o) => {
        const l = o.label.toLowerCase();
        if (q.includes("car") && l.includes("auto")) return true;
        if (q === "lap" && o.id === "lap") return true;
        return l.includes(q.replace(/\s+loan$/, ""));
      });
      if (matched) return matched.id;
    }
    return null;
  }

  const parts = topicId.split("|");
  if (parts[0] !== "lw") return null;

  const step = parts[1];
  if (step === "amt") {
    const loanKey = parts[2];
    const parsed = parseIndianCurrencyText(clean);
    if (parsed && parsed >= 50000 && parsed <= 300000000) {
      return `lw|tenure|${loanKey}|${parsed}`;
    }
    return null;
  }

  if (step === "tenure") {
    const [, , loanKey, rawAmount] = parts;
    const cfg = resolveLoanWizardConfig(loanKey, loanCategories);
    if (!cfg) return null;
    const m = q.match(/^(\d+(?:\.\d+)?)\s*(?:years?|yrs?|y|months?|mos?|m)?$/i);
    if (!m) return null;
    const num = Number(m[1]);
    if (!Number.isFinite(num) || num <= 0) return null;
    const yrs = /month|mo\b|m\b/i.test(q) ? Math.max(1, Math.round(num / 12)) : Math.round(num);
    const closest = cfg.tenureYears.reduce((best, cand) =>
      Math.abs(cand - yrs) < Math.abs(best - yrs) ? cand : best
      , cfg.tenureYears[0]);
    if (Math.abs(closest - yrs) <= 2 || cfg.tenureYears.includes(yrs)) {
      return `lw|existing|${loanKey}|${rawAmount}|${closest * 12}`;
    }
    return null;
  }

  if (step === "existing") {
    const [, , loanKey, rawAmount, rawTenure] = parts;
    if (/^(?:no|none|nope|nah|0|no\s+existing(?:\s+loans?)?|no\s+loans?)$/i.test(q)) {
      return `lw|emp|${loanKey}|${rawAmount}|${rawTenure}|none|0`;
    }
    if (/^(?:yes|yeah|yep|1|one|yes\s*,?\s*1(?:\s+existing\s+loan)?)$/i.test(q)) {
      return `lw|ex_emi|${loanKey}|${rawAmount}|${rawTenure}|one`;
    }
    if (/^(?:2|two|multiple|many|2\+|more\s+than\s+1)$/i.test(q)) {
      return `lw|ex_emi|${loanKey}|${rawAmount}|${rawTenure}|multi`;
    }
    return null;
  }

  if (step === "ex_emi") {
    const [, , loanKey, rawAmount, rawTenure, exCountKey] = parts;
    const parsed = parseIndianCurrencyText(clean);
    if (parsed && parsed >= 1000 && parsed <= 10000000) {
      const closest = LOAN_EXISTING_EMI_OPTIONS.reduce((best, cand) =>
        Math.abs(cand.amount - parsed) < Math.abs(best.amount - parsed) ? cand : best
        , LOAN_EXISTING_EMI_OPTIONS[0]);
      return `lw|emp|${loanKey}|${rawAmount}|${rawTenure}|${exCountKey}|${closest.amount}`;
    }
    return null;
  }

  if (step === "emp") {
    const [, , loanKey, rawAmount, rawTenure, exCountKey, rawEmi] = parts;
    const matched = LOAN_EMPLOYMENT_OPTIONS.find(
      (opt) => opt.label.toLowerCase() === q || opt.key.replace("_", " ") === q
    );
    if (matched) {
      return `lw|income|${loanKey}|${rawAmount}|${rawTenure}|${exCountKey}|${rawEmi}|${matched.key}`;
    }
    return null;
  }

  if (step === "income") {
    const [, , loanKey, rawAmount, rawTenure, exCountKey, rawEmi, empKey] = parts;
    const parsed = parseIndianCurrencyText(clean);
    if (parsed && parsed >= 5000 && parsed <= 100000000) {
      const closest = LOAN_INCOME_OPTIONS.reduce((best, cand) =>
        Math.abs(cand.amount - parsed) < Math.abs(best.amount - parsed) ? cand : best
        , LOAN_INCOME_OPTIONS[0]);
      return `lw|cibil|${loanKey}|${rawAmount}|${rawTenure}|${exCountKey}|${rawEmi}|${empKey}|${closest.amount}`;
    }
    return null;
  }

  if (step === "cibil") {
    const [, , loanKey, rawAmount, rawTenure, exCountKey, rawEmi, empKey, rawIncome] = parts;
    if (/^(?:not\s*known|unknown|don'?t\s*know|na|n\/a)$/i.test(q)) {
      return `lw|result|${loanKey}|${rawAmount}|${rawTenure}|${exCountKey}|${rawEmi}|${empKey}|${rawIncome}|unknown`;
    }
    const scoreNum = Number(q.replace(/[^0-9]/g, ""));
    if (Number.isFinite(scoreNum) && scoreNum >= 300 && scoreNum <= 900) {
      const cibilKey =
        scoreNum >= 750 ? "750" : scoreNum >= 700 ? "720" : scoreNum >= 650 ? "675" : "600";
      return `lw|result|${loanKey}|${rawAmount}|${rawTenure}|${exCountKey}|${rawEmi}|${empKey}|${rawIncome}|${cibilKey}`;
    }
    return null;
  }

  return null;
}

export function matchEBadgeTopicQuery(userQuery, lastBotMessage = null) {
  const q = String(userQuery || "").toLowerCase().trim();
  if (!q) return null;

  const guidedPayload = Array.isArray(lastBotMessage?.uiPayloads)
    ? lastBotMessage.uiPayloads.find((p) => p?.type === "guided_options")
    : null;
  const isInEBadgeContext = String(guidedPayload?.data?.topicId || "").startsWith("ebadge");

  const mentionsEBadge = /\b(?:e[\s-]*badges?|f2[\s-]*(?:fintech\s*)?(?:digital\s*)?badges?|digital\s*badges?|smart\s*badges?|wearable\s*badges?)\b/i.test(
    q
  );

  if (!mentionsEBadge && !isInEBadgeContext) return null;

  if (/\b(bulk|corporate|team|teams|event|events|conference|custom|branding|logo|reseller|enquiry|inquiry|wholesale)\b/i.test(q)) {
    return "ebadge_bulk";
  }
  if (/\b(price|pricing|cost|rate|rates|tier|pack|packs|discount|offer|rupee|₹|buy|order|purchase|payu|checkout|single|duo|how\s+much)\b/i.test(q)) {
    return "ebadge_pricing";
  }
  if (/\b(spec|specs|specification|specifications|feature|features|battery|mah|weight|50g|ips|screen|display|touch|touchscreen|pixel|ppi|360|1\.8|size|aluminum|aluminium|hardware)\b/i.test(q)) {
    return "ebadge_specs";
  }
  if (/\b(how\s*(?:it\s*|does\s*(?:it|ebadge)\s*)?works?|connect|bluetooth|ble|pair|pairing|qr|app|ios|android|setup|use|customize|upload|gif|photo|video|mood|switch)\b/i.test(q)) {
    return "ebadge_how_it_works";
  }
  if (/\b(box|include|included|package|accessory|accessories|cable|pin|mount|deliver|delivery|ship|shipping|dispatch|pan\s*india)\b/i.test(q)) {
    return "ebadge_delivery";
  }

  return mentionsEBadge ? "ebadge" : null;
}

export function isCareerOpeningsQuery(userQuery) {
  const q = String(userQuery || "").toLowerCase();
  return /\b(job\s*openings?|active\s*(?:job|jobs|role|roles|opening|openings)|live\s*(?:job|jobs|opening|openings)|open\s*(?:job|jobs|role|roles|position|positions)|current\s*openings?|vacanc(?:y|ies))\b/i.test(
    q
  );
}

export function matchVerifiedLoanFallbackTopic(userQuery) {
  const q = String(userQuery || "").toLowerCase();
  if (!q) return null;
  const asksEligOrDocs = /\b(eligib|document|doc|require|criteria|checklist)\b/.test(q);
  if (/\beducation\b/.test(q)) {
    return asksEligOrDocs ? "education_loan_eligibility" : "education_loan_info";
  }
  if (/\bauto\b|\bcar\s*loan\b|\bvehicle\b/.test(q)) {
    return asksEligOrDocs ? "auto_loan_eligibility" : "auto_loan_info";
  }
  if (/\bmachinery\b|\bequipment\b/.test(q)) {
    return asksEligOrDocs ? "machinery_loan_eligibility" : "machinery_loan_info";
  }
  return null;
}

export function isDirectLoanOrCardOptionTopic(topicId) {
  const rawId = String(topicId || "");
  if (!rawId) return false;
  return (
    Boolean(EMI_LOAN_CONFIGS[rawId]) ||
    rawId.startsWith("dynamic_loan:") ||
    rawId.startsWith("card_prof:")
  );
}

export function buildGuidedTopicMessage(
  topicId,
  { loanCategories = [], silentUserMessage = false, userName = null } = {}
) {
  const rawId = String(topicId || "");

  if (rawId === "cards" || rawId === "card_start") {
    return {
      userLabel: silentUserMessage ? null : rawId === "cards" ? "Cards" : null,
      botMessage: {
        id: `guided-card-profile-${Date.now()}`,
        from: "bot",
        text: "I'd be happy to recommend the best **Credit Cards** for you! First, what best describes your **current profile**?",
        uiPayloads: [
          {
            type: "guided_options",
            data: {
              topicId: rawId,
              options: CARD_PROFILE_OPTIONS.map((opt) => ({
                id: `card_prof:${opt.key}`,
                label: opt.label,
              })),
              actions: [{ type: "navigate", label: "Explore All 130+ Cards", route: "/cards" }],
              backLinks: MAIN_BACK_LINK,
            },
          },
        ],
      },
    };
  }

  const cardProfMatch = rawId.match(/^card_prof:([a-z0-9_]+)$/);
  if (cardProfMatch) {
    const profileKey = cardProfMatch[1];
    const profile = findCardOption(CARD_PROFILE_OPTIONS, profileKey);
    if (profile) {
      return {
        userLabel: silentUserMessage ? null : profile.label,
        botMessage: {
          id: `guided-card-score-${Date.now()}`,
          from: "bot",
          text: `Got it${userName ? ` ${userName}` : ""} — **${profile.label}**. What is your current **Credit / CIBIL Score**?`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: rawId,
                options: CARD_SCORE_OPTIONS.map((opt) => ({
                  id: `card_score:${profileKey}:${opt.key}`,
                  label: opt.label,
                })),
                actions: [],
                backLinks: [
                  { id: "card_start", label: "← Change Profile", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  const cardScoreMatch = rawId.match(/^card_score:([a-z0-9_]+):([a-z0-9_]+)$/);
  if (cardScoreMatch) {
    const [, profileKey, scoreKey] = cardScoreMatch;
    const score = findCardOption(CARD_SCORE_OPTIONS, scoreKey);
    if (score) {
      return {
        userLabel: score.label,
        botMessage: {
          id: `guided-card-bank-${Date.now()}`,
          from: "bot",
          text: `Noted (**${score.label}**). Which **bank** do you currently have a savings/salary account with? *(Existing bank relationships often boost approval chances)*`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: rawId,
                options: CARD_BANK_OPTIONS.map((opt) => ({
                  id: `card_bank:${profileKey}:${scoreKey}:${opt.key}`,
                  label: opt.label,
                })),
                actions: [],
                backLinks: [
                  { id: `card_prof:${profileKey}`, label: "← Change Credit Score", isBack: true },
                  { id: "card_start", label: "← Change Profile", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  const cardBankMatch = rawId.match(/^card_bank:([a-z0-9_]+):([a-z0-9_]+):([a-z0-9_]+)$/);
  if (cardBankMatch) {
    const [, profileKey, scoreKey, bankKey] = cardBankMatch;
    const bank = findCardOption(CARD_BANK_OPTIONS, bankKey);
    if (bank) {
      return {
        userLabel: bank.label,
        botMessage: {
          id: `guided-card-loan-${Date.now()}`,
          from: "bot",
          text: `Got it — **${bank.label}**. Do you currently have any **existing active loans or EMIs**?`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: rawId,
                options: CARD_LOAN_OPTIONS.map((opt) => ({
                  id: `card_loan:${profileKey}:${scoreKey}:${bankKey}:${opt.key}`,
                  label: opt.label,
                })),
                actions: [],
                backLinks: [
                  { id: `card_score:${profileKey}:${scoreKey}`, label: "← Change Bank", isBack: true },
                  { id: `card_prof:${profileKey}`, label: "← Change Credit Score", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  const cardLoanMatch = rawId.match(
    /^card_loan:([a-z0-9_]+):([a-z0-9_]+):([a-z0-9_]+):([a-z0-9_]+)$/
  );
  if (cardLoanMatch) {
    const [, profileKey, scoreKey, bankKey, loanKey] = cardLoanMatch;
    const loanOpt = findCardOption(CARD_LOAN_OPTIONS, loanKey);
    if (loanOpt) {
      return {
        userLabel: loanOpt.label,
        botMessage: {
          id: `guided-card-interest-${Date.now()}`,
          from: "bot",
          text: "Almost done! What **main benefit or card interest** are you looking for?",
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: rawId,
                options: CARD_INTEREST_OPTIONS.map((opt) => ({
                  id: `card_fetch:${profileKey}:${scoreKey}:${bankKey}:${loanKey}:${opt.key}`,
                  label: opt.label,
                })),
                actions: [],
                backLinks: [
                  {
                    id: `card_bank:${profileKey}:${scoreKey}:${bankKey}`,
                    label: "← Change Existing Loans",
                    isBack: true,
                  },
                  {
                    id: `card_score:${profileKey}:${scoreKey}`,
                    label: "← Change Bank",
                    isBack: true,
                  },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  if (rawId === "support_start") {
    return {
      userLabel: "Customer Support",
      botMessage: {
        id: `guided-support-start-${Date.now()}`,
        from: "bot",
        text: "I'm here to help! Please select **which field** you need support with:",
        uiPayloads: [
          {
            type: "guided_options",
            data: {
              topicId: "support_start",
              options: SUPPORT_CATEGORIES.map((cat) => ({
                id: `support_cat:${cat.key}`,
                label: cat.label,
              })),
              actions: [],
              backLinks: MAIN_BACK_LINK,
            },
          },
        ],
      },
    };
  }

  const supportCatMatch = rawId.match(/^support_cat:([a-z_]+)$/);
  if (supportCatMatch) {
    const catKey = supportCatMatch[1];
    const catCfg = SUPPORT_CATEGORIES.find((c) => c.key === catKey);
    if (catCfg) {
      if (catCfg.hasLoanTypes) {
        return {
          userLabel: catCfg.label,
          botMessage: {
            id: `guided-support-loan-${Date.now()}`,
            from: "bot",
            text: "Got it — **Loans**. You want support related to **which loan type**? Please select below:",
            uiPayloads: [
              {
                type: "guided_options",
                data: {
                  topicId: rawId,
                  options: Object.entries(EMI_LOAN_CONFIGS).map(([loanKey, cfg]) => ({
                    id: `support_loan:${loanKey}`,
                    label: cfg.label,
                  })),
                  actions: [],
                  backLinks: [
                    { id: "support_start", label: "← Change Support Field", isBack: true },
                    ...MAIN_BACK_LINK,
                  ],
                },
              },
            ],
          },
        };
      }

      return buildSupportFormGuidedMessage({
        userLabel: catCfg.label,
        botText: `Got it — **${catCfg.label}**. Please share your **Name, Mobile Number, Email, and Query** below so our team can assist you:`,
        supportContext: {
          supportKey: catCfg.key,
          supportField: catCfg.label,
          loanKey: null,
          loanType: null,
        },
        backLinks: [
          { id: "support_start", label: "← Change Support Field", isBack: true },
          ...MAIN_BACK_LINK,
        ],
      });
    }
  }

  const supportLoanMatch = rawId.match(/^support_loan:([a-z_]+)$/);
  if (supportLoanMatch) {
    const loanKey = supportLoanMatch[1];
    const cfg = EMI_LOAN_CONFIGS[loanKey];
    if (cfg) {
      return buildSupportFormGuidedMessage({
        userLabel: cfg.label,
        botText: `Got it — **Loans (${cfg.label})**. Please share your **Name, Mobile Number, Email, and Query** below so our team can reach out:`,
        supportContext: {
          supportKey: "loans",
          supportField: "Loans",
          loanKey,
          loanType: cfg.label,
        },
        backLinks: [
          { id: "support_cat:loans", label: "← Change Loan Type", isBack: true },
          { id: "support_start", label: "← Change Support Field", isBack: true },
          ...MAIN_BACK_LINK,
        ],
      });
    }
  }

  if (rawId === "compare_rates") {
    return {
      userLabel: "Compare Loan Rates",
      botMessage: {
        id: `guided-cmp-type-${Date.now()}`,
        from: "bot",
        text: "I'd be happy to compare verified bank & NBFC rates for you! First, **which loan type** do you want to compare?",
        uiPayloads: [
          {
            type: "guided_options",
            data: {
              topicId: "compare_rates",
              options: Object.entries(EMI_LOAN_CONFIGS).map(([loanKey, cfg]) => ({
                id: `cmp_loan:${loanKey}`,
                label: cfg.label,
              })),
              actions: [],
              backLinks: MAIN_BACK_LINK,
            },
          },
        ],
      },
    };
  }

  const cmpLoanMatch = rawId.match(/^cmp_loan:([a-z_]+)$/);
  if (cmpLoanMatch) {
    const loanKey = cmpLoanMatch[1];
    const cfg = EMI_LOAN_CONFIGS[loanKey];
    if (cfg) {
      return {
        userLabel: cfg.label,
        botMessage: {
          id: `guided-cmp-mode-${Date.now()}`,
          from: "bot",
          text: `Got it — **${cfg.label}**. Do you want to compare **with a loan amount** or **without an amount**?`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: rawId,
                options: [
                  { id: `cmp_with_amt:${loanKey}`, label: "With Loan Amount" },
                  { id: `cmp_run:${loanKey}:none`, label: "Without Amount (Rates & Fees)" },
                ],
                actions: [],
                backLinks: [
                  { id: "compare_rates", label: "← Change Loan Type", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  const cmpWithAmtMatch = rawId.match(/^cmp_with_amt:([a-z_]+)$/);
  if (cmpWithAmtMatch) {
    const loanKey = cmpWithAmtMatch[1];
    const cfg = EMI_LOAN_CONFIGS[loanKey];
    if (cfg) {
      return {
        userLabel: "With Loan Amount",
        botMessage: {
          id: `guided-cmp-amt-${Date.now()}`,
          from: "bot",
          text: `How much **${cfg.label}** amount do you want to compare? Select an option below or enter your amount:`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: rawId,
                allowCustomAmount: true,
                customAmountTopicPrefix: `cmp_run:${loanKey}:`,
                options: EMI_AMOUNT_PRESETS.map((p) => ({
                  id: `cmp_run:${loanKey}:${p.amount}`,
                  label: p.label,
                })),
                actions: [],
                backLinks: [
                  { id: `cmp_loan:${loanKey}`, label: "← Back", isBack: true },
                  { id: "compare_rates", label: "← Change Loan Type", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  if (rawId === "rec_start") {
    return {
      userLabel: "Recommend Best Loan",
      botMessage: {
        id: `guided-rec-type-${Date.now()}`,
        from: "bot",
        text: "I'd be happy to recommend the best loan options for you! First, please select the **loan type** you are looking for:",
        uiPayloads: [
          {
            type: "guided_options",
            data: {
              topicId: "rec_start",
              options: buildLoanMenuOptions(loanCategories),
              actions: [],
              backLinks: MAIN_BACK_LINK,
            },
          },
        ],
      },
    };
  }

  // Step 1 of Loan Wizard: Loan Type selected -> Ask Loan Amount
  const isDirectLoanSelection =
    Boolean(EMI_LOAN_CONFIGS[rawId]) || rawId.startsWith("dynamic_loan:");
  const lwAmtParts = rawId.startsWith("lw|amt|") ? rawId.split("|") : null;
  if (isDirectLoanSelection || (lwAmtParts && lwAmtParts.length === 3)) {
    const loanKey = isDirectLoanSelection ? rawId : lwAmtParts[2];
    const cfg = resolveLoanWizardConfig(loanKey, loanCategories);
    if (cfg) {
      const presets = getLoanAmountPresets(loanKey);
      return {
        userLabel: isDirectLoanSelection && !silentUserMessage ? cfg.label : null,
        botMessage: {
          id: `guided-lw-amt-${Date.now()}`,
          from: "bot",
          text: `Got it${userName ? ` ${userName}` : ""} — **${cfg.label}**. How much loan do you want? Select an option below or enter your custom amount:`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: `lw|amt|${loanKey}`,
                allowCustomAmount: true,
                customAmountTopicPrefix: `lw|tenure|${loanKey}|`,
                options: presets.map((amt) => ({
                  id: `lw|tenure|${loanKey}|${amt}`,
                  label: formatEmiAmountLabel(amt),
                })),
                actions: [],
                backLinks: [
                  { id: "loans", label: "← Change Loan Type", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  // Step 2 of Loan Wizard: Loan Amount selected -> Ask Tenure based on Loan Type
  if (rawId.startsWith("lw|tenure|")) {
    const parts = rawId.split("|");
    const loanKey = parts[2];
    const amount = Number(parts[3]);
    const cfg = resolveLoanWizardConfig(loanKey, loanCategories);
    if (cfg && Number.isFinite(amount) && amount > 0) {
      const amtLabel = formatEmiAmountLabel(amount);
      return {
        userLabel: silentUserMessage ? null : amtLabel,
        botMessage: {
          id: `guided-lw-tenure-${Date.now()}`,
          from: "bot",
          text: `Great — **${amtLabel}** for a **${cfg.label}**. What **repayment tenure** would you prefer?`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: `lw|tenure|${loanKey}|${amount}`,
                options: cfg.tenureYears.map((yrs) => ({
                  id: `lw|existing|${loanKey}|${amount}|${yrs * 12}`,
                  label: `${yrs} ${yrs === 1 ? "Year" : "Years"}`,
                })),
                actions: [],
                backLinks: [
                  { id: `lw|amt|${loanKey}`, label: "← Change Amount", isBack: true },
                  { id: "loans", label: "← Change Loan Type", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  // Step 3 of Loan Wizard: Tenure selected -> Ask Is There Existing Loan
  if (rawId.startsWith("lw|existing|")) {
    const parts = rawId.split("|");
    const loanKey = parts[2];
    const amount = Number(parts[3]);
    const tenureMonths = Number(parts[4]);
    const cfg = resolveLoanWizardConfig(loanKey, loanCategories);
    if (cfg && Number.isFinite(amount) && amount > 0 && Number.isFinite(tenureMonths) && tenureMonths > 0) {
      const years = Math.max(1, Math.round(tenureMonths / 12));
      const tenureLabel = `${years} ${years === 1 ? "Year" : "Years"}`;
      return {
        userLabel: silentUserMessage ? null : tenureLabel,
        botMessage: {
          id: `guided-lw-existing-${Date.now()}`,
          from: "bot",
          text: `Noted — **${tenureLabel}** tenure. Do you currently have any **existing active loans or EMIs**?`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: `lw|existing|${loanKey}|${amount}|${tenureMonths}`,
                options: LOAN_EXISTING_OPTIONS.map((opt) => ({
                  id:
                    opt.key === "none"
                      ? `lw|emp|${loanKey}|${amount}|${tenureMonths}|none|0`
                      : `lw|ex_emi|${loanKey}|${amount}|${tenureMonths}|${opt.key}`,
                  label: opt.label,
                })),
                actions: [],
                backLinks: [
                  { id: `lw|tenure|${loanKey}|${amount}`, label: "← Change Tenure", isBack: true },
                  { id: `lw|amt|${loanKey}`, label: "← Change Amount", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  // Step 3b of Loan Wizard: Has Existing Loan -> Ask Total Existing Monthly EMI
  if (rawId.startsWith("lw|ex_emi|")) {
    const parts = rawId.split("|");
    const loanKey = parts[2];
    const amount = Number(parts[3]);
    const tenureMonths = Number(parts[4]);
    const exCountKey = parts[5];
    const cfg = resolveLoanWizardConfig(loanKey, loanCategories);
    const exOpt = LOAN_EXISTING_OPTIONS.find((o) => o.key === exCountKey);
    if (cfg && exOpt && Number.isFinite(amount) && Number.isFinite(tenureMonths)) {
      return {
        userLabel: silentUserMessage ? null : exOpt.label,
        botMessage: {
          id: `guided-lw-ex-emi-${Date.now()}`,
          from: "bot",
          text: `Got it — **${exOpt.label}**. Roughly how much is your **total existing monthly EMI**?`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: `lw|ex_emi|${loanKey}|${amount}|${tenureMonths}|${exCountKey}`,
                options: LOAN_EXISTING_EMI_OPTIONS.map((opt) => ({
                  id: `lw|emp|${loanKey}|${amount}|${tenureMonths}|${exCountKey}|${opt.amount}`,
                  label: opt.label,
                })),
                actions: [],
                backLinks: [
                  {
                    id: `lw|existing|${loanKey}|${amount}|${tenureMonths}`,
                    label: "← Change Existing Loan",
                    isBack: true,
                  },
                  { id: `lw|tenure|${loanKey}|${amount}`, label: "← Change Tenure", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  // Step 4 of Loan Wizard: Existing Loan/EMI answered -> Ask Employment Type
  if (rawId.startsWith("lw|emp|")) {
    const parts = rawId.split("|");
    const loanKey = parts[2];
    const amount = Number(parts[3]);
    const tenureMonths = Number(parts[4]);
    const exCountKey = parts[5];
    const existingEmi = Number(parts[6]);
    const cfg = resolveLoanWizardConfig(loanKey, loanCategories);
    const exOpt = LOAN_EXISTING_OPTIONS.find((o) => o.key === exCountKey);
    const emiOpt = LOAN_EXISTING_EMI_OPTIONS.find((o) => o.amount === existingEmi);
    if (cfg && exOpt && Number.isFinite(amount) && Number.isFinite(tenureMonths)) {
      const userLabel =
        exCountKey === "none"
          ? exOpt.label
          : emiOpt?.label || `₹${Math.round(existingEmi).toLocaleString("en-IN")} / mo`;
      const prevBackLink =
        exCountKey === "none"
          ? {
            id: `lw|existing|${loanKey}|${amount}|${tenureMonths}`,
            label: "← Change Existing Loan",
            isBack: true,
          }
          : {
            id: `lw|ex_emi|${loanKey}|${amount}|${tenureMonths}|${exCountKey}`,
            label: "← Change Existing EMI",
            isBack: true,
          };

      return {
        userLabel: silentUserMessage ? null : userLabel,
        botMessage: {
          id: `guided-lw-emp-${Date.now()}`,
          from: "bot",
          text: "What is your **employment / income profile**?",
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: `lw|emp|${loanKey}|${amount}|${tenureMonths}|${exCountKey}|${existingEmi}`,
                options: LOAN_EMPLOYMENT_OPTIONS.map((opt) => ({
                  id: `lw|income|${loanKey}|${amount}|${tenureMonths}|${exCountKey}|${existingEmi}|${opt.key}`,
                  label: opt.label,
                })),
                actions: [],
                backLinks: [
                  prevBackLink,
                  { id: `lw|tenure|${loanKey}|${amount}`, label: "← Change Tenure", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  // Step 5 of Loan Wizard: Employment selected -> Ask Monthly Income
  if (rawId.startsWith("lw|income|")) {
    const parts = rawId.split("|");
    const loanKey = parts[2];
    const amount = Number(parts[3]);
    const tenureMonths = Number(parts[4]);
    const exCountKey = parts[5];
    const existingEmi = Number(parts[6]);
    const empKey = parts[7];
    const cfg = resolveLoanWizardConfig(loanKey, loanCategories);
    const empOpt = LOAN_EMPLOYMENT_OPTIONS.find((o) => o.key === empKey);
    if (cfg && empOpt && Number.isFinite(amount) && Number.isFinite(tenureMonths)) {
      return {
        userLabel: silentUserMessage ? null : empOpt.label,
        botMessage: {
          id: `guided-lw-income-${Date.now()}`,
          from: "bot",
          text: `Got it — **${empOpt.label}**. What is your approximate **monthly income**?`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: `lw|income|${loanKey}|${amount}|${tenureMonths}|${exCountKey}|${existingEmi}|${empKey}`,
                options: LOAN_INCOME_OPTIONS.map((opt) => ({
                  id: `lw|cibil|${loanKey}|${amount}|${tenureMonths}|${exCountKey}|${existingEmi}|${empKey}|${opt.amount}`,
                  label: opt.label,
                })),
                actions: [],
                backLinks: [
                  {
                    id: `lw|emp|${loanKey}|${amount}|${tenureMonths}|${exCountKey}|${existingEmi}`,
                    label: "← Change Employment",
                    isBack: true,
                  },
                  {
                    id: `lw|existing|${loanKey}|${amount}|${tenureMonths}`,
                    label: "← Change Existing Loan",
                    isBack: true,
                  },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  // Step 6 of Loan Wizard: Monthly Income selected -> Ask CIBIL / Credit Score
  if (rawId.startsWith("lw|cibil|")) {
    const parts = rawId.split("|");
    const loanKey = parts[2];
    const amount = Number(parts[3]);
    const tenureMonths = Number(parts[4]);
    const exCountKey = parts[5];
    const existingEmi = Number(parts[6]);
    const empKey = parts[7];
    const monthlyIncome = Number(parts[8]);
    const cfg = resolveLoanWizardConfig(loanKey, loanCategories);
    const incomeOpt = LOAN_INCOME_OPTIONS.find((o) => o.amount === monthlyIncome);
    if (cfg && Number.isFinite(amount) && Number.isFinite(tenureMonths) && Number.isFinite(monthlyIncome)) {
      const incomeLabel =
        incomeOpt?.label || `₹${Math.round(monthlyIncome).toLocaleString("en-IN")} / mo`;
      return {
        userLabel: silentUserMessage ? null : incomeLabel,
        botMessage: {
          id: `guided-lw-cibil-${Date.now()}`,
          from: "bot",
          text: "Almost done! What is your approximate **CIBIL / Credit Score**?",
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: `lw|cibil|${loanKey}|${amount}|${tenureMonths}|${exCountKey}|${existingEmi}|${empKey}|${monthlyIncome}`,
                options: LOAN_CIBIL_OPTIONS.map((opt) => ({
                  id: `lw|result|${loanKey}|${amount}|${tenureMonths}|${exCountKey}|${existingEmi}|${empKey}|${monthlyIncome}|${opt.key}`,
                  label: opt.label,
                })),
                actions: [],
                backLinks: [
                  {
                    id: `lw|income|${loanKey}|${amount}|${tenureMonths}|${exCountKey}|${existingEmi}|${empKey}`,
                    label: "← Change Monthly Income",
                    isBack: true,
                  },
                  {
                    id: `lw|emp|${loanKey}|${amount}|${tenureMonths}|${exCountKey}|${existingEmi}`,
                    label: "← Change Employment",
                    isBack: true,
                  },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  if (rawId === "emi_advisor") {
    return {
      userLabel: "EMI & Prepayment Advisor",
      botMessage: {
        id: `guided-emi-amount-${Date.now()}`,
        from: "bot",
        text: "I'd be happy to calculate your EMI and repayment details! First, please select the **loan amount** you are looking for:",
        uiPayloads: [
          {
            type: "guided_options",
            data: {
              topicId: "emi_advisor",
              allowCustomAmount: true,
              customAmountTopicPrefix: "emi_amt:",
              options: EMI_AMOUNT_PRESETS.map((p) => ({
                id: `emi_amt:${p.amount}`,
                label: p.label,
              })),
              actions: [],
              backLinks: MAIN_BACK_LINK,
            },
          },
        ],
      },
    };
  }

  const amtMatch = rawId.match(/^emi_amt:(\d+)$/);
  if (amtMatch) {
    const amount = Number(amtMatch[1]);
    if (Number.isFinite(amount) && amount > 0) {
      const amtLabel = formatEmiAmountLabel(amount);
      return {
        userLabel: amtLabel,
        botMessage: {
          id: `guided-emi-loan-${Date.now()}`,
          from: "bot",
          text: `Got it — **${amtLabel}**. Now, please select the **loan type** you are interested in:`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: rawId,
                options: Object.entries(EMI_LOAN_CONFIGS).map(([loanKey, cfg]) => ({
                  id: `emi_loan:${amount}:${loanKey}`,
                  label: cfg.label,
                })),
                actions: [],
                backLinks: [
                  { id: "emi_advisor", label: "← Change Amount", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  const loanMatch = rawId.match(/^emi_loan:(\d+):([a-z_]+)$/);
  if (loanMatch) {
    const amount = Number(loanMatch[1]);
    const loanKey = loanMatch[2];
    const cfg = EMI_LOAN_CONFIGS[loanKey];
    if (cfg && Number.isFinite(amount) && amount > 0) {
      const amtLabel = formatEmiAmountLabel(amount);
      return {
        userLabel: cfg.label,
        botMessage: {
          id: `guided-emi-tenure-${Date.now()}`,
          from: "bot",
          text: `Great choice — **${cfg.label}** for **${amtLabel}**. Please select your preferred **repayment tenure**:`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: rawId,
                options: cfg.tenureYears.map((yrs) => ({
                  id: `emi_calc:${amount}:${loanKey}:${yrs * 12}`,
                  label: `${yrs} ${yrs === 1 ? "Year" : "Years"}`,
                })),
                actions: [],
                backLinks: [
                  { id: `emi_amt:${amount}`, label: "← Change Loan Type", isBack: true },
                  { id: "emi_advisor", label: "← Change Amount", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  const flow = TOPIC_FLOWS[rawId];
  if (!flow) return null;

  const options = typeof flow.getOptions === "function" ? flow.getOptions(loanCategories) : [];
  return {
    userLabel: flow.silentUserMessage ? null : flow.userLabel,
    botMessage: {
      id: `guided-${rawId}-${Date.now()}`,
      from: "bot",
      text: flow.botText,
      uiPayloads: [
        {
          type: "guided_options",
          data: {
            topicId: rawId,
            options,
            actions: flow.actions || [],
            backLinks: flow.backLinks || [],
          },
        },
      ],
    },
  };
}
