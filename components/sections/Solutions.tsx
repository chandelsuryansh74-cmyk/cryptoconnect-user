import React from 'react'

const Solutions = () => {
  return (
    <div className='solutions-section' id='solutions'>
        <div className='text-container'>
            <h2 className='title solutions'>One platform, multiple options – <span>trade smarter with complete freedom</span></h2>
            <p className='subtitle solutions'>Verify your wallet and unlock a new way of buying & selling USDT at unbeatable rates.</p>
        </div>
        <div className="image-container">
            <div className="center-image">
                <img className='c-img' src="/assets/solutions/center.png" alt="Solutions" />
                <img className='btc-img' src="/assets/solutions/btc.svg" alt="" />
            </div>
            <div className="info-container reverse top-left">
                <div className="image-container">
                    <img src="assets/solutions/wallet-connection.webp" alt="" />
                </div>
                <div className="text-container">
                    <h3>Seamless Wallet Verification</h3>
                    <p>Verify in one click and start trading instantly – no complicated KYC, no delays.</p>
                </div>
            </div>
            <div className="info-container reverse bottom-left">
                <div className="image-container">
                    <img src="assets/solutions/pricing-advantage.webp" alt="" />
                </div>
                <div className="text-container">
                    <h3>Smart Pricing Advantage</h3>
                    <p>Always buy lower & sell higher with our community-driven liquidity model.</p>
                </div>
            </div>
            <div className="info-container top-right">
                <div className="image-container">
                    <img src="assets/solutions/secure.webp" alt="" />
                </div>
                <div className="text-container">
                    <h3>Transparent & Secure</h3>
                    <p>Every transaction is protected on blockchain, ensuring 100% transparency.</p>
                </div>
            </div>
            <div className="info-container bottom-right">
                <div className="image-container">
                    <img src="assets/solutions/scalable.webp" alt="" />
                </div>
                <div className="text-container">
                    <h3>Scalable & Future-Ready</h3>
                    <p>Join a growing ecosystem designed to support thousands of traders worldwide.</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Solutions