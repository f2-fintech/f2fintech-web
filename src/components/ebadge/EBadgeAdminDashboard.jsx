import { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tabs,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import EditIcon from "@mui/icons-material/Edit";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import InventoryIcon from "@mui/icons-material/Inventory";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import LockIcon from "@mui/icons-material/Lock";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import PendingIcon from "@mui/icons-material/Pending";
import RefreshIcon from "@mui/icons-material/Refresh";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import VisibilityIcon from "@mui/icons-material/Visibility";

import {
  getAdminEBadgeApplications,
  getAdminEBadgeOrders,
  getEBadgeDashboardStats,
  updateEBadgeApplicationStatus,
  updateEBadgeOrderStatus,
} from "../../apis/EBadgeAPI";
import { Utility } from "../utility";

const DashboardWrapper = styled(Box)({
  minHeight: "100vh",
  background: "linear-gradient(135deg, #F8FAFF 0%, #EFF6FF 55%, #E8F0FE 100%)",
  paddingTop: "24px",
  paddingBottom: "64px",
  fontFamily: "'Poppins', 'DM Sans', sans-serif",
  "& *": {
    fontFamily: "'Poppins', 'DM Sans', sans-serif",
  },
});

const StatCard = styled(Card)(({ gradient }) => ({
  background: gradient || "linear-gradient(135deg, #1E3A8A 0%, #2962FF 100%)",
  borderRadius: "20px",
  border: "1px solid rgba(255, 255, 255, 0.14)",
  color: "#ffffff",
  boxShadow: "0 12px 32px rgba(30, 58, 138, 0.14)",
  transition: "transform 0.25s ease",
  "&:hover": {
    transform: "translateY(-4px)",
  },
}));

const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "PACKING",
  "DISPATCHED",
  "DELIVERED",
  "CANCELLED",
];

const ORDER_FILTER_GROUPS = [
  { value: "PAYMENT_SUCCESS", label: "Paid Orders (Revenue)" },
  { value: "PENDING_GROUP", label: "Pending / Processing" },
];

const PENDING_GROUP_STATUSES = ["PENDING", "CONFIRMED", "PROCESSING", "PACKING"];

const APP_STATUSES = ["NEW", "CONTACTED", "QUOTED", "CONVERTED", "CLOSED"];

function getPaymentChipProps(status) {
  const s = (status || "PENDING").toUpperCase();
  if (s === "SUCCESS") return { label: "SUCCESS", bg: "#e8f5e9", color: "#15803d" };
  if (s === "FAILED") return { label: "FAILED", bg: "#fef2f2", color: "#dc2626" };
  if (s === "REFUNDED") return { label: "REFUNDED", bg: "#eff6ff", color: "#1e40af" };
  return { label: "PENDING", bg: "#fff8e1", color: "#b45309" };
}

function getOrderChipProps(status) {
  const s = (status || "PENDING").toUpperCase();
  if (s === "DELIVERED" || s === "CONFIRMED") return { bg: "#e8f5e9", color: "#15803d" };
  if (s === "DISPATCHED" || s === "SHIPPED") return { bg: "#dbeafe", color: "#1e40af" };
  if (s === "PACKING" || s === "PROCESSING") return { bg: "#eff6ff", color: "#1d4ed8" };
  if (s === "CANCELLED") return { bg: "#fef2f2", color: "#dc2626" };
  return { bg: "#fff8e1", color: "#b45309" };
}

function checkIsAdmin() {
  try {
    const { getLocalStorage } = Utility();
    const user =
      getLocalStorage?.("customerInfo") ||
      JSON.parse(localStorage.getItem("customerInfo") || localStorage.getItem("user") || sessionStorage.getItem("user") || "null");
    if (!user) return false;
    const role = user?.role?.toLowerCase()?.trim();
    return (
      role === "admin" ||
      role === "superadmin" ||
      user?.is_admin === true ||
      user?.isAdmin === true ||
      user?.email?.toLowerCase()?.includes("admin")
    );
  } catch {
    return false;
  }
}

