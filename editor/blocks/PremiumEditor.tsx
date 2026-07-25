import React, { useRef, useEffect, useState } from 'react';

interface PremiumEditorProps {
  content: string;
  onChange: (content: string) => void;
  onInlineImageEdit?: (src: string, id: string) => void;
}

const PremiumEditor: React.FC<PremiumEditorProps> = ({ content, onChange, onInlineImageEdit }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastSelection = useRef<Range | null>(null);
  const fontSizeRef = useRef<HTMLDivElement>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [videoUrlInput, setVideoUrlInput] = useState('');

  const [tableUI, setTableUI] = useState<{
  visible: boolean;
  x: number;
  y: number;
} | null>(null);

  
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [stats, setStats] = useState({ words: 0, characters: 0 });
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  
  const [toolbarPinned, setToolbarPinned] = useState(true);
  const [currentHeading, setCurrentHeading] = useState('Body');
  const [currentFont, setCurrentFont] = useState('Inter');
  const [currentFontSize, setCurrentFontSize] = useState('16px');

  // Selection Management
  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      if (editorRef.current?.contains(range.commonAncestorContainer)) {
        lastSelection.current = range.cloneRange();
      }
    }
  };

  const restoreSelection = () => {
    const editor = editorRef.current;
    const sel = window.getSelection();
    if (!editor || !sel) return;

    editor.focus();
    try {
      if (lastSelection.current && editor.contains(lastSelection.current.commonAncestorContainer)) {
        sel.removeAllRanges();
        sel.addRange(lastSelection.current);
        return;
      }
    } catch {
      // A content update can invalidate the saved range; place the caret safely at the end instead.
    }

    const range = document.createRange();
    range.selectNodeContents(editor);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
    lastSelection.current = range.cloneRange();
  };

  const getSelectedCell = (): HTMLTableCellElement | null => {
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return null;

  let node: HTMLElement | null =
    sel.anchorNode?.nodeType === 3
      ? sel.anchorNode.parentElement
      : (sel.anchorNode as HTMLElement | null);

  while (node && node !== editorRef.current) {
    if (node.tagName === 'TD' || node.tagName === 'TH') {
      return node as HTMLTableCellElement;
    }
    node = node.parentElement;
  }

  return null;
};

const deleteRow = () => {
  const cell = getSelectedCell();
  if (!cell) return;

  const row = cell.parentElement;
  const table = cell.closest('table');
  if (!row || !table) return;

  if (table.rows.length === 1) {
    table.remove();
  } else {
    row.remove();
  }

  handleUpdate();
};

const deleteColumn = () => {
  const cell = getSelectedCell();
  if (!cell) return;

  const table = cell.closest('table');
  if (!table) return;

  const index = Array.from(cell.parentElement!.children).indexOf(cell);

  if (cell.parentElement!.children.length === 1) {
    table.remove();
    handleUpdate();
    return;
  }

  table.querySelectorAll('tr').forEach(row => {
    row.children[index]?.remove();
  });

  handleUpdate();
};

const addRow = () => {
  const cell = getSelectedCell();
  if (!cell) return;

  const row = cell.parentElement;
  if (!row) return;

  const newRow = row.cloneNode(true) as HTMLTableRowElement;

  newRow.querySelectorAll('td, th').forEach(c => {
    c.innerHTML = '&nbsp;';
  });

  row.after(newRow);
  handleUpdate();
};

