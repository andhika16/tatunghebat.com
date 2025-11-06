// components/ArticleList.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { log } from 'console';
interface Article {
    id: number;
    title: string;
    slug: string;
    content: string;
    image?: string;
    published: boolean;
    createdAt: string;
    updatedAt: string;
}

interface ArticleListProps {
    initialArticles: Article[];
}

export default function ArticleList({ initialArticles }: ArticleListProps) {
    const router = useRouter();
    const [articles, setArticles] = useState(initialArticles);
    const [deleting, setDeleting] = useState<number | null>(null);

    const handleDelete = async (id: number, title: string) => {
        if (!confirm(`Are you sure you want to delete "${title}"?`)) {
            return;
        }

        setDeleting(id);

        try {
            const response = await fetch(`/api/articles/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error('Failed to delete article');
            }

            // Remove article from state
            setArticles(articles.filter(article => article.id !== id));
            router.refresh();
        } catch (error) {
            alert('Failed to delete article');
        } finally {
            setDeleting(null);
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };
    console.log(articles)
    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Articles</h1>
                <Link
                    href="/articles/create"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Create New Article
                </Link>
            </div>

            {articles.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No articles found</p>
                    <Link
                        href="/articles/create"
                        className="inline-block mt-4 text-blue-600 hover:underline"
                    >
                        Create your first article
                    </Link>
                </div>
            ) : (
                <div className="grid gap-6">
                    {articles.map((article) => (
                        <div
                            key={article.id}
                            className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                        >
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h2 className="text-2xl font-semibold">{article.title}</h2>
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium ${article.published
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-gray-100 text-gray-800'
                                                }`}
                                        >
                                            {article.published ? 'Published' : 'Draft'}
                                        </span>
                                    </div>

                                    <p className="text-gray-600 mb-4 line-clamp-2">
                                        {article.content}
                                    </p>

                                    <div className="text-sm text-gray-500">
                                        <p>Slug: {article.slug}</p>
                                        <p>Created: {formatDate(article.createdAt)}</p>
                                        <p>Updated: {formatDate(article.updatedAt)}</p>
                                    </div>
                                </div>

                                {article.image && (
                                    <Image
                                        src={article.image}
                                        alt={article.title}
                                        width={200}
                                        height={200}
                                        className="w-32 h-32 object-cover rounded-lg ml-4"
                                    />
                                )}
                            </div>

                            <div className="flex gap-3 mt-4 pt-4 border-t border-gray-200">
                                <Link
                                    href={`/articles/${article.id}`}
                                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
                                >
                                    View
                                </Link>

                                <Link
                                    href={`/articles/${article.id}/edit`}
                                    className="px-4 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                                >
                                    Edit
                                </Link>

                                <button
                                    onClick={() => handleDelete(article.id, article.title)}
                                    disabled={deleting === article.id}
                                    className="px-4 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {deleting === article.id ? 'Deleting...' : 'Delete'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}