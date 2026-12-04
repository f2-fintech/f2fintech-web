import { useEffect, useMemo, useState } from "react";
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
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import InventoryIcon from "@mui/icons-material/Inventory";
import LockIcon from "@mui/icons-material/Lock";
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
  background: "linear-gradient(135deg, #f8fafc 0%, #f0f4ff 50%, #fdf2f8 100%)",
  paddingTop: "24px",
  paddingBottom: "64px",
  fontFamily: "'Poppins', 'DM Sans', sans-serif",
  "& *": {
    fontFamily: "'Poppins', 'DM Sans', sans-serif",
  },
});

const StatCard = styled(Card)(({ gradient }) => ({
  background: gradient,
  borderRadius: "20px",
  border: "none",
  color: "#ffffff",
  boxShadow: "0 12px 32px rgba(15, 23, 42, 0.1)",
  transition: "transform 0.25s ease",
  "&:hover": {
    transform: "translateY(-4px)",
  },
}));

const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

const APP_STATUSES = ["NEW", "CONTACTED", "QUOTED", "CONVERTED", "CLOSED"];

function getPaymentChipProps(status) {
  const s = (status || "PENDING").toUpperCase();
  if (s === "SUCCESS") return { label: "SUCCESS", bg: "#e8f5e9", color: "#15803d" };
  if (s === "FAILED") return { label: "FAILED", bg: "#fef2f2", color: "#dc2626" };
  if (s === "REFUNDED") return { label: "REFUNDED", bg: "#f3e8ff", color: "#7e22ce" };
  return { label: "PENDING", bg: "#fff8e1", color: "#b45309" };
}

