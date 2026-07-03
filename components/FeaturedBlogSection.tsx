import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BlogPost } from '../types';

interface Props {
  posts: BlogPost[];
}

const FeaturedBlogSection: React.FC<Props> = ({ posts }) => {
  const navigate = useNavigate();

  if (!posts || posts.length === 0) return null;

  const getCategoryName = (post: BlogPost) => {
    if (post.categories && post.categories.length > 0) return post.categories[0];
    return 'Uncategorized';
  };

  const normalizeSlug = (post: BlogPost) => {
    if (post.slug) return post.slug;

    return post.title
      ?.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <div className="text-red-600 font-bold text-sm uppercase tracking-widest mb-2">
              Insights & Updates
            </div>
            <h2 className="text-4xl font-bold text-gray-900 font-playfair">
              Featured Articles
            </h2>
          </div>

          <button
            onClick={() => navigate('/blog')}
            className="group flex items-center gap-2 text-gray-900 font-bold hover:text-red-600 transition-colors"
          >
            View All
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map(post => {
            const slug = normalizeSlug(post);
            const categoryName = getCategoryName(post);

            return (
              <div
                key={post.id}
                onClick={() => navigate(`/blog/${slug}`)}
                className="cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative">
                  <img
                    src={post.featuredImage ?? undefined}
                    alt={post.title}
                    className="w-full h-60 object-cover"
                  />

                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#0B162C] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">
                      {categoryName}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <span className="text-red-600 font-semibold text-sm">
                    Read More →
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FeaturedBlogSection;