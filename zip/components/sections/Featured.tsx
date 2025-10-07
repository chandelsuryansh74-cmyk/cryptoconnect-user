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
          <FeatureCard label="Highest volume" img="/assets/featured/btc.svg" name="Bitcoin" amount="$116278" />
          <FeatureCard label="Top gainer" img="/assets/featured/eth.svg" name="Ethereum" amount="$4487.26" />
          <FeatureCard label="New listing" img="/assets/featured/ltc.svg" name="Litecoin" amount="$113.97" />
          <FeatureCard label="Most traded" img="/assets/featured/polkadot.svg" name="Polkadot" amount="$4.18" />
          <FeatureCard label="Biggest gainers" img="/assets/featured/solana.svg" name="Solana" amount="$234.35" />
          <FeatureCard label="Trending" img="/assets/featured/chainlink.svg" name="Chainlink" amount="$23.02" />
        </div>
        
    </div>
  )
}

export default Featured