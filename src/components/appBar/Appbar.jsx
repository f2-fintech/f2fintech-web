import React from "react";

import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import {
  MenuItem,
  Menu,
  MenuList,
  Typography,
  Box,
  Badge,
  IconButton,
  Avatar,
  useMediaQuery,
  Drawer,
  styled,
  List,
  ListItem,
  ListItemButton,
  Divider,
  ListItemText,
  Tooltip,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import NotificationsIcon from "@mui/icons-material/Notifications";
import CircleIcon from "@mui/icons-material/Circle";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import LogoutIcon from "@mui/icons-material/Logout";
import { keyframes } from "@mui/system";

import { pages, products } from "../../data/Data";
import { Utility } from "../utility";
import API from "../../apis";
import {
  setNewYearEnabledPreference,
  useNewYearTheme,
} from "../../config/festivalConfig";
import {
  NewYearCountdownBar,
  NewYearToggleButton,
} from "../festival/NewYearDecorations";

export default function ResponsiveAppBar() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [blogAnchorEl, setBlogAnchorEl] = React.useState(null);
  const [resourcesAnchorEl, setResourcesAnchorEl] = useState(null);
  const [regulatoryAnchorEl, setRegulatoryAnchorEl] = useState(null);

  const [b2bAnchorEl, setB2bAnchorEl] = useState(null);
  const [userMenuAnchorEl, setUserMenuAnchorEl] = useState(null);
  const [userNotificationAnchorEl, setUserNotificationAnchorEl] =
    useState(null);
  const [notifications, setNotifications] = useState([]);
  const [visibleNotificationsCount, setVisibleNotificationsCount] = useState(5);
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width: 1199.95px)");
  // Detect touch-primary devices (iPad Pro, tablets, mobiles).
  // Only (pointer: coarse) is used - desktop browsers expose maxTouchPoints > 0
  // even on non-touch hardware, which would falsely trigger click-mode on desktop.
  const [isTouch, setIsTouch] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    setIsTouch(mq.matches);
    const handler = (e) => setIsTouch(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  const [open, setOpen] = useState(false);
  const toggleDrawer = (state) => () => setOpen(state);

  useEffect(() => {
    if (!isMobile && open) {
      setOpen(false);
    }
  }, [isMobile, open]);

  const location = useLocation();
  const { getLocalStorage, remLocalStorage, groupNotificationsByDate } =
    Utility();
  const [currentUser, setCurrentUser] = useState(() => getLocalStorage("customerInfo"));
  const username = currentUser?.name;
  const customerId = currentUser?.id;
  const userRole = currentUser?.role?.toLowerCase()?.trim();
  const isAdmin =
    userRole === "admin" ||
    userRole === "superadmin" ||
    currentUser?.is_admin === true ||
    currentUser?.isAdmin === true ||
    currentUser?.email?.toLowerCase()?.includes("admin");
  const isMarketingAgent =
    userRole === "marketing_agent" || userRole === "marketting_agent";
  const canShowLogout = isAdmin || isMarketingAgent;

  const timeoutRef = React.useRef(null);

  const openMenu = (setAnchor, event) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setAnchorEl(null);

    setResourcesAnchorEl(null);
    setRegulatoryAnchorEl(null);
    setB2bAnchorEl(null);
    setUserMenuAnchorEl(null);
    setAnchor(event.currentTarget);
  };

  const closeMenu = (setAnchor) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setAnchor(null);
    }, 150);
  };

  const keepMenu = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleBlogMenuOpen = (event) => {
    setBlogAnchorEl(event.currentTarget);
  };
  const handleResourcesMenuOpen = (event) => {
    setResourcesAnchorEl(event.currentTarget);
  };
  const handleRegulatoryMenuOpen = (event) => {
    setRegulatoryAnchorEl(event.currentTarget);
  };

  const handleB2bMenuOpen = (event) => {
    setB2bAnchorEl(event.currentTarget);
  };
  const handleB2bMenuClose = () => {
    setB2bAnchorEl(null);
  };
  useEffect(() => {
    handleMenuClose();
    handleUserMenuClose();
    handleNotificationMenuClose();
    handleBlogMenuClose();
    handleResourcesMenuClose();
    handleRegulatoryMenuClose();

    handleB2bMenuClose();
    setOpen(false);
    setCurrentUser(getLocalStorage("customerInfo"));
  }, [location]);

  useEffect(() => {
    const handleStorageChange = () => {
      setCurrentUser(getLocalStorage("customerInfo"));
    };
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("customerInfoUpdate", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("customerInfoUpdate", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const closeAllMenusOnScroll = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      setAnchorEl(null);

      setResourcesAnchorEl(null);
      setRegulatoryAnchorEl(null);
      setB2bAnchorEl(null);
      setBlogAnchorEl(null);
      setUserMenuAnchorEl(null);
    };
    window.addEventListener("scroll", closeAllMenusOnScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", closeAllMenusOnScroll);
    };
  }, []);

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleBlogMenuClose = () => {
    setBlogAnchorEl(null);
  };

  const handleResourcesMenuClose = () => {
    setResourcesAnchorEl(null);
  };

  const handleRegulatoryMenuClose = () => {
    setRegulatoryAnchorEl(null);
  };



  const handleNotificationMenuOpen = (event) => {
    setUserNotificationAnchorEl(event.currentTarget);
  };
  const handleNotificationMenuClose = () => {
    setUserNotificationAnchorEl(null);
    setVisibleNotificationsCount(5);
  };
  const handleUserMenuOpen = (event) => {
    // Toggle: if already open, close it; otherwise open it
    if (userMenuAnchorEl) {
      setUserMenuAnchorEl(null);
    } else {
      setUserMenuAnchorEl(event.currentTarget);
    }
  };
  const handleUserMenuClose = () => {
    setUserMenuAnchorEl(null);
  };
  const handleLogout = () => {
    localStorage.clear(); // Clear all items from local storage
    setCurrentUser(null);
    handleUserMenuClose();
    navigate("/");
  };

  const handleResetPassword = () => {
    handleUserMenuClose();
    navigate("/reset-password");
  };

  function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }
  const handleMarkAsRead = async (id, type) => {
    try {
      const response = await API.NotificationAPI.markAsRead(id);
      if (response.data.status === "Success") {
        setNotifications(
          notifications.map((notif) =>
            notif.id === id ? { ...notif, status: "read" } : notif
          )
        );
        if (type === "loan") {
          navigate("/loan-tracker");
          handleNotificationMenuClose();
        }
      } else {
        console.error(
          "Error marking notification as read:",
          response.data.message
        );
      }
    } catch (err) {
      console.error("Error marking notification as read:", err);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      const response = await API.NotificationAPI.markAllAsRead(customerId);
      if (response.data.status === "Success") {
        setNotifications(
          notifications.map((notif) => ({ ...notif, status: "read" }))
        );
      } else {
        console.error(
          "Error marking all notifications as read:",
          response.data.message
        );
      }
    } catch (err) {
      console.error("Error marking all notifications as read:", err);
    }
  };
  const unreadCount = notifications.filter(
    (notif) => notif.status !== "read"
  ).length;
  const handleMouseEnter = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMouseOut = () => {
    setAnchorEl(null);
  };
  const handleViewMore = () => {
    setVisibleNotificationsCount((prevCount) => prevCount + 5);
  };

  const sortedNotifications = [...notifications]
    .filter((notif) => notif.status !== "read")
    .sort((a, b) => {
      const dateComparison = new Date(b.createdAt) - new Date(a.createdAt);

      if (dateComparison === 0) {
        if (a.status === b.status) return 0;
        return a.status === "read" ? 1 : -1;
      }

      return dateComparison;
    });

  const displayedNotifications = sortedNotifications.slice(
    0,
    visibleNotificationsCount
  );

  const groupedDisplayedNotifications = groupNotificationsByDate(
    displayedNotifications
  );

  const sortedDisplayedDates = Object.keys(groupedDisplayedNotifications).sort(
    (a, b) => new Date(b) - new Date(a)
  );

  useEffect(() => {
    if (customerId) {
      API.NotificationAPI.getNotification(customerId)
        .then(({ data: res }) => {
          if (res.status === "Success") {
            setNotifications(res.data.rows);
          }
        })
        .catch((err) => console.log(err, "Appbar Notification Error"));
    }
  }, [customerId]);

  const DrawerHeader = styled("div")(() => ({
    display: "flex",
    alignItems: "center",
    padding: "5px",
    justifyContent: "flex-end",
  }));

  const marqueeScroll = keyframes`
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  `;

  const MarqueeItem = () => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 4, whiteSpace: 'nowrap' }}>
      <Typography sx={{ color: '#fff', fontSize: { xs: '0.65rem', md: '0.8rem' }, fontWeight: 500, fontFamily: 'Poppins', whiteSpace: 'nowrap' }}>
        As seen On
      </Typography>
      <Typography sx={{ color: '#00d2ff', fontSize: { xs: '0.65rem', md: '0.8rem' }, fontWeight: 700, fontFamily: 'Poppins', whiteSpace: 'nowrap' }}>
        SHARK TANK
      </Typography>
      <Typography sx={{ color: '#ffcc00', fontSize: { xs: '0.65rem', md: '0.8rem' }, fontWeight: 700, fontFamily: 'Poppins', whiteSpace: 'nowrap' }}>
        INDIA
      </Typography>
      <Typography sx={{ color: '#fff', fontSize: { xs: '0.65rem', md: '0.8rem' }, fontWeight: 500, fontFamily: 'Poppins', whiteSpace: 'nowrap' }}>
        Season - 05
      </Typography>
    </Box>
  );

  const theme = useTheme();
  const isIpadPro = useMediaQuery(
    "only screen and (min-device-width: 1024px) and (max-device-width: 1366px) and (-webkit-min-device-pixel-ratio: 2)"
  );
  const { pathname } = useLocation();
  const isHomePage = pathname === "/" || pathname === "";
  const {
    isNewYearConfigured,
    isNewYearEnabled,
    isNewYearActive,
  } = useNewYearTheme();
  const showSitewideNewYear = isNewYearActive && !pathname.startsWith("/admin");
  const handleToggleNewYear = () => {
    setNewYearEnabledPreference(!isNewYearEnabled);
  };

  const navButtonSx = {
    fontSize: { lg: "clamp(0.75rem, 0.85vw, 0.88rem)", xl: "0.88rem" },
    lineHeight: 1.3,
    minWidth: "auto",
    flexShrink: 0,
    color: "#1e293b",
    fontFamily: "Poppins",
    fontWeight: 500,
    textTransform: "none",
    px: { lg: "clamp(5px, 0.55vw, 9px)", xl: "10px" },
    py: "5px",
    borderRadius: "6px",
    backgroundColor: "transparent",
    transition: "all 200ms ease-in-out",
    "& .MuiButton-endIcon": {
      ml: "2px",
      mr: "-2px",
    },
    "&:hover": {
      backgroundColor: "rgba(32, 78, 216, 0.08) !important",
      color: "#204ed8",
      transform: "translateY(-1px)",
    },
    "&:focus": {
      backgroundColor: "transparent !important",
    },
    "&:active": {
      backgroundColor: "rgba(32, 78, 216, 0.12) !important",
    },
    "&.MuiButton-root": {
      backgroundColor: "transparent",
      "&:hover": {
        backgroundColor: "rgba(32, 78, 216, 0.08) !important",
      },
    },
  };

  const NavDivider = () => (
    <Box
      component="span"
      sx={{
        width: "1px",
        height: "14px",
        backgroundColor: "rgba(0, 0, 0, 0.16)",
        mx: { lg: "clamp(1px, 0.15vw, 3px)", xl: "4px" },
        flexShrink: 0,
        display: "inline-block",
        alignSelf: "center",
      }}
    />
  );
  return (
    <>
      {/* SHARK TANK MARQUEE - visible only on home page */}
      {isHomePage && (
        <Box
          sx={{
            width: "100%",
            backgroundColor: "#204ed8",
            overflow: "hidden",
            py: .4,
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            display: 'flex',
            position: 'relative'
          }}
        >
          <Box
            sx={{
              display: "flex",
              width: "max-content",
              animation: `${marqueeScroll} 30s linear infinite`,
              "&:hover": {
                animationPlayState: "paused",
              },
            }}
          >
            {[...Array(10)].map((_, i) => (
              <MarqueeItem key={i} />
            ))}
          </Box>
        </Box>
      )}

      <Box
        component="nav"
        role="navigation"
        sx={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: { xs: "60px", sm: "70px", md: "80px" },
          backgroundColor: "#eaf4f4",
          overflowX: "clip",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            px: { xs: 1.5, sm: 2.5, lg: 2, xl: 3 },
            boxSizing: "border-box",
            backgroundColor: "#eaf4f4",
            color: theme.palette.primary.main,
          }}
        >
          {/* LOGO */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              flexShrink: 0,
              mr: { lg: 1, xl: 2 },
            }}
          >
            <Toolbar
              disableGutters
              sx={{
                display: "flex",
                alignItems: "center",
                minHeight: "unset !important",
                height: "100%",
              }}
            >
              <Link to="/" onClick={topFunction} style={{ display: "flex", alignItems: "center" }}>
                <Box
                  component="img"
                  src="/f2Fintechlogo-old.webp"
                  alt="Logo"
                  sx={{
                    height: isIpadPro
                      ? "60px"
                      : { xs: "48px", sm: "56px", md: "64px", lg: "68px", xl: "72px" },
                    width: "auto",
                    objectFit: "contain",
                    display: "block",
                  }}
                />
              </Link>
            </Toolbar>
          </Box>

          {/* SHOW ON MOBILE  */}
          <Drawer
            sx={{
              display: { xs: "block", lg: "none" },
              "& .MuiDrawer-paper": {
                width: isIpadPro ? 320 : 250,
                maxWidth: "80vw",
                boxSizing: "border-box",
                backgroundColor: "#eaf4f4",
              },
            }}
            variant="temporary"
            anchor="right"
            open={open}
            onClose={toggleDrawer(false)}
          >
            <DrawerHeader>
              <IconButton sx={{ color: "#000" }} onClick={toggleDrawer(false)} aria-label="close drawer">
                <ChevronRightIcon />
              </IconButton>
            </DrawerHeader>
            <Divider sx={{ my: 0.5, borderColor: "rgba(0,0,0,0.06)" }} />
            <Button
              href="/about-us"
              sx={{
                height: "40px",
                textTransform: "none",
                color: "#000",
                fontSize: isIpadPro ? "1.2rem" : { xs: "0.95rem", sm: "1.1rem" },
                fontFamily: "Poppins",
                justifyContent: "flex-start",
              }}
            >
              About Us
            </Button>
            <Divider sx={{ my: 0.5, borderColor: "rgba(0,0,0,0.06)" }} />
            <Button
              aria-controls={anchorEl ? "menu-appbar" : undefined}
              aria-haspopup="true"
              onClick={anchorEl ? handleMenuClose : handleMenuOpen}
              endIcon={
                isMobile && !Boolean(anchorEl) ? (
                  <ChevronRightIcon />
                ) : (
                  <ArrowDropDownIcon />
                )
              }
              sx={{
                height: "40px",
                textTransform: "none",
                color: "#000",
                fontSize: isIpadPro ? "1.2rem" : { xs: "0.95rem", sm: "1.1rem" },
                fontFamily: "Poppins",
                justifyContent: "flex-start",
              }}
            >
              Products
            </Button>
            {Boolean(anchorEl) && (
              <List
                sx={{
                  backgroundColor: "white",
                  color: "black",
                  fontWeight: "100 !important",
                }}
              >
                {products.map((product) => {
                  const isExternal = product.href.startsWith("http");
                  return (
                    <ListItem key={product.title} disablePadding>
                      <ListItemButton
                        component={isExternal ? "a" : Link}
                        {...(isExternal
                          ? { href: product.href, target: "_blank", rel: "noopener noreferrer" }
                          : { to: product.href })}
                        onClick={() => {
                          setOpen(false);
                          if (!isExternal) topFunction();
                        }}
                      >
                        <ListItemText
                          primary={product.title}
                          primaryTypographyProps={{
                            style: {
                              fontSize: isIpadPro ? "1.1rem" : "0.9rem",
                              fontWeight: "100",
                            },
                          }}
                        />
                      </ListItemButton>
                    </ListItem>
                  );
                })}
              </List>
            )}

            <Divider sx={{ my: 0.5, borderColor: "rgba(0,0,0,0.06)" }} />
            <Button
              href="/cards"
              sx={{
                height: "40px",
                textTransform: "none",
                color: "#000",
                fontSize: isIpadPro ? "1.2rem" : { xs: "0.95rem", sm: "1.1rem" },
                fontFamily: "Poppins",
                justifyContent: "flex-start",
              }}
            >
              Cards
            </Button>

            <Divider sx={{ my: 0.5, borderColor: "rgba(0,0,0,0.06)" }} />
            <Button
              aria-controls={resourcesAnchorEl ? "resources-menu-appbar" : undefined}
              aria-haspopup="true"
              onClick={resourcesAnchorEl ? handleResourcesMenuClose : handleResourcesMenuOpen}
              endIcon={
                isMobile && !Boolean(resourcesAnchorEl) ? (
                  <ChevronRightIcon />
                ) : (
                  <ArrowDropDownIcon />
                )
              }
              sx={{
                height: "40px",
                textTransform: "none",
                color: "#000",
                fontSize: isIpadPro ? "1.2rem" : { xs: "0.95rem", sm: "1.1rem" },
                fontFamily: "Poppins",
                justifyContent: "flex-start",
              }}
            >
              Resources
            </Button>
            {Boolean(resourcesAnchorEl) && (
              <List
                sx={{
                  backgroundColor: "white",
                  color: "black",
                  fontWeight: "100 !important",
                }}
              >
                <ListItem disablePadding>
                  <ListItemButton href="/blogs">
                    <ListItemText
                      primary="Blogs"
                      primaryTypographyProps={{
                        style: {
                          fontSize: isIpadPro ? "1.1rem" : "0.9rem",
                          fontWeight: "100",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton href="/loan-presentations">
                    <ListItemText
                      primary="Loan Presentations"
                      primaryTypographyProps={{
                        style: {
                          fontSize: isIpadPro ? "1.1rem" : "0.9rem",
                          fontWeight: "100",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton onClick={() => (window.location.href = "https://finwise-eligibility.netlify.app/")}>
                    <ListItemText
                      primary="Eligibility Checker"
                      primaryTypographyProps={{
                        style: {
                          fontSize: isIpadPro ? "1.1rem" : "0.9rem",
                          fontWeight: "100",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              </List>
            )}

            <Divider sx={{ my: 0.5, borderColor: "rgba(0,0,0,0.06)" }} />
            <Button
              aria-controls={b2bAnchorEl ? "b2b-menu-appbar" : undefined}
              aria-haspopup="true"
              onClick={b2bAnchorEl ? handleB2bMenuClose : handleB2bMenuOpen}
              endIcon={
                isMobile && !Boolean(b2bAnchorEl) ? (
                  <ChevronRightIcon />
                ) : (
                  <ArrowDropDownIcon />
                )
              }
              sx={{
                height: "40px",
                textTransform: "none",
                color: "#000",
                fontSize: isIpadPro ? "1.2rem" : { xs: "0.95rem", sm: "1.1rem" },
                fontFamily: "Poppins",
                justifyContent: "flex-start",
              }}
            >
              B2B
            </Button>
            {Boolean(b2bAnchorEl) && (
              <List
                sx={{
                  backgroundColor: "white",
                  color: "black",
                  fontWeight: "100 !important",
                }}
              >
                <ListItem disablePadding>
                  <ListItemButton href="/realtor">
                    <ListItemText
                      primary="Realtor"
                      primaryTypographyProps={{
                        style: {
                          fontSize: isIpadPro ? "1.1rem" : "0.9rem",
                          fontWeight: "100",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton href="/dsa">
                    <ListItemText
                      primary="Channel Partner/Broker"
                      primaryTypographyProps={{
                        style: {
                          fontSize: isIpadPro ? "1.1rem" : "0.9rem",
                          fontWeight: "100",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              </List>
            )}

            <Divider sx={{ my: 0.5, borderColor: "rgba(0,0,0,0.06)" }} />
            <Button
              href="/careers"
              sx={{
                height: "40px",
                textTransform: "none",
                color: "#000",
                fontSize: isIpadPro ? "1.2rem" : { xs: "0.95rem", sm: "1.1rem" },
                fontFamily: "Poppins",
                justifyContent: "flex-start",
              }}
            >
              Careers
            </Button>

            <Divider sx={{ my: 0.5, borderColor: "rgba(0,0,0,0.06)" }} />
            <Button
              href="/download-cibil"
              sx={{
                height: "40px",
                textTransform: "none",
                color: "#000",
                fontSize: isIpadPro ? "1.2rem" : { xs: "0.95rem", sm: "1.1rem" },
                fontFamily: "Poppins",
                justifyContent: "flex-start",
              }}
            >
              CIBIL Report
            </Button>

            <Divider sx={{ my: 0.5, borderColor: "rgba(0,0,0,0.06)" }} />
            <Button
              aria-controls={regulatoryAnchorEl ? "regulatory-menu-appbar" : undefined}
              aria-haspopup="true"
              onClick={regulatoryAnchorEl ? handleRegulatoryMenuClose : handleRegulatoryMenuOpen}
              endIcon={
                isMobile && !Boolean(regulatoryAnchorEl) ? (
                  <ChevronRightIcon />
                ) : (
                  <ArrowDropDownIcon />
                )
              }
              sx={{
                height: "40px",
                textTransform: "none",
                color: "#000",
                fontSize: isIpadPro ? "1.2rem" : { xs: "0.95rem", sm: "1.1rem" },
                fontFamily: "Poppins",
                justifyContent: "flex-start",
              }}
            >
              Regulatory
            </Button>
            {Boolean(regulatoryAnchorEl) && (
              <List
                sx={{
                  backgroundColor: "white",
                  color: "black",
                  fontWeight: "100 !important",
                }}
              >
                <ListItem disablePadding>
                  <ListItemButton href="/compliance">
                    <ListItemText
                      primary="Compliance"
                      primaryTypographyProps={{
                        style: {
                          fontSize: isIpadPro ? "1.1rem" : "0.9rem",
                          fontWeight: "100",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton href="/fair-practices-code">
                    <ListItemText
                      primary="Fair Practices Code"
                      primaryTypographyProps={{
                        style: {
                          fontSize: isIpadPro ? "1.1rem" : "0.9rem",
                          fontWeight: "100",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton href="/grievance-policy">
                    <ListItemText
                      primary="Grievance Policy"
                      primaryTypographyProps={{
                        style: {
                          fontSize: isIpadPro ? "1.1rem" : "0.9rem",
                          fontWeight: "100",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton href="/privacy-policy">
                    <ListItemText
                      primary="Privacy Policy"
                      primaryTypographyProps={{
                        style: {
                          fontSize: isIpadPro ? "1.1rem" : "0.9rem",
                          fontWeight: "100",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton href="/terms-and-condition">
                    <ListItemText
                      primary="Terms and Condition"
                      primaryTypographyProps={{
                        style: {
                          fontSize: isIpadPro ? "1.1rem" : "0.9rem",
                          fontWeight: "100",
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              </List>
            )}

            <Divider sx={{ my: 0.5, borderColor: "rgba(0,0,0,0.06)" }} />
            {pages.map((page) => {
              return (
                <React.Fragment key={page.title}>
                  <Button
                    href={page.href}
                    sx={{
                      height: "40px",
                      textTransform: "none",
                      fontSize: isIpadPro ? "1.2rem" : { xs: "0.95rem", sm: "1.1rem" },
                      color: "#000",
                      fontFamily: "Poppins",
                      justifyContent: "flex-start",
                    }}
                  >
                    {page.title}
                  </Button>
                  <Divider sx={{ my: 0.5, borderColor: "rgba(0,0,0,0.06)" }} />
                </React.Fragment>
              );
            })}
            {(username || canShowLogout) && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
                key={username || "user"}
              >
                <Button
                  onClick={
                    Boolean(userMenuAnchorEl)
                      ? handleUserMenuClose
                      : handleUserMenuOpen
                  }
                  endIcon={
                    isMobile && !Boolean(userMenuAnchorEl) ? (
                      <ChevronRightIcon />
                    ) : (
                      <ArrowDropDownIcon />
                    )
                  }
                  sx={{
                    height: "40px",
                    textTransform: "none",
                    fontSize: isIpadPro ? "1.2rem" : { xs: "0.95rem", sm: "1.1rem" },
                    borderRadius: "22px",
                    marginRight: "10px",
                    justifyContent: "flex-start",
                    color: theme.palette.text.primary,
                  }}
                >
                  {(username || currentUser?.name || currentUser?.role || "Account")
                    .split(" ")
                    .map((n) => n[0])
                    .join(".")}
                </Button>
                {Boolean(userMenuAnchorEl) && (
                  <List>
                    {[
                      "Profile",
                      "Favourites",
                      "Loan Tracker",
                      "Reset Password",
                      "Logout",
                    ].map((text, index) => (
                      <ListItem key={text} disablePadding>
                        <ListItemButton
                          onClick={() => {
                            if (text === "Logout") {
                              handleLogout();
                            } else {
                              const path = `/${text
                                .toLowerCase()
                                .split(" ")
                                .join("-")}`;
                              navigate(path);
                              setOpen(false);
                            }
                          }}
                        >
                          <ListItemText
                            primary={text}
                            primaryTypographyProps={{
                              style: {
                                fontSize: isIpadPro ? "1.1rem" : "inherit", // Adjusted font size for iPad Pro
                              },
                            }}
                          />
                        </ListItemButton>
                      </ListItem>
                    ))}
                  </List>
                )}
              </div>
            )}
          </Drawer>

          {/* Mobile New Year Toggle & Menu Icon */}
          <Box
            sx={{
              display: {
                xs: "flex",
                lg: "none",
              },
              alignItems: "center",
              gap: 0.75,
              marginLeft: "auto",
            }}
          >
            {isNewYearConfigured && (
              <NewYearToggleButton
                active={isNewYearEnabled}
                onToggle={handleToggleNewYear}
              />
            )}
            <IconButton
              edge="end"
              onClick={toggleDrawer(true)}
              aria-label="open drawer"
              sx={{
                color: "#2c3ce3",
              }}
            >
              <MenuIcon
                sx={{
                  fontSize: {
                    xs: "2rem",
                    sm: "2.5rem",
                  },
                }}
              />{" "}
            </IconButton>
          </Box>

          {/* SHOW ON WEB */}
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              display: { xs: "none", lg: "flex" },
              justifyContent: "flex-end",
              alignItems: "center",
              gap: { lg: "1px", xl: "4px" },
              overflow: "visible",
              flexWrap: "nowrap",
              "& .MuiButton-root": {
                whiteSpace: "nowrap",
              },
            }}
          >
            {/* Home button */}
            <Button
              component={Link}
              to="/"
              onClick={topFunction}
              key={"web-home"}
              disableRipple
              sx={navButtonSx}
            >
              Home
            </Button>

            <NavDivider />

            {/* About Us button */}
            <Button
              component={Link}
              to="/about-us"
              onClick={topFunction}
              disableRipple
              sx={navButtonSx}
            >
              About Us
            </Button>

            <NavDivider />

            {/* Product button */}
            <Button
              aria-controls={anchorEl ? "menu-appbar" : undefined}
              aria-haspopup="true"
              onClick={isTouch ? (anchorEl ? handleMenuClose : handleMenuOpen) : handleMenuOpen}
              onMouseEnter={isTouch ? undefined : (e) => openMenu(setAnchorEl, e)}
              onMouseLeave={isTouch ? undefined : () => closeMenu(setAnchorEl)}
              endIcon={<ArrowDropDownIcon sx={{ fontSize: "1.1rem !important", ml: "-2px" }} />}
              disableRipple
              sx={navButtonSx}
            >
              Products
            </Button>
            {!isMobile && Boolean(anchorEl) && (
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                endIcon={<ArrowDropDownIcon />}
                MenuListProps={{
                  onMouseEnter: isTouch ? undefined : keepMenu,
                  onMouseLeave: isTouch ? undefined : () => closeMenu(setAnchorEl),
                }}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "right",
                }}
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                getContentAnchorEl={null}
                disableScrollLock={true}
                sx={{ pointerEvents: isTouch ? "auto" : "none" }}
                PaperProps={{
                  style: { pointerEvents: "auto" }
                }}
              >
                {products.map((product) => {
                  const isExternal = product.href.startsWith("http");
                  const LinkComponent = isExternal ? "a" : Link;
                  const linkProps = isExternal
                    ? { href: product.href, target: "_blank", rel: "noopener noreferrer" }
                    : { to: product.href };
                  return (
                    <LinkComponent
                      key={product.title}
                      {...linkProps}
                      style={{ textDecoration: "none", color: "black" }}
                      onClick={() => {
                        handleMenuClose();
                        topFunction();
                      }}
                    >
                      <MenuItem>
                        <Typography
                          sx={{
                            color: "black",
                            fontSize: isIpadPro ? "1.5vw" : "1vw",
                            lineHeight: "2vw",
                            fontFamily: "Poppins",
                          }}
                        >
                          {product.title}
                        </Typography>
                      </MenuItem>
                    </LinkComponent>
                  );
                })}
              </Menu>
            )}

            <NavDivider />

            {/* Cards button */}
            <Button
              component={Link}
              to="/cards"
              onClick={topFunction}
              disableRipple
              sx={navButtonSx}
            >
              Cards
            </Button>

            <NavDivider />

            {/* Resources button */}
            <Button
              aria-controls={resourcesAnchorEl ? "resources-menu-appbar" : undefined}
              aria-haspopup="true"
              onClick={isTouch ? (resourcesAnchorEl ? handleResourcesMenuClose : handleResourcesMenuOpen) : handleResourcesMenuOpen}
              onMouseEnter={isTouch ? undefined : (e) => openMenu(setResourcesAnchorEl, e)}
              onMouseLeave={isTouch ? undefined : () => closeMenu(setResourcesAnchorEl)}
              endIcon={<ArrowDropDownIcon sx={{ fontSize: "1.1rem !important", ml: "-2px" }} />}
              disableRipple
              sx={navButtonSx}
            >
              Resources
            </Button>
            {!isMobile && Boolean(resourcesAnchorEl) && (
              <Menu
                id="resources-menu-appbar"
                anchorEl={resourcesAnchorEl}
                open={Boolean(resourcesAnchorEl)}
                onClose={handleResourcesMenuClose}
                MenuListProps={{
                  onMouseEnter: isTouch ? undefined : keepMenu,
                  onMouseLeave: isTouch ? undefined : () => closeMenu(setResourcesAnchorEl),
                }}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "right",
                }}
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                getContentAnchorEl={null}
                disableScrollLock={true}
                sx={{ pointerEvents: isTouch ? "auto" : "none" }}
                PaperProps={{
                  style: { pointerEvents: "auto" }
                }}
              >
                <Link
                  to="/blogs"
                  style={{ textDecoration: "none", color: "black" }}
                  onClick={() => {
                    handleResourcesMenuClose();
                    topFunction();
                  }}
                >
                  <MenuItem>
                    <Typography
                      sx={{
                        color: "black",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                        fontFamily: "Poppins",
                      }}
                    >
                      Blogs
                    </Typography>
                  </MenuItem>
                </Link>
                <Link
                  to="/loan-presentations"
                  style={{ textDecoration: "none", color: "black" }}
                  onClick={() => {
                    handleResourcesMenuClose();
                    topFunction();
                  }}
                >
                  <MenuItem>
                    <Typography
                      sx={{
                        color: "black",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                        fontFamily: "Poppins",
                      }}
                    >
                      Loan Presentations
                    </Typography>
                  </MenuItem>
                </Link>
                <Link
                  to="#"
                  style={{ textDecoration: "none", color: "black" }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleResourcesMenuClose();
                    topFunction();
                    window.location.href = "https://finwise-eligibility.netlify.app/";
                  }}
                >
                  <MenuItem>
                    <Typography
                      sx={{
                        color: "black",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                        fontFamily: "Poppins",
                      }}
                    >
                      Eligibility Checker
                    </Typography>
                  </MenuItem>
                </Link>
              </Menu>
            )}

            <NavDivider />

            {/* B2B button */}
            <Button
              aria-controls={b2bAnchorEl ? "b2b-menu-appbar" : undefined}
              aria-haspopup="true"
              onClick={isTouch ? (b2bAnchorEl ? handleB2bMenuClose : handleB2bMenuOpen) : handleB2bMenuOpen}
              onMouseEnter={isTouch ? undefined : (e) => openMenu(setB2bAnchorEl, e)}
              onMouseLeave={isTouch ? undefined : () => closeMenu(setB2bAnchorEl)}
              endIcon={<ArrowDropDownIcon sx={{ fontSize: "1.1rem !important", ml: "-2px" }} />}
              disableRipple
              sx={navButtonSx}
            >
              B2B
            </Button>
            {!isMobile && Boolean(b2bAnchorEl) && (
              <Menu
                id="b2b-menu-appbar"
                anchorEl={b2bAnchorEl}
                open={Boolean(b2bAnchorEl)}
                onClose={handleB2bMenuClose}
                MenuListProps={{
                  onMouseEnter: isTouch ? undefined : keepMenu,
                  onMouseLeave: isTouch ? undefined : () => closeMenu(setB2bAnchorEl),
                }}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                getContentAnchorEl={null}
                disableScrollLock={true}
                sx={{ pointerEvents: isTouch ? "auto" : "none" }}
                PaperProps={{ style: { pointerEvents: "auto" } }}
              >
                <Link
                  to="/realtor"
                  style={{ textDecoration: "none", color: "black" }}
                  onClick={() => { handleB2bMenuClose(); topFunction(); }}
                >
                  <MenuItem>
                    <Typography
                      sx={{
                        color: "black",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                        fontFamily: "Poppins",
                      }}
                    >
                      Realtor
                    </Typography>
                  </MenuItem>
                </Link>
                <Link
                  to="/dsa"
                  style={{ textDecoration: "none", color: "black" }}
                  onClick={() => { handleB2bMenuClose(); topFunction(); }}
                >
                  <MenuItem>
                    <Typography
                      sx={{
                        color: "black",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                        fontFamily: "Poppins",
                      }}
                    >
                      Channel Partner/Broker
                    </Typography>
                  </MenuItem>
                </Link>
              </Menu>
            )}

            <NavDivider />

            {/* Careers button */}
            <Button
              component={Link}
              to="/careers"
              onClick={topFunction}
              disableRipple
              sx={navButtonSx}
            >
              Careers
            </Button>

            <NavDivider />

            {/* Download CIBIL Report button */}
            <Button
              component={Link}
              to="/download-cibil"
              onClick={topFunction}
              disableRipple
              sx={navButtonSx}
            >
              CIBIL Report
            </Button>

            <NavDivider />

            {/* Regulatory button */}
            <Button
              aria-controls={regulatoryAnchorEl ? "regulatory-menu-appbar" : undefined}
              aria-haspopup="true"
              onClick={isTouch ? (regulatoryAnchorEl ? handleRegulatoryMenuClose : handleRegulatoryMenuOpen) : handleRegulatoryMenuOpen}
              onMouseEnter={isTouch ? undefined : (e) => openMenu(setRegulatoryAnchorEl, e)}
              onMouseLeave={isTouch ? undefined : () => closeMenu(setRegulatoryAnchorEl)}
              endIcon={<ArrowDropDownIcon sx={{ fontSize: "1.1rem !important", ml: "-2px" }} />}
              disableRipple
              sx={navButtonSx}
            >
              Regulatory
            </Button>
            {!isMobile && Boolean(regulatoryAnchorEl) && (
              <Menu
                id="regulatory-menu-appbar"
                anchorEl={regulatoryAnchorEl}
                open={Boolean(regulatoryAnchorEl)}
                onClose={handleRegulatoryMenuClose}
                MenuListProps={{
                  onMouseEnter: isTouch ? undefined : keepMenu,
                  onMouseLeave: isTouch ? undefined : () => closeMenu(setRegulatoryAnchorEl),
                }}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "right",
                }}
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                getContentAnchorEl={null}
                disableScrollLock={true}
                sx={{ pointerEvents: isTouch ? "auto" : "none" }}
                PaperProps={{
                  style: { pointerEvents: "auto" }
                }}
              >
                <Link
                  to="/compliance"
                  style={{ textDecoration: "none", color: "black" }}
                  onClick={() => {
                    handleRegulatoryMenuClose();
                    topFunction();
                  }}
                >
                  <MenuItem>
                    <Typography
                      sx={{
                        color: "black",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                        fontFamily: "Poppins",
                      }}
                    >
                      Compliance
                    </Typography>
                  </MenuItem>
                </Link>
                <Link
                  to="/fair-practices-code"
                  style={{ textDecoration: "none", color: "black" }}
                  onClick={() => {
                    handleRegulatoryMenuClose();
                    topFunction();
                  }}
                >
                  <MenuItem>
                    <Typography
                      sx={{
                        color: "black",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                        fontFamily: "Poppins",
                      }}
                    >
                      Fair Practices Code
                    </Typography>
                  </MenuItem>
                </Link>
                <Link
                  to="/grievance-policy"
                  style={{ textDecoration: "none", color: "black" }}
                  onClick={() => {
                    handleRegulatoryMenuClose();
                    topFunction();
                  }}
                >
                  <MenuItem>
                    <Typography
                      sx={{
                        color: "black",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                        fontFamily: "Poppins",
                      }}
                    >
                      Grievance Policy
                    </Typography>
                  </MenuItem>
                </Link>
                <Link
                  to="/privacy-policy"
                  style={{ textDecoration: "none", color: "black" }}
                  onClick={() => {
                    handleRegulatoryMenuClose();
                    topFunction();
                  }}
                >
                  <MenuItem>
                    <Typography
                      sx={{
                        color: "black",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                        fontFamily: "Poppins",
                      }}
                    >
                      Privacy Policy
                    </Typography>
                  </MenuItem>
                </Link>
                <Link
                  to="/terms-and-condition"
                  style={{ textDecoration: "none", color: "black" }}
                  onClick={() => {
                    handleRegulatoryMenuClose();
                    topFunction();
                  }}
                >
                  <MenuItem>
                    <Typography
                      sx={{
                        color: "black",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                        fontFamily: "Poppins",
                      }}
                    >
                      Terms and Condition
                    </Typography>
                  </MenuItem>
                </Link>
              </Menu>
            )}

            <NavDivider />

            {/* Lending Partners */}
            <Button
              component={Link}
              to="/lending-partners"
              onClick={topFunction}
              disableRipple
              sx={navButtonSx}
            >
              Lending Partners
            </Button>

            <NavDivider />

            {/* Apply Now */}
            <Button
              component={Link}
              to="/application-form"
              onClick={topFunction}
              className={isNewYearActive ? "glitter-collect" : undefined}
              sx={{
                height: "36px",
                textTransform: "none",
                fontSize: { lg: "clamp(0.75rem, 0.85vw, 0.9rem)", xl: "0.9rem" },
                lineHeight: 1.2,
                minWidth: "auto",
                flexShrink: 0,
                whiteSpace: "nowrap",
                borderRadius: "22px",
                px: { lg: "clamp(12px, 1vw, 16px)", xl: "18px" },
                ml: { lg: "4px", xl: "6px" },
                mr: 0,
                backgroundColor: "transparent",
                border: ".12rem solid #204ed8",
                color: "#204ed8",
                fontFamily: "Poppins",
                fontWeight: 600,
                transition: "all 250ms ease-in-out",
                "&:hover": {
                  backgroundColor: "#204ed8",
                  color: "#fff !important",
                  transform: "scale(1.04)",
                  boxShadow: "0 4px 12px rgba(32, 78, 216, 0.25)",
                },
                "&.MuiButton-root": {
                  "&:hover": {
                    backgroundColor: "#204ed8 !important",
                    color: "#fff !important",
                  },
                },
              }}
            >
              Apply Now
            </Button>
            {isNewYearConfigured && (
              <NewYearToggleButton
                active={isNewYearEnabled}
                onToggle={handleToggleNewYear}
                sx={{ ml: { lg: "4px", xl: "6px" } }}
              />
            )}
            {!isMobile && canShowLogout && (
              <Tooltip title="Logout">
                <IconButton
                  onClick={handleLogout}
                  aria-label="logout"
                  sx={{
                    height: "35px",
                    width: "35px",
                    flexShrink: 0,
                    color: "#d32f2f",
                    border: ".12rem solid #d32f2f",
                    marginLeft: { md: "2px", lg: "6px" },
                    padding: "6px",
                    transition: "all 300ms ease-in-out",
                    ":hover": {
                      backgroundColor: "#d32f2f",
                      color: "#fff",
                      transform: "scale(1.08)",
                    },
                  }}
                >
                  <LogoutIcon sx={{ fontSize: "1.2rem" }} />
                </IconButton>
              </Tooltip>
            )}
            {!isMobile && username && false && (
              <div key={username} style={{ display: "flex", alignItems: "center" }}>
                <Button
                  aria-controls={userMenuAnchorEl ? "user-menu-appbar" : undefined}
                  aria-haspopup="true"
                  onClick={isTouch ? (userMenuAnchorEl ? handleUserMenuClose : handleUserMenuOpen) : handleUserMenuOpen}
                  onMouseEnter={isTouch ? undefined : (e) => openMenu(setUserMenuAnchorEl, e)}
                  onMouseLeave={isTouch ? undefined : () => closeMenu(setUserMenuAnchorEl)}
                  endIcon={<ArrowDropDownIcon />}
                  sx={{
                    fontSize: isIpadPro ? "1vw" : "1vw",
                    color: theme.palette.text.primary,
                    fontFamily: "Poppins",
                    fontWeight: 400,
                    ":hover": {
                      transform: "scale(1.1)",
                      transition: "all 300ms ease-in-out",
                    },
                  }}
                >
                  {username
                    .split(" ")
                    .map((n) => n[0])
                    .join(".")}
                </Button>
                {!isMobile && Boolean(userMenuAnchorEl) && (
                  <Menu
                    id="user-menu-appbar"
                    anchorEl={userMenuAnchorEl}
                    open={Boolean(userMenuAnchorEl)}
                    onClose={handleUserMenuClose}
                    MenuListProps={{
                      onMouseEnter: isTouch ? undefined : keepMenu,
                      onMouseLeave: isTouch ? undefined : () => closeMenu(setUserMenuAnchorEl),
                    }}
                    anchorOrigin={{
                      vertical: "bottom",
                      horizontal: "right",
                    }}
                    transformOrigin={{
                      vertical: "top",
                      horizontal: "right",
                    }}
                    getContentAnchorEl={null}
                    disableScrollLock={true}
                    sx={{
                      pointerEvents: isTouch ? "auto" : "none",
                      "& .MuiPaper-root": {
                        backgroundColor: "white",
                      },
                    }}
                    PaperProps={{
                      style: { pointerEvents: "auto" }
                    }}
                  >
                    {/* Admin Dashboard Option for Admins */}
                    {(currentUser?.role?.toLowerCase() === "admin" ||
                      currentUser?.role?.toLowerCase() === "superadmin" ||
                      currentUser?.is_admin === true ||
                      currentUser?.isAdmin === true ||
                      currentUser?.email?.toLowerCase()?.includes("admin")) && (
                        <MenuItem
                          sx={{
                            color: "#3244e6",
                            fontWeight: 700,
                            fontFamily: "Poppins",
                            fontSize: isIpadPro ? "1.5vw" : "1vw",
                            lineHeight: "2vw",
                            background: "rgba(50, 68, 230, 0.08)",
                            "&:hover": { background: "rgba(50, 68, 230, 0.16)" },
                          }}
                          onClick={() => {
                            handleUserMenuClose();
                            navigate("/admin/cibil-dashboard");
                          }}
                        >
                          ⚡ CIBIL Admin Dashboard
                        </MenuItem>
                      )}
                    {(currentUser?.role?.toLowerCase() === "admin" ||
                      currentUser?.role?.toLowerCase() === "superadmin" ||
                      currentUser?.is_admin === true ||
                      currentUser?.isAdmin === true ||
                      currentUser?.email?.toLowerCase()?.includes("admin")) && (
                        <MenuItem
                          sx={{
                            color: "#FF2D78",
                            fontWeight: 700,
                            fontFamily: "Poppins",
                            fontSize: isIpadPro ? "1.5vw" : "1vw",
                            lineHeight: "2vw",
                            background: "rgba(255, 45, 120, 0.08)",
                            "&:hover": { background: "rgba(255, 45, 120, 0.16)" },
                          }}
                          onClick={() => {
                            handleUserMenuClose();
                            navigate("/admin/ebadge");
                          }}
                        >
                          🛍️ eBadge Admin Dashboard
                        </MenuItem>
                      )}
                    <MenuItem
                      sx={{
                        color: "black",
                        fontFamily: "Poppins",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                      }}
                      onClick={() => {
                        handleUserMenuClose();
                        navigate("/profile");
                      }}
                    >
                      Profile
                    </MenuItem>
                    <MenuItem
                      sx={{
                        color: "black",
                        fontFamily: "Poppins",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                      }}
                      onClick={() => {
                        handleUserMenuClose();
                        navigate("/favourites");
                      }}
                    >
                      Favourites
                    </MenuItem>
                    <MenuItem
                      sx={{
                        color: "black",
                        fontFamily: "Poppins",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                      }}
                      onClick={() => {
                        handleUserMenuClose();
                        navigate("/loan-tracker");
                      }}
                    >
                      Loan Tracker
                    </MenuItem>
                    <MenuItem
                      sx={{
                        color: "black",
                        fontFamily: "Poppins",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                      }}
                      onClick={handleResetPassword}
                    >
                      Reset password
                    </MenuItem>
                    <MenuItem
                      sx={{
                        color: "black",
                        fontFamily: "Poppins",
                        fontSize: isIpadPro ? "1.5vw" : "1vw",
                        lineHeight: "2vw",
                      }}
                      onClick={handleLogout}
                    >
                      Logout
                    </MenuItem>
                  </Menu>
                )}
                {/* Notification system */}
                <Button
                  onClick={handleNotificationMenuOpen}
                  aria-label="notifications menu"
                  sx={{
                    height: "40px",
                    textTransform: "none",
                    fontSize: "1.3rem",
                    borderRadius: "22px",
                    marginLeft: { md: "2px", lg: "10px" },
                    color: "blue",
                    ":hover": {
                      transform: "scale(1.1)",
                      background: "gray",
                      transition: "all 300ms ease-in-out",
                    },
                  }}
                >
                  <Badge badgeContent={unreadCount} color="primary">
                    <NotificationsIcon />
                  </Badge>
                </Button>
                <Menu
                  id="user-menu-appbar"
                  anchorEl={userNotificationAnchorEl}
                  open={Boolean(userNotificationAnchorEl)}
                  onClose={handleNotificationMenuClose}
                  anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  PaperProps={{
                    style: {
                      maxHeight: "400px",
                      width: "400px",
                      backgroundColor: "white",
                      color: "white",
                      fontFamily: "Poppins",
                    },
                  }}
                  getContentAnchorEl={null}
                  disableScrollLock={true}
                >
                  <Box
                    display={"flex"}
                    justifyContent={"space-between"}
                    sx={{
                      p: 2,
                      borderBottom: "1px solid #e0e0e0",
                      position: "sticky",
                      top: 0,
                      zIndex: 10,
                      backgroundColor: "#fff",
                    }}
                  >
                    <Typography
                      variant="h6"
                      fontWeight={"500"}
                      component="div"
                      fontFamily={"Poppins"}
                      color="black"
                    >
                      Notifications
                    </Typography>
                    <Button
                      onClick={handleMarkAllAsRead}
                      size="small"
                      disabled={unreadCount === 0}
                      sx={{
                        "&.Mui-disabled": {
                          backgroundColor: "white",
                          color: "blue",
                        },
                      }}
                    >
                      Mark all as read
                    </Button>
                  </Box>

                  {sortedDisplayedDates.length === 0 ? (
                    <MenuItem disabled>
                      <Typography
                        sx={{
                          color: "red",
                        }}
                        variant="body2"
                      >
                        No notifications
                      </Typography>
                    </MenuItem>
                  ) : (
                    sortedDisplayedDates.map((date) => (
                      <div key={date}>
                        <Typography
                          sx={{
                            px: 2,
                            py: 1,
                            fontWeight: "bold",
                            backgroundColor: "#f5f5f5",
                          }}
                        >
                          {date}
                        </Typography>
                        {groupedDisplayedNotifications[date].map(
                          (notification, index) => (
                            <MenuItem
                              key={notification.id}
                              onClick={() =>
                                handleMarkAsRead(
                                  notification.id,
                                  notification.type
                                )
                              }
                              sx={{
                                color: "black",
                                fontSize: "14px",
                                py: 1,
                                backgroundColor:
                                  notification.status === "read"
                                    ? "rgba(0, 0, 0, 0.05)"
                                    : "",
                                borderBottom:
                                  index < notifications.length - 1
                                    ? "1px solid #f0f0f0"
                                    : "none",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <Avatar>
                                {username
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join(".")}
                              </Avatar>
                              <Typography
                                variant="body2"
                                marginLeft={1}
                                sx={{
                                  mr: 2,
                                  flexGrow: 1,
                                  color:
                                    notification.status === "read"
                                      ? "rgba(0, 0, 0, 0.46)"
                                      : "",
                                }}
                              >
                                {notification.message}
                              </Typography>
                              <IconButton
                                size="small"
                                aria-label="mark as read"
                                disabled={notification.status === "read"}
                              >
                                <CircleIcon
                                  sx={{ fontSize: "10px" }}
                                  color={
                                    notification.status === "read"
                                      ? "disabled"
                                      : "warning"
                                  }
                                />
                              </IconButton>
                            </MenuItem>
                          )
                        )}
                      </div>
                    ))
                  )}

                  {visibleNotificationsCount <
                    sortedNotifications.length && (
                      <Box textAlign="center" p={1}>
                        <Button size="small" onClick={handleViewMore}>
                          View More
                        </Button>
                      </Box>
                    )}
                </Menu>
              </div>
            )}
          </Box>
        </Box>
      </Box >
      {showSitewideNewYear && <NewYearCountdownBar />}
    </>
  );
}
