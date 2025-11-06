import { prisma } from '@/src/generated/prisma';
import ArticleList from '@/components/ArticleList';



export default async function ArticlesPage() {
    const articles = await prisma.article.findMany({
        orderBy: { createdAt: 'desc' },
    });

    return <ArticleList initialArticles={articles} />;
}


