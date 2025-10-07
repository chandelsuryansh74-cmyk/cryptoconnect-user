import React from 'react'

const Portfolio = () => {
  return (
    <div className='portfolio-section'>
        <div className="image-container">
            <img src="assets/portfolio/bg.svg" alt="" />
        </div>
        <div className="text-container">
            <h4 className='title portfolio'>Build Your Crypto <span>Trading Portfolio Today</span></h4>
            <p className='subtitle portfolio'>Our platform connects you directly with verified buyers and sellers. Buy USDT at rates cheaper than the market and sell at higher prices — all in one place.</p>

            <div className="feature-list-container">
                <div className="feature">
                    <div className="image-container">
                        <img src="assets/portfolio/feature-1.svg" alt="" />
                    </div>
                    <h3>Manage Your Trades</h3>
                </div>
                <div className="feature">
                    <div className="image-container">
                        <img src="assets/portfolio/feature-2.svg" alt="" />
                    </div>
                    <h3>Secure Transactions</h3>
                </div>
                <div className="feature">
                    <div className="image-container">
                        <img src="assets/portfolio/feature-3.svg" alt="" />
                    </div>
                    <h3>Trade Anywhere</h3>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Portfolio