import Dashboard from '@/components/Dashboard'
import Navigation from '@/components/Navigation'
import React from 'react'

const page = () => {
  return (
    <>
      <Navigation userNav />
      <Dashboard />
    </>
  )
}

export default page