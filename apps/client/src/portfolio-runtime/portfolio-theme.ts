import type { CSSVariablesResolver } from "@mantine/core";
import { mantineCssResolver } from "@/theme";
import {
  dsTheme,
  ion,
  SIGNAL,
  SIGNAL_DIM,
} from "@/features/editor/components/media/v8-media-tokens";

// Which value of Ramz each shade of Mantine's palettes stands for. Screens ask
// for shades by number, so naming them here moves every screen at once.
const NEUTRALS = {
  light: {
    gray: ["bg-surface", "bg-sunken", "border-subtle", "border-default", "border-default", "border-control", "text-tertiary", "text-secondary", "text-primary", "text-primary"],
  },
  dark: {
    gray: ["text-primary", "text-primary", "text-secondary", "text-secondary", "text-secondary", "text-tertiary", "border-control", "border-default", "border-default", "bg-raised"],
    dark: ["text-primary", "text-secondary", "text-tertiary", "border-control", "border-default", "border-subtle", "bg-raised", "bg-canvas", "bg-sunken", "bg-sunken"],
  },
} as const;
const SHADES = {
  light: {
    blue: { 0: "signal-tint", 3: "border-focus", 4: "border-focus", 5: "signal-solid", 6: "signal-solid", 7: "text-signal", 8: "text-signal" },
    red: { 5: "danger-text", 6: "danger-text", 7: "danger-text", 8: "danger-text" },
    green: { 6: "success-text", 7: "success-text" },
  },
  dark: {
    blue: { 3: "text-signal", 4: "border-focus", 5: "signal-solid", 6: "border-focus" },
    red: { 3: "danger-text", 4: "danger-text", 5: "danger-text", 6: "danger-text" },
    green: { 6: "success-text" },
  },
} as const;

// Reuse the existing canonical adapter. Do not add a second palette here.
export const portfolioCssResolver: CSSVariablesResolver = (theme) => {
  const base = mantineCssResolver(theme);
  function palettes(name: "light" | "dark") {
    const all = [...Object.entries(NEUTRALS[name]), ...Object.entries(SHADES[name])];
    return Object.fromEntries(
      all.flatMap(([colour, shades]) =>
        Object.entries(shades as Record<string, string>).map(([shade, token]) => [
          `--mantine-color-${colour}-${shade}`,
          ion(token, theme.colors[colour][Number(shade)]),
        ]),
      ),
    );
  }
  function mode(name: "light" | "dark") {
    const c = dsTheme(name);
    const tint = ion("signal-tint", name === "dark" ? "rgba(107,132,255,.18)" : "rgba(59,91,255,.10)");
    return {
      ...base[name],
      ...palettes(name),
      "--mantine-color-body": c.bg,
      "--mantine-color-text": c.textPrimary,
      "--mantine-color-dimmed": c.textSecondary,
      "--mantine-color-placeholder": c.textSecondary,
      "--mantine-color-default": ion("bg-raised", name === "dark" ? "#252422" : "#FDFCFA"),
      "--mantine-color-default-color": c.textPrimary,
      "--mantine-color-default-border": c.borderDefault,
      "--mantine-color-default-hover": c.bgSubtle,
      "--ramzy-element-surface": ion("bg-raised", name === "dark" ? "#252422" : "#FDFCFA"),
      "--ramzy-element-border": c.borderDefault,
      "--ramzy-element-shadow": c.elev2,
      "--ramzy-element-focus": c.borderFocus,
      "--ramzy-element-muted": c.textSecondary,
      "--ramzy-element-error": c.errorText,
      "--ramzy-element-success": c.successText,
      "--ramzy-element-link": c.textLink,
      "--mantine-color-anchor": c.textLink,
      "--mantine-color-error": c.errorText,
      "--mantine-primary-color-light-color": c.signalText,
      "--mantine-color-blue-light-color": c.signalText,
      "--mantine-primary-color-light": tint,
      "--mantine-color-blue-light": tint,
      "--mantine-color-red-light-color": c.errorText,
      "--mantine-color-red-filled": ion("danger-solid", theme.colors.red[name === "dark" ? 8 : 6]),
      "--mantine-color-blue-filled": SIGNAL,
      "--mantine-color-blue-filled-hover": SIGNAL_DIM,
      "--mantine-primary-color-filled": SIGNAL,
      "--mantine-primary-color-filled-hover": SIGNAL_DIM,
    };
  }
  return {
    variables: {
      ...base.variables,
      "--ramzy-element-signal": SIGNAL,
      "--ramzy-radius-bordered": ion("radius-md", base.variables["--ramzy-radius-bordered"]),
      "--mantine-font-family": ion("font-text", String(theme.fontFamily)),
      "--mantine-font-family-monospace": ion("font-mono", String(theme.fontFamilyMonospace)),
      "--mantine-font-family-headings": ion("font-display", String(theme.headings.fontFamily)),
      "--mantine-shadow-sm": ion("elevation-1", String(theme.shadows.sm)),
      "--mantine-shadow-md": ion("elevation-2", String(theme.shadows.md)),
      "--mantine-shadow-lg": ion("elevation-3", String(theme.shadows.lg)),
    },
    light: mode("light"),
    dark: mode("dark"),
  };
};
