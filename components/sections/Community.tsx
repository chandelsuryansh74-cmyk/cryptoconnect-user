import React from 'react'

const Community = () => {
  return (
    <div className='community-section' id='community'>
        <div className="text-container">
            <p className='label'>Always by <span>your side</span></p>
            <h2 className='title community'>Be the first to experience seamless USDT trading!</h2>
            <p className='subtitle community'>Get faster, safer, and smarter peer-to-peer USDT transactions with 24/7 support, an active community, and continuous learning.</p>
        </div>
        <div className="community-items-container">
            <div className="community-item">
                <div className="image-container">
                    <img src="assets/community/support.svg" alt="" />
                </div>
                <div className="text-container">
                    <h4>24/7 Support</h4>
                    <p>Need help? Our team is always available to resolve your issues instantly.</p>
                </div>
            </div>
            <div className="community-item">
                <div className="image-container">
                    <img src="assets/community/community.svg" alt="" />
                </div>
                <div className="text-container">
                    <h4>Community</h4>
                    <p>Join thousands of verified traders and grow with our global network.</p>
                </div>
            </div>
            <div className="community-item">
                <div className="image-container">
                    <img src="assets/community/learn.svg" alt="" />
                </div>
                <div className="text-container">
                    <h4>Academy</h4>
                    <p>Learn crypto trading & blockchain basics for free, directly inside our platform.</p>
                </div>
            </div>
            <img className='community-bg' src="assets/community/community-bg.svg" alt="" />
        </div>
    </div>
  )
}

export default Community