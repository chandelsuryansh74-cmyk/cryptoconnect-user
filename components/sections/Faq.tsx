"use client"
import React, { useState } from 'react'

const faqs = [
  {
    question: "What is CryptoConnect?",
    answer: "CryptoConnect is a peer-to-peer trading platform where users can securely buy and sell USDT at competitive rates without intermediaries."
  },
  {
    question: "Is CryptoConnect available worldwide?",
    answer: "Yes. Our platform connects traders across the globe, allowing you to trade USDT seamlessly wherever you are."
  },
  {
    question: "Which cryptocurrencies are supported on CryptoConnect?",
    answer: "Currently, CryptoConnect specializes in USDT trading — the most stable and widely adopted digital asset in the world of crypto."
  },
  {
    question: "Is my personal information secure with CryptoConnect?",
    answer: "Absolutely. We use encrypted transactions, escrow protection, and advanced security protocols to keep your data and funds safe."
  },
  {
    question: "Are there any deposit or withdrawal fees?",
    answer: "Trading on CryptoConnect is designed to be cost-efficient. We do not charge hidden deposit or withdrawal fees — only minimal network charges may apply."
  },
  {
    question: "Does CryptoConnect offer advanced trading tools?",
    answer: "Yes. From real-time price tracking to secure escrow and dispute resolution, CryptoConnect is built for both beginners and professional traders."
  }
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className='faq-section' id='faq'>
      <div className="text-container">
        <p className='label'>Popular <span>Questions</span></p>
        <h2 className='title faq'>Learn more about CryptoConnect</h2>
        <p className='subtitle faq'>Your trusted P2P USDT marketplace — secure, fast, and global.</p>
      </div>
      <div className="faqs-container">
        {faqs.map((faq, idx) => (
          <div
            className={`faq-item${openIndex === idx ? ' open' : ''}`}
            key={idx}
            onClick={() => handleToggle(idx)}
          >
            <div className="faq-question">
              <span>{faq.question}</span>
              <span className="faq-icon">{openIndex === idx ? '+' : '+'}</span>
            </div>
            {openIndex === idx && (
              <div className="faq-answer">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Faq