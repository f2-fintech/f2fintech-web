import { axiosInstance } from "./config/axiosConfig.jsx";

/**
 * Create a new eBadge purchase order in the dedicated `ebadge_orders` table.
 */
export const submitEBadgeOrder = (orderData) =>
  axiosInstance.post("/ebadge/orders", orderData);

/**
 * Initiate a real PayU checkout session & SHA-512 hash on the backend.
 */
export const initiateEBadgePayuPayment = (orderData) =>
  axiosInstance.post("/ebadge/payment/initiate", orderData);

/**
 * Submit an eBadge bulk/custom application or enquiry into `ebadge_applications`.
 */
export const submitEBadgeApplication = (applicationData) =>
  axiosInstance.post("/ebadge/applications", applicationData);

/**
 * Admin: Fetch all eBadge purchase orders.
 */
export const getAdminEBadgeOrders = (params = {}) =>
  axiosInstance.get("/ebadge/admin/orders", { params });

/**
 * Admin: Fetch all eBadge applications / enquiries.
 */
export const getAdminEBadgeApplications = (params = {}) =>
  axiosInstance.get("/ebadge/admin/applications", { params });

/**
 * Admin: Update an eBadge order status or admin notes.
 */
export const updateEBadgeOrderStatus = (orderId, payload) =>
  axiosInstance.patch(`/ebadge/admin/orders/${orderId}/status`, payload);

/**
 * Admin: Update an eBadge application status or admin notes.
 */
export const updateEBadgeApplicationStatus = (applicationId, payload) =>
  axiosInstance.patch(`/ebadge/admin/applications/${applicationId}/status`, payload);

/**
 * Admin: Fetch dashboard KPI stats for eBadge orders & applications.
 */
export const getEBadgeDashboardStats = () =>
  axiosInstance.get("/ebadge/admin/stats");

export const trackEBadgeOrder = (query) =>
  axiosInstance.get("/ebadge/orders/track", {
    params: { q: query },
  });

