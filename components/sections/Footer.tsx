import React from 'react'

const Footer = () => {
  return (
    <div className='footer-section' id='contact'>
      <div className="footer-main">
        <div className="footer-brand">
          <div className="logo-row">
            <img src="/assets/logo.svg" alt="Crypgo Logo" className="footer-logo" />
          </div>
          <p className="footer-desc">
            Trade USDT securely, instantly, and globally. CryptoConnect connects buyers and sellers with full trust and transparency.
          </p>
          <div className="footer-socials">
            <a href="#"><img src="/assets/social/x.svg" alt="Twitter" /></a>
            <a href="#"><img src="/assets/social/ig.svg" alt="Instagram" /></a>
            <a href="#"><img src="/assets/social/fb.svg" alt="Facebook" /></a>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#solutions">How It Works</a></li>
              <li><a href="#upgrade">Trading Benefits</a></li>
              <li><a href="#whyus">Why Us</a></li>
              <li><a href="#community">Community</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">AML & KYC Policy</a></li>
            </ul>
          </div>
          <div>
            <h4>Get the App</h4>
            <div className="footer-apps">
              <a href="#"><img src="/assets/footer/playstore.svg" alt="Google Play" /></a>
              <a href="#"><img src="/assets/footer/appstore.svg" alt="App Store" /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer