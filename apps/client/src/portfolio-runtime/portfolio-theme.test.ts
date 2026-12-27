import { expect, it } from "vitest";
import { DEFAULT_THEME, mergeMantineTheme } from "@mantine/core";
import { theme } from "@/theme";
import { portfolioCssResolver } from "./portfolio-theme";

const out = portfolioCssResolver(mergeMantineTheme(DEFAULT_THEME, theme));

it.each(["light", "dark"] as const)("takes the colours of the menus from the host in %s", (mode) => {
  const names = {
    "--mantine-color-body": "bg-canvas",
    "--mantine-color-text": "text-primary",
    "--mantine-color-dimmed": "text-secondary",
    "--mantine-color-default-border": "border-default",
    "--mantine-primary-color-filled": "signal-solid",
    "--ramzy-element-surface": "bg-raised",
    "--ramzy-element-focus": "border-focus",
    "--ramzy-element-error": "danger-text",
  };
  for (const [name, token] of Object.entries(names)) {
    expect(out[mode][name], name).toMatch(new RegExp(`^var\\(--ion-${token}, .+\\)$`));
  }
});

it("always has a value of its own for a page that sets none", () => {
  for (const group of [out.variables, out.light, out.dark]) {
    for (const [name, value] of Object.entries(group)) {
      if (!String(value).includes("--ion-")) continue;
      expect(value, name).toMatch(/^var\(--ion-[\w-]+, .+\)$/);
      expect(value, name).not.toMatch(/undefined|null/);
    }
  }
});
