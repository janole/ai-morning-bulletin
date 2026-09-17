"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import primitives from "../../theme/swiss/primitives.module.css";
import styles from "../furniture.module.css";

/** The display-type knobs, mirrored onto CSS custom properties on `<body>`. */
export interface TypeSettings
{
    titleScale: number;
    titleWeight: number;
    titleTracking: number;
    dekScale: number;
    dekWeight: number;
}

type PresetName = "display" | "editorial";

/** `auto` follows the reader's system setting; the other two force one side for comparison. */
type Scheme = "auto" | "light" | "dark";

const SCHEMES: Scheme[] = ["auto", "light", "dark"];

/** What the panel persists: the type scale plus the scheme override. */
interface PanelState extends TypeSettings
{
    scheme: Scheme;
}

/**
 * `display` is the design as drawn — the hed as the page's graphic element. `editorial`
 * is the same system at the size a 2,000-word argument would carry it: the hed steps down
 * to roughly a third, its tracking relaxes (see `--title-tracking`), and the dek gains the
 * weight it loses by no longer sitting under something enormous.
 *
 * The dek floor is the constraint that is easy to miss: section heads do NOT scale here, so
 * a dek scaled freely drops below them and the page inverts — a subordinate line set larger
 * further down. At 1280px the section head is ~36px, so the dek stays just above it.
 */
const PRESETS = {
    display: { titleScale: 1, titleWeight: 600, titleTracking: -0.045, dekScale: 1, dekWeight: 500 },
    editorial: { titleScale: 0.42, titleWeight: 600, titleTracking: -0.018, dekScale: 0.85, dekWeight: 600 },
} satisfies Record<PresetName, TypeSettings>;

const PRESET_ORDER: PresetName[] = ["display", "editorial"];

const DEFAULT_STATE: PanelState = { ...PRESETS.display, scheme: "auto" };

const STORAGE_KEY = "swiss-type-settings";

interface Field
{
    key: keyof TypeSettings;
    label: string;
    min: number;
    max: number;
    step: number;
    format: (value: number) => string;
}

const FIELDS: Field[] = [
    { key: "titleScale", label: "Hed size", min: 0.25, max: 1.2, step: 0.01, format: v => `${Math.round(v * 100)}%` },
    { key: "titleWeight", label: "Hed weight", min: 300, max: 800, step: 25, format: v => String(v) },
    { key: "titleTracking", label: "Hed tracking", min: -0.06, max: 0.01, step: 0.002, format: v => `${v.toFixed(3)}em` },
    { key: "dekScale", label: "Dek size", min: 0.25, max: 1.2, step: 0.01, format: v => `${Math.round(v * 100)}%` },
    { key: "dekWeight", label: "Dek weight", min: 300, max: 800, step: 25, format: v => String(v) },
];

/**
 * The settings live in a tiny external store rather than in state seeded from an effect.
 * `useSyncExternalStore` is what makes the server/client split honest here: the server
 * snapshot is the design as authored, the client snapshot is whatever this browser saved,
 * and React reconciles the two itself instead of us writing state from an effect.
 */
let snapshot: PanelState | undefined;

const listeners = new Set<() => void>();

function loadSettings(): PanelState
{
    try
    {
        const raw = window.localStorage.getItem(STORAGE_KEY);

        return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) as Partial<PanelState> } : DEFAULT_STATE;
    }
    catch
    {
        // A blocked or malformed store just means the authored defaults.
        return DEFAULT_STATE;
    }
}

// Cached, because useSyncExternalStore requires a stable reference between changes.
function getSnapshot(): PanelState
{
    return snapshot ??= loadSettings();
}

function getServerSnapshot(): PanelState
{
    return DEFAULT_STATE;
}

function subscribe(listener: () => void): () => void
{
    listeners.add(listener);

    return () => listeners.delete(listener);
}

function writeSettings(next: PanelState): void
{
    snapshot = next;

    try
    {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
    catch
    {
        // Persistence is a convenience; the setting still applies for this page view.
    }

    listeners.forEach(listener => listener());
}

function applySettings(settings: PanelState): void
{
    const { style } = document.body;

    if (settings.scheme === "auto")
    {
        document.documentElement.removeAttribute("data-scheme");
    }
    else
    {
        document.documentElement.setAttribute("data-scheme", settings.scheme);
    }

    style.setProperty("--title-scale", String(settings.titleScale));
    style.setProperty("--title-weight", String(settings.titleWeight));
    style.setProperty("--title-tracking", `${settings.titleTracking}em`);
    style.setProperty("--dek-scale", String(settings.dekScale));
    style.setProperty("--dek-weight", String(settings.dekWeight));
}

function matchingPreset(settings: PanelState): PresetName | undefined
{
    return PRESET_ORDER.find(name => FIELDS.every(field => PRESETS[name][field.key] === settings[field.key]));
}

/**
 * A scratch panel for trying heading sizes on the live page, not a reader-facing control.
 * It belongs to the variant and leaves with it: when one design is promoted to `/articles`,
 * the winning numbers move into the token block and this file is deleted.
 */
export function SwissTypePanel()
{
    const [open, setOpen] = useState(false);
    const settings = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    useEffect(() => applySettings(settings), [settings]);

    const active = matchingPreset(settings);

    return (
        <>
            <button
                aria-expanded={open}
                className={`${primitives.label} ${styles.typeToggle}`}
                onClick={() => setOpen(value => !value)}
                type="button"
            >
                Type
            </button>

            {open && (
                <aside className={styles.typePanel}>
                    <div className={styles.typeHead}>
                        <span className={`${primitives.label} ${primitives.paren}`}>Heading scale · scheme</span>
                        <button className={styles.typeClose} onClick={() => setOpen(false)} type="button">Close</button>
                    </div>

                    <div className={styles.typePresets}>
                        {PRESET_ORDER.map(name => (
                            <button
                                className={`${primitives.label} ${styles.typePreset} ${active === name ? styles.typePresetActive : ""}`}
                                key={name}
                                onClick={() => writeSettings({ ...settings, ...PRESETS[name] })}
                                type="button"
                            >
                                {name}
                            </button>
                        ))}
                    </div>

                    <div className={styles.typePresets}>
                        {SCHEMES.map(scheme => (
                            <button
                                className={`${primitives.label} ${styles.typePreset} ${settings.scheme === scheme ? styles.typePresetActive : ""}`}
                                key={scheme}
                                onClick={() => writeSettings({ ...settings, scheme })}
                                type="button"
                            >
                                {scheme}
                            </button>
                        ))}
                    </div>

                    {FIELDS.map(field => (
                        <label className={styles.typeField} key={field.key}>
                            <span className={styles.typeFieldHead}>
                                <span className={primitives.label}>{field.label}</span>
                                <span className={styles.typeValue}>{field.format(settings[field.key])}</span>
                            </span>
                            <input
                                max={field.max}
                                min={field.min}
                                onChange={event => writeSettings({ ...settings, [field.key]: Number(event.target.value) })}
                                step={field.step}
                                type="range"
                                value={settings[field.key]}
                            />
                        </label>
                    ))}

                    <p className={styles.typeNote}>
                        Saved in this browser. Section headings and the body are unchanged — only the hed and dek move.
                    </p>
                </aside>
            )}
        </>
    );
}
