import React, { useState, useEffect, useRef } from 'react';
import { CATEGORIES } from './constants';
import { AppStep, ResumeCategory, Template, ResumeSchema, UserFormData } from './types';
import TemplateGallery from './components/TemplateGallery';
import DynamicForm from './components/DynamicForm';
import ChatPanel from './components/ChatPanel';
import { analyzeTemplate, generateResumeContent, generateSmartSuggestions } from './services/geminiService';
import { generateStaticDocumentHtml, validateDocument } from './documentExporter';
import { Download, RefreshCw, Wand2, ZoomIn, ZoomOut, CheckCircle2, AlertCircle, Palette, Sun, Moon, Undo, Redo, Sparkles } from 'lucide-react';

// External library declarations
declare global {
  interface Window {
    html2pdf: any;
  }
}

// --- UI COMPONENTS ---

const Toast = ({ message, type, onClose }: { message: string, type: 'success' | 'error', onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl animate-slide-in-right border border-white/20 backdrop-blur-md ${type === 'success' ? 'bg-green-600/90 text-white' : 'bg-red-600/90 text-white'}`}>
      {type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
      <span className="font-bold">{message}</span>
    </div>
  );
};

const ShortListLogo = () => (
  <svg width="180" height="50" viewBox="0 0 180 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 hover:scale-105">
    <g>
      <path d="M25 5L42.3205 15V35L25 45L7.67949 35V15L25 5Z" fill="#8B5CF6" />
      <path d="M18 24L23 29L32 18" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <text x="55" y="33" fontFamily="Quicksand" fontWeight="700" fontSize="24" fill="currentColor">
      ShortList<tspan fill="#8B5CF6">AI</tspan>
    </text>
  </svg>
);

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
  }, []);
  const toggleTheme = () => {
    const newMode = !isDark;
    setIsDark(newMode);
    document.documentElement.classList.toggle('dark', newMode);
    localStorage.theme = newMode ? 'dark' : 'light';
  };
  return (
    <button onClick={toggleTheme} className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all">
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};

// --- EDITOR UTILS ---

const injectLiveEditScript = (html: string): string => {
  if (html.includes('RESUME_LIVE_EDITOR_SCRIPT')) return html;
  const script = `
    <script id="RESUME_LIVE_EDITOR_SCRIPT">
      document.addEventListener('DOMContentLoaded', () => {
        const tags = 'h1, h2, h3, h4, h5, h6, p, span, li, div, td, th, small, b, i, strong, em';
        document.querySelectorAll(tags).forEach(el => {
          if (el.children.length === 0 || (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3)) {
             el.setAttribute('contenteditable', 'true');
             el.setAttribute('spellcheck', 'false');
          }
        });
        let timeout;
        document.body.addEventListener('input', () => {
          clearTimeout(timeout);
          timeout = setTimeout(() => {
            window.parent.postMessage({ type: 'RESUME_UPDATE', html: document.documentElement.outerHTML }, '*');
          }, 800);
        });
      });
    </script>
    <style>
      [contenteditable] { cursor: text; transition: background 0.2s; border-radius: 4px; }
      [contenteditable]:hover { outline: 2px dashed #8B5CF6; background-color: rgba(139, 92, 246, 0.05); }
      [contenteditable]:focus { outline: 2px solid #8B5CF6; background-color: rgba(139, 92, 246, 0.1); }
    </style>
  `;
  return html.replace('</body>', `${script}</body>`);
};

// --- MAIN APP ---

export default function App() {
  const [step, setStep] = useState<AppStep>('CATEGORY');
  const [selectedCategory, setSelectedCategory] = useState<ResumeCategory | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [schema, setSchema] = useState<ResumeSchema | null>(null);
  const [finalHtml, setFinalHtml] = useState<string>("");
  const [previewHtml, setPreviewHtml] = useState<string>("");

  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const [userData, setUserData] = useState<UserFormData | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [zoomLevel, setZoomLevel] = useState(0.85);
  const [downloading, setDownloading] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [analyzingTemplate, setAnalyzingTemplate] = useState(false);
  const [generatingResume, setGeneratingResume] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const addToHistory = (html: string) => {
    setHistory(prev => {
      const past = prev.slice(0, historyIndex + 1);
      if (past.length > 0 && past[past.length - 1] === html) return prev;
      return [...past, html];
    });
    setHistoryIndex(prev => prev + 1);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      const previousHtml = history[newIndex];
      setHistoryIndex(newIndex);
      setFinalHtml(previousHtml);
      setPreviewHtml(injectLiveEditScript(previousHtml));
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      const nextHtml = history[newIndex];
      setHistoryIndex(newIndex);
      setFinalHtml(nextHtml);
      setPreviewHtml(injectLiveEditScript(nextHtml));
    }
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'RESUME_UPDATE') {
        const raw = event.data.html;
        const cleaned = raw.replace(/<script id="RESUME_LIVE_EDITOR_SCRIPT">[\s\S]*?<\/script>/gi, '');
        setFinalHtml(cleaned);
        addToHistory(cleaned);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [historyIndex]);

  const handleCategorySelect = (cat: ResumeCategory) => {
    setSelectedCategory(cat);
    setStep('TEMPLATE');
  };

  const handleTemplateSelect = async (template: Template) => {
    setSelectedTemplate(template);
    setAnalyzingTemplate(true);
    try {
      const resultSchema = await analyzeTemplate(template.htmlContent);
      setSchema(resultSchema);
      setStep('FORM');
    } catch (err) {
      setToast({ message: "Failed to process template.", type: 'error' });
    } finally {
      setAnalyzingTemplate(false);
    }
  };

  const handleFormSubmit = async (data: UserFormData) => {
    if (!selectedTemplate || !schema || !selectedCategory) return;
    setUserData(data);
    setGeneratingResume(true);
    try {
      const html = await generateResumeContent(selectedTemplate.htmlContent, schema.placeholders, data);
      setFinalHtml(html);
      setPreviewHtml(injectLiveEditScript(html));
      setHistory([html]);
      setHistoryIndex(0);
      setStep('PREVIEW');
      setToast({ message: "Resume generated!", type: 'success' });
      generateSmartSuggestions(html, selectedCategory).then(suggs => setSuggestions(suggs));
    } catch (err) {
      setToast({ message: "Failed to generate resume.", type: 'error' });
    } finally {
      setGeneratingResume(false);
    }
  };

  const handleRegenerate = () => {
    if (userData) {
      handleFormSubmit(userData);
    }
  };

  const handleUpdateHtml = (newHtml: string) => {
    setFinalHtml(newHtml);
    setPreviewHtml(injectLiveEditScript(newHtml));
    addToHistory(newHtml);
    setToast({ message: "Updated by AI!", type: 'success' });
  };

  const handleDownload = async () => {
    const sourceHtml = finalHtml || previewHtml;
    const documentHtml = generateStaticDocumentHtml(sourceHtml);
    const validation = validateDocument(documentHtml);
    
    if (!validation.isValid) {
      setToast({ message: "Export Failed: Content not ready.", type: 'error' });
      return;
    }

    setDownloading(true);
    try {
      if (document.fonts) await document.fonts.ready;
      const fileName = `Resume_${userData?.full_name?.replace(/\s+/g, '_') || 'Draft'}.pdf`;
      const opt = {
        margin: 0,
        filename: fileName,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2, 
          useCORS: true, 
          letterRendering: true, 
          backgroundColor: '#ffffff'
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      await window.html2pdf().set(opt).from(documentHtml).save();
      setToast({ message: "PDF Downloaded!", type: 'success' });
    } catch (err) {
      setToast({ message: "PDF export failed.", type: 'error' });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory dark:bg-brand-dark flex flex-col font-sans text-brand-dark dark:text-gray-100 transition-theme overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-purple/10 rounded-full blur-[100px] animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <header className="fixed w-full top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-brand-dark/70 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="cursor-pointer" onClick={() => setStep('CATEGORY')}><ShortListLogo /></div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-full">
              {['Start', 'Design', 'Data', 'Preview'].map((l, i) => {
                 const currentIdx = ['CATEGORY', 'TEMPLATE', 'FORM', 'PREVIEW'].indexOf(step);
                 return <div key={l} className={`px-4 py-1.5 rounded-full text-xs font-bold ${i === currentIdx ? 'bg-white dark:bg-brand-purple shadow-sm' : 'text-gray-400'}`}>{l}</div>
              })}
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className={`relative z-10 flex-1 w-full pt-28 px-4 pb-12 transition-all ${step === 'PREVIEW' ? 'max-w-[95rem] mx-auto' : 'max-w-6xl mx-auto'}`}>
        
        {analyzingTemplate && (
          <div className="fixed inset-0 bg-white/90 dark:bg-brand-dark/95 backdrop-blur-sm z-[200] flex flex-col items-center justify-center animate-fade-in">
             <div className="relative">
               <div className="w-24 h-24 border-4 border-gray-100 dark:border-gray-800 rounded-full"></div>
               <div className="w-24 h-24 border-4 border-brand-purple rounded-full animate-spin absolute top-0 left-0 border-t-transparent"></div>
               <Wand2 className="text-brand-purple absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" size={32} />
             </div>
             <p className="mt-8 text-xl font-bold">Designing Structure...</p>
          </div>
        )}

        {step === 'CATEGORY' && (
          <div className="animate-fade-in-up text-center">
            <div className="inline-block px-6 py-2 bg-brand-purple/10 text-brand-purple rounded-full font-bold text-sm mb-8">AI-POWERED GENERATION</div>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">Your career,<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-pink-500">Accelerated.</span></h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 text-left">
              {CATEGORIES.map((cat, i) => (
                <button key={i} onClick={() => handleCategorySelect(cat)} className="group relative bg-white dark:bg-gray-800 p-10 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-50 dark:border-gray-700">
                  <div className="h-14 w-14 bg-brand-purple/10 text-brand-purple rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-purple group-hover:text-white transition-all">
                    <Wand2 size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{cat}</h3>
                  <p className="text-gray-500 text-sm font-medium">Click to see {cat.toLowerCase()} templates.</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'TEMPLATE' && selectedCategory && (
          <TemplateGallery category={selectedCategory} onSelect={handleTemplateSelect} onBack={() => setStep('CATEGORY')} />
        )}

        {step === 'FORM' && schema && (
          <DynamicForm placeholders={schema.placeholders} onSubmit={handleFormSubmit} isGenerating={generatingResume} onBack={() => setStep('TEMPLATE')} />
        )}

        {step === 'PREVIEW' && (
          <div className="animate-fade-in-up">
            <div className="glass-panel flex flex-col xl:flex-row justify-between items-center mb-8 gap-4 p-4 rounded-[2rem] shadow-lg sticky top-24 z-30">
              <div className="flex items-center gap-4 pl-4">
                <div className="bg-green-500/10 p-2 rounded-full text-green-500"><CheckCircle2 size={24} /></div>
                <div>
                  <h2 className="text-lg font-bold">Resume Active</h2>
                  <p className="text-[10px] font-black uppercase text-gray-400">Click content to edit live</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-full">
                  <button onClick={handleUndo} disabled={historyIndex <= 0} className="p-3 hover:bg-white rounded-full transition-all disabled:opacity-20"><Undo size={18} /></button>
                  <button onClick={handleRedo} disabled={historyIndex >= history.length - 1} className="p-3 hover:bg-white rounded-full transition-all disabled:opacity-20"><Redo size={18} /></button>
                </div>
                <button 
                  onClick={handleRegenerate} 
                  disabled={generatingResume}
                  className="px-5 py-3 bg-white dark:bg-gray-700 rounded-full text-sm font-bold shadow-sm hover:scale-105 transition-all flex items-center gap-2"
                >
                  <RefreshCw size={16} className={generatingResume ? 'animate-spin' : ''} /> Regenerate
                </button>
                <button onClick={() => setStep('TEMPLATE')} className="px-5 py-3 bg-white dark:bg-gray-700 rounded-full text-sm font-bold shadow-sm hover:scale-105 transition-all flex items-center gap-2">
                  <Palette size={16} /> Design
                </button>
                <div className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-full">
                  <button onClick={handleDownload} disabled={downloading} className="px-6 py-3 bg-brand-dark text-white rounded-full text-sm font-bold shadow-lg hover:scale-105 transition-all flex items-center gap-2">
                    {downloading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Download size={18} />} Download PDF
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col xl:flex-row h-[calc(100vh-210px)] gap-8">
              <div className="flex-1 bg-gray-200/50 dark:bg-black/30 rounded-[2.5rem] p-12 overflow-auto flex flex-col items-center shadow-inner relative custom-scrollbar">
                <div className="bg-white shadow-2xl transition-transform origin-top mb-12" style={{ width: `794px`, height: `auto`, minHeight: '1123px', transform: `scale(${zoomLevel})` }}>
                  <iframe ref={iframeRef} title="resume-canvas" srcDoc={previewHtml} className="w-full h-full border-0" />
                </div>
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 glass-panel p-2 rounded-full flex gap-4 shadow-2xl items-center border border-white/20">
                  <button onClick={() => setZoomLevel(z => Math.max(z - 0.1, 0.4))} className="p-3 hover:bg-white rounded-full transition-all"><ZoomOut size={20} /></button>
                  <span className="text-xs font-bold w-12 text-center">{(zoomLevel * 100).toFixed(0)}%</span>
                  <button onClick={() => setZoomLevel(z => Math.min(z + 0.1, 1.5))} className="p-3 hover:bg-white rounded-full transition-all"><ZoomIn size={20} /></button>
                </div>
              </div>
              <div className="xl:w-96 shrink-0"><ChatPanel currentHtml={finalHtml} suggestions={suggestions} onUpdateHtml={handleUpdateHtml} isMobile={isMobile} /></div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
