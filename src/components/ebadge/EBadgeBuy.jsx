import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { ArrowLeft, Check, ShoppingCart, Truck } from "lucide-react";
import { initiatePayUPayment } from "../../utils/payu";
import { submitEBadgeApplication } from "../../apis/EBadgeAPI";
import {
  BADGE_VIDEO_BY_ID,
  EBADGE_CSS,
  PRICING_TIERS,
  PRODUCT_IMAGES,
  usePayUReturnListener,
} from "./ebadgeConstants";
import {
  BadgePhotoMedia,
  CursorNeonAura,
  PaymentResultBanner,
} from "./ebadgeShared";

const VALID_TIERS = new Set(PRICING_TIERS.map((tier) => tier.id));

function EBadgePurchaseForm({ selectedTier, onSelectTier }) {
  const [form, setForm] = useState({ firstname: "", lastname: "", email: "", phone: "", quantity: "1", address: "", city: "", state: "", pincode: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedTier === "single") {
      setForm((f) => ({ ...f, quantity: "1" }));
    } else if (selectedTier === "duo") {
      setForm((f) => ({ ...f, quantity: "2" }));
    } else if (selectedTier === "bulk") {
      setForm((f) => ({
        ...f,
        quantity: String(Math.max(3, parseInt(f.quantity, 10) || 3)),
      }));
    }
  }, [selectedTier]);

  const PRICES = { single: 2650, duo: 2500, bulk: 2200 };
  const tierQty = {
    single: 1,
    duo: 2,
    bulk: Math.max(3, parseInt(form.quantity, 10) || 3),
  };

  const DELIVERY_CHARGE = 100;
  const qty = tierQty[selectedTier];
  const unitPrice = PRICES[selectedTier];
  const subtotal = unitPrice * qty;
  const total = subtotal + DELIVERY_CHARGE;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const isFormValid = Boolean(
    form.firstname.trim() &&
      form.email.trim() &&
      form.phone.trim() &&
      form.address.trim() &&
      form.city.trim() &&
      form.state.trim() &&
      form.pincode.trim()
  );
  const isPayDisabled = loading || !isFormValid;

  const handlePayU = async (e) => {
    e.preventDefault();
    if (!isFormValid) {
      toast.error("Please fill in all required fields including delivery address.");
      return;
    }
    setLoading(true);

    const orderId = `EBDG-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`;

    const orderPayload = {
      order_id: orderId,
      firstname: form.firstname.trim(),
      lastname: form.lastname.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      tier_id: selectedTier,
      quantity: qty,
      address_line1: form.address.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode.trim(),
    };

    try {
      toast.info("Redirecting to PayU Payment Gateway...", { autoClose: 2500 });
      await initiatePayUPayment(orderPayload);
    } catch (err) {
      console.error("[PayU eBadge] Payment initiation failed:", err);
      toast.error(
        err?.response?.data?.message ||
        err?.message ||
        "Could not connect to PayU payment gateway. Please try again."
      );
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handlePayU}>
      {/* Tier selector */}
      <div style={{ display: "flex", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
        {PRICING_TIERS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onSelectTier(t.id)}
            style={{
              flex: 1, minWidth: 100, padding: "12px 10px", borderRadius: 14, border: `2px solid ${selectedTier === t.id ? t.color : "rgba(15,23,42,0.12)"}`,
              background: selectedTier === t.id ? t.color : "#fff", color: selectedTier === t.id ? "#fff" : "#0F172A",
              fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "0.85rem", cursor: "pointer", transition: "all 0.2s ease",
            }}
          >
            <div>{t.quantity}</div>
            <div style={{ fontSize: "0.78rem", marginTop: 3, opacity: 0.85 }}>{t.price}/pc</div>
          </button>
        ))}
      </div>

      {/* Price display */}
      <div style={{ padding: "16px 20px", borderRadius: 16, background: "#F8FAFF", border: "1.5px solid rgba(41,98,255,0.2)", marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#2962FF", textTransform: "uppercase", letterSpacing: "0.1em" }}>Total Amount</div>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#0F172A" }}>₹{total.toLocaleString("en-IN")}</div>
          <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#64748B", marginTop: 2 }}>
            {qty} {qty === 1 ? "piece" : "pieces"} × ₹{unitPrice.toLocaleString("en-IN")}/pc + ₹{DELIVERY_CHARGE} Pan India Delivery
          </div>
        </div>
        {selectedTier === "bulk" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <label className="ebadge-form-label" style={{ marginBottom: 0, fontSize: "0.72rem" }}>Qty</label>
            <input
              type="number"
              name="quantity"
              min="3"
              max="100"
              value={form.quantity}
              onChange={handleChange}
              style={{ width: 72, padding: "8px 10px", borderRadius: 10, border: "2px solid #2962FF", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1rem", textAlign: "center", outline: "none" }}
            />
          </div>
        )}
      </div>

      {/* Form fields */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        {[
          { label: "First Name *", name: "firstname", type: "text", required: true },
          { label: "Last Name", name: "lastname", type: "text" },
        ].map(({ label, name, type, required }) => (
          <div key={name}>
            <label className="ebadge-form-label">{label}</label>
            <input className="ebadge-form-input" type={type} name={name} value={form[name]} onChange={handleChange} required={required} placeholder={label.replace(" *", "")} />
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        {[
          { label: "Email *", name: "email", type: "email", required: true },
          { label: "Phone *", name: "phone", type: "tel", required: true },
        ].map(({ label, name, type, required }) => (
          <div key={name}>
            <label className="ebadge-form-label">{label}</label>
            <input className="ebadge-form-input" type={type} name={name} value={form[name]} onChange={handleChange} required={required} placeholder={label.replace(" *", "")} />
          </div>
        ))}
      </div>
      <div style={{ marginBottom: 14 }}>
        <label className="ebadge-form-label">Delivery Address *</label>
        <input className="ebadge-form-input" type="text" name="address" value={form.address} onChange={handleChange} required placeholder="House / Flat / Street / Area" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 24 }}>
        {[
          { label: "City *", name: "city", required: true },
          { label: "State *", name: "state", required: true },
          { label: "Pincode *", name: "pincode", required: true },
        ].map(({ label, name, required }) => (
          <div key={name}>
            <label className="ebadge-form-label">{label}</label>
            <input className="ebadge-form-input" type="text" name={name} value={form[name]} onChange={handleChange} required={required} placeholder={label.replace(" *", "")} />
          </div>
        ))}
      </div>

      <motion.button
        type="submit"
        disabled={isPayDisabled}
        whileTap={isPayDisabled ? undefined : { scale: 0.97 }}
        style={{
          width: "100%",
          padding: "18px 32px",
          borderRadius: 999,
          border: "none",
          background: isPayDisabled ? "#94A3B8" : "linear-gradient(135deg, #2962FF, #1D4ED8)",
          color: "#fff",
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: "1.02rem",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          cursor: isPayDisabled ? "not-allowed" : "pointer",
          boxShadow: isPayDisabled ? "none" : "0 10px 28px rgba(41,98,255,0.3)",
          opacity: isPayDisabled ? 0.75 : 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          transition: "all 0.2s ease",
        }}
      >
        {loading ? "Processing..." : (<><ShoppingCart size={20} /> Pay ₹{total.toLocaleString("en-IN")} via PayU</>)}
      </motion.button>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginTop: 16, flexWrap: "wrap" }}>
        {["🔒 Secure Payment", "✅ PayU Powered", "🚚 ₹100 Pan India Delivery"].map((item) => (
          <span key={item} style={{ fontSize: "0.78rem", fontWeight: 600, color: "#64748B" }}>{item}</span>
        ))}
      </div>
    </form>
  );
}
EBadgePurchaseForm.propTypes = {
  selectedTier: PropTypes.string.isRequired,
  onSelectTier: PropTypes.func.isRequired,
};

function EBadgeApplicationForm() {
  const [appForm, setAppForm] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    quantity_required: "10",
    use_case: "corporate",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedAppId, setSubmittedAppId] = useState(null);

  const handleChange = (e) => setAppForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!appForm.name.trim() || !appForm.email.trim() || !appForm.phone.trim()) {
      toast.error("Please fill in your name, email, and phone number.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await submitEBadgeApplication({
        name: appForm.name.trim(),
        email: appForm.email.trim(),
        phone: appForm.phone.trim(),
        organization: appForm.organization.trim(),
        quantity_required: parseInt(appForm.quantity_required, 10) || 1,
        use_case: appForm.use_case,
        message: appForm.message.trim(),
      });
      const appId = res?.data?.data?.application_id || "Submitted";
      setSubmittedAppId(appId);
      toast.success("Application submitted! Our team will contact you shortly.");
      setAppForm({
        name: "",
        email: "",
        phone: "",
        organization: "",
        quantity_required: "10",
        use_case: "corporate",
        message: "",
      });
    } catch (err) {
      console.error("[eBadge Application Error]:", err);
      toast.error(err?.response?.data?.message || "Could not submit application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedAppId) {
    return (
      <div style={{ textAlign: "center", padding: "48px 20px" }}>
        <div style={{ fontSize: "2.8rem", marginBottom: 12 }}>✅</div>
        <h4 style={{ margin: "0 0 8px", fontSize: "1.3rem", fontWeight: 800, color: "#0F172A" }}>
          Application Received
        </h4>
        <p style={{ margin: "0 0 20px", fontSize: "0.92rem", color: "#64748B" }}>
          Reference ID: <strong style={{ color: "#2962FF" }}>{submittedAppId}</strong>. Our team will reach out with a custom quote.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedAppId(null)}
          className="ebadge-btn-ghost"
          style={{ padding: "10px 22px", fontSize: "0.85rem" }}
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        <div>
          <label className="ebadge-form-label">Full Name *</label>
          <input className="ebadge-form-input" type="text" name="name" value={appForm.name} onChange={handleChange} required placeholder="Full Name" />
        </div>
        <div>
          <label className="ebadge-form-label">Organization / Team</label>
          <input className="ebadge-form-input" type="text" name="organization" value={appForm.organization} onChange={handleChange} placeholder="Company / Event Name" />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        <div>
          <label className="ebadge-form-label">Email *</label>
          <input className="ebadge-form-input" type="email" name="email" value={appForm.email} onChange={handleChange} required placeholder="Email" />
        </div>
        <div>
          <label className="ebadge-form-label">Phone *</label>
          <input className="ebadge-form-input" type="tel" name="phone" value={appForm.phone} onChange={handleChange} required placeholder="Phone" />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        <div>
          <label className="ebadge-form-label">Quantity Required</label>
          <input className="ebadge-form-input" type="number" min="1" name="quantity_required" value={appForm.quantity_required} onChange={handleChange} />
        </div>
        <div>
          <label className="ebadge-form-label">Use Case</label>
          <select className="ebadge-form-input" name="use_case" value={appForm.use_case} onChange={handleChange}>
            <option value="corporate">Corporate / Teams</option>
            <option value="events">Events &amp; Conferences</option>
            <option value="reseller">Reseller / Partner</option>
            <option value="personal">Personal / Custom</option>
          </select>
        </div>
      </div>

      <div style={{ marginBottom: 22 }}>
        <label className="ebadge-form-label">Custom Branding / Requirements</label>
        <textarea
          className="ebadge-form-input"
          name="message"
          rows={3}
          value={appForm.message}
          onChange={handleChange}
          placeholder="Tell us about your custom logo, packaging, or event timeline..."
          style={{ resize: "vertical" }}
        />
      </div>

      <motion.button
        type="submit"
        disabled={submitting}
        whileTap={{ scale: 0.97 }}
        style={{
          width: "100%",
          padding: "17px 32px",
          borderRadius: 999,
          border: "none",
          background: submitting ? "#94A3B8" : "linear-gradient(135deg, #0F172A, #1E3A8A)",
          color: "#fff",
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: "1rem",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          cursor: submitting ? "not-allowed" : "pointer",
          boxShadow: "0 10px 28px rgba(15,23,42,0.22)",
        }}
      >
        {submitting ? "Submitting..." : "Submit Application"}
      </motion.button>
    </form>
  );
}