const addColumn = () => {
  const cell = getSelectedCell();
  if (!cell) return;

  const table = cell.closest('table');
  if (!table) return;

  const index = Array.from(cell.parentElement!.children).indexOf(cell);

  table.querySelectorAll('tr').forEach(row => {
    const cells = row.children;
    const newCell = document.createElement(
      row.parentElement?.tagName === 'THEAD' ? 'th' : 'td'
    );

    newCell.style.border = '1px solid #e5e7eb';
    newCell.style.padding = '8px';
    newCell.innerHTML = '&nbsp;';

    if (index >= cells.length - 1) {
      row.appendChild(newCell);
    } else {
      cells[index].after(newCell);
    }
  });

  handleUpdate();
};

  const execCommand = (command: string, value: string = '') => {
    restoreSelection();
    document.execCommand('styleWithCSS', false, 'true');
    const finalValue = command === 'formatBlock' ? `<${value.toLowerCase().replace(/[<>]/g, '')}>` : value;
    document.execCommand(command, false, finalValue);
    saveSelection();
    handleUpdate();
  };

  const applyBlockStyle = (property: 'lineHeight' | 'backgroundColor', value: string) => {
    restoreSelection();
    const selection = window.getSelection();
    const node = selection?.anchorNode;
    const element = node instanceof HTMLElement ? node : node?.parentElement;
    const block = element?.closest('p, h1, h2, h3, h4, h5, h6, li, blockquote, div') as HTMLElement | null;
    if (block && editorRef.current?.contains(block)) {
      block.style[property] = value;
      saveSelection();
      handleUpdate();
    }
  };

  const toggleMenu = (menuName: string) => {
    setActiveMenu(prev => (prev === menuName ? null : menuName));
    if (activeMenu !== menuName) saveSelection();
  };

  const handleUpdate = () => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML;
      const text = editorRef.current.innerText || '';
      onChange(html);
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      setStats({ words, characters: text.length });
    }
  };

  useEffect(() => {
  if (!editorRef.current) return;

  if (editorRef.current.innerHTML !== content) {
    editorRef.current.innerHTML = content || '';

    const text = editorRef.current.innerText || '';
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;

    setStats({
      words,
      characters: text.length
    });
  }
}, [content]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!(e.target as Element).closest('.toolbar-menu')) {
        setActiveMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLink = () => {
    restoreSelection();
    const sel = window.getSelection();
    const selectedText = sel?.toString() || "";
    const rawUrl = prompt('Enter link URL (e.g., https://google.com):', 'https://')?.trim();

    if (rawUrl && rawUrl !== 'https://' && !/^javascript:/i.test(rawUrl)) {
      const url = /^(https?:|mailto:|tel:|#|\/)/i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
      restoreSelection();
      if (selectedText.length > 0) {
        document.execCommand('createLink', false, url);
        // Style the resulting link
        const link = window.getSelection()?.anchorNode?.parentElement;
        if (link && link.tagName === 'A') {
          (link as HTMLElement).style.color = '#4f46e5';
          (link as HTMLElement).style.textDecoration = 'underline';
          link.setAttribute('target', '_blank');
          link.setAttribute('rel', 'noopener noreferrer');
        }
      } else {
        const text = prompt('Enter Link Label:', 'Click here');
        if (text) {
          const link = document.createElement('a');
          link.href = url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = text;
          link.style.color = '#4f46e5';
          link.style.textDecoration = 'underline';
          document.execCommand('insertHTML', false, link.outerHTML);
        }
      }
      handleUpdate();
    }
    setActiveMenu(null);
  };

  const handleInsertVideoFromUrl = (url: string) => {
    if (url) {
      let html = '';
      
      // YouTube Regex
      const ytRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
      const ytMatch = url.match(ytRegex);
      
      // Vimeo Regex
      const vimeoRegex = /(?:vimeo\.com\/|player\.vimeo\.com\/video\/)([0-9]+)/i;
      const vimeoMatch = url.match(vimeoRegex);

      // Instagram Regex
      const igRegex = /(?:instagram\.com\/(?:p|reel|tv)\/)([^/?#&]+)/i;
      const igMatch = url.match(igRegex);

      // Facebook Regex
      const fbRegex = /(?:facebook\.com\/)(?:.*\/videos\/|video\.php\?v=)([^/?#&]+)/i;
      const fbMatch = url.match(fbRegex) || url.includes('facebook.com');

      // X (Twitter) Regex
      const xRegex = /(?:twitter\.com|x\.com)\/.*\/status\/([0-9]+)/i;
      const xMatch = url.match(xRegex);

      if (ytMatch) {
        const id = ytMatch[1];
        const embedUrl = `https://www.youtube.com/embed/${id}`;
        html = `<iframe src="${embedUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe><p><br></p>`;
      } else if (vimeoMatch) {
        const id = vimeoMatch[1];
        const embedUrl = `https://player.vimeo.com/video/${id}`;
        html = `<iframe src="${embedUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe><p><br></p>`;
      } else if (igMatch) {
        const id = igMatch[1];
        const embedUrl = `https://www.instagram.com/reel/${id}/embed`;
        html = `<iframe src="${embedUrl}" frameborder="0" scrolling="no" allowtransparency="true" allowfullscreen></iframe><p><br></p>`;
      } else if (fbMatch) {
        const embedUrl = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=0`;
        html = `<iframe src="${embedUrl}" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe><p><br></p>`;
      } else if (xMatch) {
        // X doesn't have a simple iframe embed without JS, so we use a styled placeholder/link
        html = `<div style="border: 1px solid #e1e8ed; border-radius: 12px; padding: 20px; background: #f5f8fa; text-align: center; margin: 20px 0;">
                  <img src="https://abs.twimg.com/favicons/twitter-pip.2.ico" style="width: 24px; margin-bottom: 10px;" />
                  <p style="font-size: 14px; color: #14171a; font-weight: bold; margin-bottom: 5px;">View Video on X (Twitter)</p>
                  <a href="${url}" target="_blank" style="color: #1da1f2; font-size: 12px; text-decoration: none;">${url}</a>
                </div><p><br></p>`;
      } else {
        // Assume direct video link or generic URL
        html = `<video controls><source src="${url}" type="video/mp4">Your browser does not support the video tag.</video><p><br></p>`;
      }
      restoreSelection();
      execCommand('insertHTML', html);
    }
    setIsVideoModalOpen(false);
    setVideoUrlInput('');
    setActiveMenu(null);
  };

  const handleLocalVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const html = `<video controls><source src="${reader.result}" type="${file.type}">Your browser does not support the video tag.</video><p><br></p>`;
        execCommand('insertHTML', html);
      };
      reader.readAsDataURL(file);
    }
    setActiveMenu(null);
  };
 
    useEffect(() => {
  const el = editorRef.current;
  if (!el) return;

  const handler = (e: KeyboardEvent) => {
    if (e.key !== 'Backspace') return;

    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;

    const range = sel.getRangeAt(0);
    const node =
      range.startContainer instanceof HTMLElement
        ? range.startContainer
        : range.startContainer.parentElement;

    if (!node) return;

    const pre = node.closest('pre');
    if (!pre) return;

    // If caret at start of pre → unwrap
    if (range.startOffset === 0) {
      e.preventDefault();

      const p = document.createElement('p');
      p.innerHTML = '<br>';

      pre.replaceWith(p);

      const newRange = document.createRange();
      newRange.setStart(p, 0);
      newRange.collapse(true);

      sel.removeAllRanges();
      sel.addRange(newRange);

      handleUpdate();
    }
  };

  el.addEventListener('keydown', handler);
  return () => el.removeEventListener('keydown', handler);
}, []);


  const applyHeading = (tag: string, label: string) => {
    execCommand('formatBlock', tag);
    setCurrentHeading(label);
  };

  const applyFont = (font: string) => {
    execCommand('fontName', font);
    setCurrentFont(font);
  };

  const applyFontSize = (size: string) => {
    restoreSelection();

    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;

    const range = sel.getRangeAt(0);

    const findFontSpan = (node: Node | null): HTMLElement | null => {
      let el = node instanceof HTMLElement ? node : node?.parentElement;
      while (el && el !== editorRef.current) {
        if (el.tagName === 'SPAN' && el.style.fontSize) return el;
        el = el.parentElement;
      }
      return null;
    };

    const existingSpan = findFontSpan(sel.anchorNode);

    if (existingSpan) {
      existingSpan.style.fontSize = size;

      const newRange = document.createRange();
      newRange.selectNodeContents(existingSpan);
      sel.removeAllRanges();
      sel.addRange(newRange);
    } else if (!range.collapsed) {
      const span = document.createElement('span');
      span.style.fontSize = size;
      span.appendChild(range.extractContents());
      range.insertNode(span);

      const newRange = document.createRange();
      newRange.selectNodeContents(span);
      sel.removeAllRanges();
      sel.addRange(newRange);
    } else {
      const span = document.createElement('span');
      span.style.fontSize = size;
      span.innerHTML = '&#8203;'; // zero-width space
      range.insertNode(span);

      const newRange = document.createRange();
      newRange.setStart(span.firstChild as Node, 1);
      newRange.collapse(true);
      sel.removeAllRanges();
      sel.addRange(newRange);
    }

    setCurrentFontSize(size);
    saveSelection();
    handleUpdate();
  };

  const ToolbarButton = ({ icon, onClick, label }: { icon: string, onClick: () => void, label: string }) => (
    <button
      type="button"
      onMouseDown={(e) => { e.preventDefault(); onClick(); }}
      className="p-1.5 rounded-lg transition-all flex items-center justify-center hover:bg-slate-200 text-slate-700 hover:text-red-600"
      title={label}
    >
      <span className="material-icons-outlined text-[18px] font-bold">{icon}</span>
    </button>
  );

  return (
     <div className="flex flex-col gap-4">
      {/* Video URL Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
                  <span className="material-icons-outlined">link</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Embed Video</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">YouTube, Vimeo, FB, IG, X, or MP4</p>
                </div>
              </div>
              <button onClick={() => setIsVideoModalOpen(false)} className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors">
                <span className="material-icons-outlined text-sm">close</span>
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Video URL</label>
                <input 
                  autoFocus
                  type="text" 
                  placeholder="https://youtube.com/watch?v=..." 
                  value={videoUrlInput}
                  onChange={(e) => setVideoUrlInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleInsertVideoFromUrl(videoUrlInput)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <button 
                  onClick={() => setVideoUrlInput('https://www.youtube.com/watch?v=')}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-indigo-50 hover:border-indigo-200 transition-all group"
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/e/ef/Youtube_logo.png" className="h-4 object-contain group-hover:scale-110 transition-transform" alt="YouTube" />
                  <span className="text-[9px] font-bold text-slate-500 uppercase">YouTube</span>
                </button>
                <button 
                  onClick={() => setVideoUrlInput('https://vimeo.com/')}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-indigo-50 hover:border-indigo-200 transition-all group"
                >
                  <img src="https://cdn.worldvectorlogo.com/logos/vimeo-icon.svg" className="h-4 object-contain group-hover:scale-110 transition-transform" alt="Vimeo" />
                  <span className="text-[9px] font-bold text-slate-500 uppercase">Vimeo</span>
                </button>
                <button 
                  onClick={() => setVideoUrlInput('https://')}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-indigo-50 hover:border-indigo-200 transition-all group"
                >
                  <span className="material-icons-outlined text-slate-400 group-hover:text-indigo-500 group-hover:scale-110 transition-all">movie</span>
                  <span className="text-[9px] font-bold text-slate-500 uppercase">Direct MP4</span>
                </button>
                <button 
                  onClick={() => setVideoUrlInput('https://www.facebook.com/')}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-indigo-50 hover:border-indigo-200 transition-all group"
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Facebook_Logo_%282019%29.png/1200px-Facebook_Logo_%282019%29.png" className="h-4 object-contain group-hover:scale-110 transition-transform" alt="Facebook" />
                  <span className="text-[9px] font-bold text-slate-500 uppercase">Facebook</span>
                </button>
                <button 
                  onClick={() => setVideoUrlInput('https://www.instagram.com/reel/')}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-indigo-50 hover:border-indigo-200 transition-all group"
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Instagram_logo_2016.svg/2048px-Instagram_logo_2016.svg.png" className="h-4 object-contain group-hover:scale-110 transition-transform" alt="Instagram" />
                  <span className="text-[9px] font-bold text-slate-500 uppercase">Instagram</span>
                </button>
                <button 
                  onClick={() => setVideoUrlInput('https://x.com/')}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-indigo-50 hover:border-indigo-200 transition-all group"
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/X_logo_2023.svg/2048px-X_logo_2023.svg.png" className="h-4 object-contain group-hover:scale-110 transition-transform" alt="X" />
                  <span className="text-[9px] font-bold text-slate-500 uppercase">X (Twitter)</span>
                </button>
              </div>
            </div>

            <div className="p-6 bg-slate-50 flex gap-3">
              <button 
                onClick={() => setIsVideoModalOpen(false)}
                className="flex-1 px-4 py-3 rounded-2xl font-bold text-slate-500 hover:bg-slate-200 transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleInsertVideoFromUrl(videoUrlInput)}
                disabled={!videoUrlInput}
                className="flex-[2] px-4 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 disabled:opacity-50 disabled:shadow-none transition-all"
              >
                Insert Video
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        <label onMouseDown={saveSelection} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 cursor-pointer hover:border-indigo-200 hover:bg-indigo-50/30 transition-all shadow-sm">
          <span className="material-icons-outlined text-indigo-500 text-[18px]">add_photo_alternate</span>
          Insert Image
          <input type="file" className="hidden" accept="image/*" onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = () => execCommand('insertHTML', `<img id="image-${Date.now()}" src="${reader.result}" alt="Blog image" style="max-width:100%;height:auto;border-radius:12px;margin:16px 0;cursor:pointer" /><p><br></p>`);
              reader.readAsDataURL(file);
            }
          }} onMouseDown={saveSelection} />
        </label>

        <div className="relative toolbar-menu">
          <button 
            type="button"
            onMouseDown={(e) => { e.preventDefault(); toggleMenu('video-options'); }}
            className={`flex items-center gap-2 px-4 py-2 border rounded-xl text-xs font-bold transition-all shadow-sm ${activeMenu === 'video-options' ? 'bg-indigo-600 border-indigo-600 text-white shadow-inner' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50/30'}`}
          >
            <span className="material-icons-outlined text-indigo-500 text-[18px]">videocam</span>
            Insert Video
            <span className="material-icons-outlined text-[14px]">expand_more</span>
          </button>
          {activeMenu === 'video-options' && (
            <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-slate-200 rounded-xl shadow-2xl z-[110] py-1 ring-1 ring-black/5">
              <label className="w-full text-left px-4 py-2 hover:bg-indigo-50 text-[11px] font-bold text-slate-700 transition-colors flex items-center gap-2 cursor-pointer">
                <span className="material-icons-outlined text-[16px]">upload</span>
                Local Video
                <input type="file" className="hidden" accept="video/*" onChange={handleLocalVideoUpload} onMouseDown={saveSelection} />
              </label>
              <button 
                onMouseDown={(e) => { e.preventDefault(); saveSelection(); setIsVideoModalOpen(true); setActiveMenu(null); }} 
                className="w-full text-left px-4 py-2 hover:bg-indigo-50 text-[11px] font-bold text-slate-700 transition-colors flex items-center gap-2"
              >
                <span className="material-icons-outlined text-[16px]">link</span>
                From URL
              </button>
            </div>
          )}
        </div>
            </div>



      <div
        ref={containerRef}
        className={`border border-slate-200 rounded-2xl bg-white shadow-xl transition-all flex flex-col ${
          isFullscreen
            ? 'fixed inset-0 z-[1000]'
            : 'h-[calc(100vh-220px)]'
        }`}
      >
        
        {/* Main Toolbar */}
        <div
          className={`relative flex flex-wrap items-center gap-1.5 px-3 py-2 min-h-[56px] bg-slate-50 border-b border-slate-200 ${
            toolbarPinned ? 'sticky top-0 z-40' : ''
          } overflow-visible shadow-sm`}
        >

          <div className="flex items-center gap-0.5 pr-1 border-r border-slate-200 mr-0.5">
            <ToolbarButton icon="undo" onClick={() => execCommand('undo')} label="Undo" />
            <ToolbarButton icon="redo" onClick={() => execCommand('redo')} label="Redo" />
          </div>

            <div className="flex items-center gap-0.5 px-1 border-r border-slate-200 mr-0.5">
  <ToolbarButton icon="format_bold" onClick={() => execCommand('bold')} label="Bold" />
  <ToolbarButton icon="format_italic" onClick={() => execCommand('italic')} label="Italic" />
  <ToolbarButton icon="format_underlined" onClick={() => execCommand('underline')} label="Underline" />
</div>

          {/* Typography Selector */}
          <div className="relative toolbar-menu border-r border-slate-200 mr-0.5">
            <button
              onMouseDown={(e) => { e.preventDefault(); toggleMenu('headings'); }}
              className={`flex items-center gap-2 px-2 py-1 h-8 border rounded-lg text-[10px] font-bold min-w-[85px] transition-all ${activeMenu === 'headings' ? 'bg-red-600 border-red-600 text-white shadow-inner' : 'bg-white border-slate-300 text-slate-900 shadow-sm'}`}
            >
              <span className="truncate flex-1 text-left"> {currentHeading || 'Body'}</span>
              <span className="material-icons-outlined text-[14px]">expand_more</span>
            </button>
            {activeMenu === 'headings' && (
              <div className="absolute top-full right-0 origin-top-right mt-1 w-56 max-h-64 overflow-y-auto overscroll-contain bg-white border border-slate-200 rounded-xl shadow-2xl z-[110] py-1 ring-1 ring-black/5">
                {[
                  { l: 'Title (H1)', v: 'H1' },
                  { l: 'Subtitle (H2)', v: 'H2' },
                  { l: 'Heading (H3)', v: 'H3' },
                  { l: 'Sub Heading (H4)', v: 'H4' },
                  { l: 'Body', v: 'P' },
                  { l: 'Quote', v: 'BLOCKQUOTE' },
                  { l: 'Footnote', v: 'SMALL' }
                 ].map((opt) => (
                  <button key={opt.l} onMouseDown={(e) => { e.preventDefault(); applyHeading(opt.v, opt.l); }} className="w-full text-left px-4 py-2 hover:bg-red-50 text-[11px] font-bold text-slate-700 transition-colors">
                    {opt.l}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Font Selector */}
          <div className="relative toolbar-menu px-1 border-r border-slate-200 mr-0.5">
            <button
              onMouseDown={(e) => { e.preventDefault(); toggleMenu('fonts'); }}
              className={`flex items-center gap-2 px-2 py-1 h-8 border rounded-lg text-[10px] font-bold min-w-[80px] transition-all ${
                activeMenu === 'fonts'
                  ? 'bg-red-600 border-red-600 text-white shadow-inner'
                  : 'bg-white border-slate-300 text-slate-700 shadow-sm'
              }`}
            >
              <span className="truncate flex-1 text-left" style={{ fontFamily: currentFont }}>
                {currentFont}
              </span>
              <span className="material-icons-outlined text-[14px]">font_download</span>
            </button>

            {activeMenu === 'fonts' && (
              <div className="absolute top-full right-0 origin-top-right mt-1 w-56 max-h-64 overflow-y-auto overscroll-contain bg-white border border-slate-200 rounded-xl shadow-2xl z-[110] py-1 ring-1 ring-black/5">
                {[
                  'Inter','System UI','Segoe UI','San Francisco','Roboto',
                  'Arial','Helvetica','Poppins','Montserrat','Open Sans','Lato','Nunito',
                  'Georgia','Times New Roman','Merriweather','Playfair Display','Libre Baskerville',
                  'Roboto Mono','Source Code Pro','Courier New','Fira Code',
                  'Oswald','Raleway','DM Sans','PT Sans','Ubuntu'
                ].map(f => (
                  <button
                    key={f}
                    onMouseDown={(e) => { e.preventDefault(); applyFont(f); }}
                    className="w-full px-4 py-2 text-left text-[11px] hover:bg-red-50 font-medium"
                    style={{ fontFamily: f }}
                  >
                    {f}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Font Size Stepper */}
<div className="flex items-center gap-0 border-r border-slate-200 mr-0.5">

  {/* Minus */}
  <button
    onMouseDown={(e) => {
      e.preventDefault();
      saveSelection();
      restoreSelection();

      const current = parseInt(fontSizeRef.current?.innerText || '16');
      const newSize = Math.max(8, current - 1);

      if (fontSizeRef.current) fontSizeRef.current.innerText = String(newSize);

      setCurrentFontSize(`${newSize}px`);
      applyFontSize(`${newSize}px`);
    }}
    className="px-2 py-1 border rounded-l-md bg-white"
  >
    −
  </button>

  {/* Editable value */}
  <div
    ref={fontSizeRef}
    contentEditable
    suppressContentEditableWarning
    onFocus={saveSelection}
    onBlur={(e) => {
      restoreSelection();

      const val = Math.max(8, Math.min(96, parseInt(e.currentTarget.innerText || '16')));
      e.currentTarget.innerText = String(val);

      setCurrentFontSize(`${val}px`);
      applyFontSize(`${val}px`);
    }}
    className="px-2 py-1 border-t border-b text-[11px] font-bold min-w-[36px] text-center bg-white outline-none"
  >
    {parseInt(currentFontSize)}
  </div>

  {/* Plus */}
  <button
    onMouseDown={(e) => {
      e.preventDefault();
      saveSelection();
      restoreSelection();

      const current = parseInt(fontSizeRef.current?.innerText || '16');
      const newSize = Math.min(96, current + 1);

      if (fontSizeRef.current) fontSizeRef.current.innerText = String(newSize);

      setCurrentFontSize(`${newSize}px`);
      applyFontSize(`${newSize}px`);
    }}
    className="px-2 py-1 border rounded-r-md bg-white"
  >
    +
  </button>

</div>

          {/* Alignment */}
          <div className="flex items-center gap-0.5 px-1 border-r border-slate-200 mr-0.5">
            <ToolbarButton icon="format_align_left" onClick={() => execCommand('justifyLeft')} label="Left" />
            <ToolbarButton icon="format_align_center" onClick={() => execCommand('justifyCenter')} label="Center" />
            <ToolbarButton icon="format_align_right" onClick={() => execCommand('justifyRight')} label="Right" />
              <ToolbarButton icon="format_align_justify" onClick={() => execCommand('justifyFull')} label="Justify" />
          </div>

          {/* Colors • Spacing • Indent */}
          <div className="flex items-center gap-1 px-1 py-1 border-r border-slate-200 mr-0.5">

            {/* Color controls */}
            <div className="flex items-center gap-1">
              <input
               type="color"
               className="w-5 h-5 cursor-pointer rounded border-none p-0 bg-transparent"
               title="Text Color"
               onInput={(e) => execCommand('foreColor', (e.target as HTMLInputElement).value)}
              />

              <input
               type="color"
               className="w-5 h-5 cursor-pointer rounded border-none p-0 bg-transparent"
               title="Highlight"
               defaultValue="#ffff00"
               onInput={(e) => execCommand('hiliteColor', (e.target as HTMLInputElement).value)}
              />

              <input
               type="color"
               className="w-5 h-5 cursor-pointer rounded border-none p-0 bg-transparent"
               title="Paragraph Background"
               onInput={(e) => applyBlockStyle('backgroundColor', (e.target as HTMLInputElement).value)}
              />

              <ToolbarButton
                icon="format_strikethrough"
                onClick={() => execCommand('strikeThrough')}
                label="Strikethrough"
              />

               <ToolbarButton
                 icon="superscript"
                 onClick={() => execCommand('superscript')}
                 label="Superscript"
               />

               <ToolbarButton
                 icon="subscript"
                 onClick={() => execCommand('subscript')}
                 label="Subscript"
               />

               <ToolbarButton
                 icon="functions"
                 onClick={() => execCommand('removeFormat')}
                 label="Clear Style"
               />
             </div>

            {/* Line spacing */}
            <div className="relative toolbar-menu">
              <button
                onMouseDown={(e) => { e.preventDefault(); toggleMenu('spacing'); }}
                className={`p-1.5 rounded-lg transition-all ${activeMenu === 'spacing' ? 'bg-red-600 text-white shadow-inner' : 'hover:bg-slate-200 text-slate-700'}`}
              >
                <span className="material-icons-outlined text-[18px]">format_line_spacing</span>
              </button>

              {activeMenu === 'spacing' && (
                <div className="absolute top-full left-0 origin-top-left mt-1 w-32 bg-white border border-slate-200 rounded-xl shadow-2xl z-[110] py-1 ring-1 ring-black/5">
                  {['1', '1.2', '1.5', '1.8', '2', '2.5'].map(s => (
                    <button
                      key={s}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyBlockStyle('lineHeight', s);
                      }}
                      className="w-full px-4 py-2 text-left text-[11px] hover:bg-red-50 font-bold"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

          {/* Indent controls */}
          <ToolbarButton icon="format_indent_increase" onClick={() => execCommand('indent')} label="Indent" />
          <ToolbarButton icon="format_indent_decrease" onClick={() => execCommand('outdent')} label="Outdent" />
          </div>  {/* <-- closes Colors • Spacing • Indent group */}
          

          <div className="flex items-center gap-0.5 px-1 border-r border-slate-200 mr-0.5">
            <ToolbarButton icon="link" onClick={handleLink} label="Add Link" />
            <ToolbarButton icon="format_list_bulleted" onClick={() => execCommand('insertUnorderedList', '')} label="Bullet List" />
            <ToolbarButton icon="format_list_numbered" onClick={() => execCommand('insertOrderedList', '')} label="Numbered List" />
            <ToolbarButton icon="format_quote" onClick={() => execCommand('formatBlock','BLOCKQUOTE')} label="Quote" />
          </div>

          {tableUI?.visible && (
  <div
    className="fixed z-[999] flex items-center gap-1 bg-white border border-slate-200 rounded-xl shadow-xl p-1"
    style={{ left: tableUI.x, top: tableUI.y }}
  >
    <ToolbarButton icon="add" onClick={addRow} label="Row +" />
    <ToolbarButton icon="remove" onClick={deleteRow} label="Row -" />
    <ToolbarButton icon="view_column" onClick={addColumn} label="Col +" />
    <ToolbarButton icon="delete" onClick={deleteColumn} label="Col -" />
  </div>
)}


          <div className="flex items-center gap-0.5 px-1 border-r border-slate-200 mr-0.5">

  {/* INSERT TABLE — MAIN BUTTON */}
  <ToolbarButton
    icon="table_chart"
    onClick={() => {
      restoreSelection();

      const table = `
        <table style="width:100%;border-collapse:collapse;margin:12px 0;">
          <thead>
            <tr>
              <th style="border:1px solid #e5e7eb;padding:8px;background:#f8fafc;">Header</th>
              <th style="border:1px solid #e5e7eb;padding:8px;background:#f8fafc;">Header</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border:1px solid #e5e7eb;padding:8px;">Cell</td>
              <td style="border:1px solid #e5e7eb;padding:8px;">Cell</td>
            </tr>
          </tbody>
        </table>
        <p><br/></p>
      `;

      execCommand('insertHTML', table);
    }}
    label="Insert Table"
  />

  <ToolbarButton icon="horizontal_rule" onClick={() => execCommand('insertHorizontalRule')} label="Divider" />

  <ToolbarButton
    icon="code"
    onClick={() => {
      restoreSelection();

      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0) return;

      const range = sel.getRangeAt(0);
      const selectedText = sel.toString();

      const pre = document.createElement('pre');
      pre.style.background = '#0f172a';
      pre.style.color = '#e2e8f0';
      pre.style.padding = '12px';
      pre.style.borderRadius = '8px';
      pre.style.overflow = 'auto';

      const code = document.createElement('code');
      code.textContent = selectedText || 'code';
      pre.appendChild(code);

      range.deleteContents();
      range.insertNode(pre);

const p = document.createElement('p');
p.innerHTML = '<br>';
pre.after(p);

const newRange = document.createRange();
newRange.setStart(p, 0);
newRange.collapse(true);

sel.removeAllRanges();
sel.addRange(newRange);


      saveSelection();
      handleUpdate();
    }}
    label="Code Block"
  />
</div>

          <div className="flex items-center gap-0.5 pl-1 ml-auto">
            <ToolbarButton icon="format_clear" onClick={() => execCommand('removeFormat')} label="Clear" />
            <ToolbarButton icon={toolbarPinned ? 'push_pin' : 'pin_drop'} onClick={() => setToolbarPinned(prev => !prev)} label="Pin Toolbar" />
            <ToolbarButton icon={isFullscreen ? 'fullscreen_exit' : 'fullscreen'} onClick={() => setIsFullscreen(!isFullscreen)} label="Fullscreen" />
          </div>
        </div>

        {/* Editor Body */}
        <div className="bg-white flex-1 overflow-y-auto">
          <div 
            ref={editorRef}
            contentEditable
            onInput={handleUpdate}
            onClick={(e) => {
  const target = e.target as HTMLElement;

  const cell = getSelectedCell();

  if (cell) {
    const rect = cell.getBoundingClientRect();

    setTableUI({
      visible: true,
      x: rect.left,
      y: rect.top - 40
    });
  } else {
    setTableUI(null);
  }

  if (target.tagName === 'IMG' && onInlineImageEdit) {
    onInlineImageEdit((target as HTMLImageElement).src, target.id);
  }

  saveSelection();
}}

            onBlur={saveSelection}
            onKeyUp={saveSelection}
            onMouseUp={saveSelection}
            className="editor-content p-8 md:p-16 min-h-[400px] max-w-3xl mx-auto focus:outline-none"
            data-placeholder="Start your premium article here..."
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-2 bg-slate-50 border-t border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
           <div className="flex gap-4">
             <span>{stats.words} Words</span>
             <span>{stats.characters} Characters</span>
           </div>
           <div className="flex items-center gap-1.5 text-red-500">
             <span className="material-icons-outlined text-[14px]">verified</span>
             Premium Admin Dashboard
            </div>
        </div>
      </div>
    </div>


  );
};

export default PremiumEditor;
