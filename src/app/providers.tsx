"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { Toaster } from "sonner";

export function Providers({ children }: { children: ReactNode }) {
  // Um QueryClient por sessão do navegador (não compartilhado entre requisições no servidor).
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 60 * 60 * 1000, refetchOnWindowFocus: false, retry: 1 },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster
        position="bottom-center"
        theme="system"
        closeButton
        toastOptions={{
          // Toast floresta com a ação em sol, como o resto da marca.
          classNames: {
            toast: "font-sans !rounded-2xl !border-0 !bg-forest !text-on-forest !shadow-float",
            actionButton: "!rounded-full !bg-sun !px-3 !font-semibold !text-on-sun",
            closeButton: "!border-line !bg-surface !text-ink",
          },
        }}
      />
    </QueryClientProvider>
  );
}
