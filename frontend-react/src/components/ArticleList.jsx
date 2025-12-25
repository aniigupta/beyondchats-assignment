import axios from 'axios';
import { ChevronRight, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

const API_BASE = 'http://localhost:8000/api';

export default function ArticleList({ onSelect }) {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`${API_BASE}/articles`)
            .then(res => setArticles(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="p-10 text-center text-gray-500">Loading articles...</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Latest Articles</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map(article => (
                    <div
                        key={article.id}
                        onClick={() => onSelect(article.id)}
                        className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100 overflow-hidden flex flex-col"
                    >
                        <div className="p-6 flex-1">
                            <div className="flex items-center justify-between mb-3">
                                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${article.is_updated ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                    {article.is_updated ? 'Enhanced by AI' : 'Original'}
                                </span>
                                <span className="text-gray-400 text-xs flex items-center">
                                    <Clock size={12} className="mr-1" />
                                    {new Date(article.created_at).toLocaleDateString()}
                                </span>
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">{article.title}</h2>
                            <div className="text-gray-500 text-sm line-clamp-3 mb-4" dangerouslySetInnerHTML={{ __html: article.content.substring(0, 150) + '...' }} />
                        </div>
                        <div className="bg-gray-50 p-4 border-t border-gray-100 flex justify-between items-center text-blue-600 font-medium text-sm">
                            Read Article
                            <ChevronRight size={16} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
