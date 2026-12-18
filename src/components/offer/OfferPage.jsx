import { useLocation, useNavigate } from "react-router-dom";
import PersonalLoanPage from "../personal/Personal";
import BusinessLoanPage from "../businessloan/Businessloan";
import DoctorLoanPage from "../doctor/Doctor";
import HomeLoanPage from "../msmeLoan/MsmeLoan";
import LAPPage from "../smallBusinessLoan/SmallBusinessLoan";
import EducationLoanPage from "../educationLoan/EducationLoan";

const LOAN_PAGE_BY_TYPE = {
  "home-loans": HomeLoanPage,
  "loan-against-property": LAPPage,
  "doctor-loan": DoctorLoanPage,
  "personal-loan": PersonalLoanPage,
  "business-loan": BusinessLoanPage,
  "education-loan": EducationLoanPage,
};

function normalizeLoanType(rawType) {
  if (!rawType) return "home-loans";
  if (rawType === "home-loan") return "home-loans";
  return LOAN_PAGE_BY_TYPE[rawType] ? rawType : "home-loans";
}

/**
 * Unified `/offer?type=<loanType>` page rendering the active loan's Hero Banner,
 * embedded LoanComparisonSection (with 5 loan-switching tabs), EMI Calculator,
 * Partner Lenders, FAQs, and CTA.
 */
export default function OfferPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const rawType = new URLSearchParams(location.search).get("type");
  const activeType = normalizeLoanType(rawType);
  const ActiveLoanPage = LOAN_PAGE_BY_TYPE[activeType];

  const handleSwitchLoanType = (nextType, scrollTargetId) => {
    const normalized = normalizeLoanType(nextType);
    navigate(`/offer?type=${normalized}`, {
      state: scrollTargetId ? { scrollToId: scrollTargetId } : undefined,
    });
  };

  return (
    <ActiveLoanPage
      key={activeType}
      onSwitchLoanType={handleSwitchLoanType}
      isOfferView
    />
  );
}