function getOrderChipProps(status) {
  const s = (status || "PENDING").toUpperCase();
  if (s === "DELIVERED" || s === "CONFIRMED") return { bg: "#e8f5e9", color: "#15803d" };
  if (s === "SHIPPED" || s === "PROCESSING") return { bg: "#e0f2fe", color: "#0369a1" };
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
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);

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
    if (stats) return stats;
    const totalOrders = orders.length;
    const totalRevenue = orders
      .filter((o) => (o.payment_status || "").toUpperCase() !== "FAILED")
      .reduce((sum, o) => sum + Number(o.total_amount || 0), 0);
    const pendingOrders = orders.filter((o) =>
      ["PENDING", "PROCESSING"].includes((o.order_status || "PENDING").toUpperCase())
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
      const matchesStatus =
        statusFilter === "ALL" ||
        (o.order_status || "PENDING").toUpperCase() === statusFilter ||
        (o.payment_status || "").toUpperCase() === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        (o.order_id || "").toLowerCase().includes(q) ||
        (o.firstname || "").toLowerCase().includes(q) ||
        (o.lastname || "").toLowerCase().includes(q) ||
        (o.email || "").toLowerCase().includes(q) ||
        (o.phone || "").toLowerCase().includes(q) ||
        (o.payu_txnid || "").toLowerCase().includes(q)
      );
    });
  }, [orders, searchQuery, statusFilter]);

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
          <Card sx={{ borderRadius: 4, p: 4, textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.08)" }}>
            <LockIcon sx={{ fontSize: 56, color: "#FF2D78", mb: 2 }} />
            <Typography variant="h5" fontWeight={800} gutterBottom>
              Admin Authentication Required
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Please sign in with an authorized F2Fintech Admin account to view eBadge purchases
              and applications.
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button variant="outlined" onClick={() => navigate("/ebadge")}>
                Back to eBadge
              </Button>
              <Button
                variant="contained"
                onClick={() => navigate("/login")}
                sx={{ background: "linear-gradient(135deg, #FF2D78, #7C4DFF)" }}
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
              sx={{ mb: 1, textTransform: "none", fontWeight: 600 }}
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
              sx={{ borderRadius: 3, textTransform: "none", fontWeight: 600 }}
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
                background: "linear-gradient(135deg, #2962FF, #7C4DFF)",
              }}
            >
              Export CSV
            </Button>
          </Stack>
        </Stack>

        {/* KPI Cards */}
        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard gradient="linear-gradient(135deg, #2962FF 0%, #38BDF8 100%)">
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.85, fontWeight: 600 }}>
                      Total Purchases
                    </Typography>
                    <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5 }}>
                      {computedStats.totalOrders}
                    </Typography>
                  </Box>
                  <ShoppingBagIcon sx={{ fontSize: 40, opacity: 0.85 }} />
                </Stack>
              </CardContent>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard gradient="linear-gradient(135deg, #FF2D78 0%, #FF6B00 100%)">
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.85, fontWeight: 600 }}>
                      Total Revenue
                    </Typography>
                    <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5 }}>
                      ₹{Number(computedStats.totalRevenue || 0).toLocaleString("en-IN")}
                    </Typography>
                  </Box>
                  <CurrencyRupeeIcon sx={{ fontSize: 40, opacity: 0.85 }} />
                </Stack>
              </CardContent>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard gradient="linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)">
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.85, fontWeight: 600 }}>
                      Pending / Processing
                    </Typography>
                    <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5 }}>
                      {computedStats.pendingOrders}
                    </Typography>
                  </Box>
                  <PendingIcon sx={{ fontSize: 40, opacity: 0.85 }} />
                </Stack>
              </CardContent>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard gradient="linear-gradient(135deg, #00C853 0%, #10B981 100%)">
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.85, fontWeight: 600 }}>
                      Delivered / Applications
                    </Typography>
                    <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5 }}>
                      {computedStats.completedOrders} / {computedStats.totalApplications}
                    </Typography>
                  </Box>
                  <CheckCircleIcon sx={{ fontSize: 40, opacity: 0.85 }} />
                </Stack>
              </CardContent>
            </StatCard>
          </Grid>
        </Grid>

        {/* Main Table Card */}
        <Paper sx={{ borderRadius: 4, overflow: "hidden", boxShadow: "0 12px 40px rgba(15,23,42,0.06)" }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider", px: 3, pt: 2 }}>
            <Tabs
              value={activeTab}
              onChange={(_, v) => {
                setActiveTab(v);
                setStatusFilter("ALL");
                setPage(0);
              }}
            >
              <Tab
                icon={<ShoppingBagIcon fontSize="small" />}
                iconPosition="start"
                label={`Purchase Orders (${orders.length})`}
                sx={{ fontWeight: 700, textTransform: "none" }}
              />
              <Tab
                icon={<InventoryIcon fontSize="small" />}
                iconPosition="start"
                label={`Applications & Enquiries (${applications.length})`}
                sx={{ fontWeight: 700, textTransform: "none" }}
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
                  ? "Search by Order ID, Name, Email, Phone, or PayU Txn ID..."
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
                  <TableHead sx={{ bgcolor: "#f8fafc" }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>Order ID</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Customer</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Contact</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Qty &amp; Amount</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>PayU Payment</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Order Status</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700 }}>
                        Details
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredOrders.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} align="center" sx={{ py: 6, color: "text.secondary" }}>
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
                                <Typography fontWeight={700} fontSize="0.85rem" color="primary">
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
                                  {ORDER_STATUSES.map((st) => (
                                    <MenuItem key={st} value={st}>
                                      {st}
                                    </MenuItem>
                                  ))}
                                </Select>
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
                                <Tooltip title="View Full Order Details">
                                  <IconButton onClick={() => setSelectedOrder(order)} color="primary">
                                    <VisibilityIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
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
                  <TableHead sx={{ bgcolor: "#f8fafc" }}>
                    <TableRow>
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
                              <Typography fontWeight={700} fontSize="0.85rem" color="primary">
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
                              <IconButton onClick={() => setSelectedApp(app)} color="primary">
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
                {selectedOrder.custom_message && (
                  <Typography>
                    <strong>Custom Message:</strong> {selectedOrder.custom_message}
                  </Typography>
                )}
              </Stack>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSelectedOrder(null)}>Close</Button>
          </DialogActions>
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
            <Button onClick={() => setSelectedApp(null)}>Close</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </DashboardWrapper>
  );
}

