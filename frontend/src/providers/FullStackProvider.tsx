"use client";

import React from 'react'
import TanstackProvider from './tanstackProvider'
import { Toaster } from "sonner";
const FullStackProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <TanstackProvider>
            <Toaster richColors position="top-center" />
            {children}
        </TanstackProvider>
    )
}

export default FullStackProvider