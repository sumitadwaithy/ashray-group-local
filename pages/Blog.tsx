import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BlogCard } from '../components/BlogCard';
import { useData } from '../contexts/DataContext';
import { PublishStatus } from '../types';
import { BLOG_CATEGORIES } from '../blogCategories';
import { useLanguage } from '../contexts/LanguageContext';
import SEO from '../components/SEO';
import { generateGlobalSeo } from '../utils/metadataGenerator';


export const Blog: React.FC = () => {
  const navigate = useNavigate();
  const { blogs } = useData();
  const { t } = useLanguage();

  const blogPosts = (blogs ?? []).filter(
    b =>
      !b.pageType &&
      !b.trashedAt &&
      !b.deleted &&
      b.visibility?.showOnBlogPage !== false
  );

  const normalizeSlug = (title: string, slug?: string) =>
  (slug || title)
    ?.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

  const handleOpenPost = (slugOrTitle: string, post?: any) => {
  const safeSlug = normalizeSlug(post?.title || slugOrTitle, post?.slug);
  navigate(`/blog/${safeSlug}`);
};  

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  /* ---------------------------------------
     CATEGORY NORMALIZER
     supports:
     - post.category (object)
     - post.categories (string[])
  ----------------------------------------*/
  const getPostCategorySlug = (post: any) => {
  if (!post.categories?.length) return 'uncategorized';

  return post.categories[0]
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
};

  const getPostCategoryName = (post: any) => {
  return post.categories?.[0] ?? 'Uncategorized';
};

  /* ---------------------------------------
     BUILD CATEGORY LIST
  ----------------------------------------*/
  const categories = useMemo(() => {
  return [
    { id: 'all', name: t('all_posts'), slug: 'all' },
    ...BLOG_CATEGORIES.map(name => ({
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    }))
  ];
}, [t]);

  /* ---------------------------------------
     FILTER POSTS
  ----------------------------------------*/
  const filteredPosts = useMemo(() => {
  return blogPosts
    /* only published */
    .filter(post => post.status === PublishStatus.PUBLISHED)

    /* category + search */
    .filter(post => {
      const slug = getPostCategorySlug(post);

      const matchesCategory =
        activeCategory === 'all' || slug === activeCategory;

      const matchesSearch =
        post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    })

    /* sorting */
    .sort((a, b) => {
      const dateA = new Date(a.publishDate || a.createdAt).getTime();
      const dateB = new Date(b.publishDate || b.createdAt).getTime();
      return dateB - dateA;
    });
}, [blogPosts, activeCategory, searchQuery]);

  const seoMetadata = generateGlobalSeo('blog');

  return (
    <>
      <SEO metadata={seoMetadata} />
      <main className="min-h-screen pb-24 animate-in fade-in duration-500">
      <div className="bg-[#fdf2f2] pt-12 pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-4">
            <span className="bg-red-100 text-red-600 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
              {t('latest_updates')}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-[#0B162C] mb-6 tracking-tight leading-tight">
            Ashray <span className="text-red-600 underline decoration-red-100 underline-offset-8">{t('blog_title_suffix')}</span>
          </h1>

          <p className="text-gray-500 text-lg md:text-xl max-w-2xl leading-relaxed">
            {t('blog_intro')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-10">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Sidebar */}
          <aside className="lg:w-1/4">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 sticky top-24">

              <div className="mb-10">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                  {t('search_articles')}
                </label>

                <input
                  type="text"
                  placeholder={t('search_news')}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                  {t('categories')}
                </label>

                <div className="space-y-2">
                  {categories.map(category => (
                    <button
                      key={category.slug}
                      onClick={() => setActiveCategory(category.slug)}
                      className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                        activeCategory === category.slug
                          ? 'bg-red-600 text-white'
                          : 'text-gray-500 hover:bg-red-50 hover:text-red-600'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="mt-10 w-full text-xs font-bold text-gray-400 hover:text-red-600 uppercase tracking-widest py-4 border-t border-gray-50"
              >
                {t('clear_all_filters')}
              </button>

            </div>
          </aside>

          {/* Grid */}
          <div className="lg:w-3/4">
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredPosts.map(post => (
                  <BlogCard key={post.id} post={post} onOpen={handleOpenPost} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-20 text-center border-2 border-dashed border-gray-200">
                <div className="text-6xl mb-6">🏜️</div>
                <h3 className="text-2xl font-bold text-[#0B162C] mb-2">{t('no_articles')}</h3>
                <p className="text-gray-400">{t('adjust_article_filters')}</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </main>
    </>
  );
};

export default Blog;
