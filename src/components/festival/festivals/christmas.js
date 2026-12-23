/**
 * Christmas — Professional Config for F2 Fintech
 * ● Elegant white snowflakes & falling gifts
 * ● Side Santa WebP accents inside the top intro banner
 * ● Very low density — brand-appropriate
 */
const christmas = {
  id: "christmas",
  label: "Merry Christmas",
  banner: {
    text: "🎄 Merry Christmas! 🎅",
    subtext: "May your Christmas be filled with joy, warmth & endless blessings!",
    gradient: "linear-gradient(135deg, #1a472a, #2d6a4f, #c0392b, #e74c3c)",
    leftImage: "/festival/christmas-santa-left.webp",
    rightImage: "/festival/christmas-santa-right.webp",
  },
  snowflakeCount: 12,    // initial pool — gentle, not overwhelming
  spawnInterval: 3500,  // new snowflake every 3.5s
  cssVars: {
    "--festival-accent-1": "#c0392b",
    "--festival-accent-2": "#1a472a",
    "--festival-accent-3": "#d4af37",
  },
};

export default christmas;
