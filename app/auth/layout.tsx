'use client';
import React from "react";
import { Toaster } from "@/components/ui/sonner";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
            <main className="root auth">
                {/* <Header session={session} /> */}
                {children}
                <Toaster richColors theme="light" closeButton />
            </main>
    );
}