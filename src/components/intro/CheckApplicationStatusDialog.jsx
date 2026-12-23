import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { Refresh, TrackChanges } from "@mui/icons-material";
import { Maximize2, Minimize2, X } from "lucide-react";
import { Link } from "react-router-dom";
import { ChatbotAPI } from "../../apis/ChatbotAPI";
import {
  ApplicationStatusCard,
  OtpVerificationCard,
} from "../chatbot/SupportAndStatusCards";

export default function CheckApplicationStatusDialog({ open, onClose }) {
  const [sessionId, setSessionId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);
  const [statusData, setStatusData] = useState(null);
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState(null);
  const [isMaximized, setIsMaximized] = useState(false);

  const loadSessionAndStatus = useCallback(async ({ forceNew = false } = {}) => {
    setLoading(true);
    setError(null);
    if (forceNew) {
      setVerified(false);
      setStatusData(null);
      setApplications([]);
    }
    try {
      const sessionRes = await ChatbotAPI.initOrResumeSession({ forceNew });
      const activeSessionId = sessionRes?.sessionId || null;
      setSessionId(activeSessionId);
      if (!activeSessionId) {
        setError("Could not initialize verification session. Please try again.");
        return;
      }

      try {
        const res = await ChatbotAPI.getApplicationStatus({
          sessionId: activeSessionId,
        });
        setVerified(true);
        setStatusData(res);
        setApplications(Array.isArray(res?.applications) ? res.applications : []);
      } catch (statusErr) {
        if (statusErr?.status === 401) {
          setVerified(false);
          setStatusData(null);
          setApplications([]);
        } else {
          setError(
            statusErr?.message ||
              "Could not check application status right now. Please try again."
          );
        }
      }
    } catch (err) {
      setError(
        err?.message || "Unable to connect to verification service. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      loadSessionAndStatus({ forceNew: false });
    }
  }, [open, loadSessionAndStatus]);

  const handleOtpVerified = async () => {
    if (!sessionId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await ChatbotAPI.getApplicationStatus({ sessionId });
      setVerified(true);
      setStatusData(res);
      setApplications(Array.isArray(res?.applications) ? res.applications : []);
    } catch (err) {
      setError(err?.message || "Could not fetch your loan applications.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={isMaximized}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: isMaximized ? 0 : "20px",
          overflow: "hidden",
          fontFamily: "'Poppins', sans-serif",
          boxShadow: "0 24px 60px rgba(15, 23, 42, 0.22)",
        },
      }}
    >
      <DialogTitle
        sx={{
          background: "linear-gradient(135deg, #2b3de0 0%, #1d2ebd 100%)",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 2.5,
          py: 1.8,
        }}
      >
        <Stack direction="row" spacing={1.2} alignItems="center">
          <TrackChanges sx={{ fontSize: 22 }} />
          <Box>
            <Typography
              fontWeight={700}
              sx={{ fontSize: "1.02rem", lineHeight: 1.2, fontFamily: "Poppins" }}
            >
              Check Application Status
            </Typography>
            <Typography
              sx={{ fontSize: "0.72rem", opacity: 0.9, fontFamily: "Poppins" }}
            >
              Email OTP verified application tracking
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center">
          <Tooltip title={isMaximized ? "Exit Full Screen" : "Maximize Full Screen"}>
            <IconButton
              onClick={() => setIsMaximized((prev) => !prev)}
              size="small"
              aria-label={isMaximized ? "Exit full screen" : "Maximize full screen"}
              sx={{
                color: "#ffffff",
                bgcolor: "rgba(255,255,255,0.14)",
                "&:hover": { bgcolor: "rgba(255,255,255,0.25)" },
              }}
            >
              {isMaximized ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
            </IconButton>
          </Tooltip>

          <Tooltip title="Close">
            <IconButton
              onClick={onClose}
              size="small"
              aria-label="Close application status dialog"
              sx={{
                color: "#ffffff",
                bgcolor: "rgba(255,255,255,0.14)",
                "&:hover": { bgcolor: "rgba(255,255,255,0.25)" },
              }}
            >
              <X size={18} />
            </IconButton>
          </Tooltip>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: { xs: 2, sm: 3 }, bgcolor: "#f8faff" }}>
        <Box sx={{ maxWidth: isMaximized ? 920 : "100%", mx: "auto", width: "100%" }}>
        {loading ? (
          <Stack alignItems="center" justifyContent="center" spacing={1.5} sx={{ py: 5 }}>
            <CircularProgress size={30} sx={{ color: "#3244e6" }} />
            <Typography sx={{ fontSize: "0.84rem", color: "#475569", fontFamily: "Poppins" }}>
              Loading application status...
            </Typography>
          </Stack>
        ) : (
          <Stack spacing={1.5}>
            {error && (
              <Alert severity="error" sx={{ borderRadius: 2, fontSize: "0.8rem" }}>
                {error}
              </Alert>
            )}

            {!verified ? (
              <Box>
                <Typography
                  sx={{
                    fontSize: "0.84rem",
                    color: "#334155",
                    lineHeight: 1.6,
                    mb: 1,
                    fontFamily: "Poppins",
                  }}
                >
                  To protect your financial privacy, please verify via OTP on your
                  registered email to view your loan application tracking status, ticket
                  status, and any pending document requirements.
                </Typography>

                <OtpVerificationCard
                  sessionId={sessionId}
                  isCompact={false}
                  onVerified={handleOtpVerified}
                />
              </Box>
            ) : (
              <Box>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  flexWrap="wrap"
                  gap={1}
                  sx={{ mb: 1 }}
                >
                  <Typography
                    sx={{
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      color: "#0f172a",
                      fontFamily: "Poppins",
                    }}
                  >
                    {applications.length > 0
                      ? "Identity verified! Here are your F2Fintech loan applications:"
                      : statusData?.message || "Identity verified."}
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <Button
                      size="small"
                      startIcon={<Refresh sx={{ fontSize: 15 }} />}
                      onClick={handleOtpVerified}
                      sx={{
                        textTransform: "none",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        color: "#3244e6",
                      }}
                    >
                      Refresh
                    </Button>
                    <Button
                      size="small"
                      onClick={() => loadSessionAndStatus({ forceNew: true })}
                      sx={{
                        textTransform: "none",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        color: "#64748b",
                      }}
                    >
                      Change Email
                    </Button>
                  </Stack>
                </Stack>

                {applications.length > 0 ? (
                  <ApplicationStatusCard
                    applications={applications}
                    sessionId={sessionId}
                    isCompact={false}
                    allowDocumentUpload={false}
                    onApplicationsUpdated={setApplications}
                  />
                ) : (
                  <Box
                    sx={{
                      p: 2.5,
                      borderRadius: 2.5,
                      bgcolor: "#ffffff",
                      border: "1px solid #dbeafe",
                      textAlign: "center",
                      mt: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.85rem",
                        color: "#475569",
                        mb: 1.5,
                        fontFamily: "Poppins",
                      }}
                    >
                      {statusData?.message ||
                        "No submitted loan applications were found for this verified email."}
                    </Typography>
                    <Button
                      component={Link}
                      to="/application-form"
                      variant="contained"
                      onClick={onClose}
                      sx={{
                        bgcolor: "#3244e6",
                        "&:hover": { bgcolor: "#1d2ebd" },
                        borderRadius: "999px",
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "0.82rem",
                        px: 2.5,
                      }}
                    >
                      Apply for a Loan
                    </Button>
                  </Box>
                )}
              </Box>
            )}
          </Stack>
        )}
        </Box>
      </DialogContent>
    </Dialog>
  );
}

CheckApplicationStatusDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
