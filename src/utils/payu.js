/**
 * PayU Payment Gateway Utility for F2 AI eBadge Purchases
 *
 * Calls the backend `/ebadge/payment/initiate` endpoint which computes the
 * SHA-512 hash using PAYU_KEY & PAYU_SALT from the server `.env` and returns
 * the signed PayU checkout payload, then submits a hidden POST form to the
 * live PayU payment gateway page.
 */
import { axiosInstance } from "../apis/config/axiosConfig.jsx";

const DEFAULT_PAYU_URL =
  import.meta.env.VITE_PAYU_ENV === "test"
    ? "https://test.payu.in/_payment"
    : "https://secure.payu.in/_payment";

/**
 * Submits a signed PayU payment payload via hidden POST form to PayU's checkout page.
 * @param {Object} payuData
 */
export const submitPayUCheckoutForm = (payuData) => {
  const {
    actionUrl = DEFAULT_PAYU_URL,
    key,
    txnid,
    amount,
    productinfo,
    firstname,
    email,
    phone,
    surl,
    furl,
    hash,
    udf1 = "",
    udf2 = "",
    udf3 = "",
    udf4 = "",
    udf5 = "",
  } = payuData;

  const form = document.createElement("form");
  form.method = "POST";
  form.action = actionUrl;

  const fields = {
    key,
    txnid,
    amount,
    productinfo,
    firstname,
    email,
    phone,
    surl,
    furl,
    hash,
    udf1,
    udf2,
    udf3,
    udf4,
    udf5,
  };

  Object.entries(fields).forEach(([name, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value ?? "";
    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();
};

/**
 * Initiates a real PayU checkout session via backend `/ebadge/payment/initiate`
 * and redirects the browser to the actual PayU payment page.
 */
export const initiatePayUPayment = async (orderPayload) => {
  const res = await axiosInstance.post("/ebadge/payment/initiate", {
    ...orderPayload,
    frontend_origin: window.location.origin,
  });

  const payuData = res?.data?.data || res?.data;
  if (!payuData?.hash || !payuData?.key) {
    throw new Error(
      res?.data?.message || "Failed to generate PayU payment session from server."
    );
  }

  submitPayUCheckoutForm(payuData);
  return payuData;
};

export default { initiatePayUPayment, submitPayUCheckoutForm };
