
import { Facebook, Twitter, Linkedin, Link2 } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { BlogPost, PublishStatus } from '../types';
import { useData } from '../contexts/DataContext';
import PropertyCard from "../components/PropertyCard";
import { extractFAQ } from "../utils/faqExtractor";
import { buildFAQSchema } from "../utils/faqSchema";
import { useParams, useNavigate } from 'react-router-dom';
import SEO from "./SEO";
import { generateBlogMetadata } from "../utils/metadataGenerator";

const normalizeSlug = (post: BlogPost) => {
  const base = post.slug || post.title;

  return base
    ?.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
};

export const BlogDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { blogs, properties } = useData();

const visibleBlogs = useMemo(() => {
  return blogs.filter(b =>
    !b.pageType &&
    !b.trashedAt &&
    !b.deleted &&
    b.status === PublishStatus.PUBLISHED &&
    b.visibility?.showOnBlogPage !== false
  );
}, [blogs]);

  const post = visibleBlogs.find(
    p => normalizeSlug(p) === slug?.toLowerCase()
  );

  if (!post) {
    return <div className="p-20 text-center">Post not found</div>;
  }

  const blogSlug = post.slug || normalizeSlug(post);
  const blogSeo = generateBlogMetadata(
    post.title,
    blogSlug,
    post.excerpt || "",
    post.seo
  );

  const safeContent = post.content ?? "";

const extractQuoteFromHTML = (html: string) => {
  if (!html) return "";

  const temp = document.createElement("div");
  temp.innerHTML = html;

  // 1️⃣ blockquote
  const blockquote = temp.querySelector("blockquote");
  if (blockquote?.textContent) {
    return blockquote.textContent.trim();
  }

  // 2️⃣ strong text
  const strong = temp.querySelector("strong");
  if (strong?.textContent && strong.textContent.length > 40) {
    return strong.textContent.trim();
  }

  // 3️⃣ first paragraph sentence
  const p = temp.querySelector("p");
  if (p?.textContent) {
    const firstSentence = p.textContent.split(".")[0];
    if (firstSentence.length > 40) return firstSentence.trim() + ".";
  }

  return "";
};

const autoQuote = useMemo(() => {
  return extractQuoteFromHTML(post.content) || post.quote || "";
}, [post]);

const processContentWithAnchors = (html: string) => {
  if (!html) return { html: "", toc: [] as { id: string; text: string }[] };

  const temp = document.createElement("div");
  temp.innerHTML = html;

  const toc: { id: string; text: string }[] = [];

  const headings = temp.querySelectorAll("h2, h3");

  headings.forEach((el, i) => {
    const text = el.textContent?.trim() || "";

    const id =
      text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") + "-" + i;

    el.id = id;

    toc.push({ id, text });
  });

  return {
    html: temp.innerHTML,
    toc
  };
};

const processed = useMemo(() => {
  return processContentWithAnchors(post.content);
}, [post.content]);

const autoTOC = processed.toc;

const autoFAQ = useMemo(() => {
  return extractFAQ(processed.html);
}, [processed.html]);

const faqSchema = useMemo(() => {
  return buildFAQSchema(autoFAQ);
}, [autoFAQ]);



const LoginModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onLogin: (name: string) => void;
}> = ({ isOpen, onClose, onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState<string | null>(null);

  if (!isOpen) return null;

  const loginEmail = () => {
    if (!email) return;
    setLoading("email");
    setTimeout(() => {
      onLogin(email.split("@")[0]);
      setLoading(null);
    }, 900);
  };

  return (
  <div className="fixed inset-0 z-[200]">

    {/* backdrop */}
    <div
      className="absolute inset-0 bg-[#0B162C]/60 backdrop-blur-sm"
      onClick={onClose}
    />

    {/* center wrapper */}
    <div className="relative min-h-full flex items-center justify-center p-6">

      {/* card */}
<div className="relative w-full max-w-md bg-white rounded-[28px] shadow-xl border border-gray-100 p-7 my-auto translate-y-10 md:translate-y-12">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 text-gray-400 hover:text-red-600 text-lg"
        >
          ×
        </button>

        {/* Header */}
        <div className="mb-">
          <h3 className="text-2xl font-black text-[#0B162C] mb-1">
            Join discussion
          </h3>
          <p className="text-gray-500 text-xs">
            Log in to comment and interact.
          </p>
        </div>

        {/* Social */}
        <div className="space-y-2 mb-4">

          <button
            onClick={() => {
               window.location.assign(`${import.meta.env.VITE_API_URL}/auth/google`);
             }}
            className="w-full flex items-center justify-center gap-3 h-11 rounded-xl border border-gray-200 font-bold text-sm hover:bg-gray-50"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-4 h-4" />
            Continue with Google
          </button>

          <button
            onClick={() => {
               window.location.assign(`${import.meta.env.VITE_API_URL}/auth/facebook`);
             }}
            className="w-full flex items-center justify-center gap-3 h-11 rounded-xl bg-[#1877F2] text-white font-bold text-sm hover:opacity-90"
          >
            Continue with Facebook
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
            Email
          </span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <input
            type="email"
            placeholder="Email"
            className="w-full h-11 px-3 rounded-xl bg-gray-50 border border-gray-200 text-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full h-11 px-3 rounded-xl bg-gray-50 border border-gray-200 text-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={loginEmail}
            className="w-full h-11 rounded-xl bg-[#0B162C] text-white font-black text-sm hover:bg-black"
          >
            {loading === "email" ? "Logging in..." : "Log in"}
          </button>
        </div>

        {/* Guest */}
        <button
          onClick={onClose}
          className="w-full mt-5 text-[11px] font-black text-red-600 uppercase tracking-widest"
        >
          Continue as guest
        </button>

      </div>
    </div>
  </div>
);
};


  const [commentText, setCommentText] = useState('');
  const [userName, setUserName] = useState('Guest User');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [comments, setComments] = useState([
    { id: 1, user: 'Rahul Sharma', text: 'Very insightful article! I was specifically looking for information on the NMRDA layouts in Dabha. This cleared a lot of doubts.', date: '2 days ago' },
    { id: 2, user: 'Sneha Patil', text: 'Does Ashray Group have any upcoming projects in the Besa-Beltarodi belt mentioned here?', date: '1 day ago' }
  ]);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterDone, setNewsletterDone] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.pageYOffset / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const shareButtons = [
  { name: 'Facebook', color: 'bg-[#1877F2]', Icon: Facebook },
  { name: 'Twitter', color: 'bg-[#1DA1F2]', Icon: Twitter },
  { name: 'LinkedIn', color: 'bg-[#0A66C2]', Icon: Linkedin },
  { name: 'WhatsApp', color: 'bg-[#25D366]', Icon: WhatsAppIcon },
  { name: 'Link', color: 'bg-gray-500', Icon: Link2 },
];

  const relatedPosts = useMemo(() => {
  if (!post) return [];

  const others = visibleBlogs.filter(
    p => p.id !== post.id && !p.pageType
  );

  const sameCategory = others.filter(
    p => p.categories?.some(c => post.categories?.includes(c))
  );

  const fallback = others.filter(
    p => !sameCategory.includes(p)
  );

  return [...sameCategory, ...fallback].slice(0, 3);
}, [visibleBlogs, post]);

  const handlePostComment = () => {
    if (userName === "Guest User") {
  setIsLoginModalOpen(true);
  return;
}
    const newComment = { id: Date.now(), user: userName, text: commentText, date: 'Just now' };
    setComments([newComment, ...comments]);
    setCommentText('');
  };

  const handlePrint = () => window.print();

  const toggleTTS = () => {
    setIsPlayingAudio(!isPlayingAudio);
    if (!isPlayingAudio) {
      // Simulate speech start
      setTimeout(() => {
         if (isPlayingAudio) setIsPlayingAudio(false);
      }, 5000);
    }
  };

  const submitNewsletter = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!newsletterEmail) return;

  try {
    setNewsletterLoading(true);

    await fetch(`${import.meta.env.VITE_API_URL}/newsletter/subscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: newsletterEmail,
        source: "blog"
      })
    });

    setNewsletterDone(true);
    setNewsletterEmail("");
  } catch (e) {
    console.error("Newsletter error", e);
  } finally {
    setNewsletterLoading(false);
  }
};

  const getCategoryName = (p: BlogPost) => {
  return p.categories?.[0] || 'Uncategorized';
};

  const categoryName = getCategoryName(post);

  return (
    <>
      <SEO metadata={blogSeo} type="article" />
      <div className="bg-white min-h-screen relative font-['Plus_Jakarta_Sans']">
      {faqSchema && (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema)
    }}
  />
)}
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1.5 bg-red-600 z-[110] transition-all duration-100 ease-out" 
        style={{ width: `${scrollProgress}%` }}
      ></div>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLogin={(name) => { setUserName(name); setIsLoginModalOpen(false); }} 
      />

      {/* Hero Section */}
      <div className="relative h-[65vh] min-h-[500px] w-full group">
        <img 
          src={post.featuredImage ?? undefined}
          alt={post.title} 
          className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-[5s]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B162C] via-[#0B162C]/40 to-transparent"></div>
        
        <div className="absolute top-8 left-8 z-20">
           <button 
              onClick={() => navigate('/blog')}
              className="bg-white/10 backdrop-blur-xl text-white px-6 py-2.5 rounded-2xl font-bold text-sm hover:bg-white/20 transition-all flex items-center gap-2 border border-white/20"
            >
              ← Back to Insights
            </button>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 lg:p-24 z-10">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-red-600 text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-xl shadow-xl shadow-red-900/20">
                  {categoryName}
              </span>
              <span className="text-white/80 text-sm font-bold flex items-center gap-2">
                <span className="text-xl">⏱️</span> {Math.max(3, Math.ceil(post.content.split(' ').length / 200))} min read
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-8 tracking-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-6">
               <div className="flex items-center gap-3">
                  <img src={post.authorImage || 'https://i.pravatar.cc/100'} className="w-12 h-12 rounded-2xl border-2 border-white/20" alt={post.author} />
                  <div>
                    <p className="text-white font-black text-sm">{post.author}</p>
                    <p className="text-white/60 text-xs font-bold">{new Date(post.createdAt).toLocaleDateString()}</p>
                  </div>
               </div>
               <div className="h-10 w-[1px] bg-white/20"></div>
               <button 
                onClick={toggleTTS}
                className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold text-sm transition-all ${isPlayingAudio ? 'bg-red-600 text-white animate-pulse' : 'bg-white text-[#0B162C] hover:bg-gray-100'}`}
               >
                 {isPlayingAudio ? '🛑 Stop Audio' : '🔊 Listen to Article'}
               </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-12">
          <a href="#/" className="hover:text-red-600">Home</a>
          <span>/</span>
          <a href="#/blog" className="hover:text-red-600">Insights</a>
          <span>/</span>
          <span className="text-[#0B162C] truncate max-w-[200px]">{post.title}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Sidebar: TOC & Tools */}
          <aside className="lg:w-1/4 hidden lg:block">
            <div className="sticky top-24 space-y-12">        

              <div className="p-8 bg-gray-50 rounded-[32px] border border-gray-100">
                <h4 className="font-black text-[#0B162C] mb-4">Article Tools</h4>
                <div className="space-y-3">
                  <button onClick={handlePrint} className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl text-sm font-bold text-gray-600 hover:text-red-600 hover:shadow-md transition-all">
                    ⎙ Save as PDF / Print
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl text-sm font-bold text-gray-600 hover:text-red-600 hover:shadow-md transition-all">
                    🔖 Bookmark Post
                  </button>
                </div>
              </div>

             {/* Auto TOC under tools */}
{autoTOC.length > 0 && (
  <div className="p-6 bg-white rounded-[28px] border border-gray-100 shadow-sm">
    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
      Table Of Content
    </h4>

    <ul className="space-y-3">
      {autoTOC.map((sh) => (
        <li key={sh.id}>
          <button
            onClick={() => {
             const el = document.getElementById(sh.id);
    if (!el) return;

    const y = el.getBoundingClientRect().top + window.scrollY - 110; // offset for navbar
    window.scrollTo({ top: y, behavior: "smooth" });
  }}
  className="text-sm font-bold text-gray-500 hover:text-red-600 transition-colors flex items-center gap-2 text-left w-full"
>

            <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
            {sh.text}
             </button>
        </li>
      ))}
    </ul>
  </div>
)}

              
            </div>
          </aside>

          {/* CENTER: ARTICLE */}
