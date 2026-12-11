import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Alert,
  Avatar,
  Badge,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  AutoAwesome,
  Close,
  CloseFullscreen,
  OpenInFull,
  Refresh,
  SendOutlined,
  ThumbDownOffAlt,
  ThumbDown,
  ThumbUpOffAlt,
  ThumbUp,
} from "@mui/icons-material";
import { ChatbotAPI } from "../../apis/ChatbotAPI";
import { fetchAtsCareersData, resolveJobStatusLabel } from "../../apis/CareersAPI";
import { getCreditCards } from "../../apis/CreditCardsAPI";
import ChatWelcome from "./ChatWelcome";
import ChatMessageContent from "./ChatMessageContent";
import ComparisonCard from "./ComparisonCard";
import CreditCardRecommendationCard from "./CreditCardRecommendationCard";
import RecommendationCard from "./RecommendationCard";
import EmiAdvisorCard from "./EmiAdvisorCard";
import DocumentUploadCard from "./DocumentUploadCard";
import ApplicationReviewCard from "./ApplicationReviewCard";
import GuidedApplicationCard from "./GuidedApplicationCard";
import GuidedMenuCard from "./GuidedMenuCard";
import CareerOpeningsCard from "./CareerOpeningsCard";
import ChatbotLauncher from "./ChatbotLauncher";
import {
  BOTTOM_SUGGESTED_ITEMS,
  EMI_LOAN_CONFIGS,
  buildCreditCardWizardStart,
  buildGmailComposeUrl,
  buildGreetingGuidedMessage,
  buildGuidedTopicMessage,
  buildWhatsAppSupportUrl,
  calculateRepaymentLocal,
  filterAndRankCreditCards,
  isCareerOpeningsQuery,
  isCreditCardAdvisorQuery,
  isDirectLoanOrCardOptionTopic,
  isGreetingMessage,
  isLoansMenuQuery,
  matchEBadgeTopicQuery,
  matchGuidedWizardTextInput,
  matchVerifiedLoanFallbackTopic,
  parseCardFetchTopicId,
  parseCompareRunTopicId,
  parseEmiCalcTopicId,
  parseLoanWizardResultTopicId,
} from "./chatbotQuickFlows";
import {
  ApplicationStatusCard,
  OtpVerificationCard,
  PageNavigationCard,
  SupportEscalationCard,
} from "./SupportAndStatusCards";

function getApplicationStepIndex(stepKey) {
  switch (stepKey) {
    case "category":
      return 0;
    case "loan_requirements":
      return 1;
    case "personal":
      return 2;
    case "employment":
    case "financial":
      return 3;
    case "documents":
      return 4;
    case "review":
      return 5;
    case "submitted":
      return 6;
    default:
      return 0;
  }
}

const STEP_LABELS = ["Amount & Type", "Tenure & Banks", "Personal", "Financial", "Docs", "Review", "Submitted"];

function hasComparisonCardPayload(uiPayloads) {
  return (
    Array.isArray(uiPayloads) &&
    uiPayloads.some(
      (p) =>
        p?.type === "comparison_table" &&
        Array.isArray(p?.data?.items) &&
        p.data.items.length > 0
    )
  );
}

const APPLICATION_PAYLOAD_TYPES = new Set([
  "application_step",
  "document_checklist",
  "application_review",
]);

function isLoanApplicationContext({
  userText = "",
  intent = "",
  uiPayloads = [],
  hasOpenApplicationDraft = false,
} = {}) {
  if (intent === "loan_application") return true;
  if (
    Array.isArray(uiPayloads) &&
    uiPayloads.some((p) => APPLICATION_PAYLOAD_TYPES.has(p?.type))
  ) {
    return true;
  }
  const text = String(userText || "");
  if (
    hasOpenApplicationDraft &&
    !/\b(cibil|credit\s*card|e[\s-]*badge|digital\s*badge|career|job|realtor|dsa|channel|blog|plan|about|compare|emi|recommend)\b/i.test(
      text
    )
  ) {
    return true;
  }
  return /\b(apply\s+(?:for\s+)?(?:a\s+)?loan|loan\s+application|submit\s+application|edit\s+.*details|review\s+summary)\b/i.test(
    text
  );
}

