import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: Request) {
  const { name, email, phone, password } = await request.json()

  // Check if user exists by email or phone
  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [
        { email },
        { phone }
      ]
    }
  })
  if (existingUser) {
    return NextResponse.json({ error: 'User with this email or phone already exists' }, { status: 400 })
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10)

  // Create user
  const user = await prisma.user.create({
    data: { name, email, phone, password: hashedPassword }
  })

  return NextResponse.json({ user })
}