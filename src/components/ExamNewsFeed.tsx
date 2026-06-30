import React, { useState, useMemo } from 'react';
import { Newspaper, Search, Filter, CalendarDays, Clock, ArrowUpRight, Check } from 'lucide-react';
import { EXAM_BODIES, MOCK_NEWS_DATA, NewsItem } from '../data/examNews';

export default function ExamNewsFeed() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBodies, setSelectedBodies] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('Most Recent');

  const categories = ['All', 'Registration', 'Results', 'Policy', 'General'];
  const sortOptions = ['Most Recent', 'Most Popular', 'Upcoming Exams'];

  const quickFilters = [
    { label: 'All Updates', bodies: [] },
    { label: 'WAEC', bodies: ['WAEC'] },
    { label: 'GMAT', bodies: ['GMAT'] },
    { label: 'Professional (ICAN/ACCA)', bodies: ['ICAN', 'ACCA', 'CITN'] },
    { label: 'High School (NECO/UTME)', bodies: ['WAEC', 'NECO', 'UTME'] },
    { label: 'Study Abroad', bodies: ['CAMBRIDGE', 'SAT', 'ACT'] }
  ];

  const toggleBodyFilter = (body: string) => {
    setSelectedBodies(prev => 
      prev.includes(body) 
        ? prev.filter(b => b !== body)
        : [...prev, body]
    );
  };

  const filteredNews = useMemo(() => {
    let result = MOCK_NEWS_DATA.filter(news => {
      const matchesSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            news.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBodies = selectedBodies.length === 0 || selectedBodies.includes(news.source);
      const matchesCategory = selectedCategory === 'All' || news.category === selectedCategory;
      
      return matchesSearch && matchesBodies && matchesCategory;
    });

    result.sort((a, b) => {
      if (sortBy === 'Most Popular') {
        return b.views - a.views;
      }
      if (sortBy === 'Upcoming Exams') {
        const aVal = a.isUpcoming ? 1 : 0;
        const bVal = b.isUpcoming ? 1 : 0;
        if (aVal !== bVal) return bVal - aVal;
        // Fallback to date
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      // 'Most Recent'
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    return result;
  }, [searchQuery, selectedBodies, selectedCategory, sortBy]);

  return (
    <div id="exam-news-board" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <Newspaper className="w-5 h-5 text-blue-500" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            Exam Bodies News Feed
          </h2>
        </div>
        <p className="text-slate-600 text-lg max-w-2xl border-l-4 border-blue-500 pl-4 py-1">
          Stay updated with the latest announcements from WAEC, NECO, CAMBRIDGE, UTME, GMAT, GRE, ICAN, ACCA, CITN, ACT, and SAT.
        </p>
      </div>

      {/* Quick Filters Navigation Bar */}
      <div className="flex overflow-x-auto pb-4 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar gap-3">
        {quickFilters.map((filter) => {
          // Check if current selectedBodies matches exactly the filter.bodies (ignoring order)
          const isSelected = 
            filter.bodies.length === selectedBodies.length &&
            filter.bodies.every(b => selectedBodies.includes(b));

          return (
            <button
              key={filter.label}
              onClick={() => setSelectedBodies(filter.bodies)}
              className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Filters */}
        <div className="lg:col-span-1 space-y-8">
          
          {/* Search */}
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 block">Search Updates</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow shadow-sm"
              />
            </div>
          </div>

          {/* Categories */}
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 block">Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold tracking-wide transition-all border ${
                    selectedCategory === category 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                      : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Exam Bodies */}
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 block flex items-center justify-between">
              <span>Filter by Body</span>
              {selectedBodies.length > 0 && (
                <button 
                  onClick={() => setSelectedBodies([])}
                  className="text-[10px] text-blue-600 hover:text-blue-700 underline"
                >
                  Clear
                </button>
              )}
            </label>
            <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto pr-2 pb-2">
              {EXAM_BODIES.map(body => {
                const isSelected = selectedBodies.includes(body);
                return (
                  <button
                    key={body}
                    onClick={() => toggleBodyFilter(body)}
                    className={`flex items-center justify-between w-full p-3 rounded-xl border text-left transition-all ${
                      isSelected 
                        ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' 
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span className={`text-sm font-bold ${isSelected ? 'text-blue-900' : 'text-slate-700'}`}>{body}</span>
                    <div className={`w-5 h-5 rounded flex items-center justify-center border ${
                      isSelected ? 'bg-blue-600 border-blue-600' : 'border-slate-300 bg-white'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          
        </div>

        {/* News Feed List */}
        <div className="lg:col-span-3 space-y-4">
          
          <div className="flex items-center justify-between bg-slate-50 px-5 py-3 rounded-xl border border-slate-100 mb-6 font-mono text-xs font-bold text-slate-500 uppercase tracking-widest">
            <span>{filteredNews.length} Results Found</span>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none text-slate-700 font-bold focus:outline-none cursor-pointer"
              >
                {sortOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          {filteredNews.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No updates found</h3>
              <p className="text-slate-500 max-w-sm mx-auto">
                We couldn't find any news matching your current filters. Try adjusting your search query or clearing the selected exam bodies.
              </p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedBodies([]);
                  setSelectedCategory('All');
                }}
                className="mt-6 px-6 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            filteredNews.map((news) => (
              <article 
                key={news.id} 
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group flex flex-col sm:flex-row gap-6 items-start"
              >
                <div className="w-full sm:w-24 shrink-0 flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-4 sm:gap-2">
                  <div className="inline-block px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-black tracking-widest uppercase rounded-lg border border-slate-200">
                    {news.source}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest font-bold text-slate-400 text-right sm:text-left">
                    {news.category}
                  </div>
                </div>

                <div className="flex-1 min-w-0 flex flex-col gap-3">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
                    {news.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">
                    {news.excerpt}
                  </p>
                  
                  <div className="flex items-center gap-4 mt-2 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <CalendarDays className="w-3.5 h-3.5" />
                      {new Date(news.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      {news.readTime}
                    </div>
                  </div>
                </div>

                <button className="hidden sm:flex shrink-0 w-10 h-10 rounded-full bg-slate-50 items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
