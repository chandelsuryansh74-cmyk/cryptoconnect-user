"use client"
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

interface FeatureCardProps {
  label: string
  img: string
  name: string
  href: string
  coinId: string
}

const FeatureCard = ({ label, img, name, href, coinId }: FeatureCardProps) => {
  const [amount, setAmount] = useState<string | null>(null)

  // Fetch coin price in USD from CoinGecko
  useEffect(() => {
    const fetchAmount = async () => {
      try {
        const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd`)
        const data = await res.json()
        if (data[coinId] && data[coinId].usd) {
          setAmount(`$${data[coinId].usd}`)
        } else {
          setAmount('N/A')
        }
      } catch (error) {
        setAmount('N/A')
      }
    }
    fetchAmount()
  }, [coinId])

  return (
    <Link href={href} className='feature-card' target='_blank' rel='noopener noreferrer'>
      <span className='feature-card-label'>{label}</span>
      <Image src={img} alt={name} width={48} height={48} />
      <h3 className='feature-card-name'>{name}</h3>
      <p className='feature-card-amount'>{amount ?? 'Loading...'}</p>
    </Link>
  )
}

export default FeatureCard