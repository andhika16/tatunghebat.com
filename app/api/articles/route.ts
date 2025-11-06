import { prisma } from '@/src/generated/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { ArticlesType } from '@/lib/_type';
// GET - Fetch all articles
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const published = searchParams.get('published');

    const articles:ArticlesType[] = await prisma.article.findMany({
      where: published ? { published: published === 'true' } : {},
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(articles);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch articles' },
      { status: 500 }
    );
  }
}

// POST - Create new article
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, slug, content, image, published } = body;

    // Validate required fields
    if (!title || !slug || !content) {
      return NextResponse.json(
        { error: 'Title, slug, and content are required' },
        { status: 400 }
      );
    }

    const article = await prisma.article.create({
      data: {
        title,
        slug,
        content,
        image: image || null,
        published: published || false,
      },
    });

    return NextResponse.json(article, { status: 201 });
  } catch (error) {
  if (error instanceof prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Slug already exists' },
        { status: 400 }
      );
    }
  }

  return NextResponse.json(
    { error: 'Failed to create article' },
    { status: 500 }
  );
}
}
