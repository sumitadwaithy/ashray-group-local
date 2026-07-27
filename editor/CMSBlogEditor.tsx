import React, { useState } from 'react';
import PremiumEditor from './blocks/PremiumEditor';
import SEOSection from './blocks/SEOSection';
import PublishingPanel from './blocks/PublishingPanel';
import ImageEditorModal from './blocks/ImageEditorModal';
import { BlogPost, PublishStatus, SeoMetadata } from '../types';
import { useData } from '../contexts/DataContext';
import LegalPageEditor from './LegalPageEditor';
import { triggerSitemap } from "../seo-manager/engine/sitemapTrigger";
import { useSeoPipeline } from "../seo-manager/hooks/useSeoPipeline";

interface CMSBlogEditorProps {
  article: BlogPost;
  setArticle: React.Dispatch<React.SetStateAction<BlogPost>>;
  onSave: (article: BlogPost) => void;
  mode?: 'full' | 'quick';
  editorType?: 'blog' | 'legal'; 
}

const CMSBlogEditor: React.FC<CMSBlogEditorProps> = ({ article, setArticle, onSave, mode = 'full', editorType = 'blog' }) => {
  const [isSEOFetching, setIsSEOFetching] = useState(false);
  const [saveToast, setSaveToast] = useState(false);
  const { reanalyzeUrl } = useSeoPipeline();
  
  // Image Editing States
  const [isEditingImage, setIsEditingImage] = useState(false);
  const [tempImageSrc, setTempImageSrc] = useState<string | null>(null);
  const [activeInlineImageId, setActiveInlineImageId] = useState<string | null>(null);
  const { blogs } = useData();


  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempImageSrc(reader.result as string);
        setActiveInlineImageId(null); 
        setIsEditingImage(true);
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    }
  };

  const handleInlineImageEdit = (src: string, id: string) => {
    setTempImageSrc(src);
    setActiveInlineImageId(id);
    setIsEditingImage(true);
  };

  const onImageEditConfirm = (croppedBase64: string) => {
    if (activeInlineImageId) {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = article.content;
      const img = tempDiv.querySelector(`#${activeInlineImageId}`) as HTMLImageElement;
      if (img) {
        img.src = croppedBase64;
        setArticle(prev => ({ ...prev, content: tempDiv.innerHTML }));
      }
    } else {
      setArticle(prev => ({ ...prev, featuredImage: croppedBase64 }));
    }
    setIsEditingImage(false);
    setTempImageSrc(null);
    setActiveInlineImageId(null);
  };

  const updateSEO = (updates: Partial<SeoMetadata>) => {
  setArticle(prev => ({
    ...prev,
    seo: {
      metaTitle: '',
      metaDescription: '',
      canonicalUrl: '',
      robots: '',
      focusKeywords: [],
      ogTitle: '',
      ogDescription: '',
      ogImage: '',
      twitterCard: '',
      twitterTitle: '',
      twitterDescription: '',
      twitterImage: '',
      structuredData: '',
      ...(prev.seo as Partial<SeoMetadata>),
      ...updates
    } as SeoMetadata
  }));
};

  const autoFetchSEO = async () => {
    if (!article.title || !article.content) {
      alert('Please provide a title and some content first.');
      return;
    }
    setIsSEOFetching(true);
    try {
      const generated = {
       metaTitle: article.title,
       metaDescription: article.content.replace(/<[^>]*>/g, "").slice(0, 160),
       keywords: article.title.toLowerCase().split(" ").slice(0, 6)
     };
      console.log("SEO GENERATED:", generated);
      updateSEO(generated);
    } catch (error) {
      console.error('SEO Fetch error:', error);
    } finally {
      setIsSEOFetching(false);
    }
  };

  const generateSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');

  const handleSave = () => {
  const isLegal = editorType === "legal" || !!article.pageType;

  const updated: BlogPost = isLegal
  ? {
      ...article,

      // ===== HARD IDENTITY =====
      id: article.id || `legal_${article.pageType ?? 'page'}_${Date.now()}`,
      slug: article.pageType ?? article.slug ?? 'legal-page',
      pageType: article.pageType,

      // ===== REQUIRED CORE =====
      title: article.title ?? "Legal Page",
      content: article.content ?? "",
      excerpt: article.excerpt ?? "",

      image: article.featuredImage ?? article.image ?? "",
      featuredImage: article.featuredImage ?? null,
      readTime: article.readTime ?? "1 min",

      author: article.author ?? "Admin",

      categories: [],
      tags: article.tags ?? [],

      visibility: {
        showOnBlogPage: false,
        showOnHome: false,
        featuredOnHome: false
      },

      status: PublishStatus.PUBLISHED,

      createdAt: article.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),

      seo: article.seo ?? {
        metaTitle: article.title ?? "",
        metaDescription: "",
        canonicalUrl: "",
        robots: "index,follow",
        focusKeywords: [],
        ogTitle: "",
        ogDescription: "",
        ogImage: "",
        twitterCard: "summary_large_image",
        twitterTitle: "",
        twitterDescription: "",
        twitterImage: "",
        structuredData: "",
      } as SeoMetadata
    }
  : {
        ...article,
        id: article.id || `blog_${Date.now()}`,
        slug: article.slug || generateSlug(article.title),

        categories: article.categories ?? [],

        visibility: article.visibility ?? {
          showOnBlogPage: true,
          showOnHome: false,
          featuredOnHome: false
        },

        status: article.status ?? PublishStatus.DRAFT,
        updatedAt: new Date().toISOString()
      };

  setArticle(updated);
  onSave(updated);
  /* ✅ pipeline reanalyze (critical) */
  reanalyzeUrl(`/blog/${updated.slug}`);
  triggerSitemap();

  setSaveToast(true);
  setTimeout(() => setSaveToast(false), 3000);
};

  return (
    <div className="min-h-screen bg-transparent pb-20 max-sm:overflow-x-hidden max-sm:pb-16">
      {isEditingImage && tempImageSrc && (
        <ImageEditorModal 
          imageSrc={tempImageSrc} 
          onConfirm={onImageEditConfirm} 
          onCancel={() => {
            setIsEditingImage(false);
            setTempImageSrc(null);
            setActiveInlineImageId(null);
          }} 
        />
      )}


      {/* Main Content Grid */}
      <main className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 px-4 max-sm:px-0 max-sm:gap-6">
        <div className="lg:col-span-8 space-y-8">
          <section className="bg-white rounded-2xl overflow-hidden group transition-all border border-slate-200">
            {article.featuredImage ? (
              <div className="relative aspect-[21/9] w-full bg-slate-100 group overflow-hidden">
                <img src={article.featuredImage} alt="Featured" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-[2px]">
                  <button 
                    onClick={() => { setTempImageSrc(article.featuredImage ?? null); setIsEditingImage(true); setActiveInlineImageId(null); }}
                    className="bg-white text-slate-900 px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-xl hover:bg-red-600 hover:text-white transition-all transform hover:-translate-y-1"
                  >
                    <span className="material-icons-outlined text-sm">edit</span>
                    Edit Header
                  </button>
                  <button 
                    onClick={() => setArticle(prev => ({ ...prev, featuredImage: null }))}
                    className="bg-white text-red-600 px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-xl hover:bg-red-600 hover:text-white transition-all transform hover:-translate-y-1"
                  >
                    <span className="material-icons-outlined text-sm">delete</span>
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <label className="flex flex-row items-center justify-center gap-6 h-32 cursor-pointer hover:bg-slate-50 transition-all border-2 border-dashed border-slate-100 m-2 rounded-xl max-sm:flex-col max-sm:gap-3 max-sm:h-auto max-sm:min-h-32 max-sm:p-4">
                <div className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center shadow-sm">
                  <span className="material-icons-outlined text-[24px]">add_photo_alternate</span>
                </div>
                <div className="text-left max-sm:text-center">
                  <span className="block text-base font-bold text-slate-700">Set Featured Image</span>
                  <span className="block text-xs text-slate-400 mt-0.5 font-medium">Recommended: 1200x630px</span>
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              </label>
            )}
          </section>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Article Title..."
              value={article.title}
              onChange={(e) => setArticle(prev => ({ ...prev, title: e.target.value }))}
              className="w-full text-4xl font-extrabold text-slate-900 placeholder:text-slate-200 focus:outline-none bg-transparent max-sm:text-2xl"
            />
           <div className="h-1 w-20 bg-red-600 rounded-full"></div>
          </div>

          <section className="space-y-4">
            {editorType === 'legal'
              ? (
                  <LegalPageEditor
                    content={article.content}
                    onChange={(content)=>setArticle(prev=>({...prev, content}))}
                    onInlineImageEdit={handleInlineImageEdit}
                  />
                )
              : (
                  <PremiumEditor
                    content={article.content}
                    onChange={(content)=>setArticle(prev=>({...prev, content}))}
                    onInlineImageEdit={handleInlineImageEdit}
                  />
                )
              }
          </section>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="sticky top-28 space-y-6 max-sm:static">
            <PublishingPanel 
              status={article.status}
              publishDate={article.publishDate}
              categories={article.categories}
              visibility={article.visibility}
              editorType={editorType}
              pageType={article.pageType}
              onUpdate={(updates) =>
               setArticle(prev => ({
                  ...prev,
                  ...updates
                }))
              }
              onSave={handleSave}
            />

            <SEOSection 
              seo={(article.seo ?? {}) as SeoMetadata}
              onUpdate={updateSEO}
              onAutoFetch={autoFetchSEO}
              isFetching={isSEOFetching}
            />

            <div className="bg-red-900 p-6 rounded-2xl text-white shadow-xl shadow-red-900/20 relative overflow-hidden group">
               <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-700"></div>
               <h4 className="font-bold flex items-center gap-2 mb-3 text-sm relative z-10">
                 <span className="material-icons-outlined text-red-400">auto_fix_high</span>
                 SEO Tip
               </h4>
               <p className="text-[11px] text-red-200/80 leading-relaxed relative z-10">
                 Writing more than 300 words and using headings improves your chances of ranking on Google. Use the <strong>Auto-Fetch</strong> tool to generate tags.
               </p>
            </div>
          </div>
        </div>
      </main>

      {saveToast && (
        <div className="fixed bottom-10 right-10 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500 z-[8000] max-sm:bottom-4 max-sm:left-4 max-sm:right-4">
          <div className="w-8 h-8 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center">
            <span className="material-icons-outlined text-sm">check</span>
          </div>
          <div>
            <span className="font-bold text-sm block">Content Synced</span>
            <span className="text-[10px] text-slate-400">Database updated successfully</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CMSBlogEditor;
