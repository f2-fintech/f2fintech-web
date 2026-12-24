/**
 * Festival Theme System — Master Config
 * ======================================
 * Change ACTIVE_FESTIVAL to activate a festival overlay across the entire site.
 *
 * Available values:
 *   "holi"         → Happy Holi (colorful powder puffs & rainbow rain)
 *   "christmas"    → Merry Christmas (F2 Fintech interactive Christmas theme)
 *   "diwali"       → Happy Diwali (diya sparks & fireworks)
 *   "newyear"      → Happy New Year (confetti & fireworks)
 *   "eid"          → Eid Mubarak (crescent moons, stars & lanterns)
 *   "independence" → Independence Day (Tiranga particles)
 *   null           → No festival overlay (disabled)
 *
 * Example:
 *   export const ACTIVE_FESTIVAL = "christmas";
 */

import { useEffect, useState } from "react";

export const ACTIVE_FESTIVAL = "christmas";

// Auto-disable Christmas decorations strictly after 2 January 2027 (local time).
export const CHRISTMAS_CUTOFF_TIMESTAMP = new Date("2027-01-03T00:00:00").getTime();
export const CHRISTMAS_TOGGLE_KEY = "f2_christmas_theme_enabled";
const CHRISTMAS_TOGGLE_EVENT = "f2-christmas-theme-change";

export function isChristmasConfigured(nowMs = Date.now()) {
    return ACTIVE_FESTIVAL === "christmas" && nowMs < CHRISTMAS_CUTOFF_TIMESTAMP;
}

export function getChristmasEnabledPreference() {
    if (!isChristmasConfigured()) return false;
    if (typeof window === "undefined") return true;
    try {
        const raw = window.localStorage.getItem(CHRISTMAS_TOGGLE_KEY);
        if (raw === null) return true;
        return raw !== "false";
    } catch {
        return true;
    }
}

export function setChristmasEnabledPreference(enabled) {
    const next = Boolean(enabled);
    if (typeof window !== "undefined") {
        try {
            window.localStorage.setItem(CHRISTMAS_TOGGLE_KEY, String(next));
        } catch {
            // Ignore storage write errors in restricted browsing contexts
        }
        window.dispatchEvent(new CustomEvent(CHRISTMAS_TOGGLE_EVENT, { detail: next }));
    }
    return next;
}

/**
 * Shared reactive hook for Christmas theme state across navbar, hero, and chatbot.
 * Automatically returns false if ACTIVE_FESTIVAL !== "christmas" or date is after Jan 2, 2027.
 */
export function useChristmasTheme() {
    const [enabled, setEnabled] = useState(() => getChristmasEnabledPreference());

    useEffect(() => {
        if (!isChristmasConfigured()) {
            setEnabled(false);
            return undefined;
        }

        const syncState = () => setEnabled(getChristmasEnabledPreference());
        const handleCustomToggle = (e) => {
            if (typeof e?.detail === "boolean") {
                setEnabled(isChristmasConfigured() && e.detail);
            } else {
                syncState();
            }
        };

        window.addEventListener(CHRISTMAS_TOGGLE_EVENT, handleCustomToggle);
        window.addEventListener("storage", syncState);
        return () => {
            window.removeEventListener(CHRISTMAS_TOGGLE_EVENT, handleCustomToggle);
            window.removeEventListener("storage", syncState);
        };
    }, []);

    const toggle = () => {
        if (!isChristmasConfigured()) return false;
        return setChristmasEnabledPreference(!enabled);
    };

    const configured = isChristmasConfigured();
    const active = configured && enabled;

    return {
        isConfigured: configured,
        isActive: active,
        enabled,
        toggle,
        isChristmasConfigured: configured,
        isChristmasEnabled: enabled,
        isChristmasActive: active,
    };
}

/**
 * Reusable sx mixin for gentle golden shine sweep across "Apply Now" buttons.
 */
export const goldenShineButtonSx = {
    position: "relative",
    overflow: "visible",
    "& .f2-gold-shine": {
        position: "absolute",
        inset: 0,
        borderRadius: "inherit",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 1,
    },
    "& .f2-gold-shine::after": {
        content: '""',
        position: "absolute",
        top: "-20%",
        left: "-65%",
        width: "45%",
        height: "140%",
        background:
            "linear-gradient(115deg, rgba(255,255,255,0) 0%, rgba(250,204,21,0.52) 50%, rgba(255,255,255,0) 100%)",
        transform: "skewX(-18deg)",
        "@keyframes f2ApplyGoldShine": {
            "0%, 62%": { left: "-65%" },
            "88%, 100%": { left: "130%" },
        },
        animation: "f2ApplyGoldShine 4.8s ease-in-out infinite",
    },
    "@media (prefers-reduced-motion: reduce)": {
        "& .f2-gold-shine::after": { animation: "none", display: "none" },
    },
};
