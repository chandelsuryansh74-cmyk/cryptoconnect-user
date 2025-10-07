"use client"
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import toast from 'react-hot-toast'

const page = () => {
    const [authType, setAuthType] = useState<'Login' | 'Signup'>('Signup')
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        email_phone: ''
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)

    useEffect(() => {
        const handlePopState = () => {
            window.location.href = "http://localhost:3000";
        };
        window.addEventListener('popstate', handlePopState);
        return () => {
            window.removeEventListener('popstate', handlePopState);
        };
    }, []);

    // Handle input changes
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
        setError(null)
        setSuccess(null)
    }

    // Signup handler
    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        setSuccess(null)
        try {
            const res = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: form.name,
                email: form.email,
                phone: form.phone,
                password: form.password
            })
            })
            const data = await res.json()
            if (!res.ok) {
            toast.error(data.error || 'Signup failed')
            } else {
            toast.success('Account created! You can now login.')
            setAuthType('Login')
            setForm({ ...form, name: '', email: '', phone: '', password: '' })
            window.location.href = '/'
            }
        } catch {
            toast.error('Signup failed')
        }
        setLoading(false)
    }

    // Login handler
    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        setSuccess(null)
        try {
            const input = form.email_phone.trim()
            const isEmail = /\S+@\S+\.\S+/.test(input)
            const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: isEmail ? input : '',
                phone: isEmail ? '' : input,
                password: form.password
            })
            })
            const data = await res.json()
            if (!res.ok) {
            toast.error(data.error || 'Login failed')
            } else {
            toast.success('Login successful!')
            window.location.href = '/tutorial'
            }
        } catch {
            toast.error('Login failed')
        }
        setLoading(false)
    }

    return (
        <div className='auth-wrapper'>
            <div className="auth-section">
                <Link href="/" className="image-container">
                    <Image src="/assets/logo.svg" alt="logo" width={80} height={80}/>
                    <div className="label-container">
                        <span>{authType}</span>
                    </div>
                </Link>
                {/* Bonus Banner */}
                {authType === 'Signup' && (
                    <div className="signup-bonus-banner">
                        <svg width="32" height="32" fill="none" viewBox="0 0 32 32">
                            <circle cx="16" cy="16" r="16" fill="#99e39e"/>
                            <path d="M10 16h12M16 10v12" stroke="#181c23" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <span>
                            Get <b>$25 FREE</b> bonus on your first signup!
                        </span>
                    </div>
                )}
                {
                    authType === 'Login' ? (
                        <div className="auth-type-container">
                            <div className="text-container">
                                <h1>Login to CryptoConnect</h1>
                                <p>Welcome back! Please log in to your account.</p>
                            </div>
                            <form className="form-container" onSubmit={handleLogin}>
                                <input
                                    type="text"
                                    name='email_phone'
                                    placeholder='Email Address or Phone Number'
                                    value={form.email_phone}
                                    onChange={handleChange}
                                    required
                                />
                                <input
                                    type="password"
                                    name='password'
                                    placeholder='Password'
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                />
                                <button className='btn-primary' type="submit" disabled={loading}>
                                    {loading ? 'Logging in...' : 'Login'}
                                </button>
                                {error && <p className="error-msg">{error}</p>}
                                {success && <p className="success-msg">{success}</p>}
                            </form>
                            <Link href="/auth" className='redirect-link' onClick={() => setAuthType('Signup')}>Don't have an account? <span>Signup</span></Link>
                        </div>
                    ) : (
                        <div className="auth-type-container">
                            <div className="text-container">
                                <h1>Welcome to CryptoConnect</h1>
                                <p>Join us today and start your journey into the world of cryptocurrency!</p>
                            </div>
                            <form className="form-container" onSubmit={handleSignup}>
                                <input
                                    type="text"
                                    name='name'
                                    placeholder='Full Name'
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                />
                                <input
                                    type="email"
                                    name='email'
                                    placeholder='Email Address'
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
                                <input
                                    type="text"
                                    name='phone'
                                    placeholder='+91 0000000000'
                                    value={form.phone}
                                    onChange={handleChange}
                                    required
                                />
                                <input
                                    type="password"
                                    name='password'
                                    placeholder='Password'
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                />
                                <button className='btn-primary' type="submit" disabled={loading}>
                                    {loading ? 'Creating...' : 'Create Account'}
                                </button>
                                {error && <p className="error-msg">{error}</p>}
                                {success && <p className="success-msg">{success}</p>}
                            </form>
                            <Link href="/auth" className='redirect-link' onClick={() => setAuthType('Login')}>Already have an account? <span>Login</span></Link>
                        </div>
                    )
                }
            </div>
            <div className="bg-section">
                <Image src="/assets/auth/bg.png" alt="bg" width={600} height={1000}/>
            </div>
        </div>
    )
}

export default page