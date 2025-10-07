import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: Request) {
  const { email, phone, password } = await request.json()

  // Find user by email or phone
  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { email },
        { phone }
      ]
    }
  })
  if (!user) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }

  // Check password
  const valid = await bcrypt.compare(password, user.password)
  if (!valid) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }

  // You can set a cookie or return user data here
  return NextResponse.json({ user })
}