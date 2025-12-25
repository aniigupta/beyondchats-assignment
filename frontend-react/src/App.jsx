import { useState } from 'react';
import ArticleDetail from './components/ArticleDetail';
import ArticleList from './components/ArticleList';

function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setSelectedId(null)}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">B</div>
            <span className="font-bold text-xl tracking-tight">BeyondChats<span className="text-blue-600">Assignment</span></span>
          </div>
          <a href="https://beyondchats.com" target="_blank" className="text-sm font-medium text-gray-500 hover:text-blue-600">
            Visit Main Site
          </a>
        </div>
      </header>

      <main>
        {selectedId ? (
          <ArticleDetail id={selectedId} onBack={() => setSelectedId(null)} />
        ) : (
          <ArticleList onSelect={setSelectedId} />
        )}
      </main>

      <footer className="bg-white border-t border-gray-100 mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} BeyondChats Assignment Monorepo. Built with React & Laravel.
        </div>
      </footer>
    </div>
  );
}

export default App;
