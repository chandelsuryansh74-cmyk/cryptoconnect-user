"use client"

import { createAppKit } from "@reown/appkit"
import { wagmiAdapter, projectId } from "@/config"
import { mainnet, arbitrum } from "@reown/appkit/networks"

if (!projectId) {
  throw new Error("Missing NEXT_PUBLIC_PROJECT_ID environment variable")
}

export const appKit = createAppKit({
  projectId,
  metadata: {
    name: "CryptoConnect",
    description: "CryptoConnect - Connect with Crypto",
    url: "http://localhost:3000",
    icons: [],
  },
  adapters: [wagmiAdapter],
  networks: [mainnet, arbitrum],
  defaultNetwork: mainnet,
  features: {
    analytics: true,
    email: false,
    socials: false,
  },
  themeMode: "dark",
  themeVariables: {
    "--w3m-accent": "#ff4081",
    "--w3m-color-mix": "#ff4081",
    "--w3m-color-mix-strength": "50",
    "--w3m-border-radius-master": "40px",
  } as any,
})