<div className="lg:w-2/4">

  <div className="blog-content" dangerouslySetInnerHTML={{ __html: processed.html }} />

</div>


{/* RIGHT: QUOTE + PROPERTIES */}
<div className="lg:w-1/4 space-y-8">

  {/* Quote */}
  <div className="relative px-6 py-6 bg-red-50 rounded-[28px] border border-red-100">
   <span className="absolute -top-4 -left-1 text-7xl text-red-100 font-serif leading-none select-none">“</span>
   <span className="absolute right-5 bottom-5 translate-y-1/2 text-7xl text-red-100 font-serif leading-none select-none pointer-events-none">”</span>


    <p className="text-xl font-black text-[#0B162C] italic leading-snug">
        {autoQuote}
    </p>

    <div className="flex items-center gap-3 mt-4">
      <div className="w-9 h-9 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
        A
      </div>
      <span className="text-xs font-bold text-gray-500">
        Ashray Insights Editorial
      </span>
    </div>
  </div>

  {/* Properties */}
  <div>
    <h3 className="text-lg font-black text-[#0B162C] mb-4">
      Featured Properties
    </h3>

    <div className="flex flex-col gap-6">
      {properties.slice(0,3).map(p => (
        <PropertyCard key={p.id} property={p} />
      ))}
    </div>
  </div>

