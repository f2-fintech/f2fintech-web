import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Package,
  PackageCheck,
  RefreshCw,
  Search,
  ShoppingCart,
  Truck,
  XCircle,
} from "lucide-react";
import { trackEBadgeOrder } from "../../apis/EBadgeAPI";
import { EBADGE_CSS } from "./ebadgeConstants";
import { CursorNeonAura } from "./ebadgeShared";

const DEFAULT_SPEEDPOST_URL =
  "https://www.indiapost.gov.in/_layouts/15/dop.portal.tracking/trackconsignment.aspx";

const PROGRESS_STEPS = [
  {
    key: "placed",
    label: "Order Placed",
    caption: "Order received & confirmed",
    Icon: PackageCheck,
  },
  {
    key: "packing",
    label: "Packing",
    caption: "Quality check & box packing",
    Icon: Package,
  },
  {
    key: "dispatched",
    label: "Dispatched",
    caption: "Handed to India Post Speed Post",
    Icon: Truck,
  },
  {
    key: "delivered",
    label: "Delivered",
    caption: "Delivered to your doorstep",
    Icon: CheckCircle2,
  },
];

const TIER_LABELS = {
  single: "Single Pack (1 eBadge)",
  duo: "Duo Saver Pack (2 eBadges)",
  bulk: "Bulk Pack",
};

function resolveStageIndex(order) {
  if (!order) return 0;
  if (typeof order.tracking_stage === "number") return order.tracking_stage;
  const s = String(order.order_status || "").toUpperCase();
  if (s === "CANCELLED") return -1;
  if (s === "DELIVERED") return 3;
  if (s === "DISPATCHED" || s === "SHIPPED") return 2;
  if (s === "PACKING" || s === "PROCESSING") return 1;
  return 0;
}

function formatReadableStatus(orderStatus) {
  const s = String(orderStatus || "CONFIRMED").toUpperCase();
  if (s === "PROCESSING") return "Packing";
  if (s === "SHIPPED") return "Dispatched";
  if (s === "CONFIRMED" || s === "PENDING") return "Order Placed";
  return s.charAt(0) + s.slice(1).toLowerCase();
}

function formatDateDisplay(value, includeTime = false) {
  if (!value) return "";
  const str = String(value).trim();
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
  if (dateOnlyMatch) {
    const [, y, m, d] = dateOnlyMatch;
    const dt = new Date(Number(y), Number(m) - 1, Number(d));
    return dt.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }
  const parsed = new Date(str);
  if (Number.isNaN(parsed.getTime())) return str;
  return includeTime
    ? parsed.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : parsed.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
}

