/**
 * Festival Theme System — Master Config
 * ======================================
 * Change ACTIVE_FESTIVAL to activate a festival overlay across the entire site.
 *
 * Available values:
 *   "holi"         → Happy Holi (colorful powder puffs & rainbow rain)
 *   "newyear"      → Happy New Year 2027 (auto-runs Dec 26, 2026 – Jan 7, 2027 IST)
 *   "christmas"    → Merry Christmas (snowflakes, bells, trees)
 *   "diwali"       → Happy Diwali (diya sparks & fireworks)
 *   "eid"          → Eid Mubarak (crescent moons, stars & lanterns)
 *   "independence" → Independence Day (Tiranga particles)
 *   null           → No festival overlay (disabled)
 */

import { useEffect, useState } from "react";

export const ACTIVE_FESTIVAL = "newyear";

// Set true to preview the exact New Year ("Happy New Year 2027!") midnight look without waiting for Jan 1;
// set false to run the live ticking countdown to 1 Jan 2027, 12:00 AM IST.
export const NEW_YEAR_PREVIEW_AT_MIDNIGHT = false;

// Strict IST schedule: 26 Dec 2026 00:00:00 IST through 7 Jan 2027 23:59:59.999 IST
export const NEW_YEAR_START_TIMESTAMP = Date.parse("2026-12-26T00:00:00+05:30");
export const NEW_YEAR_MIDNIGHT_2027_TIMESTAMP = Date.parse("2027-01-01T00:00:00+05:30");
export const NEW_YEAR_END_TIMESTAMP = Date.parse("2027-01-08T00:00:00+05:30");

export const NEW_YEAR_TOGGLE_KEY = "f2_newyear_2027_enabled";
const NEW_YEAR_TOGGLE_EVENT = "f2-newyear-theme-change";
export const NEW_YEAR_MIDNIGHT_EVENT = "f2-newyear-midnight";

export function isNewYearWithinSchedule(nowMs = Date.now()) {
    return nowMs >= NEW_YEAR_START_TIMESTAMP && nowMs < NEW_YEAR_END_TIMESTAMP;
}

/**
 * Returns true when New Year 2027 is enabled and active:
 * - Production runs strictly from 26 Dec 2026 to 7 Jan 2027 (IST), then restores normal site.
 * - Local Vite dev allows previewing before Dec 26 while still stopping after 7 Jan 2027 (IST).
 */
export function isNewYearConfigured(nowMs = Date.now(), allowDevPreview = Boolean(import.meta.env?.DEV)) {
    const wantsAuto = ACTIVE_FESTIVAL === "auto";
    const wantsNewYear = ACTIVE_FESTIVAL === "newyear";
    if (!wantsAuto && !wantsNewYear) return false;

    if (allowDevPreview && wantsNewYear && nowMs < NEW_YEAR_END_TIMESTAMP) {
        return true;
    }
    return isNewYearWithinSchedule(nowMs);
}

export function getNewYearEnabledPreference() {
    if (!isNewYearConfigured()) return false;
    if (typeof window === "undefined") return true;
    try {
        const raw = window.localStorage.getItem(NEW_YEAR_TOGGLE_KEY);
        if (raw === null) return true;
        return raw !== "false";
    } catch {
        return true;
    }
}

export function setNewYearEnabledPreference(enabled) {
    const next = Boolean(enabled);
    if (typeof window !== "undefined") {
        try {
            window.localStorage.setItem(NEW_YEAR_TOGGLE_KEY, String(next));
        } catch {
            // Ignore storage write errors in restricted browsing contexts
        }
        window.dispatchEvent(new CustomEvent(NEW_YEAR_TOGGLE_EVENT, { detail: next }));
    }
    return next;
}

/**
 * Shared reactive hook for New Year 2027 theme state across navbar, hero, and chatbot.
 * Automatically disables outside the 26 Dec 2026 – 7 Jan 2027 IST window.
 */
export function useNewYearTheme() {
    const [enabled, setEnabled] = useState(() => getNewYearEnabledPreference());

    useEffect(() => {
        if (!isNewYearConfigured()) {
            setEnabled(false);
            return undefined;
        }

        const syncState = () => setEnabled(getNewYearEnabledPreference());
        const handleCustomToggle = (e) => {
            if (typeof e?.detail === "boolean") {
                setEnabled(isNewYearConfigured() && e.detail);
            } else {
                syncState();
            }
        };

        window.addEventListener(NEW_YEAR_TOGGLE_EVENT, handleCustomToggle);
        window.addEventListener("storage", syncState);
        return () => {
            window.removeEventListener(NEW_YEAR_TOGGLE_EVENT, handleCustomToggle);
            window.removeEventListener("storage", syncState);
        };
    }, []);

    const toggle = () => {
        if (!isNewYearConfigured()) return false;
        return setNewYearEnabledPreference(!enabled);
    };

    const configured = isNewYearConfigured();
    const active = configured && enabled;

    return {
        isConfigured: configured,
        isEnabled: enabled,
        isActive: active,
        toggle,
        isNewYearConfigured: configured,
        isNewYearEnabled: enabled,
        isNewYearActive: active,
    };
}

// Disabled compatibility stubs so stale browser/HMR tabs never throw export errors during theme switches
export const goldenShineButtonSx = {};
export function useChristmasTheme() {
    return {
        isConfigured: false,
        isEnabled: false,
        isActive: false,
        toggle: () => false,
        isChristmasConfigured: false,
        isChristmasEnabled: false,
        isChristmasActive: false,
    };
}
