import React from 'react'
import FeatureCard from '../reusables/FeatureCard'

const Featured = () => {
  return (
    <div className='featured-section'>
        <div className='text-container'>
            <p className='title featured'>Featured <span>crypto coins</span></p>
            <h1 className='subtitle featured'>Top crypto coins updates</h1>
        </div>
        <div className="feature-cards-container">
          <FeatureCard label="Highest volume" img="/assets/featured/btc.svg" name="Bitcoin" coinId="bitcoin" href="https://www.coinbase.com/en-in/price/bitcoin" />
          <FeatureCard label="Top gainer" img="/assets/featured/eth.svg" name="Ethereum" coinId="ethereum" href="https://www.coinbase.com/en-in/price/ethereum"/>
          <FeatureCard label="New listing" img="/assets/featured/ltc.svg" name="Litecoin" coinId="litecoin" href="https://www.coinbase.com/en-in/price/litecoin"/>
          <FeatureCard label="Most traded" img="/assets/featured/usdt.svg" name="Tether" coinId="tether" href="https://www.coinbase.com/en-in/price/tether"/>
          <FeatureCard label="Biggest gainers" img="/assets/featured/solana.svg" name="Solana" coinId="solana" href="https://www.coinbase.com/en-in/price/solana"/>
          <FeatureCard label="Trending" img="/assets/featured/chainlink.svg" name="Chainlink" coinId="chainlink" href="https://www.coinbase.com/en-in/price/chainlink"/>
        </div>
        
    </div>
  )
}

export default Featured