export default function EBadgeTrack() {
  const navigate = useNavigate();
  const { orderId: paramOrderId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQuery = useMemo(() => {
    return (
      paramOrderId ||
      searchParams.get("order_id") ||
      searchParams.get("q") ||
      ""
    ).trim();
  }, [paramOrderId, searchParams]);

  const [queryInput, setQueryInput] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [matchedOrders, setMatchedOrders] = useState([]);
  const [activeOrder, setActiveOrder] = useState(null);
  const [copiedTracking, setCopiedTracking] = useState(false);

  const performLookup = useCallback(
    async (rawTerm, updateUrl = false) => {
      const cleaned = String(rawTerm || "").trim();
      if (!cleaned) {
        setErrorMsg(
          "Please enter your Order ID, Speed Post tracking number, registered email, or phone number."
        );
        return;
      }

      setLoading(true);
      setErrorMsg("");
      setCopiedTracking(false);

      if (updateUrl) {
        setSearchParams({ order_id: cleaned }, { replace: true });
      }

      try {
        const res = await trackEBadgeOrder(cleaned);
        const primary = res.data?.data || null;
        const list = Array.isArray(res.data?.orders)
          ? res.data.orders
          : primary
            ? [primary]
            : [];

        if (!primary) {
          setMatchedOrders([]);
          setActiveOrder(null);
          setErrorMsg("No eBadge order found matching that reference.");
        } else {
          setMatchedOrders(list);
          setActiveOrder(primary);
        }
      } catch (err) {
        setMatchedOrders([]);
        setActiveOrder(null);
        const serverMsg = err?.response?.data?.message;
        setErrorMsg(
          serverMsg ||
            "Could not find an order matching that Order ID, tracking number, email, or phone."
        );
      } finally {
        setLoading(false);
      }
    },
    [setSearchParams]
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (initialQuery) {
      setQueryInput(initialQuery);
      performLookup(initialQuery, false);
    }
  }, [initialQuery, performLookup]);

  const handleSubmit = (e) => {
    e.preventDefault();
    performLookup(queryInput, true);
  };

  const handleCopyTracking = async (value) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedTracking(true);
      setTimeout(() => setCopiedTracking(false), 2000);
    } catch {
      setCopiedTracking(false);
    }
  };

  const stageIndex = resolveStageIndex(activeOrder);
  const isCancelled = stageIndex === -1;
  const speedPostUrl = activeOrder?.tracking_url || DEFAULT_SPEEDPOST_URL;
  const destinationLine = [activeOrder?.city, activeOrder?.state, activeOrder?.pincode]
    .filter(Boolean)
    .join(", ");

  return (
    <div
      className="ebadge-root"
      style={{ minHeight: "calc(100vh - 80px)", background: "#F8FAFF" }}
    >
      <style>{`
        ${EBADGE_CSS}
        .ebadge-track-stepper {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          position: relative;
        }
        .ebadge-track-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }
        @media (max-width: 768px) {
          .ebadge-track-stepper {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          .ebadge-track-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
      <CursorNeonAura />

      <section
        className="ebadge-hero-bg ebadge-grid-bg"
        style={{
          position: "relative",
          zIndex: 2,
          padding:
            "clamp(28px, 4vw, 48px) clamp(16px, 4vw, 48px) clamp(56px, 7vw, 88px)",
        }}
      >
        <div style={{ maxWidth: 980, margin: "0 auto", position: "relative" }}>
          {/* Top nav actions */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
              marginBottom: 24,
            }}
          >
            <Link
              to="/ebadge"
              onClick={(e) => {
                e.preventDefault();
                navigate("/ebadge");
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 16px",
                borderRadius: 999,
                border: "1px solid rgba(15,23,42,0.12)",
                background: "#FFFFFF",
                color: "#0F172A",
                fontFamily: "'Poppins', sans-serif",
                fontSize: "0.82rem",
                fontWeight: 600,
                textDecoration: "none",
                boxShadow: "0 2px 8px rgba(15,23,42,0.05)",
              }}
            >
              <ArrowLeft size={16} /> Back to eBadge
            </Link>

            <Link
              to="/ebadge/buy"
              className="ebadge-btn-primary"
              style={{ padding: "8px 18px", fontSize: "0.82rem" }}
            >
              <ShoppingCart size={15} /> Order eBadge
            </Link>
          </div>

          {/* Page Header */}
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <span
              className="ebadge-section-tag"
              style={{
                background: "rgba(41,98,255,0.08)",
                color: "#2962FF",
                marginBottom: 12,
                display: "inline-block",
              }}
            >
              India Post Speed Post Tracking
            </span>
            <h1
              className="ebadge-display"
              style={{
                fontSize: "clamp(1.9rem, 4vw, 3rem)",
                fontWeight: 800,
                margin: "0 0 12px",
              }}
            >
              <span className="ebadge-wave-banner">
                Track Your eBadge Order
              </span>
            </h1>
            <p
              style={{
                color: "#64748B",
                fontSize: "0.98rem",
                maxWidth: 580,
                margin: "0 auto",
              }}
            >
              Enter your Order ID, Speed Post tracking number, email, or mobile
              number to view real-time packing, dispatch, location, and delivery
              updates.
            </p>
          </div>

          {/* Search Card */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="ebadge-glass"
            style={{
              padding: "clamp(16px, 3vw, 24px)",
              background: "#FFFFFF",
              boxShadow: "0 12px 36px rgba(15,23,42,0.07)",
              marginBottom: 26,
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                alignItems: "stretch",
              }}
            >
              <div style={{ flex: "1 1 280px", position: "relative" }}>
                <Search
                  size={18}
                  style={{
                    position: "absolute",
                    left: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#64748B",
                    pointerEvents: "none",
                  }}
                />
                <input
                  type="text"
                  className="ebadge-form-input"
                  value={queryInput}
                  onChange={(e) => setQueryInput(e.target.value)}
                  placeholder="e.g. EBDG-20261208-1234, EM123456789IN, email or phone"
                  style={{ paddingLeft: 42, height: "100%", minHeight: 46 }}
                  aria-label="Order ID, Speed Post tracking number, email, or phone number"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="ebadge-btn-primary"
                style={{
                  minHeight: 46,
                  padding: "11px 24px",
                  fontSize: "0.92rem",
                  opacity: loading ? 0.75 : 1,
                }}
              >
                <Search size={16} />
                {loading ? "Searching..." : "Track Order"}
              </button>
            </div>

            {errorMsg && (
              <div
                style={{
                  marginTop: 14,
                  padding: "11px 14px",
                  borderRadius: 10,
                  background: "#FEF2F2",
                  border: "1px solid #FECACA",
                  color: "#B91C1C",
                  fontSize: "0.86rem",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <XCircle size={17} style={{ flexShrink: 0 }} />
                <span>{errorMsg}</span>
              </div>
            )}
          </motion.form>

          {/* Multiple orders switcher when searching by email/phone */}
          {matchedOrders.length > 1 && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 8,
                marginBottom: 18,
              }}
            >
              <span
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  color: "#475569",
                  marginRight: 4,
                }}
              >
                Matching Orders ({matchedOrders.length}):
              </span>
              {matchedOrders.map((ord) => {
                const isSelected = activeOrder?.order_id === ord.order_id;
                return (
                  <button
                    key={ord.order_id}
                    type="button"
                    onClick={() => setActiveOrder(ord)}
                    style={{
                      padding: "6px 13px",
                      borderRadius: 999,
                      border: isSelected
                        ? "1px solid #2962FF"
                        : "1px solid #CBD5E1",
                      background: isSelected ? "#2962FF" : "#FFFFFF",
                      color: isSelected ? "#FFFFFF" : "#334155",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {ord.order_id} ({formatReadableStatus(ord.order_status)})
                  </button>
                );
              })}
            </div>
          )}

          {/* Tracking Result Panel */}
          {activeOrder && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="ebadge-glass"
              style={{
                background: "#FFFFFF",
                padding: "clamp(20px, 3.5vw, 34px)",
                boxShadow: "0 16px 46px rgba(15,23,42,0.08)",
              }}
            >
              {/* Summary Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 16,
                  paddingBottom: 20,
                  borderBottom: "1px solid #E2E8F0",
                  marginBottom: 26,
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 10,
                      marginBottom: 6,
                    }}
                  >
                    <span
                      className="ebadge-mono"
                      style={{
                        fontSize: "1.05rem",
                        fontWeight: 800,
                        color: "#1E3A8A",
                      }}
                    >
                      {activeOrder.order_id}
                    </span>
                    <span
                      style={{
                        padding: "4px 12px",
                        borderRadius: 999,
                        fontSize: "0.75rem",
                        fontWeight: 800,
                        background: isCancelled
                          ? "#FEE2E2"
                          : stageIndex === 3
                            ? "#D1FAE5"
                            : "#DBEAFE",
                        color: isCancelled
                          ? "#B91C1C"
                          : stageIndex === 3
                            ? "#047857"
                            : "#1D4ED8",
                      }}
                    >
                      {formatReadableStatus(activeOrder.order_status)}
                    </span>
                  </div>
                  <div style={{ fontSize: "0.88rem", color: "#475569" }}>
                    <strong>
                      {[activeOrder.firstname, activeOrder.lastname]
                        .filter(Boolean)
                        .join(" ") || "Customer"}
                    </strong>{" "}
                    ·{" "}
                    {TIER_LABELS[activeOrder.tier_id] || "F2-fintech eBadge"} (Qty:{" "}
                    {activeOrder.quantity || 1}) ·{" "}
                    <strong>
                      ₹
                      {Number(activeOrder.total_amount || 0).toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "#64748B",
                      marginTop: 4,
                    }}
                  >
                    Placed on {formatDateDisplay(activeOrder.created_at, true)}
                    {activeOrder.updated_at &&
                      ` · Last updated ${formatDateDisplay(activeOrder.updated_at, true)}`}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => performLookup(activeOrder.order_id, false)}
                  disabled={loading}
                  className="ebadge-btn-ghost"
                  style={{
                    padding: "8px 15px",
                    fontSize: "0.82rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <RefreshCw size={15} /> Refresh Status
                </button>
              </div>

              {/* Order Progress Stepper */}
              {isCancelled ? (
                <div
                  style={{
                    padding: "16px 18px",
                    borderRadius: 12,
                    background: "#FEF2F2",
                    border: "1px solid #FECACA",
                    color: "#991B1B",
                    marginBottom: 24,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <XCircle size={22} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>
                      This order has been marked as Cancelled
                    </div>
                    <div style={{ fontSize: "0.84rem", opacity: 0.9 }}>
                      Need assistance? Contact info@f2fintech.com or call +91
                      81300 60135 with your Order ID.
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ marginBottom: 28 }}>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "#64748B",
                      marginBottom: 14,
                    }}
                  >
                    Order Progress
                  </div>
                  <div className="ebadge-track-stepper">
                    {PROGRESS_STEPS.map((step, idx) => {
                      const StepIcon = step.Icon;
                      const isDone = idx < stageIndex || (idx === 3 && stageIndex === 3);
                      const isCurrent = idx === stageIndex && stageIndex < 3;
                      const isReached = idx <= stageIndex;

                      return (
                        <div
                          key={step.key}
                          style={{
                            position: "relative",
                            padding: "16px 14px",
                            borderRadius: 14,
                            border: isCurrent
                              ? "2px solid #2962FF"
                              : isReached
                                ? "1px solid #BFDBFE"
                                : "1px solid #E2E8F0",
                            background: isCurrent
                              ? "rgba(41,98,255,0.06)"
                              : isDone
                                ? "#F0FDF4"
                                : "#F8FAFC",
                            transition: "all 0.25s ease",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 10,
                              marginBottom: 8,
                            }}
                          >
                            <div
                              style={{
                                width: 34,
                                height: 34,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                                background: isDone
                                  ? "#10B981"
                                  : isCurrent
                                    ? "#2962FF"
                                    : "#E2E8F0",
                                color: isReached ? "#FFFFFF" : "#64748B",
                                boxShadow: isCurrent
                                  ? "0 4px 14px rgba(41,98,255,0.35)"
                                  : "none",
                              }}
                            >
                              {isDone ? <Check size={17} /> : <StepIcon size={17} />}
                            </div>
                            <span
                              style={{
                                fontSize: "0.72rem",
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.05em",
                                color: isDone
                                  ? "#047857"
                                  : isCurrent
                                    ? "#2962FF"
                                    : "#94A3B8",
                              }}
                            >
                              {isDone
                                ? "Completed"
                                : isCurrent
                                  ? "In Progress"
                                  : "Upcoming"}
                            </span>
                          </div>
                          <div
                            style={{
                              fontWeight: 700,
                              fontSize: "0.94rem",
                              color: isReached ? "#0F172A" : "#64748B",
                              marginBottom: 2,
                            }}
                          >
                            {step.label}
                          </div>
                          <div
                            style={{
                              fontSize: "0.78rem",
                              color: isReached ? "#475569" : "#94A3B8",
                              lineHeight: 1.4,
                            }}
                          >
                            {step.caption}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Shipment Details Cards */}
              <div className="ebadge-track-grid" style={{ marginBottom: 24 }}>
                <div
                  style={{
                    padding: "16px 18px",
                    borderRadius: 12,
                    border: "1px solid #E2E8F0",
                    background: "#F8FAFF",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      color: "#64748B",
                      marginBottom: 6,
                    }}
                  >
                    <MapPin size={15} style={{ color: "#2962FF" }} />
                    Current Shipment Location
                  </div>
                  <div
                    style={{
                      fontSize: "1.02rem",
                      fontWeight: 700,
                      color: "#0F172A",
                    }}
                  >
                    {activeOrder.shipment_location ||
                      (stageIndex >= 2
                        ? "In Transit via India Post Speed Post"
                        : "F2 Fintech Dispatch Center, Noida")}
                  </div>
                  {destinationLine && (
                    <div
                      style={{
                        fontSize: "0.8rem",
                        color: "#64748B",
                        marginTop: 4,
                      }}
                    >
                      Destination: {destinationLine}
                    </div>
                  )}
                </div>

                <div
                  style={{
                    padding: "16px 18px",
                    borderRadius: 12,
                    border: "1px solid #E2E8F0",
                    background: "#F8FAFF",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      color: "#64748B",
                      marginBottom: 6,
                    }}
                  >
                    <Calendar size={15} style={{ color: "#2962FF" }} />
                    Expected Delivery Date
                  </div>
                  <div
                    style={{
                      fontSize: "1.02rem",
                      fontWeight: 700,
                      color: "#0F172A",
                    }}
                  >
                    {activeOrder.expected_delivery_date
                      ? formatDateDisplay(activeOrder.expected_delivery_date)
                      : stageIndex === 3
                        ? "Delivered"
                        : "Will update once dispatched"}
                  </div>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: "#64748B",
                      marginTop: 4,
                    }}
                  >
                    Courier: India Post Speed Post (Pan-India)
                  </div>
                </div>

                <div
                  style={{
                    padding: "16px 18px",
                    borderRadius: 12,
                    border: "1px solid #E2E8F0",
                    background: "#F8FAFF",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      color: "#64748B",
                      marginBottom: 6,
                    }}
                  >
                    <Truck size={15} style={{ color: "#2962FF" }} />
                    Speed Post Tracking Number
                  </div>

                  {activeOrder.tracking_number ? (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        className="ebadge-mono"
                        style={{
                          fontSize: "1.05rem",
                          fontWeight: 800,
                          color: "#1E3A8A",
                        }}
                      >
                        {activeOrder.tracking_number}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyTracking(activeOrder.tracking_number)
                        }
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          padding: "4px 10px",
                          borderRadius: 8,
                          border: "1px solid #CBD5E1",
                          background: "#FFFFFF",
                          color: copiedTracking ? "#047857" : "#334155",
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        {copiedTracking ? <Check size={13} /> : <Copy size={13} />}
                        {copiedTracking ? "Copied" : "Copy"}
                      </button>
                    </div>
                  ) : (
                    <div
                      style={{
                        fontSize: "0.92rem",
                        fontWeight: 600,
                        color: "#64748B",
                      }}
                    >
                      Consignment number will appear after dispatch
                    </div>
                  )}
                </div>

                <div
                  style={{
                    padding: "16px 18px",
                    borderRadius: 12,
                    border: "1px solid #DBEAFE",
                    background:
                      "linear-gradient(135deg, rgba(41,98,255,0.06) 0%, rgba(2,132,199,0.06) 100%)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontSize: "0.76rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "#1E3A8A",
                        marginBottom: 4,
                      }}
                    >
                      <Clock size={15} style={{ color: "#2962FF" }} />
                      Track Live Parcel
                    </div>
                    <div style={{ fontSize: "0.82rem", color: "#475569" }}>
                      {activeOrder.tracking_number
                        ? "Open official India Post consignment tracking and enter your tracking number."
                        : "Official India Post portal link is ready once your parcel is dispatched."}
                    </div>
                  </div>
                  <a
                    href={speedPostUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ebadge-btn-primary"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      padding: "10px 16px",
                      fontSize: "0.86rem",
                      textDecoration: "none",
                      width: "fit-content",
                    }}
                  >
                    Track Shipment <ExternalLink size={15} />
                  </a>
                </div>
              </div>

              <div
                style={{
                  fontSize: "0.82rem",
                  color: "#64748B",
                  textAlign: "center",
                  paddingTop: 12,
                  borderTop: "1px solid #F1F5F9",
                }}
              >
                Need help with your shipment? Contact{" "}
                <a
                  href="mailto:info@f2fintech.com"
                  style={{ color: "#2962FF", fontWeight: 600 }}
                >
                  info@f2fintech.com
                </a>{" "}
                or call <strong>+91 81300 60135</strong>.
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

