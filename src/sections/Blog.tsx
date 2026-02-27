import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Clock, Tag, Calendar, ChevronRight, Share2, Bookmark, Search, TrendingUp, Eye } from 'lucide-react';
import { blogPosts, blogCategories, popularTags } from '../data/blog-posts';
import type { BlogPost } from '../lib/content-api';

interface BlogProps {
  onPageChange: (page: string) => void;
}

export default function Blog({ onPageChange }: BlogProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 篩選文章
  const filteredPosts = blogPosts.filter(post => {
    const matchCategory = selectedCategory === '全部' || post.category === selectedCategory;
    const matchSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCategory && matchSearch;
  });

  const featuredPost = blogPosts.find(post => post.featured);

  // 渲染 Markdown 內容
  const renderContent = (content: string) => {
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let listItems: string[] = [];
    let inTable = false;
    let tableRows: string[][] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} className="space-y-2 mb-6">
            {listItems.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                <span>{item.replace(/^- \*\*|^- /, '').replace(/\*\*/g, '')}</span>
              </li>
            ))}
          </ul>
        );
        listItems = [];
      }
    };

    const flushTable = () => {
      if (tableRows.length > 0) {
        const headers = tableRows[0];
        const dataRows = tableRows.slice(2);
        elements.push(
          <div key={`table-${elements.length}`} className="overflow-x-auto mb-6">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-700">
                  {headers.map((header, i) => (
                    <th key={i} className="text-left py-3 px-4 text-white font-semibold bg-gray-800/50">
                      {header.trim()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dataRows.map((row, i) => (
                  <tr key={i} className="border-b border-gray-800/50">
                    {row.map((cell, j) => (
                      <td key={j} className="py-3 px-4 text-gray-300">
                        {cell.trim()}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableRows = [];
      }
    };

    lines.forEach((line, index) => {
      const trimmedLine = line.trim();

      if (trimmedLine.startsWith('# ')) {
        flushList();
        flushTable();
        elements.push(
          <h1 key={index} className="text-3xl md:text-4xl font-bold text-white mt-12 mb-6">
            {trimmedLine.replace('# ', '')}
          </h1>
        );
      } else if (trimmedLine.startsWith('## ')) {
        flushList();
        flushTable();
        elements.push(
          <h2 key={index} className="text-2xl md:text-3xl font-bold text-white mt-10 mb-4">
            {trimmedLine.replace('## ', '')}
          </h2>
        );
      } else if (trimmedLine.startsWith('### ')) {
        flushList();
        flushTable();
        elements.push(
          <h3 key={index} className="text-xl md:text-2xl font-bold text-white mt-8 mb-3">
            {trimmedLine.replace('### ', '')}
          </h3>
        );
      } else if (trimmedLine.startsWith('> ')) {
        flushList();
        flushTable();
        elements.push(
          <blockquote key={index} className="border-l-4 border-blue-500 pl-6 py-2 my-6 bg-blue-500/5 rounded-r-lg">
            <p className="text-gray-300 italic">{trimmedLine.replace('> ', '').replace(/\*\*/g, '')}</p>
          </blockquote>
        );
      } else if (trimmedLine.startsWith('| ')) {
        flushList();
        if (!inTable) {
          inTable = true;
        }
        const cells = trimmedLine.split('|').slice(1, -1).map(c => c.trim());
        if (!trimmedLine.includes('---')) {
          tableRows.push(cells);
        }
      } else if (trimmedLine.startsWith('- ')) {
        flushTable();
        inTable = false;
        listItems.push(trimmedLine);
      } else if (trimmedLine === '---') {
        flushList();
        flushTable();
        elements.push(<hr key={index} className="border-gray-800 my-8" />);
      } else if (trimmedLine === '') {
        flushList();
        flushTable();
        inTable = false;
      } else if (trimmedLine.startsWith('**Q：')) {
        flushList();
        flushTable();
        elements.push(
          <div key={index} className="mt-6">
            <p className="text-white font-semibold">{trimmedLine.replace(/\*\*/g, '')}</p>
          </div>
        );
      } else if (trimmedLine.startsWith('**A：')) {
        elements.push(
          <p key={index} className="text-gray-300 mt-2">{trimmedLine.replace(/\*\*/g, '')}</p>
        );
      } else if (trimmedLine) {
        flushList();
        flushTable();
        const cleanText = trimmedLine.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
        elements.push(
          <p key={index} className="text-gray-300 leading-relaxed mb-4">{cleanText}</p>
        );
      }
    });

    flushList();
    flushTable();

    return elements;
  };

  // 文章詳情頁
  if (selectedPost) {
    return (
      <div className="min-h-screen bg-black pt-20">
        {/* SEO Meta Tags - 動態生成 */}
        <SEOHead post={selectedPost} />
        
        {/* Article Header */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 py-12">
            {/* Back Button */}
            <button
              onClick={() => setSelectedPost(null)}
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              返回文章列表
            </button>

            {/* Category & Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="px-4 py-1.5 bg-blue-500/20 text-blue-400 text-sm font-medium rounded-full border border-blue-500/30">
                {selectedPost.category}
              </span>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Calendar className="w-4 h-4" />
                {selectedPost.publishDate}
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Clock className="w-4 h-4" />
                {selectedPost.readTime}
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Eye className="w-4 h-4" />
                {selectedPost.viewCount?.toLocaleString()} 閱讀
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              {selectedPost.title}
            </h1>

            {/* Author */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                {selectedPost.author[0]}
              </div>
              <div>
                <p className="text-white font-medium">{selectedPost.author}</p>
                <p className="text-gray-500 text-sm">{selectedPost.authorRole}</p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {selectedPost.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-gray-800 text-gray-400 text-sm rounded-full hover:bg-gray-700 cursor-pointer transition-colors">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Article Content */}
        <article className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
          {/* 摘要區塊 */}
          <div className="bg-gray-900/50 rounded-2xl p-6 mb-8 border border-gray-800">
            <p className="text-gray-300 text-lg leading-relaxed">{selectedPost.excerpt}</p>
          </div>

          {/* 目錄 */}
          <div className="bg-gray-900/30 rounded-2xl p-6 mb-8 border border-gray-800/50">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              本文目錄
            </h3>
            <ul className="space-y-2">
              <li className="text-gray-400 hover:text-white cursor-pointer transition-colors">• 前言</li>
              <li className="text-gray-400 hover:text-white cursor-pointer transition-colors">• 製作流程詳解</li>
              <li className="text-gray-400 hover:text-white cursor-pointer transition-colors">• 常見問題</li>
              <li className="text-gray-400 hover:text-white cursor-pointer transition-colors">• 結語</li>
            </ul>
          </div>

          {/* 主要內容 */}
          <div className="prose prose-invert prose-lg max-w-none">
            {renderContent(selectedPost.content)}
          </div>

          {/* 內部連結推薦 */}
          {selectedPost.seo?.internalLinks && selectedPost.seo.internalLinks.length > 0 && (
            <div className="mt-12 p-6 bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-2xl border border-blue-500/20">
              <h3 className="text-white font-semibold mb-4">相關服務</h3>
              <div className="flex flex-wrap gap-3">
                {selectedPost.seo.internalLinks.map((link, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (link.url.startsWith('/')) {
                        onPageChange(link.url.replace('/', ''));
                      }
                    }}
                    className="px-4 py-2 bg-white/10 text-white rounded-full text-sm hover:bg-white/20 transition-colors"
                  >
                    {link.anchor}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Article Footer */}
          <div className="mt-16 pt-8 border-t border-gray-800">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">
                  <Share2 className="w-4 h-4" />
                  分享
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">
                  <Bookmark className="w-4 h-4" />
                  收藏
                </button>
              </div>
              <button
                onClick={() => onPageChange('contact')}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-full hover:from-blue-500 hover:to-purple-500 transition-all"
              >
                諮詢此類專案
              </button>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 border-t border-gray-800">
          <h3 className="text-2xl font-bold text-white mb-8">相關文章</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts
              .filter(p => p.id !== selectedPost.id && p.category === selectedPost.category)
              .slice(0, 3)
              .map(post => (
                <div
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className="group bg-gray-900/50 rounded-2xl p-6 border border-gray-800 hover:border-gray-600 cursor-pointer transition-all"
                >
                  <span className="text-blue-400 text-sm font-medium">{post.category}</span>
                  <h4 className="text-white font-semibold mt-2 mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
                    {post.title}
                  </h4>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    );
  }

  // 文章列表頁
  return (
    <div ref={sectionRef} className="min-h-screen bg-black pt-20">
      {/* SEO Head */}
      <SEOHead />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-black" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-24">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-400 text-sm font-medium rounded-full mb-6 border border-blue-500/20">
              <Tag className="w-4 h-4" />
              專業知識庫
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              影片製作<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">專業指南</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              從企劃到交付，掌握影片製作的每個環節。我們分享超過15年的專業經驗，助您打造出色的視覺作品。
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="sticky top-20 z-30 bg-black/90 backdrop-blur-xl border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="搜尋文章..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-800 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            
            {/* Category Filter */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
              {blogCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat.name
                      ? 'bg-white text-black'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Popular Tags */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-gray-500 text-sm">熱門標籤：</span>
          {popularTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSearchQuery(tag)}
              className="px-3 py-1 bg-gray-900 text-gray-400 text-sm rounded-full border border-gray-800 hover:border-gray-600 hover:text-white transition-colors"
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Post */}
      {selectedCategory === '全部' && !searchQuery && featuredPost && (
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div 
            onClick={() => setSelectedPost(featuredPost)}
            className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl overflow-hidden border border-gray-700 hover:border-gray-500 cursor-pointer transition-all"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 grid lg:grid-cols-2 gap-8 p-8 md:p-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-black text-xs font-bold rounded-full">
                    精選文章
                  </span>
                  <span className="text-blue-400 text-sm font-medium">{featuredPost.category}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-gray-400 mb-6 line-clamp-3">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {featuredPost.publishDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {featuredPost.viewCount?.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-full h-48 md:h-64 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <span className="text-3xl">🎬</span>
                    </div>
                    <p className="text-gray-400 text-sm">點擊閱讀完整文章</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Posts Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">找不到符合條件的文章</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('全部'); }}
              className="mt-4 px-6 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-colors"
            >
              清除篩選
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.filter(p => !p.featured || selectedCategory !== '全部' || searchQuery).map((post, index) => (
              <article
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className={`group bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-600 cursor-pointer transition-all hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Thumbnail */}
                <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />
                  <div className="w-16 h-16 rounded-2xl bg-gray-800 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                    {post.category === '製作知識' && '📚'}
                    {post.category === '製作技巧' && '🎥'}
                    {post.category === '產業趨勢' && '🚀'}
                    {post.category === '行銷策略' && '📈'}
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-blue-400 text-sm font-medium">{post.category}</span>
                    <span className="text-gray-600">·</span>
                    <span className="text-gray-500 text-sm flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-white font-semibold text-lg mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                        {post.author[0]}
                      </div>
                      <span className="text-gray-400 text-sm">{post.author}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-center border border-gray-700 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10" />
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              準備好開始您的影片專案了嗎？
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              我們擁有超過15年的製作經驗，完成500+部影片作品，期待與您合作。
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => onPageChange('calculator')}
                className="px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors"
              >
                預算估算
              </button>
              <button
                onClick={() => onPageChange('contact')}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-full hover:from-blue-500 hover:to-purple-500 transition-all"
              >
                立即諮詢
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// SEO Head Component
function SEOHead({ post }: { post?: BlogPost }) {
  // 動態生成結構化資料
  const generateStructuredData = () => {
    if (post) {
      // 文章頁結構化資料
      return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.seo?.title || post.title,
        description: post.seo?.description || post.excerpt,
        image: post.seo?.ogImage || post.featuredImage,
        datePublished: post.seo?.publishDate,
        dateModified: post.seo?.modifiedDate,
        author: {
          '@type': 'Person',
          name: post.seo?.author?.name || post.author,
        },
        publisher: {
          '@type': 'Organization',
          name: '野象映畫',
          logo: {
            '@type': 'ImageObject',
            url: 'https://yesiangfilm.com/images/logo.png',
          },
        },
        articleSection: post.category,
        wordCount: post.seo?.wordCount,
        keywords: post.seo?.keywords?.join(', '),
      };
    }
    
    // 列表頁結構化資料
    return {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: '野象映畫專業知識庫',
      description: '影片製作專業指南，分享超過15年的影像製作經驗',
      url: 'https://yesiangfilm.com/blog',
      publisher: {
        '@type': 'Organization',
        name: '野象映畫',
      },
    };
  };

  // 更新頁面標題和 meta
  useEffect(() => {
    if (post) {
      document.title = post.seo?.title || `${post.title} | 野象映畫`;
      
      // 更新 meta description
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', post.seo?.description || post.excerpt);
      
      // 更新 Open Graph
      updateMetaTag('og:title', post.seo?.ogTitle || post.title);
      updateMetaTag('og:description', post.seo?.ogDescription || post.excerpt);
      updateMetaTag('og:image', post.seo?.ogImage || post.featuredImage);
      updateMetaTag('og:type', 'article');
      updateMetaTag('og:url', post.seo?.canonicalUrl || `https://yesiangfilm.com/blog/${post.slug}`);
      
      // 添加結構化資料
      addStructuredData(generateStructuredData());
    } else {
      document.title = '影片製作專業知識庫 | 野象映畫';
      addStructuredData(generateStructuredData());
    }
    
    return () => {
      // 清理結構化資料
      const existingScript = document.getElementById('structured-data');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [post]);

  return null;
}

// 輔助函數
function updateMetaTag(property: string, content: string) {
  let tag = document.querySelector(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('property', property);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function addStructuredData(data: object) {
  const existingScript = document.getElementById('structured-data');
  if (existingScript) {
    existingScript.remove();
  }
  
  const script = document.createElement('script');
  script.id = 'structured-data';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}
