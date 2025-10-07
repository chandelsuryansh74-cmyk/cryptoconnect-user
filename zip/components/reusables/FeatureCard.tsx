import Image from 'next/image'
import React from 'react'

const FeatureCard = ({label, img, name, amount} : any) => {
  return (
    <div className='feature-card'>
        <span className='feature-card-label'>{label}</span>
        <Image src={img} alt={name} width={48} height={48} />
        <h3 className='feature-card-name'>{name}</h3>
        <p className='feature-card-amount'>{amount}</p>
    </div>
  )
}

export default FeatureCard