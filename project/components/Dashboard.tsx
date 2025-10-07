'use client'
import React, { useState } from 'react'
import { buyers, sellers } from '../constants'

const Dashboard = () => {
  const [tradeType, setTradeType] = useState('buy');
  const traders = tradeType === 'buy' ? buyers : sellers;
  const [modalOpen, setModalOpen] = useState(false);

  const handleTradeClick = () => {
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <div className='dashboard-section'>
        <div className="text-container">
            <span className='title'>Buy/Sell USDT at the best rates</span>
            <span className='subtitle'>Fast, secure, and reliable transactions</span>
        </div>
        <div className="buy-sell-wrapper">
            <div className="toggle-switch">
                <button 
                    className={`toggle-btn ${tradeType === 'buy' ? 'active' : ''}`} 
                    onClick={() => setTradeType('buy')}
                >
                    Buy
                </button>
                <button 
                    className={`toggle-btn ${tradeType === 'sell' ? 'active' : ''}`} 
                    onClick={() => setTradeType('sell')}
                >
                    Sell
                </button>
            </div>
        </div>
        <div className="traders-container">
            <div className="traders-list">
                {traders.map(trader => (
                    <div className="trader-card" key={trader.id}>
                        <div className="trader-header">
                            <div className="trader-avatar">
                                <span>{trader.avatar}</span>
                            </div>
                            <div className="trader-info">
                                <span className="trader-name">{trader.name}</span>
                                <div className="trader-stats">
                                    <span className="trades">
                                        Trade(s) <span className="stat-value">{trader.trades} ({trader.successRate.toFixed(2)}%)</span>
                                    </span>
                                    <span className="divider">|</span>
                                    <span className="rating">
                                        <svg width="16" height="16" style={{marginRight: 2, verticalAlign: 'middle'}} fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 12.5l-4.33 2.28 1.04-4.5L1 6.72l4.57-.39L8 2.5l2.43 3.83 4.57.39-3.71 3.56 1.04 4.5L8 12.5z" fill="#99e39e"/></svg>
                                        <span className="stat-value">{trader.rating.toFixed(2)}%</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="trader-body">
                            <div className="price-section">
                                <span className="currency">₹</span>
                                <span className="price">{trader.price}</span>
                                <span className="per">/USDT</span>
                            </div>
                            <div className="trade-details">
                                <div className="detail">
                                    <span className="label">Limit</span>
                                    <span className="value">{trader.limitMin} - {trader.limitMax} INR</span>
                                </div>
                                <div className="detail">
                                    <span className="label">Available</span>
                                    <span className="value">{trader.available} USDT</span>
                                </div>
                            </div>
                            <div className="action-section">
                                <div className="time">
                                    <svg width="18" height="18" style={{marginRight: 4, verticalAlign: 'middle'}} fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="9" r="8" stroke="#b6c7bf" strokeWidth="1.5"/><path d="M9 5v4l3 2" stroke="#b6c7bf" strokeWidth="1.5" strokeLinecap="round"/></svg>
                                    <span>{trader.time} min</span>
                                </div>
                                <button
                                  className={tradeType === 'buy' ? "buy-btn" : "sell-btn"}
                                  onClick={handleTradeClick}
                                >
                                    {tradeType === 'buy' ? "Buy" : "Sell"}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {modalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h2>Something went wrong!</h2>
              <p>
                High network activity or temporary issue detected.<br />
                Please try again after some time.
              </p>
              <button className="close-modal-btn" onClick={closeModal}>Close</button>
            </div>
          </div>
        )}
    </div>
  )
}

export default Dashboard