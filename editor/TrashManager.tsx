import React, { useMemo, useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Post } from '../types';
import { runSeoAudit } from '../utils/seoAudit';

interface TrashManagerProps {
  mode?: 'blog' | 'legal';
  onEdit: (id: string) => void;
  onView: (id: string) => void;
  onBack: () => void;
}

const TrashManager: React.FC<TrashManagerProps> = ({ mode = 'blog', onEdit, onView, onBack }) => {
  const { blogs, updateBlog } = useData();

  const [selected, setSelected] = useState<string[]>([]);

  /* ---------------------------------------
     BUILD TRASH POSTS
  ----------------------------------------*/
  const trashPosts: Post[] = useMemo(() => {
    return blogs
      .filter(b => {
    if (!b.trashedAt || b.deleted) return false;

    if (mode === 'legal') return !!b.pageType;
    return !b.pageType;
  })
      .map(b => {
        const audit = runSeoAudit({
          title: b.title,
          description: b.seo?.metaDescription || '',
          content: b.content,
          keywords: b.seo?.focusKeywords || []
        });

        const score = audit.score;

        const seoColor =
          score > 80 ? 'green'
          : score > 60 ? 'orange'
          : 'red';

        return {
          id: b.id,
          title: b.title,
          author: b.author || 'Admin',
          categories: b.categories || [],
          tags: [],
          commentCount: 0,
          date: new Date(b.updatedAt || b.createdAt).toLocaleString(),
          seoScore: seoColor,
          readabilityScore: seoColor,
          status: 'trash'
        };
      });
  }, [blogs]);

  /* ---------------------------------------
     SELECTION
  ----------------------------------------*/
  const toggle = (id: string) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selected.length === trashPosts.length) {
      setSelected([]);
    } else {
      setSelected(trashPosts.map(p => p.id));
    }
  };

  /* ---------------------------------------
     ACTIONS
  ----------------------------------------*/
  const restoreSelected = () => {
    selected.forEach(id => updateBlog(id, { trashedAt: null }));
    setSelected([]);
  };

  const deleteSelected = () => {
    selected.forEach(id => updateBlog(id, { deleted: true }));
    setSelected([]);
  };

  const restoreOne = (id: string) => updateBlog(id, { trashedAt: null });
  const deleteOne = (id: string) => updateBlog(id, { deleted: true });

  /* ---------------------------------------
     RENDER
  ----------------------------------------*/
  return (
    <div className="w-full">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="px-3 py-1 border rounded text-sm hover:bg-gray-50"
          >
            ← Back
          </button>

          <h1 className="text-3xl font-light text-slate-900 tracking-tight">
            Trash
          </h1>
        </div>

        <div className="text-sm text-slate-500">
          {trashPosts.length} items
        </div>
      </div>

      {/* INFO */}
      <div className="mb-4 bg-amber-50 border border-amber-200 text-amber-700 px-4 py-3 rounded-xl text-sm">
        Posts in trash will be permanently deleted after 30 days.
      </div>

      {/* BULK ACTIONS */}
      <div className="flex gap-3 mb-4">
        <button
          disabled={!selected.length}
          onClick={restoreSelected}
          className="px-4 py-2 border rounded text-sm disabled:opacity-40"
        >
          Restore Selected
        </button>

        <button
          disabled={!selected.length}
          onClick={deleteSelected}
          className="px-4 py-2 border border-red-300 text-red-600 rounded text-sm disabled:opacity-40"
        >
          Delete Forever Selected
        </button>
      </div>

      {/* TABLE */}
      <div className="border rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3">
                <input
                  type="checkbox"
                  checked={selected.length === trashPosts.length && trashPosts.length > 0}
                  onChange={toggleAll}
                />
              </th>
              <th className="p-3">Title</th>
              <th className="p-3">Author</th>
              <th className="p-3">Date</th>
              <th className="p-3"></th>
            </tr>
          </thead>

          <tbody>
            {trashPosts.map(post => (
              <tr key={post.id} className="border-t">
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(post.id)}
                    onChange={() => toggle(post.id)}
                  />
                </td>

                <td className="p-3 font-semibold">{post.title}</td>
                <td className="p-3 text-red-600">{post.author}</td>
                <td className="p-3 text-sm text-gray-500">{post.date}</td>

                <td className="p-3 flex gap-3 text-sm">
                  <button
                    onClick={() => restoreOne(post.id)}
                    className="text-green-600 hover:underline"
                  >
                    Restore
                  </button>

                  <button
                    onClick={() => deleteOne(post.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete Forever
                  </button>

                  <button
                    onClick={() => onEdit(post.id)}
                    className="text-gray-600 hover:underline"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onView(post.id)}
                    className="text-gray-600 hover:underline"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {trashPosts.length === 0 && (
        <div className="mt-10 text-center text-slate-400">
          Trash is empty
        </div>
      )}
    </div>
  );
};

export default TrashManager;