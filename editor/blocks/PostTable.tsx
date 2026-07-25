import React, { useState, useMemo } from 'react';
import { Post } from '../../types';
import { ICONS } from '../../constants';

interface PostTableProps {
  posts: Post[];
  onEdit: (id: string) => void;
  onQuickEdit: (id: string) => void;
  onTrash: (ids: string[]) => void;
  onView: (id: string) => void;

  selectedIds?: string[];
  setSelectedIds?: React.Dispatch<React.SetStateAction<string[]>>;
}

export const PostTable: React.FC<PostTableProps> = ({
  posts,
  onEdit,
  onQuickEdit,
  onTrash,
  onView,
  selectedIds,
  setSelectedIds
}) => {


  return (
    <div className="overflow-x-auto bg-white">
      <div className="hidden max-sm:block divide-y divide-slate-100">
        {posts.map((post) => (
          <div key={post.id} className="p-4">
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={selectedIds?.includes(post.id) || false}
                onChange={() => {
                  if (!setSelectedIds) return;

                  setSelectedIds(prev =>
                    prev.includes(post.id)
                      ? prev.filter(i => i !== post.id)
                      : [...prev, post.id]
                  );
                }}
                className="mt-1 w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-500 cursor-pointer"
              />
              <div className="min-w-0 flex-1">
                <button
                  onClick={() => onEdit(post.id)}
                  className="block w-full text-left text-[14px] font-bold text-slate-900 hover:text-red-600 leading-snug"
                >
                  {post.title}
                </button>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-slate-500">
                  <span className="font-medium text-red-600">{post.author}</span>
                  <span>{post.status.charAt(0).toUpperCase() + post.status.slice(1)}</span>
                  <span>{post.date}</span>
                </div>
                <div className="mt-2 text-[12px] text-slate-500">
                  {post.categories && post.categories.length > 0 ? post.categories.join(', ') : 'No categories'}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-[12px]">
                  <button onClick={() => onEdit(post.id)} className="text-red-600 font-medium">Edit</button>
                  <button onClick={() => onQuickEdit(post.id)} className="text-red-600 font-medium">Quick Edit</button>
                  <button onClick={() => onTrash([post.id])} className="text-red-600 font-medium">Trash</button>
                  <button onClick={() => onView(post.id)} className="text-red-600 font-medium">View</button>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <span
                  className={`w-3 h-3 rounded-full shadow-sm ring-1 ring-black/5 ${
                    post.seoScore === 'green'
                      ? 'bg-green-500'
                      : post.seoScore === 'orange'
                      ? 'bg-orange-400'
                      : 'bg-red-500'
                  }`}
                />
                <span
                  className={`w-3 h-3 rounded-full shadow-sm ring-1 ring-black/5 ${
                    post.readabilityScore === 'green'
                      ? 'bg-green-500'
                      : post.readabilityScore === 'orange'
                      ? 'bg-orange-400'
                      : 'bg-red-500'
                  }`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <table className="min-w-full divide-y divide-slate-200 text-left border-collapse max-sm:hidden">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="w-10 px-4 py-3">
              <input
  type="checkbox"
  checked={selectedIds?.length === posts.length && posts.length > 0}
  onChange={() => {
    if (!setSelectedIds) return;

    if (selectedIds?.length === posts.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(posts.map(p => p.id));
    }
  }}
  className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-500 cursor-pointer transition-all"
/>
            </th>
            <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Title</th>
            <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Author</th>
            <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Categories</th>
            <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Tags</th>
            <th className="w-16 px-4 py-3 text-center">
              <div className="flex justify-center" title="Comments">
                {ICONS.CommentIcon}
              </div>
            </th>
            <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Date</th>
            <th className="w-24 px-4 py-3 text-center">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-slate-300" title="SEO Score"></div>
                <div className="w-2 h-2 rounded-full bg-slate-300" title="Readability"></div>
              </div>
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
  {posts.map((post) => (
            <tr key={post.id} className="hover:bg-[#fcfdfe] transition-colors group">
              
              <td className="px-4 py-4 align-top">
                <input
  type="checkbox"
  checked={selectedIds?.includes(post.id) || false}
  onChange={() => {
    if (!setSelectedIds) return;

    setSelectedIds(prev =>
      prev.includes(post.id)
        ? prev.filter(i => i !== post.id)
        : [...prev, post.id]
    );
  }}
  className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-500 cursor-pointer"
/>
              </td>

              {/* TITLE COLUMN */}
              <td className="px-4 py-4 min-w-[320px]">
                <div
                  onClick={() => onEdit(post.id)}
                  className="text-[14px] font-bold text-slate-900 hover:text-red-600 cursor-pointer mb-1 leading-snug transition-colors"
                >
                  {post.title}
                </div>

                {/* Hover Actions */}
                <div className="flex items-center gap-2 text-[12px] opacity-0 group-hover:opacity-100 transition-opacity">
                  
                  <button
                    onClick={() => onEdit(post.id)}
                    className="text-red-600 hover:text-red-700 font-medium transition-colors"
                  >
                    Edit
                  </button>

                  <span className="text-slate-300">|</span>

                  <button
                    onClick={() => onQuickEdit(post.id)}
                    className="text-red-600 hover:text-red-700 font-medium transition-colors"
                  >
                    Quick Edit
                  </button>

                  <span className="text-slate-300">|</span>

                  <button
                     onClick={() => onTrash([post.id])}
                     className="text-red-600 hover:text-red-700 font-medium transition-colors"
                  >
                    Trash
                  </button>

                  <span className="text-slate-300">|</span>

                  <button
                     onClick={() => onView(post.id)}
                     className="text-red-600 hover:text-red-700 font-medium transition-colors"
                  >
                    View
                  </button>
                </div>
              </td>

              <td className="px-4 py-4 align-top whitespace-nowrap text-[13px] text-red-600 hover:text-red-700 transition-colors font-medium cursor-pointer">
                {post.author}
              </td>

              <td className="px-4 py-4 align-top text-[13px] text-red-600 hover:text-red-700 transition-colors font-medium cursor-pointer max-w-[160px]">
                {post.categories && post.categories.length > 0
                  ? post.categories.join(', ')
                  : '—'}
              </td>

              <td className="px-4 py-4 align-top text-[13px] text-slate-500">
                {post.tags.length > 0 ? post.tags.join(', ') : '—'}
              </td>

              <td className="px-4 py-4 align-top text-center">
                <span
                  className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold transition-all ${
                    post.commentCount > 0
                      ? 'bg-slate-700 text-white'
                      : 'text-slate-400 border border-slate-200 bg-slate-50'
                  }`}
                >
                  {post.commentCount}
                </span>
              </td>

              <td className="px-4 py-4 align-top whitespace-nowrap">
                <div className="text-[13px] text-slate-800 font-semibold">
                  {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {post.date}
                </div>
              </td>

              <td className="px-4 py-4 align-top">
                <div className="flex items-center justify-center gap-3">
                  <div
                    className={`w-3 h-3 rounded-full shadow-sm ring-1 ring-black/5 ${
                      post.seoScore === 'green'
                        ? 'bg-green-500'
                        : post.seoScore === 'orange'
                        ? 'bg-orange-400'
                        : 'bg-red-500'
                    }`}
                  ></div>

                  <div
                    className={`w-3 h-3 rounded-full shadow-sm ring-1 ring-black/5 ${
                      post.readabilityScore === 'green'
                        ? 'bg-green-500'
                        : post.readabilityScore === 'orange'
                        ? 'bg-orange-400'
                        : 'bg-red-500'
                    }`}
                  ></div>
                </div>
              </td>

            </tr>
          ))}
        </tbody>
      </table>

      {posts.length === 0 && (
        <div className="p-16 text-center text-slate-400 bg-white">
          <div className="mb-3 flex justify-center">{ICONS.Posts}</div>
          <p className="text-base font-medium text-slate-600">No posts found</p>
          <p className="text-sm mt-1">Try refining your search or filter selection.</p>
        </div>
      )}
    </div>
  );
};
