import React from 'react'

const Whyus = () => {
  return (
    <div className='whyus-section' id='whyus'>
        <div className="text-container">
            <h2 className="title whyus">Why Choose <span>CryptoConnect</span></h2>
            <p className="subtitle whyus">Trade smarter, faster, and more profitably with our USDT trading ecosystem.</p>
            <div className="why-us-cards-container">
                <div className="why-us-card">
                    <div className="image-container">
                        <img src="/assets/why-us/instant.webp" alt="" />
                    </div>
                    <div className="text-container">
                        <h3>Wallet Verification</h3>
                        <p>Seamlessly verify your wallet and start trading in seconds without complex setups.</p>
                    </div>
                </div>
                <div className="why-us-card">
                    <div className="image-container">
                        <img src="/assets/why-us/buy.webp" alt="" />
                    </div>
                    <div className="text-container">
                        <h3>Buy USDT Below Market Price</h3>
                        <p>Access exclusive deals where buyers can get USDT cheaper than anywhere else.</p>
                    </div>
                </div>
                <div className="why-us-card">
                    <div className="image-container">
                        <img src="/assets/why-us/sell.png" alt="" />
                    </div>
                    <div className="text-container">
                        <h3>Sell at Higher Rates</h3>
                        <p>Maximize your profits by selling your USDT at rates above the global market average.</p>
                    </div>
                </div>
                <div className="why-us-card">
                    <div className="image-container">
                        <img src="/assets/why-us/secure.webp" alt="" />
                    </div>
                    <div className="text-container">
                        <h3>Secure & Transparent Transactions</h3>
                        <p>Every trade is backed by blockchain technology, ensuring complete safety and transparency.</p>
                    </div>
                </div>
            </div>
        </div>

        <div className="numbers-container">
            <div className="number-card">
                <h3>500K+</h3>
                <p>Active Users</p>
            </div>
            <div className="number-card">
                <h3>24/7</h3>
                <p>Customer Support</p>
            </div>
            <div className="number-card">
                <h3>160+</h3>
                <p>Countries</p>
            </div>
            <div className="number-card">
                <h3>$250M+</h3>
                <p>Trade Volume</p>
            </div>
        </div>
    </div>
  )
}

export default Whyus