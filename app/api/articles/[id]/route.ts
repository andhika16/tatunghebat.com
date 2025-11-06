import { prisma } from '@/src/generated/prisma';
import { NextRequest, NextResponse } from 'next/server';



// GET - Fetch single article
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const article = await prisma.article.findUnique({
      where: { id: parseInt(params.id) },
    });

    if (!article) {
      return NextResponse.json(
        { error: 'Article not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(article);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch article' },
      { status: 500 }
    );
  }
}


// PUT - Update article
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { title, slug, content, image, published } = body;

    const article = await prisma.article.update({
      where: { id: parseInt(params.id) },
      data: {
        title,
        slug,
        content,
        image,
        published,
      },
    });

    return NextResponse.json(article);
  } catch (error) {
  if (
    error instanceof Error &&
    'code' in error &&
    (error as any).code === 'P2002'
  ) {
    return NextResponse.json(
      { error: 'Slug already exists' },
      { status: 400 }
    );
  }

  return NextResponse.json(
    { error: 'Failed to create article' },
    { status: 500 }
  );
}
}

// DELETE - Delete article
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.article.delete({
      where: { id: parseInt(params.id) },
    });

    return NextResponse.json({ message: 'Article deleted successfully' });
  } catch (error: any) {
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Article not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to delete article' },
      { status: 500 }
    );
  }
}