export default function EBadgeBuy() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTier = searchParams.get("tier");
  const [selectedTier, setSelectedTier] = useState(
    VALID_TIERS.has(initialTier) ? initialTier : "single"
  );
  const [checkoutTab, setCheckoutTab] = useState("order");
  const [paymentResult, setPaymentResult] = usePayUReturnListener();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const tierParam = searchParams.get("tier");
    if (VALID_TIERS.has(tierParam)) {
      setSelectedTier(tierParam);
    }
  }, [searchParams]);

  return (
    <div className="ebadge-root" style={{ minHeight: "calc(100vh - 80px)", background: "#F8FAFF" }}>
      <style>{EBADGE_CSS}</style>
      <CursorNeonAura />
      <PaymentResultBanner paymentResult={paymentResult} onDismiss={() => setPaymentResult(null)} />

      <section
        id="buy-now"
        style={{
          position: "relative",
          zIndex: 2,
          padding: "clamp(28px, 4vw, 48px) clamp(20px, 5vw, 64px) clamp(56px, 7vw, 88px)",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
            <a
              href="/ebadge"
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
            </a>

            <a
              href="/ebadge/track"
              onClick={(e) => {
                e.preventDefault();
                navigate("/ebadge/track");
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 16px",
                borderRadius: 999,
                border: "1px solid rgba(41,98,255,0.25)",
                background: "rgba(41,98,255,0.06)",
                color: "#1E3A8A",
                fontFamily: "'Poppins', sans-serif",
                fontSize: "0.82rem",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              <Truck size={15} /> Track Your Order
            </a>
          </div>

          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <span className="ebadge-section-tag" style={{ background: "rgba(41,98,255,0.08)", color: "#2962FF", marginBottom: 14, display: "inline-block" }}>Order Now</span>
            <h1 className="ebadge-display" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, margin: "0 0 14px" }}>
              <span className="ebadge-wave-banner">Ready to Get Your F2-fintech eBadge?</span>
            </h1>
            <p style={{ color: "#64748B", fontSize: "1.02rem", maxWidth: 560, margin: "0 auto" }}>
              Fill in your details, choose your pack, and pay securely via PayU. We ship across India.
            </p>
          </div>

          <div className="ebadge-buy-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
            {/* Left — product preview */}
            <div style={{ position: "sticky", top: 96 }}>
              <div style={{ width: "100%", maxWidth: 380, margin: "0 auto 20px", aspectRatio: PRODUCT_IMAGES[2].aspectRatio || "1199 / 1312", borderRadius: 24, overflow: "hidden", border: "1.5px solid rgba(15,23,42,0.1)", boxShadow: "0 20px 50px rgba(15,23,42,0.08)" }}>
                <BadgePhotoMedia
                  item={PRODUCT_IMAGES[2]}
                  videos={[BADGE_VIDEO_BY_ID.happy, BADGE_VIDEO_BY_ID.butterfly]}
                />
              </div>

              {/* Trust signals */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                {[
                  { icon: "🔒", title: "Secure Payment", desc: "PayU encrypted checkout" },
                  { icon: "🚚", title: "Pan India Shipping", desc: "₹100 flat delivery charge" },
                ].map((t) => (
                  <div key={t.title} style={{ padding: "14px 16px", borderRadius: 16, background: "#fff", border: "1px solid rgba(15,23,42,0.08)", boxShadow: "0 4px 12px rgba(15,23,42,0.03)" }}>
                    <span style={{ fontSize: "1.35rem", display: "block", marginBottom: 6 }}>{t.icon}</span>
                    <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#0F172A" }}>{t.title}</div>
                    <div style={{ fontSize: "0.74rem", color: "#64748B", marginTop: 2 }}>{t.desc}</div>
                  </div>
                ))}
              </div>

              {/* What's in the box */}
              <div style={{ padding: "18px 20px", borderRadius: 18, background: "#fff", border: "1px solid rgba(15,23,42,0.08)", boxShadow: "0 4px 14px rgba(15,23,42,0.04)", marginBottom: 14 }}>
                <div style={{ fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#2962FF", marginBottom: 10 }}>
                  What&apos;s in the Box
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 14px" }}>
                  {[
                    "F2-fintech eBadge (50g)",
                    "Magnetic Pin & Loop Mount",
                    "USB Charging Cable",
                    "QR App Pairing Guide",
                  ].map((item) => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.8rem", fontWeight: 500, color: "#0F172A" }}>
                      <Check size={14} style={{ color: "#2962FF", flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dispatch & Compatibility */}
              <div style={{ padding: "16px 20px", borderRadius: 18, background: "linear-gradient(135deg, #FFFFFF 0%, #F1F5FF 100%)", border: "1px solid rgba(41,98,255,0.16)" }}>
                <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#0F172A", marginBottom: 4 }}>
                  Fast Dispatch · Instant App Sync
                </div>
                <p style={{ margin: 0, fontSize: "0.78rem", lineHeight: 1.6, color: "#64748B" }}>
                  Orders ship within 24–48 hours with tracked Pan-India delivery. Compatible with iOS &amp; Android via Bluetooth for photos, GIFs, videos &amp; custom text.
                </p>
              </div>
            </div>

            {/* Right — purchase & application form */}
            <div style={{ background: "#fff", borderRadius: 24, padding: "32px 32px 36px", border: "1.5px solid rgba(15,23,42,0.09)", boxShadow: "0 20px 50px rgba(15,23,42,0.07)" }}>
              {/* Mode switcher */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: 5, borderRadius: 14, background: "#F1F5F9", marginBottom: 24 }}>
                {[
                  { id: "order", label: "Buy Now (PayU)" },
                  { id: "application", label: "Bulk / Custom Enquiry" },
                ].map((tab) => {
                  const active = checkoutTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCheckoutTab(tab.id)}
                      style={{
                        padding: "10px 12px",
                        borderRadius: 10,
                        border: "none",
                        background: active ? "#FFFFFF" : "transparent",
                        color: active ? "#2962FF" : "#64748B",
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 700,
                        fontSize: "0.84rem",
                        cursor: "pointer",
                        boxShadow: active ? "0 2px 8px rgba(15,23,42,0.08)" : "none",
                        transition: "all 0.2s ease",
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg, #2962FF, #1D4ED8)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
                  <ShoppingCart size={22} />
                </div>
                <div>
                  <h2 style={{ margin: 0, fontSize: "1.3rem", fontWeight: 800, color: "#0F172A" }}>
                    {checkoutTab === "order" ? "Place Your Order" : "Bulk & Custom Application"}
                  </h2>
                  <p style={{ margin: 0, fontSize: "0.82rem", color: "#64748B" }}>
                    {checkoutTab === "order"
                      ? "Secure checkout powered by PayU"
                      : "For teams, corporate events & custom branding quotes"}
                  </p>
                </div>
              </div>
              {checkoutTab === "order" ? (
                <EBadgePurchaseForm selectedTier={selectedTier} onSelectTier={setSelectedTier} />
              ) : (
                <EBadgeApplicationForm />
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