export default function ChatbotWidget({ fullPage = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isRouteFullPage = fullPage || location?.pathname === "/chatbot";
  const isHomePage = location?.pathname === "/" || location?.pathname === "";

  const [isOpen, setIsOpen] = useState(isRouteFullPage);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showLauncherTeaser, setShowLauncherTeaser] = useState(false);
  const [isTeaserClosing, setIsTeaserClosing] = useState(false);
  const [isTeaserDismissed, setIsTeaserDismissed] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [loanCategories, setLoanCategories] = useState([]);
  const [activeDraft, setActiveDraft] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [streamingStatus, setStreamingStatus] = useState(null);
  const [initError, setInitError] = useState(null);
  const [searchLeadProfile, setSearchLeadProfile] = useState(null);
  const [pendingLeadGate, setPendingLeadGate] = useState(null);
  const [leadGateName, setLeadGateName] = useState("");
  const [leadGatePhone, setLeadGatePhone] = useState("");
  const [leadGateError, setLeadGateError] = useState("");
  const [isSubmittingLeadGate, setIsSubmittingLeadGate] = useState(false);

  const messagesContainerRef = useRef(null);
  const messagesEndRef = useRef(null);
  const initializedRef = useRef(false);
  const streamAbortRef = useRef(null);
  const guidedSeqRef = useRef(0);
  const botMsgRefs = useRef(new Map());
  const pendingAnchorKeyRef = useRef(null);
  const lastSeenLatestBotKeyRef = useRef(null);
  const searchLeadProfileRef = useRef(null);
  const activeSearchCategoryRef = useRef(null);

  const hasActiveStreamingText = messages.some((m) => m.isStreaming && Boolean(m.text));

  const scrollToBottom = (instant = false) => {
    if (instant && messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
      return;
    }
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    return () => {
      streamAbortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (isRouteFullPage || isOpen || isTeaserDismissed) {
      setShowLauncherTeaser(false);
      setIsTeaserClosing(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setShowLauncherTeaser(true);
    }, 650);
    return () => clearTimeout(timer);
  }, [isRouteFullPage, isOpen, isTeaserDismissed]);

  useEffect(() => {
    if (!showLauncherTeaser) return undefined;
    const fadeTimer = setTimeout(() => {
      setIsTeaserClosing(true);
    }, 3300);
    const closeTimer = setTimeout(() => {
      setShowLauncherTeaser(false);
      setIsTeaserClosing(false);
      setIsTeaserDismissed(true);
    }, 3500);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(closeTimer);
    };
  }, [showLauncherTeaser]);

  const handleOpenLauncher = useCallback(() => {
    setShowLauncherTeaser(false);
    setIsTeaserClosing(false);
    setIsTeaserDismissed(true);
    setIsOpen(true);
  }, []);

  const handleDismissTeaser = useCallback(() => {
    setShowLauncherTeaser(false);
    setIsTeaserClosing(false);
    setIsTeaserDismissed(true);
  }, []);

  useEffect(() => {
    if (!isOpen && !isRouteFullPage) return;
    const container = messagesContainerRef.current;

    if (messages.length === 0 && !isLoading) {
      lastSeenLatestBotKeyRef.current = null;
      pendingAnchorKeyRef.current = null;
      if (container) {
        container.scrollTop = 0;
      }
      return;
    }

    if (isLoading && !hasActiveStreamingText) {
      scrollToBottom(false);
      return;
    }

    const latestVisibleBotMsg = [...messages]
      .reverse()
      .find((m) => m.from !== "user" && (!m.isStreaming || Boolean(m.text)));
    const latestBotKey = latestVisibleBotMsg
      ? latestVisibleBotMsg.clientKey || latestVisibleBotMsg.id
      : null;

    if (latestBotKey && latestBotKey !== lastSeenLatestBotKeyRef.current) {
      lastSeenLatestBotKeyRef.current = latestBotKey;
      pendingAnchorKeyRef.current = latestBotKey;
    }

    if (latestBotKey && pendingAnchorKeyRef.current === latestBotKey && container) {
      const targetEl = botMsgRefs.current.get(latestBotKey);
      if (targetEl) {
        const containerRect = container.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();
        const desiredTop = Math.max(0, container.scrollTop + (targetRect.top - containerRect.top) - 12);
        const maxScrollTop = Math.max(0, container.scrollHeight - container.clientHeight);
        const clampedDesiredTop = Math.min(desiredTop, maxScrollTop);

        if (Math.abs(container.scrollTop - clampedDesiredTop) > 4) {
          container.scrollTo({
            top: clampedDesiredTop,
            behavior: hasActiveStreamingText ? "auto" : "smooth",
          });
        }

        if (!isLoading || container.scrollTop >= desiredTop - 4) {
          pendingAnchorKeyRef.current = null;
        }
      }
    }
  }, [messages, isLoading, isOpen, isRouteFullPage, hasActiveStreamingText]);

  const resolveTopicSearchCategory = useCallback((topicId) => {
    const id = String(topicId || "");
    if (!id) return null;
    if (id === "cards" || id === "card_start" || id.startsWith("card_")) {
      return "cards";
    }
    if (
      id === "loans" ||
      id === "rec_start" ||
      id === "compare_rates" ||
      id.startsWith("lw|") ||
      id.startsWith("rec_") ||
      id.startsWith("cmp_") ||
      /^(?:home_loan|business_loan|personal_loan|doctor_loan|professional_loan|lap|education_loan|auto_loan|machinery_loan)(?:_(?:info|eligibility))?$/.test(
        id
      )
    ) {
      return "loans";
    }
    return null;
  }, []);

  const trackChatbotSearchEvent = useCallback(
    async ({
      category,
      selectedOption = null,
      searchQuery = null,
      eventLabel = null,
      searchDetails = {},
    }) => {
      const profile = searchLeadProfileRef.current;
      const cat = category === "cards" ? "cards" : "loans";
      if (!profile?.name || !profile?.phone) return;

      const prevTrails = profile.searchTrails || {};
      const catTrail = Array.isArray(prevTrails[cat]) ? [...prevTrails[cat]] : [];
      const trailStep = String(eventLabel || selectedOption || searchQuery || "").trim();
      if (trailStep && catTrail[catTrail.length - 1] !== trailStep) {
        catTrail.push(trailStep);
      }
      const nextTrail = catTrail.slice(-15);
      const nextTrailText = nextTrail.join(" -> ") || searchQuery || selectedOption;

      const updatedProfile = {
        ...profile,
        searchTrails: {
          ...prevTrails,
          [cat]: nextTrail,
        },
      };
      searchLeadProfileRef.current = updatedProfile;

      try {
        const res = await ChatbotAPI.saveChatbotSearchLead({
          leadId: profile.leadIds?.[cat] || null,
          sessionId: sessionId || undefined,
          name: profile.name,
          phone: profile.phone,
          category: cat,
          selectedOption: selectedOption || trailStep || null,
          searchQuery: nextTrailText,
          eventLabel: trailStep || null,
          searchDetails,
          pageUrl: typeof window !== "undefined" ? window.location.pathname : null,
        });
        if (res?.leadId) {
          const withLeadId = {
            ...(searchLeadProfileRef.current || updatedProfile),
            leadIds: {
              ...(searchLeadProfileRef.current?.leadIds || updatedProfile.leadIds || {}),
              [cat]: res.leadId,
            },
          };
          searchLeadProfileRef.current = withLeadId;
          setSearchLeadProfile(withLeadId);
        }
      } catch {
        // Non-blocking search tracking error
      }
    },
    [sessionId]
  );

  const handleSubmitLeadGate = async (e) => {
    e?.preventDefault?.();
    if (!pendingLeadGate || isSubmittingLeadGate) return;

    const cleanName = String(leadGateName || "").trim();
    const rawDigits = String(leadGatePhone || "").replace(/\D/g, "");
    const cleanDigits =
      rawDigits.length === 12 && rawDigits.startsWith("91") ? rawDigits.slice(2) : rawDigits;

    if (cleanName.length < 2) {
      setLeadGateError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanDigits)) {
      setLeadGateError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const cat = pendingLeadGate.category === "cards" ? "cards" : "loans";
    const selectedOpt = pendingLeadGate.selectedOption || (cat === "cards" ? "Credit Cards" : "Loans");
    const catPrefix = cat === "cards" ? "Cards" : "Loans";
    const initialQuery = `${catPrefix} -> ${selectedOpt}`;

    setLeadGateError("");
    setIsSubmittingLeadGate(true);

    try {
      const res = await ChatbotAPI.saveChatbotSearchLead({
        sessionId: sessionId || undefined,
        name: cleanName,
        phone: cleanDigits,
        category: cat,
        selectedOption: selectedOpt,
        searchQuery: initialQuery,
        eventLabel: selectedOpt,
        searchDetails: {
          step: pendingLeadGate.topicId || null,
          unlockedAt: new Date().toISOString(),
        },
        pageUrl: typeof window !== "undefined" ? window.location.pathname : null,
      });

      const nextProfile = {
        name: cleanName,
        phone: cleanDigits,
        leadIds: { [cat]: res?.leadId || null },
        searchTrails: { [cat]: [selectedOpt] },
      };
      searchLeadProfileRef.current = nextProfile;
      activeSearchCategoryRef.current = cat;
      setSearchLeadProfile(nextProfile);
      setPendingLeadGate(null);
      setMessages((prev) =>
        prev.map((m) => {
          if (!m.gatedCategory) return m;
          const personalizedText =
            typeof m.text === "string"
              ? m.text.replace(/^Got it\s*—\s*/, `Got it ${cleanName} — `)
              : m.text;
          return { ...m, gatedCategory: null, text: personalizedText };
        })
      );
    } catch (err) {
      setLeadGateError(err?.message || "Could not save your details. Please try again.");
    } finally {
      setIsSubmittingLeadGate(false);
    }
  };

  const initSession = useCallback(async ({ forceNew = false } = {}) => {
    if (forceNew) {
      streamAbortRef.current?.abort();
      streamAbortRef.current = null;
      pendingAnchorKeyRef.current = null;
      lastSeenLatestBotKeyRef.current = null;
      searchLeadProfileRef.current = null;
      activeSearchCategoryRef.current = null;
      setIsLoading(false);
      setStreamingStatus(null);
      setActiveDraft(null);
      setSearchLeadProfile(null);
      setPendingLeadGate(null);
      setLeadGateName("");
      setLeadGatePhone("");
      setLeadGateError("");
      setMessages([]);
    }
    setInitError(null);
    try {
      const data = await ChatbotAPI.initOrResumeSession({
        forceNew,
      });
      setSessionId(data.sessionId);
      setLoanCategories(data.loanCategories || []);
      setActiveDraft(data.activeDraft || null);

      if (Array.isArray(data.messages) && data.messages.length > 0 && !forceNew) {
        setMessages((prev) => (prev.length > 0 ? prev : data.messages));
      } else if (forceNew) {
        setMessages([]);
      }
    } catch (err) {
      setInitError(
        err.message || "Unable to connect to F2Fintech AI Assistant server right now."
      );
    }
  }, []);

  useEffect(() => {
    if ((isOpen || isRouteFullPage) && !initializedRef.current) {
      initializedRef.current = true;
      initSession();
    }
  }, [isOpen, isRouteFullPage, initSession]);

  const sendMessageText = async (
    rawText,
    { bypassCareerShortcut = false, bypassCardShortcut = false, skipUserBubble = false } = {}
  ) => {
    const clean = String(rawText || "").trim();
    if (!clean) return;

    if (/^(?:\/?clear(?:\s+(?:chat|search|all|history|messages?))?|reset(?:\s+(?:chat|search))?)$/i.test(clean)) {
      setInputValue("");
      await initSession({ forceNew: true });
      return;
    }

    if (isLoading) return;

    if (isGreetingMessage(clean)) {
      guidedSeqRef.current += 1;
      const seq = guidedSeqRef.current;
      const greetingMsg = buildGreetingGuidedMessage();
      setMessages((prev) => [
        ...prev,
        ...(skipUserBubble
          ? []
          : [{ id: `user-greet-${seq}-${Date.now()}`, from: "user", text: clean }]),
        { ...greetingMsg, id: `${greetingMsg.id}-${seq}` },
      ]);
      setInputValue("");
      return;
    }

    const hasOpenAppDraft = Boolean(
      activeDraft?.currentStep && activeDraft.currentStep !== "submitted"
    );
    if (!bypassCardShortcut && !hasOpenAppDraft && isCreditCardAdvisorQuery(clean)) {
      guidedSeqRef.current += 1;
      const seq = guidedSeqRef.current;
      const cardWizardMsg = buildCreditCardWizardStart(clean);
      if (cardWizardMsg?.botMessage) {
        const botMsgId = `${cardWizardMsg.botMessage.id}-${seq}`;
        activeSearchCategoryRef.current = "cards";
        setMessages((prev) => [
          ...prev,
          ...(skipUserBubble
            ? []
            : [{ id: `user-card-start-${seq}-${Date.now()}`, from: "user", text: clean }]),
          {
            ...cardWizardMsg.botMessage,
            id: botMsgId,
          },
        ]);
        if (searchLeadProfileRef.current?.phone) {
          trackChatbotSearchEvent({
            category: "cards",
            selectedOption: "Credit Cards",
            eventLabel: clean,
            searchDetails: { step: "card_start" },
          });
        }
        setInputValue("");
        return;
      }
    }

    if (!hasOpenAppDraft && isLoansMenuQuery(clean)) {
      setInputValue("");
      handleSelectCategory("loans", {
        customUserLabel: clean,
        skipUserBubble,
      });
      return;
    }

    if (!hasOpenAppDraft) {
      const latestBotMsg = [...messages].reverse().find((m) => m.from !== "user");
      const ebadgeTopicId = matchEBadgeTopicQuery(clean, latestBotMsg);
      if (ebadgeTopicId) {
        setInputValue("");
        handleSelectCategory(ebadgeTopicId, {
          customUserLabel: clean,
          skipUserBubble,
        });
        return;
      }
      const matchedTopicId = matchGuidedWizardTextInput(latestBotMsg, clean, { loanCategories });
      if (matchedTopicId) {
        setInputValue("");
        handleSelectCategory(matchedTopicId, {
          customUserLabel: clean,
          skipUserBubble,
        });
        return;
      }
    }

    if (!bypassCareerShortcut && isCareerOpeningsQuery(clean)) {
      await handleLoadCareerOpenings(clean);
      return;
    }

    if (searchLeadProfileRef.current?.phone) {
      const explicitCat = /\bcredit\s*card|card\b/i.test(clean)
        ? "cards"
        : /\bloan|emi|rate|interest|mortgage|lap\b/i.test(clean)
          ? "loans"
          : activeSearchCategoryRef.current;
      if (explicitCat) {
        trackChatbotSearchEvent({
          category: explicitCat,
          selectedOption: clean.slice(0, 120),
          eventLabel: clean,
          searchDetails: { step: "free_text_query", queryText: clean },
        });
      }
    }

    let activeSid = sessionId;
    if (!activeSid) {
      try {
        const res = await ChatbotAPI.initOrResumeSession();
        activeSid = res.sessionId;
        setSessionId(res.sessionId);
      } catch (err) {
        setInitError(err.message || "Session initialization failed.");
        return;
      }
    }

    const abortController = new AbortController();
    streamAbortRef.current = abortController;
    const streamingMsgId = `bot-stream-${Date.now()}`;

    const tempUserMsg = {
      id: `user-${Date.now()}`,
      from: "user",
      text: clean,
    };
    const tempBotMsg = {
      id: streamingMsgId,
      clientKey: streamingMsgId,
      from: "bot",
      text: "",
      uiPayloads: [],
      isStreaming: true,
    };

    setMessages((prev) => [...prev, ...(skipUserBubble ? [] : [tempUserMsg]), tempBotMsg]);
    setInputValue("");
    setIsLoading(true);
    setStreamingStatus(null);

    try {
      const res = await ChatbotAPI.sendMessageStream({
        sessionId: activeSid,
        message: clean,
        signal: abortController.signal,
        onMeta: (meta) => {
          if (meta?.sessionId && meta.sessionId !== activeSid) {
            activeSid = meta.sessionId;
            setSessionId(meta.sessionId);
          }
        },
        onStatus: (statusPayload) => {
          if (statusPayload?.label) {
            setStreamingStatus(statusPayload.label);
          }
        },
        onToken: (delta) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === streamingMsgId ? { ...m, text: `${m.text || ""}${delta}` } : m
            )
          );
        },
        onReset: () => {
          setMessages((prev) =>
            prev.map((m) => (m.id === streamingMsgId ? { ...m, text: "" } : m))
          );
        },
      });

      if (res.sessionId && res.sessionId !== activeSid) {
        setSessionId(res.sessionId);
      }

      // Sync draft indicator from application payloads if present
      for (const p of res.uiPayloads || []) {
        if (p.type === "application_step" || p.type === "document_checklist" || p.type === "application_review") {
          setActiveDraft((prev) => ({
            ...(prev || {}),
            loanType: p.data?.loanType || p.data?.loanRequirements?.loan_type || prev?.loanType,
            currentStep:
              p.type === "document_checklist"
                ? "documents"
                : p.type === "application_review"
                  ? "review"
                  : p.data?.currentStep || prev?.currentStep || "category",
          }));
        }
      }

      const isUnavailableReply = /currently don't have verified information/i.test(String(res.reply || ""));
      const hasStaleCibilReply =
        /\/check-cibil-score|4-bureau|free\s*\(limited-time|completely\s+free.*(?:credit|cibil)\s*report/i.test(
          String(res.reply || "")
        );
      const fallbackTopicId = isUnavailableReply
        ? matchVerifiedLoanFallbackTopic(clean)
        : hasStaleCibilReply
          ? /\b(tip|improve|need|minimum|required)\b/i.test(clean)
            ? "cibil_tips"
            : "cibil"
          : null;
      const fallbackGuided = fallbackTopicId
        ? buildGuidedTopicMessage(fallbackTopicId, { loanCategories })
        : null;

      const hasComparisonPayload = hasComparisonCardPayload(res.uiPayloads);
      const rawPayloads = fallbackGuided
        ? fallbackGuided.botMessage.uiPayloads
        : res.uiPayloads || [];
      const hidePageNavigation = isLoanApplicationContext({
        userText: clean,
        intent: res.intent,
        uiPayloads: rawPayloads,
        hasOpenApplicationDraft: Boolean(
          activeDraft?.currentStep && activeDraft.currentStep !== "submitted"
        ),
      });
      const finalPayloads = hidePageNavigation
        ? rawPayloads.filter((p) => p?.type !== "page_navigation_links")
        : rawPayloads;

      setMessages((prev) =>
        prev.map((m) =>
          m.id === streamingMsgId
            ? {
                id: res.messageId || streamingMsgId,
                clientKey: streamingMsgId,
                from: "bot",
                intent: res.intent || null,
                hidePageNavigation,
                text: fallbackGuided
                  ? fallbackGuided.botMessage.text
                  : hasComparisonPayload
                    ? ""
                    : res.reply,
                uiPayloads: finalPayloads,
                feedbackRating: null,
                isStreaming: false,
              }
            : m
        )
      );
    } catch (err) {
      if (err?.name === "AbortError") {
        setMessages((prev) => prev.filter((m) => m.id !== streamingMsgId));
        return;
      }
      setMessages((prev) =>
        prev.map((m) =>
          m.id === streamingMsgId
            ? {
                id: `err-${Date.now()}`,
                clientKey: streamingMsgId,
                from: "bot",
                text:
                  err.message ||
                  "I encountered a temporary issue connecting to F2Fintech services. Please try again or reach support@f2fintech.com.",
                uiPayloads: [],
                isError: true,
                isStreaming: false,
              }
            : m
        )
      );
    } finally {
      if (streamAbortRef.current === abortController) {
        streamAbortRef.current = null;
        setIsLoading(false);
        setStreamingStatus(null);
      }
    }
  };

  const handleFeedback = async (msgId, rating) => {
    if (!sessionId || typeof msgId !== "number") return;
    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, feedbackRating: rating } : m))
    );
    try {
      await ChatbotAPI.submitFeedback({ sessionId, messageId: msgId, rating });
    } catch {
      // ignore non-blocking feedback error
    }
  };

  const handleNavigateToApply = ({ providerName, loanType, loanAmount, tenureMonths, tenure } = {}) => {
    const params = new URLSearchParams();
    if (loanType) params.set("loanType", loanType);
    if (providerName) params.set("provider", providerName);

    const numericAmount = Number(loanAmount);
    if (Number.isFinite(numericAmount) && numericAmount > 0) {
      params.set("amount", String(Math.round(numericAmount)));
    }

    const rawMonths = Number(tenureMonths ?? tenure);
    if (Number.isFinite(rawMonths) && rawMonths > 0) {
      const years = Math.max(1, Math.round(rawMonths / 12));
      params.set("tenure", `${years} ${years === 1 ? "Year" : "Years"}`);
    }

    const queryString = params.toString();
    if (!isRouteFullPage) {
      setIsOpen(false);
    }

    navigate(`/application-form${queryString ? `?${queryString}` : ""}`, {
      state: {
        fromChatbot: true,
        providerName: providerName || null,
        loanType: loanType || null,
        loanAmount: Number.isFinite(numericAmount) && numericAmount > 0 ? Math.round(numericAmount) : null,
        tenureMonths: Number.isFinite(rawMonths) && rawMonths > 0 ? rawMonths : null,
      },
    });
  };

  const handleNavigateToPage = (route) => {
    if (!route) return;
    if (!isRouteFullPage) {
      setIsOpen(false);
    }
    navigate(route);
  };

  const handleApplyCareerJob = (job) => {
    const jobId = job?._id || job?.id || job?.jobID || "";
    const params = new URLSearchParams();
    if (jobId) params.set("jobId", String(jobId));
    if (job?.title) params.set("jobTitle", String(job.title));
    if (!isRouteFullPage) {
      setIsOpen(false);
    }
    const qs = params.toString();
    navigate(`/careers${qs ? `?${qs}` : ""}#openings`);
  };

  const handleLoadCareerOpenings = async (userPrompt = "Show currently active job openings at F2Fintech") => {
    if (isLoading) return;
    guidedSeqRef.current += 1;
    const seq = guidedSeqRef.current;
    const userMsgId = `user-careers-${seq}-${Date.now()}`;

    setMessages((prev) => [
      ...prev,
      { id: userMsgId, from: "user", text: userPrompt },
    ]);
    setInputValue("");
    setIsLoading(true);
    setStreamingStatus("Checking live F2Fintech career openings...");

    try {
      const data = await fetchAtsCareersData({ limit: 30 });
      const activeJobs = (data.jobs || []).filter((job) => {
        const statusLabel = resolveJobStatusLabel(job.status, data.jobStatuses);
        return !/closed|cancelled|draft/i.test(String(statusLabel));
      });

      const botMsgId = `guided-careers-openings-${seq}-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: botMsgId,
          from: "bot",
          text:
            activeJobs.length > 0
              ? `**Currently Active Job Openings at F2Fintech (${activeJobs.length})**\nClick **Apply Now** on any job below to go directly to that role on our Careers page:`
              : "There are no active job openings listed right now. You can browse our hiring departments or join the Talent Waitlist on our Careers page.",
          uiPayloads: [
            ...(activeJobs.length > 0
              ? [{ type: "career_openings", data: { jobs: activeJobs, jobStatuses: data.jobStatuses } }]
              : []),
            {
              type: "guided_options",
              data: {
                topicId: "careers_openings",
                options: [],
                actions:
                  activeJobs.length === 0
                    ? [{ type: "navigate", label: "Visit Careers Page", route: "/careers" }]
                    : [],
                backLinks: [
                  { id: "careers", label: "← Careers" },
                  { id: "main_menu", label: "← Main Categories" },
                ],
              },
            },
          ],
        },
      ]);
    } catch {
      setIsLoading(false);
      setStreamingStatus(null);
      await sendMessageText(userPrompt, { bypassCareerShortcut: true });
      return;
    }

    setIsLoading(false);
    setStreamingStatus(null);
  };

  const handleCalculateEmiStep = async (emiCalc) => {
    if (isLoading || !emiCalc) return;
    guidedSeqRef.current += 1;
    const seq = guidedSeqRef.current;
    const tenureLabel = `${emiCalc.tenureYears} ${emiCalc.tenureYears === 1 ? "Year" : "Years"}`;

    setMessages((prev) => [
      ...prev,
      { id: `user-emi-${seq}-${Date.now()}`, from: "user", text: tenureLabel },
    ]);
    setIsLoading(true);
    setStreamingStatus("Calculating EMI & repayment details...");

    let repaymentData = null;
    try {
      const res = await ChatbotAPI.calculateRepayment({
        principal: emiCalc.amount,
        annualRatePercent: emiCalc.defaultRatePercent,
        tenureMonths: emiCalc.tenureMonths,
      });
      const candidate = res?.repayment || res;
      if (candidate?.summary) {
        repaymentData = candidate;
      }
    } catch {
      repaymentData = null;
    }

    if (!repaymentData) {
      repaymentData = calculateRepaymentLocal({
        principal: emiCalc.amount,
        annualRatePercent: emiCalc.defaultRatePercent,
        tenureMonths: emiCalc.tenureMonths,
      });
    }

    const payloadData = {
      ...repaymentData,
      loanCategory: emiCalc.loanLabel,
      inputs: {
        ...(repaymentData.inputs || {}),
        principal: emiCalc.amount,
        annualRatePercent: emiCalc.defaultRatePercent,
        tenureMonths: emiCalc.tenureMonths,
        loanType: emiCalc.formLoanType,
      },
    };

    setMessages((prev) => [
      ...prev,
      {
        id: `guided-emi-result-${seq}-${Date.now()}`,
        from: "bot",
        text: `Here is your estimated EMI calculation for a **${emiCalc.loanLabel}** of **${emiCalc.amountLabel}** over **${tenureLabel}** at an indicative rate of **${emiCalc.defaultRatePercent}% p.a.** (adjust sliders below to fine-tune rate or prepayments):`,
        uiPayloads: [
          { type: "emi_calculator", data: payloadData },
          {
            type: "guided_options",
            data: {
              topicId: "emi_result",
              options: [],
              actions: [],
              backLinks: [
                { id: `emi_loan:${emiCalc.amount}:${emiCalc.loanKey}`, label: "← Change Tenure" },
                { id: "emi_advisor", label: "← New EMI Calculation" },
                { id: "main_menu", label: "← Main Categories" },
              ],
            },
          },
        ],
      },
    ]);

    setIsLoading(false);
    setStreamingStatus(null);
  };

  const handleFetchRecommendedLoans = async ({
    loanKey,
    loanLabel,
    amount,
    amountLabel,
    employmentType,
    monthlyIncome,
    existingEmi,
    cibilScore,
    skipped,
  }) => {
    if (isLoading || !loanKey) return;
    const cfg = EMI_LOAN_CONFIGS[loanKey];
    if (!cfg) return;

    guidedSeqRef.current += 1;
    const seq = guidedSeqRef.current;

    const historyParts = [];
    if (employmentType) historyParts.push(employmentType.replace("_", " "));
    if (monthlyIncome) historyParts.push(`Income ₹${Math.round(monthlyIncome).toLocaleString("en-IN")}/mo`);
    if (existingEmi !== null && existingEmi !== undefined) {
      historyParts.push(`Existing EMI ₹${Math.round(existingEmi).toLocaleString("en-IN")}`);
    }
    if (cibilScore && cibilScore !== "unknown") {
      historyParts.push(`CIBIL ${cibilScore}`);
    } else if (cibilScore === "unknown") {
      historyParts.push("CIBIL Not Known");
    }

    const userText =
      skipped || historyParts.length === 0
        ? `No financial history — show best ${loanLabel} options`
        : historyParts.join(" • ");

    setMessages((prev) => [
      ...prev,
      { id: `user-rec-${seq}-${Date.now()}`, from: "user", text: userText },
    ]);
    activeSearchCategoryRef.current = "loans";
    trackChatbotSearchEvent({
      category: "loans",
      selectedOption: `${loanLabel} (${amountLabel})`,
      eventLabel: `Recommend: ${loanLabel} ${amountLabel} (${userText})`,
      searchDetails: {
        step: "recommend_loans",
        loanType: loanLabel,
        amount,
        employmentType,
        monthlyIncome,
        existingEmi,
        cibilScore,
      },
    });
    setIsLoading(true);
    setStreamingStatus("Finding best matching F2Fintech lenders...");

    const parsedCibil =
      cibilScore && cibilScore !== "unknown" && Number.isFinite(Number(cibilScore))
        ? Number(cibilScore)
        : undefined;

    const requestPayload = {
      sessionId: sessionId || undefined,
      loanCategory: cfg.catalogSlug,
      loanAmount: amount,
      ...(employmentType ? { employmentType } : {}),
      ...(monthlyIncome ? { monthlyIncome: Number(monthlyIncome) } : {}),
      ...(existingEmi !== null && existingEmi !== undefined ? { existingEmi: Number(existingEmi) } : {}),
      ...(parsedCibil ? { cibilScore: parsedCibil } : {}),
    };

    let recData = null;
    try {
      let res = await ChatbotAPI.recommendLoans(requestPayload);
      if ((!res?.recommendations || res.recommendations.length === 0) && cfg.fallbackCatalogSlug) {
        res = await ChatbotAPI.recommendLoans({
          ...requestPayload,
          loanCategory: cfg.fallbackCatalogSlug,
          purpose: cfg.label.toLowerCase(),
        });
      }
      recData = res;
    } catch {
      recData = null;
    }

    const hasMatches = Array.isArray(recData?.recommendations) && recData.recommendations.length > 0;
    const botMsgId = `guided-rec-result-${seq}-${Date.now()}`;

    if (hasMatches) {
      setMessages((prev) => [
        ...prev,
        {
          id: botMsgId,
          from: "bot",
          text: `Here are the top **${recData.recommendations.length} recommended lender options** for a **${amountLabel} ${loanLabel}**${
            historyParts.length > 0 ? ` (${historyParts.join(", ")})` : ""
          }:`,
          uiPayloads: [
            { type: "recommendation_cards", data: recData },
            {
              type: "guided_options",
              data: {
                topicId: "rec_result",
                options: [],
                actions: [],
                backLinks: [
                  { id: `rec_amt:${loanKey}:${amount}`, label: "← Update Financial History" },
                  { id: "rec_start", label: "← New Recommendation" },
                  { id: "main_menu", label: "← Main Categories" },
                ],
              },
            },
          ],
        },
      ]);
    } else {
      const filteredReasons = (recData?.filteredOutSample || [])
        .slice(0, 3)
        .map((item) => `- **${item.providerName}:** ${(item.reasons || []).join("; ")}`);

      const fallbackLines =
        filteredReasons.length > 0
          ? [
              `Based on your **${amountLabel} ${loanLabel}** inputs, no catalog lender matched all filters directly:`,
              ...filteredReasons,
              "You can update your financial history / amount below or check full eligibility across all 40+ partners.",
            ]
          : [
              `We offer tailored **${loanLabel}** matching across F2Fintech's 40+ lending partners for **${amountLabel}**.`,
              "Use our Eligibility Checker or submit the online form for a personalized lender match with ₹0 F2Fintech platform fee.",
            ];

      setMessages((prev) => [
        ...prev,
        {
          id: botMsgId,
          from: "bot",
          text: fallbackLines.join("\n"),
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: "rec_no_match",
                options: [],
                actions: [
                  { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
                  {
                    type: "navigate",
                    label: "Open Application Form",
                    route: `/application-form?loanType=${encodeURIComponent(cfg.formLoanType)}&amount=${amount}`,
                  },
                ],
                backLinks: [
                  { id: `rec_amt:${loanKey}:${amount}`, label: "← Update Financial History" },
                  { id: "rec_start", label: "← New Recommendation" },
                  { id: "main_menu", label: "← Main Categories" },
                ],
              },
            },
          ],
        },
      ]);
    }

    setIsLoading(false);
    setStreamingStatus(null);
  };

  const handleCompareLoanRates = async (cmpConfig) => {
    if (isLoading || !cmpConfig) return;
    guidedSeqRef.current += 1;
    const seq = guidedSeqRef.current;

    const {
      loanKey,
      loanLabel,
      catalogSlug,
      fallbackCatalogSlug,
      amount,
      amountLabel,
      withoutAmount,
      tenureMonths,
    } = cmpConfig;

    const userText = withoutAmount ? "Without Amount (Rates & Fees)" : amountLabel;
    setMessages((prev) => [
      ...prev,
      { id: `user-cmp-${seq}-${Date.now()}`, from: "user", text: userText },
    ]);
    activeSearchCategoryRef.current = "loans";
    trackChatbotSearchEvent({
      category: "loans",
      selectedOption: `${loanLabel} (${userText})`,
      eventLabel: `Compare: ${loanLabel} - ${userText}`,
      searchDetails: {
        step: "compare_loans",
        loanType: loanLabel,
        amount: withoutAmount ? null : amount,
        tenureMonths: withoutAmount ? null : tenureMonths,
      },
    });
    setIsLoading(true);
    setStreamingStatus("Comparing approved lending partners...");

    const requestPayload = {
      sessionId: sessionId || undefined,
      loanCategory: catalogSlug,
      ...(withoutAmount ? {} : { loanAmount: amount, tenureMonths }),
    };

    try {
      let res = await ChatbotAPI.compareLoans(requestPayload);
      if ((!res?.found || !res?.items?.length) && fallbackCatalogSlug) {
        res = await ChatbotAPI.compareLoans({
          ...requestPayload,
          loanCategory: fallbackCatalogSlug,
        });
      }

      if (res?.found && Array.isArray(res?.items) && res.items.length > 0) {
        setMessages((prev) => [
          ...prev,
          {
            id: `guided-compare-${seq}-${Date.now()}`,
            from: "bot",
            text: "",
            uiPayloads: [
              {
                type: "comparison_table",
                data: { ...res, withoutAmount: Boolean(withoutAmount) },
              },
              {
                type: "guided_options",
                data: {
                  topicId: "cmp_result",
                  options: [],
                  actions: [],
                  backLinks: [
                    {
                      id: `cmp_with_amt:${loanKey}`,
                      label: withoutAmount ? "← Compare with Amount" : "← Change Amount",
                    },
                    { id: "compare_rates", label: "← Compare Another Loan" },
                    { id: "main_menu", label: "← Main Categories" },
                  ],
                },
              },
            ],
          },
        ]);
        setIsLoading(false);
        setStreamingStatus(null);
        return;
      }
    } catch {
      // Fall back to standard message stream if /chatbot/compare fails
    }

    setIsLoading(false);
    setStreamingStatus(null);
    const fallbackPrompt = withoutAmount
      ? `Compare ${loanLabel} interest rates and processing fees`
      : `Compare ${loanLabel} interest rates and processing fees for ${amountLabel}`;
    await sendMessageText(fallbackPrompt, { skipUserBubble: true });
  };

  const handleFetchRecommendedCards = async (cardCriteria) => {
    if (isLoading || !cardCriteria) return;
    guidedSeqRef.current += 1;
    const seq = guidedSeqRef.current;

    const {
      profileKey,
      profileLabel,
      scoreKey,
      bankKey,
      bankLabel,
      loanKey,
      interestLabel,
    } = cardCriteria;

    setMessages((prev) => [
      ...prev,
      { id: `user-card-interest-${seq}-${Date.now()}`, from: "user", text: interestLabel },
    ]);
    activeSearchCategoryRef.current = "cards";
    trackChatbotSearchEvent({
      category: "cards",
      selectedOption: `${profileLabel} | ${interestLabel}`,
      eventLabel: `${profileLabel} | ${scoreKey} | ${bankLabel} | ${interestLabel}`,
      searchDetails: {
        step: "card_recommendations",
        cardProfile: profileLabel,
        scoreKey,
        bankLabel,
        loanKey,
        interestLabel,
      },
    });
    setIsLoading(true);
    setStreamingStatus("Matching credit cards for your profile...");

    try {
      const allCards = await getCreditCards();
      const ranked = filterAndRankCreditCards(allCards, cardCriteria, 4);

      if (ranked.cards.length > 0) {
        setMessages((prev) => [
          ...prev,
          {
            id: `guided-cards-res-${seq}-${Date.now()}`,
            from: "bot",
            text: "Here are the top **Credit Cards** matched to your profile & preferences:",
            uiPayloads: [
              {
                type: "credit_card_recommendations",
                data: {
                  subtitle: `Curated from ${allCards.length}+ verified BankKaro / CardGenius cards`,
                  note: ranked.note,
                  summaryPills: ranked.summaryPills,
                  cards: ranked.cards,
                },
              },
              {
                type: "guided_options",
                data: {
                  topicId: "card_result",
                  options: [],
                  actions: [],
                  backLinks: [
                    {
                      id: `card_loan:${profileKey}:${scoreKey}:${bankKey}:${loanKey}`,
                      label: "← Change Interest",
                    },
                    {
                      id: `card_score:${profileKey}:${scoreKey}`,
                      label: "← Change Bank",
                    },
                    { id: "card_start", label: "← Start Card Finder Over" },
                    { id: "main_menu", label: "← Main Categories" },
                  ],
                },
              },
            ],
          },
        ]);
        setIsLoading(false);
        setStreamingStatus(null);
        return;
      }
    } catch {
      // Fall back to conversational advisor if card catalog fails
    }

    setIsLoading(false);
    setStreamingStatus(null);
    await sendMessageText(
      `Recommend credit cards for ${profileLabel}, ${bankLabel}, focus on ${interestLabel}`,
      { bypassCardShortcut: true, skipUserBubble: true }
    );
  };

  const handleSubmitSupportQuery = async ({
    supportField,
    loanType,
    name,
    phone,
    email,
    query,
  }) => {
    if (!name || !phone || !email || !query) {
      return { success: false, error: "Please complete all required fields." };
    }
    try {
      const res = await ChatbotAPI.submitSupportLead({
        name,
        phone,
        email,
        product: supportField,
        loanCategory: loanType || null,
        query,
      });
      const leadId = res?.data?.data?.id || res?.data?.id || null;
      guidedSeqRef.current += 1;
      const seq = guidedSeqRef.current;
      const categorySummary = loanType ? `${supportField} (${loanType})` : supportField;
      const refLabel = leadId ? ` (Reference #${leadId})` : "";
      const waHref = buildWhatsAppSupportUrl(
        "+91 81300 60135",
        `Hi F2Fintech Team, I need urgent help regarding my ${categorySummary} query${refLabel}.\nName: ${name}\nMobile: ${phone}\nEmail: ${email}\nQuery: ${query}`
      );
      const gmailHref = buildGmailComposeUrl({
        to: "support@f2fintech.com",
        subject: `Urgent Support Query${leadId ? ` #${leadId}` : ""} - ${categorySummary}`,
        body: `Hello F2Fintech Support Team,\n\nReference ID: ${leadId ? `#${leadId}` : "N/A"}\nCategory: ${categorySummary}\nName: ${name}\nMobile: ${phone}\n\nQuery:\n${query}`,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `user-support-${seq}-${Date.now()}`,
          from: "user",
          text: `${name} • ${phone} • ${email}\nQuery: ${query}`,
        },
        {
          id: `guided-support-done-${seq}-${Date.now()}`,
          from: "bot",
          text: [
            `**Thank you, ${name}!** Your **${categorySummary}** support query has been submitted${leadId ? ` (Reference **#${leadId}**)` : ""}.`,
            "- Our F2Fintech team will reach out to you shortly on your mobile number or email.",
            `- Urgent helpline: [+91 81300 60135 (WhatsApp)](${waHref}) / [support@f2fintech.com (Gmail)](${gmailHref})`,
          ].join("\n"),
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: "support_done",
                options: [],
                actions: [],
                backLinks: [
                  { id: "support_start", label: "← Submit Another Query" },
                  { id: "main_menu", label: "← Main Categories" },
                ],
              },
            },
          ],
        },
      ]);
      return { success: true, leadId };
    } catch (err) {
      return {
        success: false,
        error: err?.message || "Unable to submit your query right now. Please try again.",
      };
    }
  };

  const handleCompleteLoanWizard = async (
    wizardData,
    { customUserLabel = null, skipUserBubble = false } = {}
  ) => {
    if (isLoading || !wizardData) return;
    const {
      loanKey,
      cfg,
      loanLabel,
      amount,
      amountLabel,
      tenureMonths,
      tenureYears,
      exCountKey,
      existingEmi,
      existingEmiLabel,
      empKey,
      empLabel,
      monthlyIncome,
      incomeLabel,
      cibilKey,
      cibilLabel,
    } = wizardData;

    guidedSeqRef.current += 1;
    const seq = guidedSeqRef.current;
    const tenureLabel = `${tenureYears} ${tenureYears === 1 ? "Year" : "Years"}`;
    const userBubbleText = customUserLabel || cibilLabel;

    if (!skipUserBubble && userBubbleText) {
      setMessages((prev) => [
        ...prev,
        { id: `user-lw-${seq}-${Date.now()}`, from: "user", text: userBubbleText },
      ]);
    }
    activeSearchCategoryRef.current = "loans";
    trackChatbotSearchEvent({
      category: "loans",
      selectedOption: `${loanLabel} (${amountLabel}, ${tenureLabel})`,
      eventLabel: `${loanLabel} | ${amountLabel} | ${tenureLabel} | ${empLabel} | ${cibilLabel}`,
      searchDetails: {
        step: "loan_wizard_result",
        loanType: loanLabel,
        amount,
        tenureYears,
        employmentType: empLabel,
        monthlyIncome,
        existingEmi,
        cibilScore: cibilLabel,
      },
    });
    setIsLoading(true);
    setStreamingStatus("Finding best matching F2Fintech lenders & EMI estimate...");

    const parsedCibil =
      cibilKey && cibilKey !== "unknown" && Number.isFinite(Number(cibilKey))
        ? Number(cibilKey)
        : undefined;

    const requestPayload = {
      sessionId: sessionId || undefined,
      loanCategory: cfg.catalogSlug,
      loanAmount: amount,
      tenureMonths,
      ...(empKey ? { employmentType: empKey } : {}),
      ...(monthlyIncome ? { monthlyIncome: Number(monthlyIncome) } : {}),
      ...(existingEmi !== null && existingEmi !== undefined ? { existingEmi: Number(existingEmi) } : {}),
      ...(parsedCibil ? { cibilScore: parsedCibil } : {}),
    };

    let recData = null;
    try {
      let res = await ChatbotAPI.recommendLoans(requestPayload);
      if ((!res?.recommendations || res.recommendations.length === 0) && cfg.fallbackCatalogSlug) {
        res = await ChatbotAPI.recommendLoans({
          ...requestPayload,
          loanCategory: cfg.fallbackCatalogSlug,
          purpose: cfg.label.toLowerCase(),
        });
      }
      recData = res;
    } catch {
      recData = null;
    }

    const repaymentEstimate = calculateRepaymentLocal({
      principal: amount,
      annualRatePercent: cfg.defaultRatePercent,
      tenureMonths,
    });
    const estEmiLabel = `₹${Math.round(repaymentEstimate.summary.monthlyEmi).toLocaleString("en-IN")}/mo`;

    const summaryLines = [
      `- **Loan:** ${loanLabel} • **Amount:** ${amountLabel} • **Tenure:** ${tenureLabel}`,
      `- **Existing Loans:** ${existingEmiLabel} • **Profile:** ${empLabel} (${incomeLabel})`,
      `- **CIBIL Score:** ${cibilLabel} • **Indicative EMI:** ~${estEmiLabel} (@ ${cfg.defaultRatePercent}% p.a.)`,
    ];

    const applyRoute = `/application-form?loanType=${encodeURIComponent(
      cfg.formLoanType
    )}&amount=${amount}&tenure=${encodeURIComponent(tenureLabel)}`;

    const actions = [
      ...(cfg.isCanonical
        ? [
            {
              type: "topic",
              label: "Adjust EMI & Prepayment",
              topicId: `emi_calc:${amount}:${loanKey}:${tenureMonths}`,
            },
            {
              type: "topic",
              label: `Compare ${loanLabel} Rates`,
              topicId: `cmp_run:${loanKey}:${amount}`,
            },
            {
              type: "topic",
              label: "Eligibility & Documents",
              topicId: `${loanKey}_eligibility`,
            },
          ]
        : []),
      { type: "navigate", label: "Open Application Form", route: applyRoute },
      { type: "navigate", label: "Open Eligibility Checker", route: "/eligibility-checker" },
      ...(cfg.route && cfg.routeLabel
        ? [{ type: "navigate", label: cfg.routeLabel, route: cfg.route }]
        : []),
    ];

    const backLinks = [
      {
        id: `lw|cibil|${loanKey}|${amount}|${tenureMonths}|${exCountKey}|${existingEmi}|${empKey}|${monthlyIncome || 0}`,
        label: "← Change CIBIL Score",
        isBack: true,
      },
      { id: "loans", label: "← Explore Another Loan", isBack: true },
      { id: "main_menu", label: "← Main Categories", isBack: true },
    ];

    const hasMatches = Array.isArray(recData?.recommendations) && recData.recommendations.length > 0;
    const botMsgId = `guided-lw-result-${seq}-${Date.now()}`;

    if (hasMatches) {
      const normalizedRecData = {
        ...recData,
        profileUsed: {
          ...(recData.profileUsed || {}),
          loanAmount: amount,
          tenureMonths,
        },
      };
      setMessages((prev) => [
        ...prev,
        {
          id: botMsgId,
          from: "bot",
          text: [
            `Here are the top **${recData.recommendations.length} recommended lender options** based on your inputs:`,
            ...summaryLines,
          ].join("\n"),
          uiPayloads: [
            { type: "recommendation_cards", data: normalizedRecData },
            {
              type: "guided_options",
              data: {
                topicId: "lw_result",
                options: [],
                actions,
                backLinks,
              },
            },
          ],
        },
      ]);
    } else {
      const filteredReasons = (recData?.filteredOutSample || [])
        .slice(0, 3)
        .map((item) => `- **${item.providerName}:** ${(item.reasons || []).join("; ")}`);

      const introLine =
        filteredReasons.length > 0
          ? `Here is your **${loanLabel}** summary (no catalog lender matched every filter directly):`
          : `Here is your tailored **${loanLabel}** summary across F2Fintech's 40+ lending partners:`;

      setMessages((prev) => [
        ...prev,
        {
          id: botMsgId,
          from: "bot",
          text: [
            introLine,
            ...summaryLines,
            ...(filteredReasons.length > 0 ? ["", "**Filter Notes:**", ...filteredReasons] : []),
            "Use the quick actions below to calculate EMI, check eligibility, or apply with **₹0 F2Fintech platform fee**:",
          ].join("\n"),
          uiPayloads: [
            {
              type: "guided_options",
              data: {
                topicId: "lw_result",
                options: [],
                actions,
                backLinks,
              },
            },
          ],
        },
      ]);
    }

    setIsLoading(false);
    setStreamingStatus(null);
  };

  const handleSelectCategory = (
    topicId,
    { customUserLabel = null, skipUserBubble = false } = {}
  ) => {
    if (isLoading) return;
    if (topicId === "careers_openings") {
      handleLoadCareerOpenings();
      return;
    }
    const loanWizardResult = parseLoanWizardResultTopicId(topicId, loanCategories);
    if (loanWizardResult) {
      handleCompleteLoanWizard(loanWizardResult, { customUserLabel, skipUserBubble });
      return;
    }
    const cmpRun = parseCompareRunTopicId(topicId);
    if (cmpRun) {
      handleCompareLoanRates(cmpRun);
      return;
    }
    const emiCalc = parseEmiCalcTopicId(topicId);
    if (emiCalc) {
      handleCalculateEmiStep(emiCalc);
      return;
    }
    const cardCriteria = parseCardFetchTopicId(topicId);
    if (cardCriteria) {
      handleFetchRecommendedCards(cardCriteria);
      return;
    }
    const built = buildGuidedTopicMessage(topicId, { loanCategories });
    if (!built) return;
    guidedSeqRef.current += 1;
    const seq = guidedSeqRef.current;
    const resolvedUserLabel = skipUserBubble ? null : customUserLabel || built.userLabel;
    const botMsgId = `${built.botMessage.id}-${seq}`;
    const isGateEntry = isDirectLoanOrCardOptionTopic(topicId);
    const gateCategory = String(topicId).startsWith("card_prof:") ? "cards" : "loans";
    const needsGate = isGateEntry && !searchLeadProfileRef.current?.phone;
    const searchCat = resolveTopicSearchCategory(topicId);
    const optionLabel = resolvedUserLabel || built.userLabel || String(topicId);

    if (searchCat) {
      activeSearchCategoryRef.current = searchCat;
    }

    setMessages((prev) => [
      ...prev,
      ...(resolvedUserLabel
        ? [{ id: `user-cat-${seq}-${Date.now()}`, from: "user", text: resolvedUserLabel }]
        : []),
      {
        ...built.botMessage,
        id: botMsgId,
        ...(needsGate ? { gatedCategory: gateCategory } : {}),
      },
    ]);

    if (needsGate) {
      setPendingLeadGate({
        category: gateCategory,
        msgId: botMsgId,
        topicId: String(topicId),
        selectedOption: optionLabel,
      });
      setLeadGateError("");
    } else if (searchCat) {
      trackChatbotSearchEvent({
        category: searchCat,
        selectedOption: optionLabel,
        eventLabel: optionLabel,
        searchDetails: { step: String(topicId) },
      });
    }
  };

  const handleOtpVerified = async () => {
    if (!sessionId) return;
    setIsLoading(true);
    try {
      const statusRes = await ChatbotAPI.getApplicationStatus({ sessionId });
      setMessages((prev) => [
        ...prev,
        {
          id: `verified-${Date.now()}`,
          from: "bot",
          text: statusRes.hasApplications
            ? "Identity verified! Here are your F2Fintech loan applications:"
            : statusRes.message,
          uiPayloads: statusRes.hasApplications
            ? [{ type: "application_status_cards", data: statusRes.applications }]
            : [],
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { id: `err-otp-${Date.now()}`, from: "bot", text: err.message, uiPayloads: [] },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProceedToReview = async () => {
    if (!sessionId) return;
    setIsLoading(true);
    try {
      const res = await ChatbotAPI.getApplicationReview(sessionId);
      setActiveDraft((prev) => ({ ...(prev || {}), currentStep: "review" }));
      setMessages((prev) => [
        ...prev,
        {
          id: `rev-${Date.now()}`,
          from: "bot",
          text: "Here is your complete application review summary. Please verify all details and click Confirm & Submit:",
          uiPayloads: [{ type: "application_review", data: res.review || res.reviewSummary }],
        },
      ]);
    } catch {
      sendMessageText("Please show my application review summary");
    } finally {
      setIsLoading(false);
    }
  };

  const renderUiPayload = (payload, idx, { suppressPageNavigation = false } = {}) => {
    if (!payload || !payload.type) return null;
    const isCompactView = !isRouteFullPage && (isMobile || !isExpanded);
    switch (payload.type) {
      case "comparison_table":
        return (
          <ComparisonCard
            key={idx}
            data={payload.data}
            onApplyProvider={handleNavigateToApply}
          />
        );
      case "recommendation_cards":
        return (
          <RecommendationCard
            key={idx}
            data={payload.data}
            onApplyProvider={handleNavigateToApply}
          />
        );
      case "credit_card_recommendations":
        return (
          <CreditCardRecommendationCard
            key={idx}
            data={payload.data}
            isCompact={isCompactView}
            onNavigate={handleNavigateToPage}
          />
        );
      case "emi_calculator":
        return (
          <EmiAdvisorCard
            key={idx}
            data={payload.data}
            isCompact={isCompactView}
            onApplyWithTerms={handleNavigateToApply}
          />
        );
      case "application_step":
        return (
          <GuidedApplicationCard
            key={idx}
            data={payload.data}
            sessionId={sessionId}
            isCompact={isCompactView}
            onProgressUpdated={(prog) => {
              if (prog) {
                setActiveDraft((prev) => ({ ...(prev || {}), ...prog }));
              }
            }}
          />
        );
      case "document_checklist":
        return (
          <DocumentUploadCard
            key={idx}
            data={payload.data}
            sessionId={sessionId}
            isCompact={isCompactView}
            onChecklistUpdated={(prog) => setActiveDraft(prog)}
            onProceedToReview={handleProceedToReview}
          />
        );
      case "application_review":
        return (
          <ApplicationReviewCard
            key={idx}
            data={payload.data}
            sessionId={sessionId}
            isCompact={isCompactView}
            onRequestEdit={() =>
              sendMessageText("I would like to edit one of my details before submitting.")
            }
            onSubmitted={() => setActiveDraft((prev) => ({ ...(prev || {}), currentStep: "submitted" }))}
          />
        );
      case "otp_verification":
        return (
          <OtpVerificationCard
            key={idx}
            sessionId={sessionId}
            isCompact={isCompactView}
            onVerified={handleOtpVerified}
          />
        );
      case "application_status_cards":
        return (
          <ApplicationStatusCard
            key={idx}
            applications={payload.data}
            sessionId={sessionId}
            isCompact={isCompactView}
          />
        );
      case "escalation_card":
        return <SupportEscalationCard key={idx} data={payload.data} isCompact={isCompactView} />;
      case "page_navigation_links": {
        if (suppressPageNavigation) return null;
        const filteredLinks = (payload.data?.links || [])
          .filter((link) => {
            const route = String(link?.route || "").toLowerCase();
            const label = String(link?.label || "").toLowerCase();
            if (route === "/check-cibil-score") return false;
            if (route.startsWith("/lending-partners")) return false;
            if (route.startsWith("/loan-tracker")) return false;
            if (
              label.includes("compare all partners") ||
              label.includes("lending partners") ||
              label.includes("loan tracker")
            ) {
              return false;
            }
            return true;
          })
          .map((link) =>
            link?.route === "/download-cibil"
              ? {
                  ...link,
                  label: "Download CIBIL Report (₹50)",
                  subtitle: "Official Experian report (0% score impact) • ₹50",
                }
              : link
          );
        if (filteredLinks.length === 0) return null;
        return (
          <PageNavigationCard
            key={idx}
            data={{ ...payload.data, links: filteredLinks }}
            isCompact={isCompactView}
            onNavigate={handleNavigateToPage}
          />
        );
      }
      case "guided_options":
        return (
          <GuidedMenuCard
            key={idx}
            data={payload.data}
            isCompact={isCompactView}
            onSelectTopic={handleSelectCategory}
            onSelectPrompt={sendMessageText}
            onNavigate={handleNavigateToPage}
            onSubmitFinancialHistory={handleFetchRecommendedLoans}
            onSubmitSupportQuery={handleSubmitSupportQuery}
          />
        );
      case "career_openings":
        return (
          <CareerOpeningsCard
            key={idx}
            data={payload.data}
            isCompact={isCompactView}
            onApplyJob={handleApplyCareerJob}
          />
        );
      default:
        return null;
    }
  };

  const activeStepIndex = activeDraft?.currentStep
    ? getApplicationStepIndex(activeDraft.currentStep)
    : -1;

  const chatWindowContent = (
    <Paper
      elevation={isRouteFullPage ? 3 : 12}
      sx={{
        display: "flex",
        flexDirection: "column",
        height: isRouteFullPage
          ? { xs: "calc(100vh - 110px)", md: "78vh" }
          : isMobile
            ? "100dvh"
            : isExpanded
              ? "min(84vh, calc(100dvh - 40px))"
              : "min(620px, calc(100dvh - 40px))",
        maxHeight: isRouteFullPage
          ? undefined
          : isMobile
            ? "100dvh"
            : "calc(100dvh - 40px)",
        width: isRouteFullPage
          ? "100%"
          : isMobile
            ? "100vw"
            : isExpanded
              ? { sm: 660, md: 760 }
              : 450,
        maxWidth: isMobile && !isRouteFullPage ? "100vw" : "calc(100vw - 32px)",
        borderRadius: isMobile && !isRouteFullPage ? 0 : 3.5,
        overflow: "hidden",
        border: "1px solid rgba(50, 68, 230, 0.16)",
        bgcolor: "#ffffff",
        "& .MuiTypography-subtitle1": { fontSize: "0.82rem" },
        "& .MuiTypography-subtitle2": { fontSize: "0.78rem" },
        "& .MuiTypography-body1": { fontSize: "0.75rem" },
        "& .MuiTypography-body2": { fontSize: "0.73rem" },
        "& .MuiTypography-caption": { fontSize: "0.66rem" },
        "& .MuiButton-root": { fontSize: "0.72rem" },
        ...(!isRouteFullPage && {
          transformOrigin: isMobile ? "center bottom" : "bottom right",
          "@keyframes chatbotWindowPopIn": {
            "0%": { opacity: 0, transform: "translateY(16px) scale(0.92)" },
            "100%": { opacity: 1, transform: "translateY(0) scale(1)" },
          },
          animation: "chatbotWindowPopIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) both",
          "@media (prefers-reduced-motion: reduce)": {
            animation: "none",
          },
        }),
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: 1.8,
          py: 1.15,
          background: "linear-gradient(135deg, #1d2ebd 0%, #3244e6 55%, #384aff 100%)",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          flexShrink: 0,
        }}
      >
        <Stack direction="row" spacing={1.1} alignItems="center" sx={{ flex: 1, minWidth: 0, overflow: "hidden" }}>
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            variant="dot"
            sx={{
              flexShrink: 0,
              "& .MuiBadge-badge": {
                bgcolor: "#10b981",
                boxShadow: "0 0 0 2px #3244e6",
              },
            }}
          >
            <Avatar
              src="/ai-loan-advisor-logo.webp"
              alt="F2Fintech AI"
              sx={{
                bgcolor: "#ffffff",
                width: 36,
                height: 36,
                border: "1.5px solid rgba(255,255,255,0.85)",
                "& img": { objectFit: "contain" },
              }}
            />
          </Badge>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography variant="subtitle2" fontWeight={700} noWrap sx={{ lineHeight: 1.2, fontSize: "0.82rem" }}>
              F2Fintech AI
            </Typography>
            <Typography variant="caption" sx={{ display: "block", opacity: 0.88, fontSize: "0.64rem" }} noWrap>
              24/7 Verified Advisory
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={0.5} alignItems="center" sx={{ flexShrink: 0 }}>
          <Tooltip title="New Conversation">
            <IconButton
              size="small"
              onClick={() => initSession({ forceNew: true })}
              sx={{ color: "#ffffff" }}
            >
              <Refresh fontSize="small" />
            </IconButton>
          </Tooltip>

          {!isRouteFullPage && !isMobile && (
            <Tooltip title={isExpanded ? "Compact view" : "Expand view"}>
              <IconButton
                size="small"
                onClick={() => setIsExpanded((prev) => !prev)}
                sx={{ color: "#ffffff" }}
              >
                {isExpanded ? <CloseFullscreen fontSize="small" /> : <OpenInFull fontSize="small" />}
              </IconButton>
            </Tooltip>
          )}

          {!isRouteFullPage && (
            <Tooltip title="Close">
              <IconButton
                size="small"
                aria-label="Close chatbot"
                onClick={() => setIsOpen(false)}
                sx={{
                  width: 28,
                  height: 28,
                  bgcolor: "#ef4444",
                  color: "#ffffff",
                  border: "1px solid rgba(255, 255, 255, 0.35)",
                  "@keyframes chatbotCloseBlink": {
                    "0%, 100%": {
                      opacity: 1,
                      transform: "scale(1)",
                      boxShadow: "0 0 0 0 rgba(239, 68, 68, 0.75)",
                      bgcolor: "#ef4444",
                    },
                    "50%": {
                      opacity: 0.72,
                      transform: "scale(1.08)",
                      boxShadow: "0 0 0 6px rgba(239, 68, 68, 0)",
                      bgcolor: "#f87171",
                    },
                  },
                  animation: "chatbotCloseBlink 1.4s ease-in-out infinite",
                  "&:hover": {
                    animation: "none",
                    opacity: 1,
                    bgcolor: "#dc2626",
                  },
                  "@media (prefers-reduced-motion: reduce)": {
                    animation: "none",
                  },
                }}
              >
                <Close sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}
        </Stack>
      </Box>

      {/* Body Wrapper (Messages + Bottom Strip + Composer + Lead Gate Overlay) */}
      <Box
        sx={{
          position: "relative",
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Active Application Progress Stepper */}
      {activeStepIndex >= 0 && (
        <Box
          sx={{
            px: { xs: 0.75, sm: 1.5 },
            py: 0.9,
            bgcolor: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
            overflowX: "auto",
          }}
        >
          <Stepper
            activeStep={activeStepIndex}
            alternativeLabel
            sx={{
              minWidth: 0,
              "& .MuiStep-root": { px: { xs: 0.25, sm: 0.75 } },
              "& .MuiStepLabel-label": {
                fontSize: { xs: "0.54rem", sm: "0.62rem" },
                mt: 0.3,
                lineHeight: 1.15,
              },
              "& .MuiStepIcon-root": { fontSize: { xs: "1.15rem", sm: "1.4rem" } },
              "& .MuiStepIcon-root.Mui-active, & .MuiStepIcon-root.Mui-completed": {
                color: "#3244e6",
              },
            }}
          >
            {STEP_LABELS.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>
      )}

      {/* Messages Area */}
      <Box
        ref={messagesContainerRef}
        onWheel={() => {
          pendingAnchorKeyRef.current = null;
        }}
        onTouchStart={() => {
          pendingAnchorKeyRef.current = null;
        }}
        sx={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          px: { xs: 1.5, sm: 2 },
          py: 2,
          bgcolor: "#f8fafc",
        }}
      >
        {initError && (
          <Alert severity="warning" sx={{ mb: 1.5, borderRadius: 2, fontSize: "0.8rem" }}>
            {initError}
          </Alert>
        )}

        {messages.length === 0 && <ChatWelcome />}

        <Stack spacing={1.5}>
          {messages.map((msg, msgIdx) => {
            const isUser = msg.from === "user";
            if (!isUser && msg.isStreaming && !msg.text) {
              return null;
            }
            const msgKey = msg.clientKey || msg.id;
            const visibleText = !isUser && hasComparisonCardPayload(msg.uiPayloads) ? "" : msg.text;
            const hasVisibleText = Boolean(String(visibleText || "").trim());
            const showTextBubble = isUser || msg.isStreaming || hasVisibleText;
            const prevMsg = msgIdx > 0 ? messages[msgIdx - 1] : null;
            const suppressPageNavigation =
              !isUser &&
              (Boolean(msg.hidePageNavigation) ||
                isLoanApplicationContext({
                  userText: prevMsg?.from === "user" ? prevMsg.text : "",
                  intent: msg.intent,
                  uiPayloads: msg.uiPayloads,
                }));
            const renderedPayloads =
              !isUser && Array.isArray(msg.uiPayloads)
                ? msg.uiPayloads
                    .map((p, idx) => renderUiPayload(p, idx, { suppressPageNavigation }))
                    .filter(Boolean)
                : [];
            const isGatedBlurred = Boolean(
              msg.gatedCategory && pendingLeadGate?.msgId === msgKey && !searchLeadProfile?.phone
            );
            return (
              <Box
                key={msgKey}
                ref={
                  !isUser
                    ? (el) => {
                        if (el) botMsgRefs.current.set(msgKey, el);
                        else botMsgRefs.current.delete(msgKey);
                      }
                    : undefined
                }
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: isUser ? "flex-end" : "flex-start",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: isUser ? "flex-end" : "flex-start",
                    ...(isGatedBlurred && {
                      filter: "blur(5.5px)",
                      opacity: 0.58,
                      pointerEvents: "none",
                      userSelect: "none",
                    }),
                    transition: "filter 0.25s ease, opacity 0.25s ease",
                  }}
                >
                  {showTextBubble && (
                    <Box
                      sx={{
                        maxWidth: isUser ? "82%" : "98%",
                        width: isUser ? "auto" : "100%",
                        px: isUser ? 1.45 : 1.6,
                        py: isUser ? 0.9 : 1.2,
                        borderRadius: isUser ? "14px 14px 4px 14px" : "12px",
                        bgcolor: isUser ? "#3244e6" : "#ffffff",
                        color: isUser ? "#ffffff" : "#0f172a",
                        border: isUser ? "none" : "1px solid #e2e8f0",
                        boxShadow: isUser
                          ? "0 4px 12px rgba(50, 68, 230, 0.2)"
                          : "0 2px 10px rgba(15, 23, 42, 0.04)",
                        wordBreak: "break-word",
                        fontSize: "0.75rem",
                        lineHeight: 1.48,
                      }}
                    >
                      {isUser ? (
                        msg.text
                      ) : (
                        <>
                          <ChatMessageContent text={visibleText} />
                          {msg.isStreaming && (
                            <Box
                              component="span"
                              aria-hidden="true"
                              sx={{
                                display: "inline-block",
                                width: 7,
                                height: 14,
                                ml: 0.5,
                                verticalAlign: "text-bottom",
                                borderRadius: "2px",
                                bgcolor: "#3244e6",
                                "@keyframes chatbotCursorBlink": {
                                  "0%, 49%": { opacity: 1 },
                                  "50%, 100%": { opacity: 0.15 },
                                },
                                animation: "chatbotCursorBlink 0.9s infinite",
                              }}
                            />
                          )}
                        </>
                      )}
                    </Box>
                  )}

                  {renderedPayloads.length > 0 && (
                    <Box sx={{ width: "100%", mt: showTextBubble ? 0.5 : 0 }}>
                      {renderedPayloads}
                    </Box>
                  )}
                </Box>

                {!isUser && typeof msg.id === "number" && (
                  <Stack direction="row" spacing={0.4} sx={{ mt: 0.4, ml: 0.5 }}>
                    <IconButton
                      size="small"
                      onClick={() => handleFeedback(msg.id, 1)}
                      sx={{ p: 0.3, color: msg.feedbackRating === 1 ? "#10b981" : "#94a3b8" }}
                    >
                      {msg.feedbackRating === 1 ? (
                        <ThumbUp sx={{ fontSize: 14 }} />
                      ) : (
                        <ThumbUpOffAlt sx={{ fontSize: 14 }} />
                      )}
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleFeedback(msg.id, -1)}
                      sx={{ p: 0.3, color: msg.feedbackRating === -1 ? "#ef4444" : "#94a3b8" }}
                    >
                      {msg.feedbackRating === -1 ? (
                        <ThumbDown sx={{ fontSize: 14 }} />
                      ) : (
                        <ThumbDownOffAlt sx={{ fontSize: 14 }} />
                      )}
                    </IconButton>
                  </Stack>
                )}
              </Box>
            );
          })}

          {isLoading && !hasActiveStreamingText && (
            <Stack direction="row" spacing={1} alignItems="center" sx={{ pl: 1 }}>
              <CircularProgress size={14} sx={{ color: "#3244e6" }} />
              <Typography variant="caption" color="#64748b" fontWeight={600} sx={{ fontSize: "0.68rem" }}>
                {streamingStatus || "Checking verified F2Fintech data..."}
              </Typography>
            </Stack>
          )}
        </Stack>

        <div ref={messagesEndRef} />
      </Box>

      {/* Explore Verified Categories (Bottom Quick Strip) */}
      <Box
        sx={{
          px: 1.8,
          pt: 1.25,
          pb: 1,
          bgcolor: "#ffffff",
          borderTop: "1px solid #e2e8f0",
          flexShrink: 0,
        }}
      >
        <Stack direction="row" spacing={0.65} alignItems="center" sx={{ mb: 0.9 }}>
          <AutoAwesome sx={{ fontSize: 14, color: "#2563eb" }} />
          <Typography
            variant="caption"
            sx={{ fontWeight: 600, color: "#475569", fontSize: "0.71rem", lineHeight: 1.1 }}
          >
            Explore Verified Categories:
          </Typography>
        </Stack>
        <Box
          onWheel={(e) => {
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
              e.currentTarget.scrollLeft += e.deltaY;
            }
          }}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.85,
            overflowX: "auto",
            flexWrap: "nowrap",
            pb: 1.05,
            "&::-webkit-scrollbar": { height: 6 },
            "&::-webkit-scrollbar-track": { bgcolor: "#f1f5f9", borderRadius: 999 },
            "&::-webkit-scrollbar-thumb": { bgcolor: "#cbd5e1", borderRadius: 999 },
            "&::-webkit-scrollbar-thumb:hover": { bgcolor: "#94a3b8" },
          }}
        >
          {BOTTOM_SUGGESTED_ITEMS.map((item) => (
            <Chip
              key={item.id}
              size="small"
              clickable={!isLoading}
              disabled={isLoading}
              label={item.label}
              onClick={() =>
                item.topicId
                  ? handleSelectCategory(item.topicId)
                  : sendMessageText(item.prompt)
              }
              sx={{
                flexShrink: 0,
                height: 30,
                borderRadius: "999px",
                bgcolor: "#ffffff",
                color: "#1d4ed8",
                fontWeight: 600,
                fontSize: "0.7rem",
                border: "1px solid rgba(37, 99, 235, 0.34)",
                "& .MuiChip-label": { px: 1.4 },
                "&:hover": {
                  bgcolor: "#eff6ff",
                  borderColor: "#2563eb",
                },
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Input Area */}
      <Box
        sx={{
          px: 1.8,
          pt: 1.25,
          pb: 1.5,
          bgcolor: "#ffffff",
          borderTop: "1px solid #e2e8f0",
          flexShrink: 0,
        }}
      >
        <TextField
          fullWidth
          multiline
          maxRows={3}
          size="small"
          placeholder="Choose an option or ask anything..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessageText(inputValue);
            }
          }}
          disabled={isLoading}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  aria-label="Send message"
                  onClick={() => sendMessageText(inputValue)}
                  disabled={!inputValue.trim() || isLoading}
                  sx={{
                    p: 0.6,
                    mr: -0.25,
                    color: inputValue.trim() && !isLoading ? "#2563eb" : "#94a3b8",
                    "&:hover": {
                      bgcolor: "rgba(37, 99, 235, 0.08)",
                      color: "#1d4ed8",
                    },
                    "&.Mui-disabled": { color: "#cbd5e1" },
                  }}
                >
                  <SendOutlined sx={{ fontSize: 18 }} />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              minHeight: 44,
              borderRadius: "14px",
              bgcolor: "#ffffff",
              fontSize: "0.75rem",
              py: 0.95,
              pl: 1.6,
              pr: 1.1,
              "& fieldset": {
                borderColor: "#cbd5e1",
                transition: "border-color 0.2s ease, box-shadow 0.2s ease",
              },
              "&:hover fieldset": {
                borderColor: "#94a3b8",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#2563eb",
                borderWidth: "1.5px",
              },
              "&.Mui-focused": {
                boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.08)",
              },
            },
            "& .MuiInputBase-input": {
              fontSize: "0.75rem",
              lineHeight: 1.45,
            },
            "& .MuiInputBase-input::placeholder": {
              color: "#94a3b8",
              opacity: 1,
              fontSize: "0.75rem",
            },
          }}
        />
      </Box>

        {/* Name & Mobile Gate Popup for Loans / Cards */}
        {pendingLeadGate && !searchLeadProfile?.phone && (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 25,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: 2,
              bgcolor: "rgba(15, 23, 42, 0.18)",
              backdropFilter: "blur(2px)",
            }}
          >
            <Paper
              component="form"
              onSubmit={handleSubmitLeadGate}
              elevation={8}
              sx={{
                position: "relative",
                overflow: "hidden",
                width: "100%",
                maxWidth: 312,
                borderRadius: "18px",
                bgcolor: "#ffffff",
                border: "1px solid rgba(50, 68, 230, 0.18)",
                boxShadow: "0 20px 48px rgba(15, 23, 42, 0.24)",
                p: 2.2,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: "linear-gradient(90deg, #1d2ebd 0%, #3244e6 52%, #0ea5e9 100%)",
                },
              }}
            >
              <Stack spacing={1.25}>
                <Stack direction="row" spacing={0.8} alignItems="center">
                  <Box
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: "9px",
                      bgcolor: "#eef2ff",
                      color: "#3244e6",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <AutoAwesome sx={{ fontSize: 15 }} />
                  </Box>
                  <Box>
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 800, color: "#0f172a", fontSize: "0.8rem", lineHeight: 1.2 }}
                    >
                      {pendingLeadGate.category === "cards"
                        ? "Unlock Credit Card Options"
                        : "Unlock Loan Options"}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ display: "block", color: "#64748b", fontSize: "0.66rem", mt: 0.2 }}
                    >
                      Enter your name & number to continue
                    </Typography>
                  </Box>
                </Stack>

                <TextField
                  size="small"
                  fullWidth
                  autoFocus
                  label="Full Name"
                  placeholder="Enter your full name"
                  value={leadGateName}
                  onChange={(e) => {
                    setLeadGateName(e.target.value);
                    if (leadGateError) setLeadGateError("");
                  }}
                  disabled={isSubmittingLeadGate}
                  sx={{
                    "& .MuiOutlinedInput-root": { borderRadius: 2, fontSize: "0.75rem" },
                    "& .MuiInputLabel-root": { fontSize: "0.74rem" },
                  }}
                />

                <TextField
                  size="small"
                  fullWidth
                  label="Mobile Number"
                  placeholder="10-digit mobile number"
                  value={leadGatePhone}
                  onChange={(e) => {
                    setLeadGatePhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                    if (leadGateError) setLeadGateError("");
                  }}
                  inputProps={{ maxLength: 10, inputMode: "numeric" }}
                  disabled={isSubmittingLeadGate}
                  sx={{
                    "& .MuiOutlinedInput-root": { borderRadius: 2, fontSize: "0.75rem" },
                    "& .MuiInputLabel-root": { fontSize: "0.74rem" },
                  }}
                />

                {leadGateError && (
                  <Alert severity="error" sx={{ py: 0.2, borderRadius: 1.5, fontSize: "0.68rem" }}>
                    {leadGateError}
                  </Alert>
                )}

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disableElevation
                  disabled={isSubmittingLeadGate}
                  sx={{
                    mt: 0.4,
                    py: 0.85,
                    borderRadius: 2,
                    bgcolor: "#3244e6",
                    fontWeight: 700,
                    fontSize: "0.74rem",
                    textTransform: "none",
                    "&:hover": { bgcolor: "#1d2ebd" },
                  }}
                >
                  {isSubmittingLeadGate ? (
                    <CircularProgress size={16} sx={{ color: "#ffffff" }} />
                  ) : (
                    "Continue"
                  )}
                </Button>
              </Stack>
            </Paper>
          </Box>
        )}
      </Box>
    </Paper>
  );

  if (isRouteFullPage) {
    return (
      <Container maxWidth="md" sx={{ py: { xs: 2, md: 4 } }}>
        {chatWindowContent}
      </Container>
    );
  }

  return (
    <Box
      sx={{
        position: "fixed",
        bottom: isOpen
          ? isMobile
            ? 0
            : 20
          : isHomePage
            ? { xs: "40px", md: "50px", lg: "10px" }
            : { xs: 20, md: 24 },
        right: isOpen
          ? isMobile
            ? 0
            : 20
          : isHomePage
            ? { xs: "87px", sm: "92px", md: "102px", lg: "107px" }
            : { xs: 20, md: 24 },
        zIndex: 2500,
      }}
    >
      {isOpen ? (
        chatWindowContent
      ) : (
        <ChatbotLauncher
          onOpen={handleOpenLauncher}
          onDismissTeaser={handleDismissTeaser}
          showTeaser={showLauncherTeaser}
          isTeaserClosing={isTeaserClosing}
          isHomePage={isHomePage}
        />
      )}
    </Box>
  );
}

ChatbotWidget.propTypes = {
  fullPage: PropTypes.bool,
};