</div>

            </div>



            {/* Author Bio Section */}
            <div className="mt-24 p-10 bg-gray-50 rounded-[40px] border border-gray-100 flex flex-col md:flex-row gap-8 items-center md:items-start relative overflow-hidden">
               <div className="absolute right-0 bottom-0 text-[100px] font-black text-white/40 leading-none select-none -mb-8 mr-4 italic">BIO</div>
               <img 
                 src={post.authorImage || 'https://i.pravatar.cc/150'} 
                 alt={post.author} 
                 className="w-32 h-32 rounded-[32px] object-cover border-4 border-white shadow-xl flex-shrink-0 relative z-10"
               />
               <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-3">
                   <h4 className="text-2xl font-black text-[#0B162C]">{post.author}</h4>
                   <span className="bg-[#0B162C] text-white text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded">PRO AUTHOR</span>
                 </div>
                 <p className="text-gray-500 text-sm leading-relaxed mb-6">
                   {post.authorBio || 'Senior analyst and real estate consultant at Ashray Group, passionate about sustainable urban development and helping families find their perfect plots in Nagpur.'}
                 </p>
                 <div className="flex gap-4">
                   <button className="text-[10px] font-black uppercase tracking-widest text-red-600 hover:underline">View All Posts</button>
                   <button className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline">Follow on LinkedIn</button>
                 </div>
               </div>
            </div>

            {/* Center Share */}
<div className="mt-16 flex flex-col items-center">
  <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.25em] mb-6">
    Share Article
  </h4>

  <div className="flex items-center gap-4">
    {shareButtons.map(btn => {
  const Icon = btn.Icon;
  return (
    <button
      key={btn.name}
        className={`${btn.color} w-14 h-14 rounded-2xl text-white flex items-center justify-center hover:scale-110 hover:shadow-xl shadow-md shadow-black/5 transition-all`}
    >
      <Icon size={26} strokeWidth={2.2} />
    </button>
  );
})}
  </div>
