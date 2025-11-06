// app/articles/[id]/edit/page.tsx - Edit Article
import { prisma } from '@/src/generated/prisma';
import ArticleForm from '@/components/ArticleForm';
import { notFound } from 'next/navigation';


export default async function EditArticlePage({
    params,
}: {
    params: { id: string };
}) {
    const article = await prisma.article.findUnique({
        where: { id: parseInt(params.id) },
    });

    if (!article) {
        notFound();
    }

    return <ArticleForm article={article} isEdit />;
}