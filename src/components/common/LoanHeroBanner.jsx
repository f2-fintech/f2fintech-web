import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";

/**
 * Shared hero banner section for the 4 updated loan product pages (`xs` 900×820
 * light-blue mobile layout, `sm+` 3:1 desktop banner with high-contrast action buttons).
 */
export default function LoanHeroBanner({
  mobileImage,
  desktopImage,
  seoTitle,
  seoDescription,
}) {
  return (
    <Box
      component="section"
      sx={{
        backgroundImage: {
          xs: `url('${mobileImage}')`,
          sm: `url('${desktopImage}')`,
        },
        backgroundColor: "#E8F2FA",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
        py: 0,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
        aspectRatio: { xs: "900 / 820", sm: "3 / 1" },
        width: "100%",
      }}
    >
      {/* Visually hidden text for SEO compliance inside Hero Section */}
      <Box
        sx={{
          position: "absolute",
          width: "1px",
          height: "1px",
          padding: 0,
          margin: "-1px",
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          border: 0,
        }}
      >
        <Typography variant="h2">{seoTitle}</Typography>
        <Typography variant="body1">{seoDescription}</Typography>
      </Box>

      <Box
        sx={{
          width: "100%",
          px: { xs: "4%", sm: "2.7%" },
          pb: { xs: "7%", sm: "1.6%", md: "2.2%", lg: "2.6%" },
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "flex-start",
          gap: { xs: 1.1, sm: 1.5, md: 2 },
          flexWrap: "wrap",
        }}
      >
        <Button
          variant="contained"
          component={Link}
          to="/eligibility-checker"
          sx={{
            bgcolor: "#2947E6",
            color: "#FFFFFF",
            fontWeight: 600,
            "&:hover": {
              bgcolor: "#1E36C5",
              color: "#FFFFFF",
              borderColor: "#1E36C5",
            },
            px: { xs: 2, sm: 2.2, md: 3 },
            py: 1,
            fontSize: { xs: "0.76rem", sm: "0.75rem", md: "0.85rem", lg: "0.9rem" },
            borderRadius: "30px",
            textTransform: "none",
            height: { xs: "34px", sm: "28px", md: "36px", lg: "42px" },
            width: { xs: "148px", sm: "auto" },
            minWidth: { xs: "148px", sm: "130px", md: "160px", lg: "180px" },
            boxShadow: "0px 8px 20px rgba(41, 71, 230, 0.28)",
            border: "1.5px solid #2947E6",
          }}
        >
          Check Eligibility
        </Button>

        <Button
          variant="outlined"
          component={Link}
          to="/application-form"
          sx={{
            border: "1.5px solid #2947E6",
            bgcolor: "#FFFFFF",
            color: "#2947E6",
            fontWeight: 600,
            "&:hover": {
              bgcolor: "#EFF4FF",
              borderColor: "#1E36C5",
              color: "#1E36C5",
            },
            px: { xs: 2, sm: 2.2, md: 3 },
            py: 1,
            fontSize: { xs: "0.76rem", sm: "0.75rem", md: "0.85rem", lg: "0.9rem" },
            borderRadius: "30px",
            textTransform: "none",
            height: { xs: "34px", sm: "28px", md: "36px", lg: "42px" },
            width: { xs: "148px", sm: "auto" },
            minWidth: { xs: "148px", sm: "115px", md: "140px", lg: "150px" },
            boxShadow: "0px 4px 14px rgba(15, 23, 42, 0.08)",
          }}
        >
          Apply Now
        </Button>
      </Box>
    </Box>
  );
}

LoanHeroBanner.propTypes = {
  mobileImage: PropTypes.string.isRequired,
  desktopImage: PropTypes.string.isRequired,
  seoTitle: PropTypes.string.isRequired,
  seoDescription: PropTypes.string.isRequired,
};

