import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { Filter, MapPin, Home } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useData } from '../contexts/DataContext';
import { NAGPUR_LOCALITIES, PLOT_TYPES } from '../constants';

const Search: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useLanguage();

  const { properties, searchIndex } = useData();

  const query = (searchParams.get("q") || "").toLowerCase();

  const queryParam =
  searchParams.get("q") ||
  searchParams.get("location") ||
  "";

const [filters, setFilters] = useState({
  priceRange: [0, 200000000],
  type: searchParams.get('type') || 'all',
  locality: 'all',
  query: queryParam.toLowerCase()
});

  const [sortBy, setSortBy] = useState('newest');

  /*
  ================= GLOBAL MATCH =================
  */
  const matched = useMemo(() => {
    if (!query) return null;

    return searchIndex.filter(item => {
      const hay =
        item.title +
        " " +
        (item.subtitle || "") +
        " " +
        item.keywords.join(" ");

      return hay.toLowerCase().includes(query);
    });

  }, [query, searchIndex]);

  /*
  ================= GROUP RESULTS =================
  */
  const matchedPropertyIds = matched
    ?.filter(i => i.type === "property")
    .map(i => i.id) || null;

  const blogResults = matched
    ?.filter(i => i.type === "blog")
    .map(i => i.raw) || [];

  /*
  ================= PROPERTY FILTER =================
  */
  const filteredProperties = useMemo(() => {
    return properties
      .filter(p => {

        if (matchedPropertyIds && !matchedPropertyIds.includes(p.id)) {
          return false;
        }

        const pType = p.type || 'all';
        const pLocality = p.locality || 'all';
        const pPrice = p.price || 0;

        // TEXT SEARCH (critical)
        if (filters.query) {
         const text =
            `${p.title} ${p.locality} ${p.type} ${p.approval}`
             .toLowerCase();

         if (!text.includes(filters.query)) return false;
        }

        // Type filter
        if (filters.type !== 'all' && pType !== filters.type) return false;

        // Locality dropdown filter (sidebar only)
        if (filters.locality !== 'all' &&
           !pLocality.toLowerCase().includes(filters.locality.toLowerCase())
        ) return false;

        if (pPrice < filters.priceRange[0] || pPrice > filters.priceRange[1]) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return new Date(b.dateAdded || Date.now()).getTime() - new Date(a.dateAdded || Date.now()).getTime();
      });

  }, [properties, filters, sortBy, matchedPropertyIds]);

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);

    const newParams = new URLSearchParams(searchParams);

    if (value === 'all') newParams.delete(key === 'locality' ? 'location' : key);
    else newParams.set(key === 'locality' ? 'location' : key, value);

    setSearchParams(newParams);
  };

  const hasAnyResults =
    filteredProperties.length > 0 ||
    blogResults.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row gap-8">

          {/* SIDEBAR */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-24">

              <div className="flex items-center gap-2 mb-6 text-gray-900">
                <Filter className="w-5 h-5 text-red-600" />
                <h3 className="font-bold text-lg">{t('filters')}</h3>
              </div>

              {/* Locality */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
                  <MapPin size={12}/> {t('locality')}
                </label>

                <select
                  className="w-full border-gray-200 rounded-lg p-2.5 bg-gray-50 text-sm"
                  value={filters.locality}
                  onChange={(e) => handleFilterChange('locality', e.target.value)}
                >
                  <option value="all">{t('any_location')}</option>
                  {NAGPUR_LOCALITIES.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>

              {/* Type */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
                  <Home size={12}/> {t('property_type')}
                </label>

                <select
                  className="w-full border-gray-200 rounded-lg p-2.5 bg-gray-50 text-sm"
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                >
                  <option value="all">{t('all_plot_types')}</option>
                  {PLOT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">{t('max_price')}</label>
                  <span className="text-xs font-bold text-red-600">
                    ₹{(filters.priceRange[1] / 100000).toFixed(1)}L
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="200000000"
                  step="500000"
                  value={filters.priceRange[1]}
                  onChange={(e) =>
                    setFilters({ ...filters, priceRange: [0, parseInt(e.target.value)] })
                  }
                  className="w-full h-1.5 bg-gray-200 rounded-lg cursor-pointer accent-red-600"
                />
              </div>

              <button
                onClick={() => {
                  setFilters({
                  priceRange: [0, 200000000],
                  type: 'all',
                  locality: 'all',
                  query: ''
                });
                  setSearchParams({});
                }}
                className="w-full text-xs text-gray-400 font-bold hover:text-red-600 uppercase py-2"
              >
                {t('clear_all_filters')}
              </button>

            </div>
          </aside>

          {/* RESULTS */}
          <div className="flex-1">

            {/* PROPERTY RESULTS */}
            {filteredProperties.length > 0 && (
              <>
                <h2 className="text-xl font-bold mb-4">{t('properties')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
                  {filteredProperties.map(p => (
                    <PropertyCard key={p.id} property={p} />
                  ))}
                </div>
              </>
            )}

            {/* BLOG RESULTS */}
            {blogResults.length > 0 && (
              <>
                <h2 className="text-xl font-bold mb-4">{t('articles')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {blogResults.map((b: any) => (
                    <Link
                      key={b.id}
                      to={`/blog/${b.slug}`}
                      className="bg-white border rounded-xl p-5 hover:shadow-md transition"
                    >
                      <h3 className="font-bold text-lg mb-2">{b.title}</h3>
                      <p className="text-sm text-gray-500 line-clamp-2">{b.excerpt}</p>
                    </Link>
                  ))}
                </div>
              </>
            )}

            {!hasAnyResults && (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed">
                <h3 className="text-xl font-bold mb-2">{t('no_results')}</h3>
                <p className="text-gray-500 text-sm">{t('adjust_filters')}</p>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
