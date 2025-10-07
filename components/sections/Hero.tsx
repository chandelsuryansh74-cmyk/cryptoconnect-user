"use client"
import { redirect } from 'next/navigation'
import React from 'react'

const Hero = () => {
  return (
    <div className='hero-section'>
        <div className="text-container">
            <div className="label">
                <span>Best P2P Exchange</span>
            </div>
            <h1 className='title hero'>Trade USDT Smarter. Buy Cheaper, Sell Higher.</h1>
            <p className='subtitle hero'>Skip the middlemen. On our peer-to-peer platform, you buy USDT below market price and sell above market rates — instantly, securely, and transparently.</p>
            <button className='hero-cta' onClick={() => redirect('/auth')}>Create Account</button>
        </div>
        <div className="image-container">
            <img src="/assets/hero-bg.svg" alt="Hero Image" />
        </div>
    </div>
  )
}

export default Hero