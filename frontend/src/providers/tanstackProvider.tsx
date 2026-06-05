"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { QueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient();

const TanstackProvider = ({ children }: { children: ReactNode }) => {
    return <QueryClientProvider client={queryClient}>

        {children}</QueryClientProvider>;
};

export default TanstackProvider;