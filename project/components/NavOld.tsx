'use client'

import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { useAccount, useReadContract, useDisconnect } from 'wagmi'
import { formatUnits } from 'viem'
import { useAppKit } from "@reown/appkit/react"

// Define the USDT contract address and ABI
const USDT_ABI = [
  {
    "constant": true,
    "inputs": [
      { "name": "_owner", "type": "address" }
    ],
    "name": "balanceOf",
    "outputs": [
      { "name": "balance", "type": "uint256" }
    ],
    "type": "function"
  }
]

// USDT contract addresses by chain
const USDT_CONTRACTS: Record<number, string> = {
  1: '0xdAC17F958D2ee523a2206206994597C13D831ec7', // Ethereum Mainnet
  56: '0x55d398326f99059fF775485246999027B3197955', // BNB Chain
  137: '0x3813e82e6f7098b9583FC0F33a962D02018B6803', // Polygon
  43114: '0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E', // Avalanche
  // Add more if needed
}

const Navigation = () => {
  const { address, isConnected, chain } = useAccount()
  const { disconnect } = useDisconnect()
  const appKit = useAppKit()

  const usdtAddress = chain?.id ? USDT_CONTRACTS[chain.id] as `0x${string}` : undefined
  const shouldFetch = isConnected && !!usdtAddress && !!address;

  // Debug logs
  console.log("address:", address)
  console.log("chain:", chain)
  console.log("usdtAddress:", usdtAddress)

  const { data: usdtBalance, isLoading: isUsdtLoading, error } = useReadContract({
    abi: USDT_ABI,
    address: usdtAddress,
    functionName: 'balanceOf',
    args: [address],
    query: {
      enabled: shouldFetch,
    }
  })

  console.log("usdtBalance:", usdtBalance)
  console.log("isUsdtLoading:", isUsdtLoading)
  console.log("error:", error)

  // Format the balance for display
  const formattedUSDT = typeof usdtBalance === 'bigint' ? formatUnits(usdtBalance, 6) : '0' // USDT is usually 6 decimals

  return (
    <div className='navigation'>
      <Link className='logo' href="/">
        <Image src="/assets/logo.svg" alt="Logo" width={100} height={50} />
      </Link>
      <div className="links-container">
        <Link href="#why-us" className='nav-link'>Why Us</Link>
        <Link href="#community" className='nav-link'>Community</Link>
        <Link href="#faq" className='nav-link'>FAQ</Link>
        <Link href="#contact" className='nav-link'>Contact</Link>
      </div>
      
      {isConnected && address && chain ? (
        <button
          className="connect-wallet-button"
          onClick={() => appKit.open()}
        >
          {`${address.slice(0, 6)}...${address.slice(-4)}`}
          {isUsdtLoading ? ' | Loading...' : ` | USDT: ${formattedUSDT}`}
        </button>
      ) : (
        <button
          className="connect-wallet-button"
          onClick={() => appKit.open()}
        >
          Verify Wallet
        </button>
      )}
      {error && <div style={{color: 'red'}}>Error: {error.message}</div>}
    </div>
  )
}

export default Navigation