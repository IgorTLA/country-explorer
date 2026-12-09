import { fileURLToPath } from "node:url";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

const dirname = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    projects: [
      {
        // Testes de unidade e de hooks, em jsdom.
        extends: true,
        plugins: [react()],
        resolve: {
          // `server-only` lança erro fora do servidor do Next; nos testes vira um módulo vazio.
          alias: {
            "server-only": fileURLToPath(new URL("./src/test/empty-module.ts", import.meta.url)),
          },
        },
        test: {
          name: "unit",
          environment: "jsdom",
          setupFiles: ["./vitest.setup.ts"],
          include: ["src/**/*.test.{ts,tsx}"],
          restoreMocks: true,
        },
      },
      {
        // Cada story vira um teste (renderização, interações e acessibilidade) num Chromium real.
        extends: true,
        plugins: [storybookTest({ configDir: `${dirname}.storybook` })],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});
