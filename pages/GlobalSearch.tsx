import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { Search as SearchIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useData } from '../contexts/DataContext';

const GlobalSearch: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useLanguage();
  const { properties, searchIndex } = useData();

  const query = (searchParams.get('q') || '').trim();
  const [inputValue, setInputValue] = useState(query);

  const matched = useMemo(() => {
    if (!query) return null;

    return searchIndex.filter(item => {
      const hay =
        item.title +
        ' ' +
        (item.subtitle || '') +
        ' ' +
        item.keywords.join(' ');
      return hay.toLowerCase().includes(query.toLowerCase());
    });
  }, [query, searchIndex]);

  const propertyResults = matched
    ?.filter(i => i.type === 'property')
    .slice(0, 12) || [];

  const blogResults = matched
    ?.filter(i => i.type === 'blog')
    .map(i => i.raw)
    .filter(Boolean)
    .slice(0, 6) || [];

  const legalResults = matched
    ?.filter(i => i.type === 'legal')
    .map(i => i.raw)
    .filter(Boolean)
    .slice(0, 6) || [];

  const totalResults =
    propertyResults.length + blogResults.length + legalResults.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearchParams({ q: inputValue.trim() });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            {t('search_website') || 'Search Website'}
          </h1>

          <form onSubmit={handleSubmit} className="relative max-w-2xl">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder={t('search_placeholder') || 'Search properties, blogs, and more...'}
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 bg-white text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              autoFocus
            />
          </form>

          {query && (
            <p className="mt-3 text-sm text-gray-500">
              {totalResults > 0
                ? `${totalResults} result${totalResults !== 1 ? 's' : ''} for "${query}"`
                : `No results for "${query}"`}
            </p>
          )}
        </div>

        {!query && (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
            <SearchIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">{t('search_website') || 'Search Website'}</h3>
            <p className="text-gray-500 text-sm">
              {t('search_all_content') || 'Search across properties, blogs, articles, and more'}
            </p>
          </div>
        )}

        {query && totalResults === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
            <SearchIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">{t('no_results')}</h3>
            <p className="text-gray-500 text-sm">{t('try_different_keywords') || 'Try different keywords'}</p>
          </div>
        )}

        {/* Property Results */}
        {propertyResults.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              {t('properties')}
              <span className="text-sm font-normal text-gray-400">({propertyResults.length})</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {propertyResults.map(item => {
                const prop = item.raw;
                return prop ? <PropertyCard key={prop.id} property={prop} /> : null;
              })}
            </div>
            {matched && matched.filter(i => i.type === 'property').length > 12 && (
              <div className="mt-4 text-center">
                <Link
                  to={`/properties?location=${encodeURIComponent(query)}`}
                  className="text-sm font-bold text-red-600 hover:text-red-700"
                >
                  {t('view_all_properties') || 'View all properties'} →
                </Link>
              </div>
            )}
          </section>
        )}

        {/* Blog Results */}
        {blogResults.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              {t('articles')}
              <span className="text-sm font-normal text-gray-400">({blogResults.length})</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogResults.map((b: any) => (
                <Link
                  key={b.id}
                  to={`/blog/${b.slug}`}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition hover:border-red-200"
                >
                  <h3 className="font-bold text-lg mb-2 text-gray-900">{b.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2">{b.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Legal Page Results */}
        {legalResults.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              {t('legal_pages') || 'Legal Pages'}
              <span className="text-sm font-normal text-gray-400">({legalResults.length})</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {legalResults.map((p: any) => (
                <Link
                  key={p.id}
                  to={`/${p.pageType}`}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition hover:border-red-200"
                >
                  <h3 className="font-bold text-lg mb-2 text-gray-900">{p.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};

export default GlobalSearch;