</div>

            {/* Comment Section (Enhanced) */}
            <section className="mt-24 pt-16 border-t border-gray-100">
              <div className="flex items-center gap-4 mb-10">
                <h3 className="text-2xl font-black text-[#0B162C]">Reader Discussions</h3>
                <span className="bg-gray-100 text-[#0B162C] text-xs font-bold px-3 py-1 rounded-full">{comments.length} Comments</span>
              </div>

              <div className="mb-16 bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm group">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-xl font-bold flex-shrink-0 group-hover:scale-110 transition-transform">
                    {userName === 'Guest User' ? '👤' : userName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-grow">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-400">
                        Posting as <span className="text-[#0B162C]">{userName}</span>
                      </span>
                      <button onClick={() => setIsLoginModalOpen(true)} className="text-[10px] font-black uppercase tracking-widest text-red-600 hover:underline">
                        {userName === 'Guest User' ? 'Login for Name' : 'Switch User'}
                      </button>
                    </div>
                    <textarea 
                      placeholder="Ask a question or share your thoughts..."
                      className="w-full bg-gray-50 border-0 rounded-2xl p-5 text-sm focus:ring-2 focus:ring-red-100 transition-all min-h-[140px] resize-none"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                    ></textarea>
                    <div className="mt-6 flex justify-end">
                      <button 
                        className="bg-red-600 text-white px-10 py-3.5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-700 transition-all disabled:opacity-50 shadow-xl shadow-red-100 active:scale-95" 
                        disabled={!commentText.trim()}
                        onClick={handlePostComment}
                      >
                        Add a Comment
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-10">
                {comments.map(c => (
                  <div key={c.id} className="flex gap-6 group animate-in slide-in-from-top-4 duration-500">
                    <div className="w-14 h-14 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center font-bold text-xl flex-shrink-0 group-hover:bg-red-50 group-hover:text-red-600 transition-colors">
                      {c.user === 'Guest User' ? 'G' : c.user.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-bold text-[#0B162C] text-lg">{c.user}</h5>
                        <span className="text-xs font-bold text-gray-300">{c.date}</span>
                      </div>
                      <p className="text-gray-500 text-base leading-relaxed">
                        {c.text}
                      </p>
                      <div className="mt-6 flex items-center gap-8">
                        <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-red-600 flex items-center gap-2">
                          Reply <span className="text-lg">↩</span>
                        </button>
                        <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-blue-600 flex items-center gap-2">
                          Support <span className="text-lg">👍</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            {/* AUTO FAQ */}
{autoFAQ.length > 0 && (
  <section className="mt-24 pt-16 border-t border-gray-100">
    <div className="max-w-4xl">

      <h3 className="text-2xl font-black text-[#0B162C] mb-10">
        Frequently Asked Questions
      </h3>

      <div className="space-y-6">
        {autoFAQ.map((f, i) => (
          <div
            key={i}
            className="p-6 rounded-[24px] border border-gray-100 bg-white shadow-sm"
          >
            <h4 className="font-black text-[#0B162C] mb-3">
              {f.question}
            </h4>

            <p className="text-gray-500 leading-relaxed">
              {f.answer}
            </p>
          </div>
        ))}
      </div>

    </div>
  </section>
)}

          </div>

          {/* RELATED POSTS — FULL WIDTH */}
<section className="mt-24">

  <div className="max-w-7xl mx-auto px-6 lg:px-12">

    <div className="flex items-center justify-between mb-8">
      <h3 className="text-2xl font-black text-[#0B162C]">
        Related Insights
      </h3>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

      {relatedPosts.map(rp => (
        <div
          key={rp.id}
          onClick={() => navigate(`/blog/${normalizeSlug(rp)}`)}
          className="group cursor-pointer"
        >
         <div className="bg-white rounded-[26px] border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">

            {/* image */}
            <div className="aspect-[16/10] overflow-hidden relative">
              <img
                src={rp.featuredImage ?? undefined}
                alt={rp.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute top-3 left-3">
                <span className="bg-[#0B162C]/80 backdrop-blur-md text-[9px] font-black text-white px-3 py-1 rounded-lg uppercase tracking-widest">
                  {getCategoryName(rp)}
                </span>
              </div>
            </div>

            {/* content */}
            <div className="p-5 flex flex-col flex-1">
             <h4 className="font-black text-[#0B162C] leading-snug mb-3 line-clamp-2 min-h-[3.2rem] group-hover:text-red-600 transition-colors">
                {rp.title}
              </h4>

              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-auto">
                {Math.max(3, Math.ceil(rp.content.split(' ').length / 200))} min read
              </p>
            </div>

          </div>
        </div>
      ))}

    </div>

  </div>

</section>


               {/* Newsletter Subscription Full */}
               <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen px-6 lg:px-12 mt-24 mb-24">
               <div className="py-10 px-8 md:px-10 bg-red-600 rounded-[40px] shadow-2xl shadow-red-200 text-center relative overflow-hidden group z-10">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
               <h3 className="text-3xl md:text-4xl font-black text-white mb-4 relative z-10">Never miss an insight.</h3>
               <p className="text-white/80 font-medium mb-10 relative z-10">Subscribe to our newsletter and join 12,000+ Nagpur investors.</p>
               <form
                 onSubmit={submitNewsletter}
                 className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 relative z-10"
               >
                 <input
                   type="email"
                   value={newsletterEmail}
                   onChange={(e) => setNewsletterEmail(e.target.value)}
                   placeholder="Your Email Address"
                  className="flex-grow bg-white rounded-2xl px-6 py-4 outline-none text-[#0B162C] font-bold focus:ring-4 focus:ring-white/20 transition-all shadow-xl"
                 />
                 <button
                   disabled={newsletterLoading || newsletterDone}
                   className="bg-[#0B162C] text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-black transition-all shadow-xl hover:-translate-y-1 disabled:opacity-60"
                 >
                   {newsletterDone ? "Subscribed ✓" : newsletterLoading ? "Submitting..." : "Subscribe"}
                 </button>
               </form>
            </div>
         </div>
     </div>
    </>
  );
};

export default BlogDetail