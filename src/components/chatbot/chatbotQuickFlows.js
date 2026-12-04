export const SHORT_GREETING_TITLE = "Welcome to F2Fintech! 👋";

export const SHORT_GREETING_TEXT =
  "I'm your AI Financial Assistant, here to help you explore loan options, discover financial products, and find the right solutions for your needs.";

export const GREETING_REPLY_TEXT =
  "Hello! Welcome to F2Fintech. I am your AI Loan Advisor.\n\nHow can I assist you today?";

export const MAIN_CATEGORIES = [
  { id: "loans", label: "Loans", color: "#3244e6" },
  { id: "careers", label: "Careers", color: "#059669" },
  { id: "channel_partner", label: "DSA Partner", color: "#7c3aed" },
  { id: "realtor", label: "Realtor", color: "#6d28d9" },
  { id: "cards", label: "Cards", color: "#0284c7" },
  { id: "cibil", label: "CIBIL Score", color: "#d97706" },
  { id: "eligibility", label: "Eligibility Checker", color: "#0f766e" },
  { id: "about", label: "About F2Fintech", color: "#4f46e5" },
  { id: "support", label: "Support & FAQs", color: "#dc2626" },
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
  },
  business_loan: {
    label: "Business Loan",
    formLoanType: "business loan",
    catalogSlug: "business-loan",
    defaultRatePercent: 14.5,
    tenureYears: [1, 2, 3, 4, 5],
  },
  doctor_loan: {
    label: "Doctor Loan",
    formLoanType: "doctor",
    catalogSlug: "doctor-loan",
    defaultRatePercent: 11.5,
    tenureYears: [1, 2, 3, 4, 5, 6, 7],
  },
  professional_loan: {
    label: "Professional Loan",
    formLoanType: "professional loan",
    catalogSlug: "professional-loan",
    fallbackCatalogSlug: "personal-loan",
    defaultRatePercent: 12.0,
    tenureYears: [1, 2, 3, 4, 5, 6, 7],
  },
  education_loan: {
    label: "Education Loan",
    formLoanType: "education loan",
    catalogSlug: "education-loan",
    defaultRatePercent: 10.5,
    tenureYears: [1, 2, 3, 5, 7, 8],
  },
  home_loan: {
    label: "Home Loan",
    formLoanType: "home loan",
    catalogSlug: "home-loans",
    defaultRatePercent: 8.5,
    tenureYears: [5, 10, 15, 20, 25, 30],
  },
  lap: {
    label: "Loan Against Property (LAP)",
    formLoanType: "lap",
    catalogSlug: "loan-against-property",
    defaultRatePercent: 9.5,
    tenureYears: [3, 5, 8, 10, 12, 15],
  },
  auto_loan: {
    label: "Auto Loan",
    formLoanType: "auto loan",
    catalogSlug: "auto-loan",
    defaultRatePercent: 9.5,
    tenureYears: [1, 2, 3, 4, 5, 7],
  },
  machinery_loan: {
    label: "Machinery / Equipment Loan",
    formLoanType: "machinery loan",
    catalogSlug: "machinery-loan",
    defaultRatePercent: 12.5,
    tenureYears: [1, 2, 3, 4, 5, 7],
  },
};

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
        prompt: `Tell me about ${label} eligibility, documents, and lender rates`,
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
  { id: loanId, label: `← ${loanLabel}`, isBack: true },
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
  home_loan: {
    userLabel: "Home Loan",
    botText: [
      "**Home Loan at F2Fintech (Secured)**",
      "- **Loan Amount:** ₹5 Lakh – ₹30 Crore across 26+ partner banks & NBFCs",
      "- **Tenure & LTV:** Up to 30 years | Up to 90% LTV | Fee: 0.25% – 0.50% + GST",
      "- **Highlight:** ₹0 F2Fintech platform fee and digital application support via Sammaan Capital",
    ].join("\n"),
    actions: [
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
  business_loan: {
    userLabel: "Business Loan",
    botText: [
      "**Business & MSME Loan at F2Fintech**",
      "- **Loan Amount:** ₹5 Lakh – ₹1 Crore unsecured (up to ₹5 Crore with collateral) across 29+ lenders",
      "- **Formats:** Term Loan, Working Capital / OD & CC, CGTMSE, Women Business Loan & E-Commerce Loan",
      "- **Tenure & Fee:** Up to 5–8 years | Processing fee: 2% – 4% + GST",
    ].join("\n"),
    actions: [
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
  personal_loan: {
    userLabel: "Personal Loan",
    botText: [
      "**Personal Loan at F2Fintech (Unsecured)**",
      "- **Loan Amount:** ₹50,000 – ₹40 Lakh+ across 25+ banks & NBFCs",
      "- **Tenure & Fee:** Up to 5–8 years | Zero collateral | Fee: 1% – 2% + GST",
      "- **Highlight:** Instant pre-approved digital offers via BankKaro and ₹0 borrower platform fee",
    ].join("\n"),
    actions: [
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
  doctor_loan: {
    userLabel: "Doctor Loan",
    botText: [
      "**Doctor Loan at F2Fintech (Unsecured & OD)**",
      "- **Loan Amount:** ₹5 Lakh – ₹75 Lakh across 25+ doctor-loan partners (up to 7 years tenure)",
      "- **Eligible Degrees:** MBBS, BDS, BHMS, BAMS, BUMS, MD, MS, MDS & DM",
      "- **Highlight:** Ideal for clinic setup, medical equipment & practice expansion with White Coat Club access",
    ].join("\n"),
    actions: [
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
  professional_loan: {
    userLabel: "Professional Loan",
    botText: [
      "**Professional Loan at F2Fintech (Unsecured)**",
      "- **Designed For:** Chartered Accountants (CA), CS, CMA/CWA, Architects, Lawyers & Consultants",
      "- **Amount & Tenure:** ₹2 Lakh – ₹50 Lakh | Up to 7 years | Zero collateral",
      "- **Documents:** PAN, Aadhaar, Bank Statements, Degree / Certificate of Practice (COP) & ITR",
    ].join("\n"),
    actions: [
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
  lap: {
    userLabel: "Loan Against Property (LAP)",
    botText: [
      "**Loan Against Property (LAP) at F2Fintech (Secured)**",
      "- **Loan Amount:** ₹10 Lakh – ₹25 Crore across 25+ lending partners",
      "- **Tenure & LTV:** Up to 15 years | Up to 65% of property market value | Fee: 0.75% – 1% + GST",
      "- **Collateral:** Residential, commercial, or industrial property with low secured interest rates",
    ].join("\n"),
    actions: [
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
  education_loan: {
    userLabel: "Education Loan",
    botText: [
      "**Education Loan at F2Fintech (Unsecured)**",
      "- **Purpose:** Higher education funding for students with co-applicant support",
      "- **Key Documents:** Student & co-applicant KYC (Aadhaar, PAN), admission offer letter, fee structure & bank statements",
      "- **Highlight:** Dedicated application & advisory support with ₹0 F2Fintech platform fee",
    ].join("\n"),
    actions: [
      { type: "topic", label: "Eligibility & Documents", topicId: "education_loan_eligibility" },
      { type: "navigate", label: "Open Application Form", route: "/application-form?loanType=education+loan" },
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
      { type: "navigate", label: "Open Application Form", route: "/application-form?loanType=education+loan" },
    ],
    backLinks: buildEligibilityBackLinks("education_loan", "Education Loan"),
  },
  auto_loan: {
    userLabel: "Auto Loan",
    botText: [
      "**Auto / Car Loan at F2Fintech (Secured)**",
      "- **Purpose:** Vehicle financing with flexible secured repayment tenures",
      "- **Key Documents:** Aadhaar, PAN, last 6 months bank statements, salary slips / ITR & proforma vehicle invoice",
      "- **Highlight:** Quick digital submission and transparent lender matching",
    ].join("\n"),
    actions: [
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
  machinery_loan: {
    userLabel: "Machinery / Equipment Loan",
    botText: [
      "**Machinery / Equipment Loan at F2Fintech (Secured)**",
      "- **Purpose:** Industrial, commercial, or medical equipment financing for growing businesses",
      "- **Key Documents:** Aadhaar, PAN, 6–12 months bank statements, ITR / GST & machinery quotation",
      "- **Highlight:** Guided digital onboarding with minimal turnaround time",
    ].join("\n"),
    actions: [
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
      { type: "navigate", label: "Regulatory & Compliance", route: "/compliance" },
      { type: "navigate", label: "Explore SaaS Products", route: "/our-products" },
    ],
    backLinks: MAIN_BACK_LINK,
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
    /\b(aadhaar|aadhar|pan\s*card|voter|ration|visiting|debit\s*card|ebadge|lead\s*status|track|cancel|block|lost|fraud|dispute|grievance|bill\s*payment)\b/i.test(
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
    return asksEligOrDocs ? "education_loan_eligibility" : "education_loan";
  }
  if (/\bauto\b|\bcar\s*loan\b|\bvehicle\b/.test(q)) {
    return asksEligOrDocs ? "auto_loan_eligibility" : "auto_loan";
  }
  if (/\bmachinery\b|\bequipment\b/.test(q)) {
    return asksEligOrDocs ? "machinery_loan_eligibility" : "machinery_loan";
  }
  return null;
}

export function buildGuidedTopicMessage(
  topicId,
  { loanCategories = [], silentUserMessage = false } = {}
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
          text: `Got it — **${profile.label}**. What is your current **Credit / CIBIL Score**?`,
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
              options: Object.entries(EMI_LOAN_CONFIGS).map(([loanKey, cfg]) => ({
                id: `rec_loan:${loanKey}`,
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

  const recLoanMatch = rawId.match(/^rec_loan:([a-z_]+)$/);
  if (recLoanMatch) {
    const loanKey = recLoanMatch[1];
    const cfg = EMI_LOAN_CONFIGS[loanKey];
    if (cfg) {
      return {
        userLabel: cfg.label,
        botMessage: {
          id: `guided-rec-amt-${Date.now()}`,
          from: "bot",
          text: `Got it — **${cfg.label}**. How much loan do you want? Select an option below or enter your amount:`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: rawId,
                allowCustomAmount: true,
                customAmountTopicPrefix: `rec_amt:${loanKey}:`,
                options: EMI_AMOUNT_PRESETS.map((p) => ({
                  id: `rec_amt:${loanKey}:${p.amount}`,
                  label: p.label,
                })),
                actions: [],
                backLinks: [
                  { id: "rec_start", label: "← Change Loan Type", isBack: true },
                  ...MAIN_BACK_LINK,
                ],
              },
            },
          ],
        },
      };
    }
  }

  const recAmtMatch = rawId.match(/^rec_amt:([a-z_]+):(\d+)$/);
  if (recAmtMatch) {
    const loanKey = recAmtMatch[1];
    const amount = Number(recAmtMatch[2]);
    const cfg = EMI_LOAN_CONFIGS[loanKey];
    if (cfg && Number.isFinite(amount) && amount > 0) {
      const amtLabel = formatEmiAmountLabel(amount);
      return {
        userLabel: amtLabel,
        botMessage: {
          id: `guided-rec-history-${Date.now()}`,
          from: "bot",
          text: `Great — **${amtLabel}** for a **${cfg.label}**. Please share your **financial history** below (if any) so we can find the best loan options for you, or skip to see top matches:`,
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: rawId,
                allowFinancialHistory: true,
                financialContext: {
                  loanKey,
                  loanLabel: cfg.label,
                  amount,
                  amountLabel: amtLabel,
                },
                options: [],
                actions: [],
                backLinks: [
                  { id: `rec_loan:${loanKey}`, label: "← Change Amount", isBack: true },
                  { id: "rec_start", label: "← Change Loan Type", isBack: true },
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
