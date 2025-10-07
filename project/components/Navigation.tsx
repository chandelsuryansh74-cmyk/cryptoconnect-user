'use client'

import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React, { useEffect, useState } from 'react'

type NavigationProps = {
  userNav?: boolean
}

const Navigation: React.FC<NavigationProps> = ({ userNav = false }) => {
  // For userNav state (tutorial/dashboard)
  const [walletVerified, setWalletVerified] = useState(false)

  useEffect(() => {
    if (userNav) {
      // Replace with your real wallet verification logic
      const wallet = typeof window !== 'undefined' ? localStorage.getItem('wallet_verified') : null
      // setWalletVerified(wallet === 'true')
    }
  }, [userNav])

  if (userNav) {
    // Authenticated user navigation (tutorial/dashboard)
    return (
      <div className='navigation'>
        <Link className='logo' href="/">
          <Image src="/assets/logo.svg" alt="Logo" width={100} height={50} />
        </Link>
        <div className="nav-actions">
          {!walletVerified ? (
            <>
              <button className="verify-wallet-btn" onClick={() => redirect('/dashboard')}>Verify Wallet</button>
              <span className="bonus-badge">$25 Bonus</span>
            </>
          ) : (
            <>
              <span className="wallet-connected-badge">
                <svg width="18" height="18" style={{marginRight: 4, verticalAlign: 'middle'}} fill="none" viewBox="0 0 18 18"><circle cx="9" cy="9" r="8" stroke="#99e39e" strokeWidth="2"/><path d="M6 9l2 2 4-4" stroke="#99e39e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Wallet Connected
              </span>
              <span className="bonus-badge">$25 Bonus</span>
            </>
          )}
        </div>
      </div>
    )
  }

  // Default navigation (landing page)
  return (
    <div className='navigation'>
      <Link className='logo' href="/">
        <Image src="/assets/logo.svg" alt="Logo" width={100} height={50} />
      </Link>
      <div className="links-container">
        <Link href="#whyus" className='nav-link'>Why Us</Link>
        <Link href="#community" className='nav-link'>Community</Link>
        <Link href="#faq" className='nav-link'>FAQ</Link>
        <Link href="#contact" className='nav-link'>Contact</Link>
      </div>
      <button className="connect-wallet-button" onClick={() => {window.location.href = '/auth'}}>Create Account</button>
    </div>
  )
}

export default Navigation