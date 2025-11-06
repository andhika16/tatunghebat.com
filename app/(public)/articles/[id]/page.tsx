import { prisma } from '@/src/generated/prisma';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function ArticleDetailPage({
    params,
}: {
    params: { id: string };
}) {

    const article = await prisma.article.findUnique({
        where: { id: Number(params.id) },
    });

    if (!article) {
        notFound();
    }

    return (
        <div className="max-w-4xl mx-auto p-6">
            <Link
                href="/articles"
                className="inline-block mb-6 text-blue-600 hover:underline"
            >
                ← Back to Articles
            </Link>

            <article>
                <div className="flex items-center gap-3 mb-4">
                    <h1 className="text-4xl font-bold">{article.title}</h1>
                    <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${article.published
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                            }`}
                    >
                        {article.published ? 'Published' : 'Draft'}
                    </span>
                </div>

                <div className="text-gray-500 text-sm mb-6">
                    <p>Created: {new Date(article.createdAt).toLocaleString('id-ID')}</p>
                    <p>Updated: {new Date(article.updatedAt).toLocaleString('id-ID')}</p>
                </div>

                {article.image && (
                    <Image
                        src={article.image}
                        alt={article.title}
                        className="w-full h-96 object-cover rounded-lg mb-6"
                    />
                )}

                <div className="prose max-w-none">
                    <p className="text-lg leading-relaxed whitespace-pre-wrap">
                        {article.content}
                    </p>
                </div>

                <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
                    <Link
                        href={`/articles/${article.id}/edit`}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        Edit Article
                    </Link>
                </div>
            </article>
        </div>
    );
}