export default function EBadgeAdminDashboard() {
  const navigate = useNavigate();
  const isAdmin = useMemo(() => checkIsAdmin(), []);

  const [activeTab, setActiveTab] = useState(0); // 0 = Orders, 1 = Applications
  const [orders, setOrders] = useState([]);
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(0);
  const tableSectionRef = useRef(null);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);
  const [trackingDialogOrder, setTrackingDialogOrder] = useState(null);
  const [trackingForm, setTrackingForm] = useState({
    order_status: "CONFIRMED",
    tracking_number: "",
    shipment_location: "",
    expected_delivery_date: "",
    tracking_url: "",
    admin_notes: "",
  });
  const [savingTracking, setSavingTracking] = useState(false);

  const fetchAllData = async (showToast = false) => {
    try {
      setRefreshing(true);
      const [ordersRes, appsRes, statsRes] = await Promise.allSettled([
        getAdminEBadgeOrders(),
        getAdminEBadgeApplications(),
        getEBadgeDashboardStats(),
      ]);

      let loadedOrders = [];
      if (ordersRes.status === "fulfilled" && Array.isArray(ordersRes.value?.data?.data)) {
        loadedOrders = ordersRes.value.data.data;
      } else {
        try {
          loadedOrders = JSON.parse(localStorage.getItem("ebadge_demo_orders") || "[]");
        } catch {
          loadedOrders = [];
        }
      }

      let loadedApps = [];
      if (appsRes.status === "fulfilled" && Array.isArray(appsRes.value?.data?.data)) {
        loadedApps = appsRes.value.data.data;
      }

      setOrders(loadedOrders);
      setApplications(loadedApps);

      if (statsRes.status === "fulfilled" && statsRes.value?.data?.data) {
        setStats(statsRes.value.data.data);
      } else {
        setStats(null);
      }

      if (showToast) toast.success("eBadge dashboard refreshed");
    } catch (err) {
      console.error("Failed to fetch eBadge admin data:", err);
      toast.error("Could not load eBadge dashboard data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchAllData();
    } else {
      setLoading(false);
    }
  }, [isAdmin]);

  const computedStats = useMemo(() => {
    if (stats && orders.length === 0 && applications.length === 0) return stats;
    const totalOrders = orders.length;
    const totalRevenue = orders
      .filter((o) => (o.payment_status || "").toUpperCase() === "SUCCESS")
      .reduce((sum, o) => sum + Number(o.total_amount || 0), 0);
    const pendingOrders = orders.filter((o) =>
      PENDING_GROUP_STATUSES.includes((o.order_status || "PENDING").toUpperCase())
    ).length;
    const completedOrders = orders.filter(
      (o) => (o.order_status || "").toUpperCase() === "DELIVERED"
    ).length;
    return {
      totalOrders,
      totalRevenue,
      pendingOrders,
      completedOrders,
      totalApplications: applications.length,
    };
  }, [stats, orders, applications]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((o) => {
      const ordStatus = (o.order_status || "PENDING").toUpperCase();
      const payStatus = (o.payment_status || "").toUpperCase();
      let matchesStatus = true;
      if (statusFilter === "PAYMENT_SUCCESS") {
        matchesStatus = payStatus === "SUCCESS";
      } else if (statusFilter === "PENDING_GROUP") {
        matchesStatus = PENDING_GROUP_STATUSES.includes(ordStatus);
      } else if (statusFilter !== "ALL") {
        matchesStatus = ordStatus === statusFilter || payStatus === statusFilter;
      }
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        (o.order_id || "").toLowerCase().includes(q) ||
        (o.firstname || "").toLowerCase().includes(q) ||
        (o.lastname || "").toLowerCase().includes(q) ||
        (o.email || "").toLowerCase().includes(q) ||
        (o.phone || "").toLowerCase().includes(q) ||
        (o.payu_txnid || "").toLowerCase().includes(q) ||
        (o.tracking_number || "").toLowerCase().includes(q) ||
        (o.shipment_location || "").toLowerCase().includes(q)
      );
    });
  }, [orders, searchQuery, statusFilter]);

  const handleKpiSelect = (targetTab, targetFilter) => {
    setActiveTab(targetTab);
    setStatusFilter(targetFilter);
    setPage(0);
    tableSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applications.filter((a) => {
      const matchesStatus =
        statusFilter === "ALL" || (a.status || "NEW").toUpperCase() === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        (a.application_id || "").toLowerCase().includes(q) ||
        (a.name || "").toLowerCase().includes(q) ||
        (a.email || "").toLowerCase().includes(q) ||
        (a.phone || "").toLowerCase().includes(q) ||
        (a.organization || "").toLowerCase().includes(q)
      );
    });
  }, [applications, searchQuery, statusFilter]);

  const handleOrderStatusChange = async (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.order_id === orderId ? { ...o, order_status: newStatus } : o))
    );
    try {
      await updateEBadgeOrderStatus(orderId, { order_status: newStatus });
      toast.success(`Order ${orderId} updated to ${newStatus}`);
    } catch {
      // Persist in demo storage if offline
      try {
        const stored = JSON.parse(localStorage.getItem("ebadge_demo_orders") || "[]");
        const updated = stored.map((o) =>
          o.order_id === orderId ? { ...o, order_status: newStatus } : o
        );
        localStorage.setItem("ebadge_demo_orders", JSON.stringify(updated));
      } catch {
        // ignore
      }
      toast.info(`Order ${orderId} updated locally to ${newStatus}`);
    }
  };

  const openTrackingDialog = (order) => {
    setTrackingDialogOrder(order);
    setTrackingForm({
      order_status: (order.order_status || "CONFIRMED").toUpperCase(),
      tracking_number: order.tracking_number || "",
      shipment_location: order.shipment_location || "",
      expected_delivery_date: order.expected_delivery_date || "",
      tracking_url: order.tracking_url || "",
      admin_notes: order.admin_notes || "",
    });
  };

  const handleSaveTracking = async (e) => {
    e.preventDefault();
    if (!trackingDialogOrder) return;
    const orderId = trackingDialogOrder.order_id;
    setSavingTracking(true);

    const payload = {
      order_status: trackingForm.order_status,
      tracking_number: trackingForm.tracking_number.trim(),
      shipment_location: trackingForm.shipment_location.trim(),
      expected_delivery_date: trackingForm.expected_delivery_date.trim(),
      tracking_url: trackingForm.tracking_url.trim(),
      admin_notes: trackingForm.admin_notes,
    };

    try {
      const res = await updateEBadgeOrderStatus(orderId, payload);
      const updatedOrder = res?.data?.data || {
        ...trackingDialogOrder,
        ...payload,
        updated_at: new Date().toISOString(),
      };
      setOrders((prev) =>
        prev.map((o) => (o.order_id === orderId ? updatedOrder : o))
      );
      if (selectedOrder?.order_id === orderId) {
        setSelectedOrder(updatedOrder);
      }
      toast.success(`Tracking updated for ${orderId}`);
      setTrackingDialogOrder(null);
    } catch {
      const localMerged = {
        ...trackingDialogOrder,
        ...payload,
        updated_at: new Date().toISOString(),
      };
      setOrders((prev) =>
        prev.map((o) => (o.order_id === orderId ? localMerged : o))
      );
      if (selectedOrder?.order_id === orderId) {
        setSelectedOrder(localMerged);
      }
      try {
        const stored = JSON.parse(localStorage.getItem("ebadge_demo_orders") || "[]");
        const updated = stored.map((o) => (o.order_id === orderId ? localMerged : o));
        localStorage.setItem("ebadge_demo_orders", JSON.stringify(updated));
      } catch {
        // ignore
      }
      toast.info(`Tracking updated locally for ${orderId}`);
      setTrackingDialogOrder(null);
    } finally {
      setSavingTracking(false);
    }
  };

  const handleAppStatusChange = async (appId, newStatus) => {
    setApplications((prev) =>
      prev.map((a) => (a.application_id === appId ? { ...a, status: newStatus } : a))
    );
    try {
      await updateEBadgeApplicationStatus(appId, { status: newStatus });
      toast.success(`Application ${appId} updated to ${newStatus}`);
    } catch {
      toast.info(`Application ${appId} updated locally`);
    }
  };

  const handleExportCSV = () => {
    const rows = activeTab === 0 ? filteredOrders : filteredApps;
    if (!rows.length) {
      toast.info("No records to export");
      return;
    }
    const headers = Object.keys(rows[0]);
    const csv = [
      headers.join(","),
      ...rows.map((r) =>
        headers.map((h) => `"${String(r[h] ?? "").replace(/"/g, '""')}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = activeTab === 0 ? "ebadge-orders.csv" : "ebadge-applications.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!isAdmin) {
    return (
      <DashboardWrapper>
        <Container maxWidth="sm" sx={{ pt: 8 }}>
          <Card sx={{ borderRadius: 4, p: 4, textAlign: "center", boxShadow: "0 20px 60px rgba(15,23,42,0.08)", border: "1px solid #DBEAFE" }}>
            <LockIcon sx={{ fontSize: 56, color: "#2962FF", mb: 2 }} />
            <Typography variant="h5" fontWeight={800} gutterBottom sx={{ color: "#0F172A" }}>
              Admin Authentication Required
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Please sign in with an authorized F2Fintech Admin account to view eBadge purchases
              and applications.
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button
                variant="outlined"
                onClick={() => navigate("/ebadge")}
                sx={{ color: "#1E3A8A", borderColor: "#93C5FD", fontWeight: 600 }}
              >
                Back to eBadge
              </Button>
              <Button
                variant="contained"
                onClick={() => navigate("/login")}
                sx={{ background: "linear-gradient(135deg, #2962FF, #1E3A8A)", color: "#FFFFFF", fontWeight: 700 }}
              >
                Sign In as Admin
              </Button>
            </Stack>
          </Card>
        </Container>
      </DashboardWrapper>
    );
  }

  return (
    <DashboardWrapper>
      <Container maxWidth="xl">
        {/* Header */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "center" }}
          spacing={2}
          sx={{ mb: 4 }}
        >
          <Box>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/ebadge")}
              sx={{
                mb: 1,
                textTransform: "none",
                fontWeight: 600,
                color: "#1E3A8A",
                "&:hover": { bgcolor: "rgba(41,98,255,0.08)" },
              }}
            >
              Back to eBadge Page
            </Button>
            <Typography variant="h4" fontWeight={800} sx={{ color: "#0F172A" }}>
              F2-fintech eBadge — Admin Dashboard
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage PayU eBadge purchases, delivery status, and custom/bulk applications
            </Typography>
          </Box>

          <Stack direction="row" spacing={1.5}>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={() => fetchAllData(true)}
              disabled={refreshing}
              sx={{
                borderRadius: 3,
                textTransform: "none",
                fontWeight: 600,
                color: "#1E3A8A",
                borderColor: "#93C5FD",
                bgcolor: "#FFFFFF",
                "&:hover": { borderColor: "#2962FF", bgcolor: "#EFF6FF" },
              }}
            >
              {refreshing ? "Refreshing..." : "Refresh"}
            </Button>
            <Button
              variant="contained"
              startIcon={<FileDownloadIcon />}
              onClick={handleExportCSV}
              sx={{
                borderRadius: 3,
                textTransform: "none",
                fontWeight: 700,
                color: "#FFFFFF",
                background: "linear-gradient(135deg, #2962FF, #1E3A8A)",
                boxShadow: "0 6px 18px rgba(41,98,255,0.25)",
                "&:hover": { background: "linear-gradient(135deg, #1D4ED8, #172554)" },
              }}
            >
              Export CSV
            </Button>
          </Stack>
        </Stack>

        {/* KPI Cards (Click any card to filter corresponding tab & records) */}
        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              gradient="linear-gradient(135deg, #1E3A8A 0%, #2962FF 100%)"
              onClick={() => handleKpiSelect(0, "ALL")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleKpiSelect(0, "ALL")}
              sx={{
                cursor: "pointer",
                outline:
                  activeTab === 0 && statusFilter === "ALL"
                    ? "3px solid #93C5FD"
                    : "none",
                outlineOffset: "2px",
              }}
            >
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 600, color: "#FFFFFF" }}>
                      Total Purchases
                    </Typography>
                    <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5, color: "#FFFFFF" }}>
                      {computedStats.totalOrders}
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.8, color: "#E0E7FF" }}>
                      Click to view all orders
                    </Typography>
                  </Box>
                  <ShoppingBagIcon sx={{ fontSize: 40, opacity: 0.85, color: "#FFFFFF" }} />
                </Stack>
              </CardContent>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              gradient="linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)"
              onClick={() => handleKpiSelect(0, "PAYMENT_SUCCESS")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleKpiSelect(0, "PAYMENT_SUCCESS")}
              sx={{
                cursor: "pointer",
                outline:
                  activeTab === 0 && statusFilter === "PAYMENT_SUCCESS"
                    ? "3px solid #93C5FD"
                    : "none",
                outlineOffset: "2px",
              }}
            >
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 600, color: "#FFFFFF" }}>
                      Total Revenue
                    </Typography>
                    <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5, color: "#FFFFFF" }}>
                      ₹{Number(computedStats.totalRevenue || 0).toLocaleString("en-IN")}
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.8, color: "#E0E7FF" }}>
                      Click to view paid orders
                    </Typography>
                  </Box>
                  <CurrencyRupeeIcon sx={{ fontSize: 40, opacity: 0.85, color: "#FFFFFF" }} />
                </Stack>
              </CardContent>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              gradient="linear-gradient(135deg, #1D4ED8 0%, #0284C7 100%)"
              onClick={() => handleKpiSelect(0, "PENDING_GROUP")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleKpiSelect(0, "PENDING_GROUP")}
              sx={{
                cursor: "pointer",
                outline:
                  activeTab === 0 && statusFilter === "PENDING_GROUP"
                    ? "3px solid #93C5FD"
                    : "none",
                outlineOffset: "2px",
              }}
            >
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 600, color: "#FFFFFF" }}>
                      Pending / Processing
                    </Typography>
                    <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5, color: "#FFFFFF" }}>
                      {computedStats.pendingOrders}
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.8, color: "#E0E7FF" }}>
                      Click to view active orders
                    </Typography>
                  </Box>
                  <PendingIcon sx={{ fontSize: 40, opacity: 0.85, color: "#FFFFFF" }} />
                </Stack>
              </CardContent>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              gradient="linear-gradient(135deg, #172554 0%, #1E40AF 100%)"
              onClick={() =>
                handleKpiSelect(
                  activeTab === 0 && statusFilter !== "DELIVERED" && computedStats.completedOrders > 0
                    ? 0
                    : 1,
                  activeTab === 0 && statusFilter !== "DELIVERED" && computedStats.completedOrders > 0
                    ? "DELIVERED"
                    : "ALL"
                )
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === "Enter" && handleKpiSelect(1, "ALL")
              }
              sx={{
                cursor: "pointer",
                outline:
                  activeTab === 1 || (activeTab === 0 && statusFilter === "DELIVERED")
                    ? "3px solid #93C5FD"
                    : "none",
                outlineOffset: "2px",
              }}
            >
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 600, color: "#FFFFFF" }}>
                      Delivered / Applications
                    </Typography>
                    <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5, color: "#FFFFFF" }}>
                      {computedStats.completedOrders} / {computedStats.totalApplications}
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                      <Typography
                        variant="caption"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleKpiSelect(0, "DELIVERED");
                        }}
                        sx={{
                          color: "#E0E7FF",
                          textDecoration: "underline",
                          cursor: "pointer",
                          fontWeight: 600,
                        }}
                      >
                        Delivered
                      </Typography>
                      <Typography variant="caption" sx={{ color: "#93C5FD" }}>
                        ·
                      </Typography>
                      <Typography
                        variant="caption"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleKpiSelect(1, "ALL");
                        }}
                        sx={{
                          color: "#E0E7FF",
                          textDecoration: "underline",
                          cursor: "pointer",
                          fontWeight: 600,
                        }}
                      >
                        Applications
                      </Typography>
                    </Stack>
                  </Box>
                  <CheckCircleIcon sx={{ fontSize: 40, opacity: 0.85, color: "#FFFFFF" }} />
                </Stack>
              </CardContent>
            </StatCard>
          </Grid>
        </Grid>

        {/* Main Table Card */}
        <Paper ref={tableSectionRef} sx={{ borderRadius: 4, overflow: "hidden", boxShadow: "0 12px 40px rgba(15,23,42,0.06)", border: "1px solid #DBEAFE" }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider", px: 3, pt: 2 }}>
            <Tabs
              value={activeTab}
              onChange={(_, v) => {
                setActiveTab(v);
                setStatusFilter("ALL");
                setPage(0);
              }}
              TabIndicatorProps={{ sx: { backgroundColor: "#2962FF", height: 3 } }}
              sx={{
                "& .MuiTab-root": {
                  fontWeight: 700,
                  textTransform: "none",
                  color: "#475569",
                },
                "& .MuiTab-root.Mui-selected": {
                  color: "#1E3A8A",
                },
              }}
            >
              <Tab
                icon={<ShoppingBagIcon fontSize="small" />}
                iconPosition="start"
                label={`Purchase Orders (${orders.length})`}
              />
              <Tab
                icon={<InventoryIcon fontSize="small" />}
                iconPosition="start"
                label={`Applications & Enquiries (${applications.length})`}
              />
            </Tabs>
          </Box>

          {/* Filters */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{ p: 3, pb: 2 }}
            alignItems="center"
          >
            <TextField
              size="small"
              fullWidth
              placeholder={
                activeTab === 0
                  ? "Search by Order ID, Tracking #, Location, Name, Email, Phone, or PayU Txn ID..."
                  : "Search by Application ID, Name, Email, Phone, or Organization..."
              }
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(0);
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
              }}
            />
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <Select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(0);
                }}
              >
                <MenuItem value="ALL">All Statuses</MenuItem>
                {activeTab === 0 &&
                  ORDER_FILTER_GROUPS.map((grp) => (
                    <MenuItem key={grp.value} value={grp.value}>
                      {grp.label}
                    </MenuItem>
                  ))}
                {(activeTab === 0 ? ORDER_STATUSES : APP_STATUSES).map((st) => (
                  <MenuItem key={st} value={st}>
                    {st}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>

          {loading ? (
            <Box sx={{ py: 8, textAlign: "center" }}>
              <CircularProgress />
            </Box>
          ) : activeTab === 0 ? (
            <>
              <TableContainer>
                <Table>
                  <TableHead sx={{ bgcolor: "#EFF6FF" }}>
                    <TableRow sx={{ "& th": { color: "#1E3A8A" } }}>
                      <TableCell sx={{ fontWeight: 700 }}>Order ID</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Customer</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Contact</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Qty &amp; Amount</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>PayU Payment</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Order Status</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Speed Post Tracking</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700 }}>
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredOrders.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={9} align="center" sx={{ py: 6, color: "text.secondary" }}>
                          No eBadge purchase orders found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredOrders
                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                        .map((order) => {
                          const payChip = getPaymentChipProps(order.payment_status);
                          const ordChip = getOrderChipProps(order.order_status);
                          return (
                            <TableRow key={order.order_id} hover>
                              <TableCell>
                                <Typography fontWeight={700} fontSize="0.85rem" sx={{ color: "#1E3A8A" }}>
                                  {order.order_id}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {order.payu_txnid || "—"}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography fontWeight={600} fontSize="0.88rem">
                                  {order.firstname} {order.lastname || ""}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {order.city ? `${order.city}, ${order.state || ""}` : "—"}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography fontSize="0.84rem">{order.email}</Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {order.phone}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography fontWeight={700} fontSize="0.9rem">
                                  ₹{Number(order.total_amount || 0).toLocaleString("en-IN")}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  Qty: {order.quantity} (₹{order.unit_price}/pc)
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Chip
                                  size="small"
                                  label={payChip.label}
                                  sx={{ bgcolor: payChip.bg, color: payChip.color, fontWeight: 700 }}
                                />
                                {order.payment_id && (
                                  <Typography variant="caption" display="block" color="text.secondary">
                                    ID: {order.payment_id}
                                  </Typography>
                                )}
                              </TableCell>
                              <TableCell>
                                <Select
                                  size="small"
                                  value={(order.order_status || "PENDING").toUpperCase()}
                                  onChange={(e) =>
                                    handleOrderStatusChange(order.order_id, e.target.value)
                                  }
                                  sx={{
                                    fontSize: "0.78rem",
                                    fontWeight: 700,
                                    bgcolor: ordChip.bg,
                                    color: ordChip.color,
                                    borderRadius: 2,
                                  }}
                                >
                                  {(ORDER_STATUSES.includes(
                                    (order.order_status || "PENDING").toUpperCase()
                                  )
                                    ? ORDER_STATUSES
                                    : [
                                        (order.order_status || "PENDING").toUpperCase(),
                                        ...ORDER_STATUSES,
                                      ]
                                  ).map((st) => (
                                    <MenuItem key={st} value={st}>
                                      {st}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </TableCell>
                              <TableCell>
                                {order.tracking_number ? (
                                  <Box>
                                    <Typography
                                      fontWeight={700}
                                      fontSize="0.82rem"
                                      sx={{ color: "#1E3A8A", fontFamily: "monospace" }}
                                    >
                                      {order.tracking_number}
                                    </Typography>
                                    {order.shipment_location && (
                                      <Typography variant="caption" display="block" color="text.secondary">
                                        {order.shipment_location}
                                      </Typography>
                                    )}
                                    {order.expected_delivery_date && (
                                      <Typography variant="caption" display="block" sx={{ color: "#047857", fontWeight: 600 }}>
                                        ETA: {order.expected_delivery_date}
                                      </Typography>
                                    )}
                                  </Box>
                                ) : (
                                  <Typography variant="caption" color="text.secondary">
                                    {order.shipment_location || "Not assigned"}
                                  </Typography>
                                )}
                              </TableCell>
                              <TableCell>
                                <Typography variant="caption">
                                  {order.created_at
                                    ? new Date(order.created_at).toLocaleDateString("en-IN", {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                      })
                                    : "—"}
                                </Typography>
                              </TableCell>
                              <TableCell align="right">
                                <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                                  <Tooltip title="Update Speed Post Tracking & Status">
                                    <IconButton
                                      onClick={() => openTrackingDialog(order)}
                                      sx={{ color: "#2962FF" }}
                                    >
                                      <LocalShippingIcon fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
                                  <Tooltip title="View Full Order Details">
                                    <IconButton onClick={() => setSelectedOrder(order)} sx={{ color: "#1E3A8A" }}>
                                      <VisibilityIcon fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
                                </Stack>
                              </TableCell>
                            </TableRow>
                          );
                        })
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                component="div"
                count={filteredOrders.length}
                page={page}
                onPageChange={(_, p) => setPage(p)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(parseInt(e.target.value, 10));
                  setPage(0);
                }}
              />
            </>
          ) : (
            <>
              <TableContainer>
                <Table>
                  <TableHead sx={{ bgcolor: "#EFF6FF" }}>
                    <TableRow sx={{ "& th": { color: "#1E3A8A" } }}>
                      <TableCell sx={{ fontWeight: 700 }}>Application ID</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Applicant</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Contact</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Use Case &amp; Qty</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700 }}>
                        Details
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredApps.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} align="center" sx={{ py: 6, color: "text.secondary" }}>
                          No eBadge applications found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredApps
                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                        .map((app) => (
                          <TableRow key={app.application_id} hover>
                            <TableCell>
                              <Typography fontWeight={700} fontSize="0.85rem" sx={{ color: "#1E3A8A" }}>
                                {app.application_id}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Typography fontWeight={600} fontSize="0.88rem">
                                {app.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {app.organization || "Individual"}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Typography fontSize="0.84rem">{app.email}</Typography>
                              <Typography variant="caption" color="text.secondary">
                                {app.phone}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Typography fontWeight={600} fontSize="0.85rem">
                                {app.quantity_required || 1} pcs
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {app.use_case || "General"}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Select
                                size="small"
                                value={(app.status || "NEW").toUpperCase()}
                                onChange={(e) =>
                                  handleAppStatusChange(app.application_id, e.target.value)
                                }
                                sx={{ fontSize: "0.78rem", fontWeight: 700, borderRadius: 2 }}
                              >
                                {APP_STATUSES.map((st) => (
                                  <MenuItem key={st} value={st}>
                                    {st}
                                  </MenuItem>
                                ))}
                              </Select>
                            </TableCell>
                            <TableCell>
                              <Typography variant="caption">
                                {app.created_at
                                  ? new Date(app.created_at).toLocaleDateString("en-IN")
                                  : "—"}
                              </Typography>
                            </TableCell>
                            <TableCell align="right">
                              <IconButton onClick={() => setSelectedApp(app)} sx={{ color: "#1E3A8A" }}>
                                <VisibilityIcon fontSize="small" />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                component="div"
                count={filteredApps.length}
                page={page}
                onPageChange={(_, p) => setPage(p)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(parseInt(e.target.value, 10));
                  setPage(0);
                }}
              />
            </>
          )}
        </Paper>

        {/* Order Detail Modal */}
        <Dialog open={Boolean(selectedOrder)} onClose={() => setSelectedOrder(null)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography fontWeight={800}>Order Details — {selectedOrder?.order_id}</Typography>
            <IconButton onClick={() => setSelectedOrder(null)} size="small">
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers>
            {selectedOrder && (
              <Stack spacing={1.5}>
                <Typography>
                  <strong>Customer:</strong> {selectedOrder.firstname} {selectedOrder.lastname}
                </Typography>
                <Typography>
                  <strong>Email:</strong> {selectedOrder.email}
                </Typography>
                <Typography>
                  <strong>Phone:</strong> {selectedOrder.phone}
                </Typography>
                <Divider />
                <Typography>
                  <strong>Quantity:</strong> {selectedOrder.quantity} × ₹{selectedOrder.unit_price} ={" "}
                  <strong>₹{selectedOrder.total_amount}</strong>
                </Typography>
                <Typography>
                  <strong>Address:</strong>{" "}
                  {[
                    selectedOrder.address_line1,
                    selectedOrder.address_line2,
                    selectedOrder.city,
                    selectedOrder.state,
                    selectedOrder.pincode,
                  ]
                    .filter(Boolean)
                    .join(", ") || "—"}
                </Typography>
                <Divider />
                <Typography>
                  <strong>Gateway:</strong> {selectedOrder.payment_gateway || "PayU"}
                </Typography>
                <Typography>
                  <strong>PayU Txn ID:</strong> {selectedOrder.payu_txnid || "—"}
                </Typography>
                <Typography>
                  <strong>PayU Payment ID:</strong> {selectedOrder.payment_id || "—"}
                </Typography>
                <Typography>
                  <strong>Payment Status:</strong> {selectedOrder.payment_status}
                </Typography>
                <Typography>
                  <strong>Order Status:</strong> {selectedOrder.order_status}
                </Typography>
                <Divider />
                <Typography>
                  <strong>Speed Post Tracking #:</strong>{" "}
                  {selectedOrder.tracking_number || "Not assigned yet"}
                </Typography>
                <Typography>
                  <strong>Current Shipment Location:</strong>{" "}
                  {selectedOrder.shipment_location || "—"}
                </Typography>
                <Typography>
                  <strong>Expected Delivery Date:</strong>{" "}
                  {selectedOrder.expected_delivery_date || "—"}
                </Typography>
                {selectedOrder.admin_notes && (
                  <Typography>
                    <strong>Admin Notes:</strong> {selectedOrder.admin_notes}
                  </Typography>
                )}
                {selectedOrder.custom_message && (
                  <Typography>
                    <strong>Custom Message:</strong> {selectedOrder.custom_message}
                  </Typography>
                )}
              </Stack>
            )}
          </DialogContent>
          <DialogActions sx={{ justifyContent: "space-between", px: 3 }}>
            <Stack direction="row" spacing={1}>
              {selectedOrder && (
                <>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<EditIcon />}
                    onClick={() => openTrackingDialog(selectedOrder)}
                    sx={{ color: "#1E3A8A", borderColor: "#93C5FD", fontWeight: 600 }}
                  >
                    Update Tracking
                  </Button>
                  <Button
                    size="small"
                    endIcon={<OpenInNewIcon />}
                    onClick={() =>
                      window.open(
                        `/ebadge/track?order_id=${encodeURIComponent(selectedOrder.order_id)}`,
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                    sx={{ color: "#2962FF", fontWeight: 600 }}
                  >
                    User Tracker
                  </Button>
                </>
              )}
            </Stack>
            <Button onClick={() => setSelectedOrder(null)} sx={{ color: "#475569", fontWeight: 600 }}>
              Close
            </Button>
          </DialogActions>
        </Dialog>

        {/* Admin Speed Post Tracking Update Modal */}
        <Dialog
          open={Boolean(trackingDialogOrder)}
          onClose={() => !savingTracking && setTrackingDialogOrder(null)}
          maxWidth="sm"
          fullWidth
        >
          <form onSubmit={handleSaveTracking}>
            <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <LocalShippingIcon sx={{ color: "#2962FF" }} />
                <Typography fontWeight={800}>
                  Update Shipment &amp; Tracking — {trackingDialogOrder?.order_id}
                </Typography>
              </Stack>
              <IconButton
                onClick={() => setTrackingDialogOrder(null)}
                disabled={savingTracking}
                size="small"
              >
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers>
              <Stack spacing={2.2} sx={{ pt: 0.5 }}>
                <FormControl fullWidth size="small">
                  <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ mb: 0.5 }}>
                    Order Status
                  </Typography>
                  <Select
                    value={trackingForm.order_status}
                    onChange={(e) =>
                      setTrackingForm((f) => ({ ...f, order_status: e.target.value }))
                    }
                  >
                    {(ORDER_STATUSES.includes(trackingForm.order_status)
                      ? ORDER_STATUSES
                      : [trackingForm.order_status, ...ORDER_STATUSES]
                    ).map((st) => (
                      <MenuItem key={st} value={st}>
                        {st}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  label="Speed Post Tracking Number"
                  placeholder="e.g. EM123456789IN"
                  size="small"
                  fullWidth
                  value={trackingForm.tracking_number}
                  onChange={(e) =>
                    setTrackingForm((f) => ({ ...f, tracking_number: e.target.value }))
                  }
                />

                <TextField
                  label="Current Shipment Location"
                  placeholder="e.g. Noida Hub / Delhi Airport Sorting / Out for Delivery"
                  size="small"
                  fullWidth
                  value={trackingForm.shipment_location}
                  onChange={(e) =>
                    setTrackingForm((f) => ({ ...f, shipment_location: e.target.value }))
                  }
                />

                <TextField
                  label="Expected Delivery Date"
                  type="date"
                  size="small"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  value={trackingForm.expected_delivery_date}
                  onChange={(e) =>
                    setTrackingForm((f) => ({
                      ...f,
                      expected_delivery_date: e.target.value,
                    }))
                  }
                />

                <TextField
                  label="Tracking Link (Optional override)"
                  placeholder="Defaults to India Post Speed Post consignment tracker"
                  size="small"
                  fullWidth
                  value={trackingForm.tracking_url}
                  onChange={(e) =>
                    setTrackingForm((f) => ({ ...f, tracking_url: e.target.value }))
                  }
                />

                <TextField
                  label="Admin Notes (Internal)"
                  multiline
                  minRows={2}
                  size="small"
                  fullWidth
                  value={trackingForm.admin_notes}
                  onChange={(e) =>
                    setTrackingForm((f) => ({ ...f, admin_notes: e.target.value }))
                  }
                />
              </Stack>
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 2 }}>
              <Button
                onClick={() => setTrackingDialogOrder(null)}
                disabled={savingTracking}
                sx={{ color: "#475569", fontWeight: 600 }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={savingTracking}
                sx={{
                  background: "linear-gradient(135deg, #2962FF, #1E3A8A)",
                  color: "#FFFFFF",
                  fontWeight: 700,
                }}
              >
                {savingTracking ? "Saving..." : "Save Tracking Update"}
              </Button>
            </DialogActions>
          </form>
        </Dialog>

        {/* Application Detail Modal */}
        <Dialog open={Boolean(selectedApp)} onClose={() => setSelectedApp(null)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography fontWeight={800}>Application — {selectedApp?.application_id}</Typography>
            <IconButton onClick={() => setSelectedApp(null)} size="small">
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers>
            {selectedApp && (
              <Stack spacing={1.5}>
                <Typography>
                  <strong>Applicant:</strong> {selectedApp.name}
                </Typography>
                <Typography>
                  <strong>Organization:</strong> {selectedApp.organization || "—"}
                </Typography>
                <Typography>
                  <strong>Email:</strong> {selectedApp.email}
                </Typography>
                <Typography>
                  <strong>Phone:</strong> {selectedApp.phone}
                </Typography>
                <Typography>
                  <strong>Quantity Required:</strong> {selectedApp.quantity_required}
                </Typography>
                <Typography>
                  <strong>Use Case:</strong> {selectedApp.use_case || "—"}
                </Typography>
                <Typography>
                  <strong>Message:</strong> {selectedApp.message || "—"}
                </Typography>
                <Typography>
                  <strong>Status:</strong> {selectedApp.status}
                </Typography>
              </Stack>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSelectedApp(null)} sx={{ color: "#475569", fontWeight: 600 }}>
              Close
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </DashboardWrapper>
  );
}

