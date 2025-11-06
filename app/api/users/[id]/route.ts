import { NextResponse } from 'next/server'
import { prisma } from '@/src/generated/prisma'


// GET by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
      const { id } = await params // ← AWAIT params
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) }
    })
    
    if (!user) {
      return NextResponse.json(
        { error: 'User tidak ditemukan' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(user)
  } catch (error) {
    return NextResponse.json(
      { error: 'Gagal fetch user' },
      { status: 500 }
    )
  }
}

// PUT - Update
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params // ← AWAIT params
    const body = await request.json()
    
    const user = await prisma.user.update({
      where: { id: parseInt(id) },
      data: body
    })
    
    return NextResponse.json(user)
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json(
      { error: 'Gagal update user' },
      { status: 500 }
    )
  }
}

// DELETE
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params // ← AWAIT params
    
    await prisma.user.delete({
      where: { id: parseInt(id) }
    })
    
    return NextResponse.json({ message: 'User berhasil dihapus' })
  } catch (error) {
    console.error('Error deleting user:', error)
    return NextResponse.json(
      { error: 'Gagal hapus user' },
      { status: 500 }
    )
  }
}
