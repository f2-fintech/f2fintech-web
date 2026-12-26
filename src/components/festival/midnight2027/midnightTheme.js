/**
 * Midnight 2027 Design Tokens & IST Schedule Constants
 */

export const MIDNIGHT_PALETTE = {
  bgDeep: "#040816",
  bgNavy: "#09122b",
  bgSlate: "#0f1c3f",
  electricBlue: "#204ed8",
  brightBlue: "#3b82f6",
  champagneGold: "#f5d076",
  amberGold: "#fbbf24",
  warmGold: "#d4af37",
  sparkWhite: "#f8fafc",
  textPrimary: "#f8fafc",
  textMuted: "rgba(226, 232, 240, 0.78)",
  glassBg: "rgba(10, 19, 44, 0.68)",
  glassBorder: "rgba(245, 208, 118, 0.34)",
};

export const MIDNIGHT_SCHEDULE = {
  startMs: Date.parse("2026-12-26T00:00:00+05:30"),
  midnightMs: Date.parse("2027-01-01T00:00:00+05:30"),
  endMs: Date.parse("2027-01-08T00:00:00+05:30"),
};

export const GOAL_LANTERNS = [
  {
    id: "home",
    label: "Home",
    subtitle: "Build or own your dream home",
    wish: "May 2027 open the door to a sanctuary your family treasures for generations.",
    to: "/application-form?loanType=home-loan",
    glowColor: "#f5d076",
    accentBlue: "#60a5fa",
  },
  {
    id: "business",
    label: "Business",
    subtitle: "Scale your practice or enterprise",
    wish: "Wishing your enterprise steady resilience, purposeful expansion, and bright milestones in 2027.",
    to: "/application-form?loanType=business-loan",
    glowColor: "#fbbf24",
    accentBlue: "#3b82f6",
  },
  {
    id: "personal",
    label: "Personal",
    subtitle: "Support meaningful life goals",
    wish: "Here is to stepping into 2027 with financial clarity for every personal milestone ahead.",
    to: "/application-form?loanType=personal-loan",
    glowColor: "#fde68a",
    accentBlue: "#93c5fd",
  },
];

// Normalized icon coordinates in [-1, 1] used when a launched sky lantern bursts
export const LANTERN_ICON_SHAPES = {
  home: [
    [0, -1], [-0.42, -0.58], [-0.88, -0.14], [0.42, -0.58], [0.88, -0.14],
    [-0.68, -0.1], [-0.68, 0.38], [-0.68, 0.86], [0.68, -0.1], [0.68, 0.38],
    [0.68, 0.86], [-0.32, 0.86], [0.32, 0.86], [-0.16, 0.42], [0.16, 0.42],
    [0, 0.25], [0, 0.86], [0.5, -0.84], [-0.24, -0.8], [0.24, -0.8],
  ],
  business: [
    [-0.36, -0.92], [0.36, -0.92], [-0.36, -0.58], [0.36, -0.58],
    [-0.9, -0.5], [-0.45, -0.5], [0, -0.5], [0.45, -0.5], [0.9, -0.5],
    [-0.9, 0.15], [-0.9, 0.78], [0.9, 0.15], [0.9, 0.78],
    [-0.45, 0.78], [0, 0.78], [0.45, 0.78], [-0.45, 0.08], [0, 0.08], [0.45, 0.08],
  ],
  personal: [
    [0, -0.95], [-0.24, -0.78], [0.24, -0.78], [-0.26, -0.45], [0.26, -0.45],
    [0, -0.32], [-0.56, 0.06], [0.56, 0.06], [-0.8, 0.48], [0.8, 0.48],
    [-0.82, 0.88], [-0.4, 0.88], [0, 0.88], [0.4, 0.88], [0.82, 0.88],
    [0, 0.2], [-0.55, -0.58], [0.55, -0.58],
  ],
};
