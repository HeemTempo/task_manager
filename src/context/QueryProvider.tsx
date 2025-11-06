// src/context/QueryProvider.tsx
import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Don't refetch when tab is refocused
      retry: 1, // Retry failed requests once
      staleTime: 1000 * 60, // Data stays fresh for 1 minute
    },
  },
});

export const QueryProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* Optional dev tools to debug queries */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};
