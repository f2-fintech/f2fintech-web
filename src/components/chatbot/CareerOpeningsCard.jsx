import PropTypes from "prop-types";
import { Box, Button, Chip, Paper, Stack, Typography } from "@mui/material";
import { ArrowForward, CurrencyRupee, LocationOn, WorkOutline } from "@mui/icons-material";
import { resolveJobStatusLabel, stripHtmlToText } from "../../apis/CareersAPI";

function getStatusChipColors(label) {
  const lower = String(label || "open").toLowerCase();
  if (lower.includes("fill")) {
    return { bgcolor: "#fef3c7", color: "#b45309", border: "1px solid #fde68a" };
  }
  if (lower.includes("appli")) {
    return { bgcolor: "#eff6ff", color: "#1d4ed8", border: "1px solid #bfdbfe" };
  }
  return { bgcolor: "#ecfdf5", color: "#047857", border: "1px solid #a7f3d0" };
}

export default function CareerOpeningsCard({
  data,
  isCompact = false,
  onApplyJob,
}) {
  const jobs = Array.isArray(data?.jobs) ? data.jobs : [];
  const jobStatuses = Array.isArray(data?.jobStatuses) ? data.jobStatuses : [];

  if (jobs.length === 0) {
    return null;
  }

  return (
    <Stack spacing={1} sx={{ mt: 1 }}>
      {jobs.map((job, index) => {
        const jobKey = job._id || job.id || job.jobID || `${job.title}-${index}`;
        const statusLabel = resolveJobStatusLabel(job.status, jobStatuses);
        const locationText = job.city
          ? `${job.city}${job.state ? `, ${job.state}` : ""}`
          : "Noida, UP";
        const salaryText = job.compensation
          ? String(job.compensation).includes("₹")
            ? job.compensation
            : `₹${job.compensation}`
          : "Not Disclosed";
        const summary = stripHtmlToText(job.description, isCompact ? 105 : 140);

        return (
          <Paper
            key={jobKey}
            elevation={0}
            sx={{
              p: isCompact ? 1.3 : 1.6,
              borderRadius: 2.5,
              border: "1px solid #e2e8f0",
              bgcolor: "#ffffff",
              boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
            }}
          >
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="flex-start"
              spacing={1}
              sx={{ mb: 0.6 }}
            >
              <Typography
                variant="subtitle2"
                fontWeight={700}
                color="#0f172a"
                sx={{ fontSize: isCompact ? "0.75rem" : "0.8rem", lineHeight: 1.3 }}
              >
                {job.title}
              </Typography>
              <Chip
                size="small"
                label={statusLabel}
                sx={{
                  height: 22,
                  fontSize: "0.61rem",
                  fontWeight: 700,
                  flexShrink: 0,
                  ...getStatusChipColors(statusLabel),
                }}
              />
            </Stack>

            <Stack
              direction="row"
              flexWrap="wrap"
              gap={1}
              alignItems="center"
              sx={{ mb: summary ? 0.75 : 1, color: "#475569" }}
            >
              <Stack direction="row" spacing={0.4} alignItems="center">
                <WorkOutline sx={{ fontSize: 13, color: "#64748b" }} />
                <Typography variant="caption" fontWeight={600}>
                  {job.type || "Full-Time"}
                </Typography>
              </Stack>
              <Stack direction="row" spacing={0.4} alignItems="center">
                <LocationOn sx={{ fontSize: 13, color: "#64748b" }} />
                <Typography variant="caption" fontWeight={600}>
                  {locationText}
                </Typography>
              </Stack>
              <Stack direction="row" spacing={0.3} alignItems="center">
                <CurrencyRupee sx={{ fontSize: 13, color: "#059669" }} />
                <Typography variant="caption" fontWeight={700} color="#047857">
                  {salaryText}
                </Typography>
              </Stack>
            </Stack>

            {summary && (
              <Typography
                variant="caption"
                color="#64748b"
                sx={{ display: "block", lineHeight: 1.45, mb: 1 }}
              >
                {summary}
              </Typography>
            )}

            <Box>
              <Button
                size="small"
                variant="contained"
                disableElevation
                endIcon={<ArrowForward sx={{ fontSize: "0.74rem !important" }} />}
                onClick={() => onApplyJob?.(job)}
                sx={{
                  bgcolor: "#3244e6",
                  color: "#ffffff",
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: isCompact ? "0.65rem" : "0.68rem",
                  borderRadius: 2,
                  px: 1.5,
                  py: 0.45,
                  "&:hover": { bgcolor: "#1d2ebd" },
                }}
              >
                Apply Now
              </Button>
            </Box>
          </Paper>
        );
      })}
    </Stack>
  );
}

CareerOpeningsCard.propTypes = {
  data: PropTypes.shape({
    jobs: PropTypes.arrayOf(PropTypes.object),
    jobStatuses: PropTypes.arrayOf(PropTypes.object),
  }),
  isCompact: PropTypes.bool,
  onApplyJob: PropTypes.func,
};

