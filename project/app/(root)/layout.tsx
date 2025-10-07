'use client';
import React from "react";
import { Toaster } from 'react-hot-toast'
// import { AppKitProvider } from "@reown/appkit/react";

// const networks = [
//   {
//     id: 1,
//     name: "Ethereum",
//     rpcUrls: ["https://rpc.ankr.com/eth"],
//     nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
//     blockExplorerUrls: ["https://etherscan.io"],
//   }
// ] as [any]; // <-- tuple assertion with 'any' type

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        // <AppKitProvider projectId={projectId} networks={networks}>
            <main className="root">
                {/* <Header session={session} /> */}
                {children}
                <Toaster position="bottom-left" />
            </main>
        // </AppKitProvider>
    );
}