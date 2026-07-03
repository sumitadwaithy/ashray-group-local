import React from 'react';
import { BlogPost } from '../types';

interface BlogCardProps {
  post: BlogPost;
  onOpen: (slug: string) => void;
}

/* ---------------------------------------
   CATEGORY RESOLVER (GLOBAL SAFE)
----------------------------------------*/
const getCategoryName = (post: any) => {
  if (post.categories?.length) return post.categories[0];

  if (post.category?.name) return post.category.name;

  if (typeof post.category === 'string') return post.category;

  return 'Uncategorized';
};

/* ---------------------------------------
   SLUG RESOLVER (EDITOR SAFE)
----------------------------------------*/
const getSlug = (post: BlogPost) => {
  const base = post.slug || post.title;

  return base
    ?.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
};

export const BlogCard: React.FC<BlogCardProps> = ({ post, onOpen }) => {
  const categoryName = getCategoryName(post);
  const slug = getSlug(post);

  return (
    <div
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer"
      onClick={() => onOpen(slug)}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={post.featuredImage ?? undefined}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute top-4 left-4">
          <span className="bg-[#0B162C] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">
            {categoryName}
          </span>
        </div>

        <div className="absolute bottom-4 right-4">
          <div className="bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-sm">
            ⏱️ {Math.max(3, Math.ceil(post.content.split(' ').length / 200))} min read
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-3 mb-4 text-xs font-medium text-gray-400">
          <span>👤 {post.author}</span>
          <span>•</span>
          <span>📅 {new Date(post.createdAt).toLocaleDateString()}</span>
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-[#0B162C] mb-4 group-hover:text-red-600 transition-colors line-clamp-2 leading-tight">
          {post.title}
        </h3>

        <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="pt-6 border-t border-gray-100">
          <button
            className="text-red-600 font-bold text-sm flex items-center gap-2 hover:gap-4 transition-all"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(slug);
            }}
          >
            Read Full Article →
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;