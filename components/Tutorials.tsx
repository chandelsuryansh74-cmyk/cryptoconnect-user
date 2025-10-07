"use client"
import Image from 'next/image'
import { redirect } from 'next/navigation'
import React from 'react'

const Tutorials = () => {
  return (
    <div className='tutorial-section'>
        <div className="text-container">
            <span>Step-by-Step Guide</span>
            <h3>Welcome to Cryptoconnect! Our platform offers the most competitive prices for buying and selling USDT. To get started, you'll need to connect your crypto wallet and authorize access to your USDT. Don't worry, this is a standard and secure process in decentralized finance. We'll walk you through each step.</h3>
            <button className='get-started-btn' onClick={() => redirect('/dashboard')}>Get Started</button>
        </div>
        <div className="tutorials-container">
            <div className="tutorial-card">
                <div className="text-container">
                    <span className='label'>STEP - 1</span>
                    <h2>Connect Your Wallet</h2>
                    <p>First, you'll need to link your digital wallet to our platform. This is how you'll manage your USDT and interact with our services.</p>
                    <ul>
                        <li>Click the Connect Wallet button on the top right of your screen.</li>
                        <li>A QR code will appear.</li>
                        <li>Open your preferred mobile wallet app (like MetaMask, Trust Wallet, etc.) and use its QR scanner to scan the code on your desktop.</li>
                    </ul>
                    <div className="note-container">
                        <p>This action securely links your wallet to Cryptoconnect,<span> but it does not give us access to your funds. Think of it as logging in with your wallet.</span></p>
                    </div>
                </div>
                <div className="image-container">
                    <Image className='step-1-img' src="/assets/tutorials/step-1.png" alt="tutorial image" width={400} height={300} />
                </div>
            </div>
            <div className="tutorial-card">
                <div className="text-container">
                    <span className='label'>STEP - 2</span>
                    <h2>Approve USDT for Trading</h2>
                    <p>To enable buying and selling on our platform, you need to grant Cryptoconnect permission to access and trade your USDT. This is a critical step, so let's explain it clearly.</p>
                    <ul>
                        <li>After scanning the QR code, your wallet will show a transaction request for a token approval.</li>
                        <li>You will be asked to approve spending for a specific token. Please make sure this request is for USDT.</li>
                    </ul>
                    <div className="note-container">
                        <p className='note-title'>Why "Unlimited" Approval?</p>
                        <p>Your wallet may show this as an "unlimited" or "infinite" approval. This is a common practice on many trading platforms for your convenience and to save you money. Instead of paying a small gas fee to approve a specific amount of tokens every time you want to make a trade, a single "unlimited" approval allows you to trade any amount of USDT in the future without needing to approve each transaction individually. This saves you time and gas fees.</p>
                        <p><span>Important:</span> We understand the term "unlimited" can sound risky. Please know that this permission is only for your USDT tokens on our platform. It does not give Cryptoconnect access to any other assets in your wallet, nor does it allow us to withdraw funds without your direct consent for each trade.</p>
                    </div>
                </div>
                <div className="image-container">
                    <Image className='step-2-img' src="/assets/tutorials/step-2-binance.png" alt="tutorial image" width={400} height={300} />
                    <Image className='step-2-img' src="/assets/tutorials/step-2-trust.png" alt="tutorial image" width={400} height={300} />
                </div>
            </div>
            <div className="tutorial-card">
                <div className="text-container">
                    <span className='label'>STEP - 3</span>
                    <h2>Confirm and Start Trading</h2>
                    <p>Carefully review the approval request in your wallet.</p>
                    <ul>
                        <li>Confirm the transaction and pay the small network gas fee.</li>
                        <li>Once the transaction is confirmed on the blockchain (this may take a few moments), you're all set!</li>
                    </ul>
                    <div className="note-container">
                        <p>You can now use Cryptoconnect to buy and sell USDT at the best prices on the market. If you ever want to revoke this approval, you can do so at any time directly from your wallet's settings or by using a third-party service like Revoke.cash.</p>
                        <p>Need more help or have questions? Contact our support team—we're here to help!</p>
                    </div>
                </div>
                <div className="image-container step-3-img-container">
                    <Image className='step-3-img' src="/assets/tutorials/step-3.png" alt="tutorial image" width={400} height={300} />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Tutorials