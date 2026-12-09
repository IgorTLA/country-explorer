import type { Preview } from "@storybook/nextjs-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { bricolage, publicSans } from "../src/app/fonts";
import "../src/app/globals.css";

const preview: Preview = {
  parameters: {
    layout: "padded",
    nextjs: { appDirectory: true },
    controls: { matchers: { color: /(background|color)$/i } },
    // Violações de acessibilidade falham os testes das stories.
    a11y: { test: "error" },
  },
  decorators: [
    (Story) => (
      <QueryClientProvider
        client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
      >
        <div className={`${bricolage.variable} ${publicSans.variable} bg-paper font-sans text-ink`}>
          <Story />
        </div>
        <Toaster />
      </QueryClientProvider>
    ),
  ],
  beforeEach() {
    window.localStorage.clear();
  },
};

export default preview;
