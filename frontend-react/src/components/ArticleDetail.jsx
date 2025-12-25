import axios from 'axios';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';

const API_BASE = 'http://localhost:8000/api';

export default function ArticleDetail({ id, onBack }) {
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`${API_BASE}/articles/${id}`)
            .then(res => setArticle(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="p-10 text-center">Loading article...</div>;
    if (!article) return <div className="p-10 text-center">Article not found.</div>;

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <button
                onClick={onBack}
                className="flex items-center text-gray-500 hover:text-gray-900 mb-6 transition-colors"
            >
                <ArrowLeft size={20} className="mr-2" />
                Back to Articles
            </button>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 md:p-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">{article.title}</h1>

                    <div className="flex items-center space-x-4 mb-8 text-sm text-gray-500 border-b pb-8">
                        <span className={`px-3 py-1 rounded-full font-medium ${article.is_updated ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {article.is_updated ? 'AI Enhanced Version' : 'Draft / Original'}
                        </span>
                        <span>{new Date(article.updated_at).toLocaleDateString()}</span>
                        {article.source_url && (
                            <a href={article.source_url} target="_blank" rel="noopener noreferrer" className="flex items-center text-blue-600 hover:underline">
                                Original Source <ExternalLink size={14} className="ml-1" />
                            </a>
                        )}
                    </div>

                    <div className="prose prose-lg max-w-none text-gray-700">
                        {/* Safe render of HTML content from API */}
                        <div dangerouslySetInnerHTML={{ __html: article.content }} />
                    </div>
                </div>
            </div>
        </div>
    );
}
