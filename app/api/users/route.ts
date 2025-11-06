import { NextResponse } from 'next/server'
import { prisma } from '@/src/generated/prisma'


// GET - Fetch semua users
export async function GET() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(users)
  } catch (error) {
    return NextResponse.json(
      { error: 'Gagal fetch data' },
      { status: 500 }
    )
  }
}

// POST - Create user baru
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const user = await prisma.user.create({
      data: {
        email: body.email,
        name: body.name
      }
    })
    return NextResponse.json(user, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Gagal create user' },
      { status: 500 }
    )
  }
}