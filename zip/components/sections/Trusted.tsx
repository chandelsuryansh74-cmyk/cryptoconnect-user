import React from 'react'
import Marquee from 'react-fast-marquee'

const Trusted = () => {
  return (
    <div className='trusted-section'>
        <h3 className='title trusted'>Trusted by top <span>crypto platforms</span></h3>
        <Marquee
          gradient={false}
          speed={40}
          pauseOnHover={true}
          loop={0} // 0 means infinite
        >
          <div className='logos'>
            <img src="/assets/trusted/binance.svg" alt="Binance" height={40} />
            <img src="/assets/trusted/coinbase.png" alt="Coinbase" height={40} />
            <img src="/assets/trusted/kraken.png" alt="Kraken" height={40} />
            <img src="/assets/trusted/trust.svg" alt="Bitfinex" height={40} />
          </div>
        </Marquee>
    </div>
  )
}

export default Trusted