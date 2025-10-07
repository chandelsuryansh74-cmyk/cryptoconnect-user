'use client'

import { wagmiAdapter, projectId } from '@/config'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createAppKit } from '@reown/appkit/react'
import { mainnet, arbitrum, bsc, polygon, avalanche } from '@reown/appkit/networks'
import React, { type ReactNode } from 'react'
import { cookieToInitialState, WagmiProvider, type Config } from 'wagmi'

// Set up queryClient
const queryClient = new QueryClient()

if (!projectId) {
  throw new Error('Project ID is not defined')
}

// Set up metadata
const metadata = {
  name: 'appkit-example',
  description: 'AppKit Example',
  url: 'https://appkitexampleapp.com', // origin must match your domain & subdomain
  icons: ['https://avatars.githubusercontent.com/u/179229932']
}

// Create the modal
const modal = createAppKit({
  projectId,
  metadata: {
    name: "CryptoConnect",
    description: "CryptoConnect - Connect with Crypto",
    url: "http://localhost:3000",
    icons: [],
  },
  adapters: [wagmiAdapter],
  networks: [mainnet, arbitrum, bsc, polygon, avalanche],
  defaultNetwork: mainnet,
  features: {
    analytics: true,
    email: true,
    socials: ['google'],
  },
  themeMode: "dark",
  themeVariables: {
    '--w3m-font-family': 'Arial, sans-serif',
  } as any,
})

function ContextProvider({ children, cookies }: { children: ReactNode; cookies: string | null }) {
  const initialState = cookieToInitialState(wagmiAdapter.wagmiConfig as Config, cookies)

  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig as Config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>
        {children}
        {modal.element}  
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export default ContextProvider