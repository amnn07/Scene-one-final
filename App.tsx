import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CATEGORIES } from './constants';
import { AppStep, ResumeCategory, Template, ResumeSchema, UserFormData } from './types';
import TemplateGallery from './components/TemplateGallery';
import DynamicForm from './components/DynamicForm';
import ChatPanel from './components/ChatPanel';
import { analyzeTemplate, generateResumeContent, generateSmartSuggestions } from './services/geminiService';
import { Download, ChevronLeft, RefreshCw, Wand2, ZoomIn, ZoomOut, CheckCircle2, AlertCircle, Palette, Sun, Moon, Undo, Redo } from 'lucide-react';

// Add declaration for html2pdf
declare global {
  interface Window {
    html2pdf: any;
  }
}

// Toast Notification Component
const Toast = ({ message, type, onClose }: { message: string, type: 'success' | 'error', onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl animate-slide-in-right border border-white/20 backdrop-blur-md ${type === 'success' ? 'bg-green-600/90 text-white' : 'bg-red-600/90 text-white'}`}>
      {type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
      <span className="font-bold">{message}</span>
    </div>
  );
};

// --- SHORTLIST LOGO COMPONENT (UPDATED) ---
const ShortListLogo = ({ size = "normal" }: { size?: "normal" | "large" }) => {
  const isLarge = size === "large";
  const width = isLarge ? "220" : "180";
  const height = isLarge ? "60" : "50";
  
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 180 50" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="transition-transform duration-300 hover:scale-105"
    >
      {/* Icon: Hexagon with Check */}
      <g>
        <path 
          d="M25 5L42.3205 15V35L25 45L7.67949 35V15L25 5Z" 
          fill="#8B5CF6" 
          className="drop-shadow-sm"
        />
        <path 
          d="M18 24L23 29L32 18" 
          stroke="white" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
      </g>
      
      {/* Text */}
      <text 
        x="55" 
        y="33" 
        fontFamily="Quicksand" 
        fontWeight="700" 
        fontSize="24" 
        className="fill-brand-dark dark:fill-white"
      >
        ShortList<tspan fill="#8B5CF6">AI</tspan>
      </text>
    </svg>
  );
};

// --- THEME TOGGLE COMPONENT ---
const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all transform hover:scale-110"
      aria-label="Toggle Theme"
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};


// --- LIVE EDITOR UTILS ---

const EDITOR_SCRIPT = `
<script>
  document.addEventListener('DOMContentLoaded', () => {
    const editableTags = 'h1, h2, h3, h4, h5, h6, p, span, li, div, td, th, small, b, i, strong, em';
    
    function makeEditable() {
      const elements = document.querySelectorAll(editableTags);
      elements.forEach(el => {
        if (el.children.length === 0 || (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3)) {
           el.setAttribute('contenteditable', 'true');
           el.setAttribute('spellcheck', 'false');
           el.addEventListener('paste', (e) => {
             e.preventDefault();
             const text = e.clipboardData.getData('text/plain');
             document.execCommand('insertText', false, text);
           });
        }
      });
    }
    makeEditable();
    let timeout;
    const sendUpdate = () => {
      window.parent.postMessage({ type: 'RESUME_UPDATE', html: document.documentElement.outerHTML }, '*');
    };
    document.body.addEventListener('input', () => {
      clearTimeout(timeout);
      timeout = setTimeout(sendUpdate, 1000);
    });
    document.body.addEventListener('blur', (e) => {
      if (e.target.isContentEditable) sendUpdate();
    }, true);
  });
</script>
<style>
  [contenteditable] { cursor: text; transition: background 0.2s, outline 0.2s; border-radius: 4px; }
  [contenteditable]:hover { outline: 2px dashed #8B5CF6; background-color: rgba(139, 92, 246, 0.05); }
  [contenteditable]:focus { outline: 2px solid #8B5CF6; background-color: rgba(139, 92, 246, 0.1); }
  @media print { 
    [contenteditable] { outline: none !important; background-color: transparent !important; } 
    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; }
  }
  /* CSS Reset for PDF consistency */
  html, body { margin: 0; box-sizing: border-box; }
</style>
`;

const injectLiveEditScript = (html: string): string => {
  if (html.includes('RESUME_UPDATE')) return html;
  return html.replace('</body>', `${EDITOR_SCRIPT}</body>`);
};

const cleanHtml = (html: string): string => {
  let cleaned = html.replace(EDITOR_SCRIPT, '').replace(/<script>[\s\S]*?<\/script>/gi, '');
  cleaned = cleaned.replace(/<style>\s*\[contenteditable\][\s\S]*?<\/style>/gi, '');
  cleaned = cleaned.replace(/\s*contenteditable="true"/gi, '').replace(/\s*spellcheck="false"/gi, '');
  return cleaned;
};

export default function App() {
  const [step, setStep] = useState<AppStep>('CATEGORY');
  const [selectedCategory, setSelectedCategory] = useState<ResumeCategory | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [schema, setSchema] = useState<ResumeSchema | null>(null);
  
  const [finalHtml, setFinalHtml] = useState<string>("");
  const [previewHtml, setPreviewHtml] = useState<string>("");

  // History State for Undo/Redo
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const [userData, setUserData] = useState<UserFormData | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  
  const [zoomLevel, setZoomLevel] = useState(0.8);
  const [downloading, setDownloading] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const [analyzingTemplate, setAnalyzingTemplate] = useState(false);
  const [generatingResume, setGeneratingResume] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // History Helper
  const addToHistory = (html: string) => {
    setHistory(prev => {
      // If we are in the middle of history, cut off the future
      const past = prev.slice(0, historyIndex + 1);
      // Avoid duplicate entries if the content hasn't actually changed
      if (past.length > 0 && past[past.length - 1] === html) return prev;
      return [...past, html];
    });
    setHistoryIndex(prev => {
      // We can't rely on prev history length here directly due to closure, 
      // but if we are adding, we move forward.
      // Logic assumes addToHistory is called only when a distinct change happens.
      // To keep it simple, we just increment. 
      // A more robust solution would check the history array result, but for this lightweight app:
      return prev + 1;
    });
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
        const dirtyHtml = event.data.html;
        const cleaned = cleanHtml(dirtyHtml);
        
        // Update live state
        setFinalHtml(cleaned);

        // Add to history (debounced by the script, but we accept the snapshot here)
        // We need to compare with current finalHtml to avoid redundant history entries
        // Note: Using a functional update inside addToHistory handles the comparison logic
        addToHistory(cleaned);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [historyIndex]); // Depend on historyIndex to ensure addToHistory works correctly if it were memoized (it's not, but good practice)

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
      
      if (userData) {
         setGeneratingResume(true);
         const html = await generateResumeContent(template.htmlContent, resultSchema.placeholders, userData);
         const editableHtml = injectLiveEditScript(html);
         
         setFinalHtml(html);
         setPreviewHtml(editableHtml);
         
         // Reset History for new template
         setHistory([html]);
         setHistoryIndex(0);
         
         setStep('PREVIEW');
         generateSmartSuggestions(html, template.category).then(suggs => setSuggestions(suggs));
         setGeneratingResume(false);
      } else {
         setStep('FORM');
      }
    } catch (err) {
      console.error(err);
      setToast({ message: "Failed to process template.", type: 'error' });
    } finally {
      setAnalyzingTemplate(false);
    }
  };

  const handleChangeTemplate = () => {
    setStep('TEMPLATE');
  };

  const handleFormSubmit = async (data: UserFormData) => {
    if (!selectedTemplate || !schema || !selectedCategory) return;
    setUserData(data);
    setGeneratingResume(true);
    try {
      const html = await generateResumeContent(selectedTemplate.htmlContent, schema.placeholders, data);
      const editableHtml = injectLiveEditScript(html);
      
      setFinalHtml(html);
      setPreviewHtml(editableHtml);
      
      // Initialize History
      setHistory([html]);
      setHistoryIndex(0);

      setStep('PREVIEW');
      setToast({ message: "Resume generated! Click text to edit directly.", type: 'success' });
      generateSmartSuggestions(html, selectedCategory).then(suggs => setSuggestions(suggs));
    } catch (err) {
      setToast({ message: "Failed to generate resume. Please try again.", type: 'error' });
    } finally {
      setGeneratingResume(false);
    }
  };

  const handleUpdateHtml = (newHtml: string) => {
    const editableHtml = injectLiveEditScript(newHtml);
    setFinalHtml(newHtml);
    setPreviewHtml(editableHtml);
    addToHistory(newHtml);
    setToast({ message: "Resume updated by AI!", type: 'success' });
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      if (typeof window.html2pdf === 'undefined') throw new Error("PDF generator library not loaded.");
      
      // Create a temporary off-screen container to render the clean HTML
      const element = document.createElement('div');
      
      // Set width to standard A4 at 96 DPI (approx 794px) to ensure correct layout reflow
      element.style.width = '794px';
      // element.style.minHeight = '1123px'; // Allow height to be dynamic
      element.style.position = 'absolute';
      element.style.left = '-9999px';
      element.style.top = '0';
      element.style.background = '#ffffff';

      // Parse the FINAL (clean) HTML content
      const contentToRender = finalHtml || previewHtml;
      const parser = new DOMParser();
      const doc = parser.parseFromString(contentToRender, 'text/html');

      // 1. Inject Styles
      // Clone all style tags from the resume HTML to the temp container
      const styles = doc.querySelectorAll('style');
      styles.forEach(style => {
        // Fix for body selectors in templates: map 'body' to our wrapper class
        // This ensures page-level padding/margins defined in template CSS are applied to our wrapper
        const cssText = style.textContent || '';
        const fixedCss = cssText.replace(/body\s*\{/g, '.resume-pdf-body {').replace(/body\s+/g, '.resume-pdf-body ');
        
        const newStyle = document.createElement('style');
        newStyle.textContent = fixedCss;
        element.appendChild(newStyle);
      });

      // 2. Inject Body Content
      // Create a wrapper div that acts as the 'body' for the resume
      const bodyWrapper = document.createElement('div');
      bodyWrapper.className = 'resume-pdf-body'; // Corresponds to the modified CSS selectors
      bodyWrapper.innerHTML = doc.body.innerHTML;
      
      // Copy any inline styles from the original body tag (e.g., margins, padding)
      const originalBodyStyle = doc.body.getAttribute('style');
      if (originalBodyStyle) {
        bodyWrapper.setAttribute('style', originalBodyStyle);
      }
      
      element.appendChild(bodyWrapper);
      document.body.appendChild(element);

      // 3. Generate PDF
      const opt = {
        margin: 0,
        filename: `Resume_${userData?.full_name?.replace(/\s+/g, '_') || 'Draft'}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2, 
          useCORS: true, 
          letterRendering: true,
          scrollY: 0,
          windowWidth: 794 // Match the container width
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      
      await window.html2pdf().set(opt).from(element).save();
      
      // Cleanup
      document.body.removeChild(element);
      setToast({ message: "PDF Downloaded successfully!", type: 'success' });
    } catch (err) {
      console.error(err);
      setToast({ message: "Failed to download PDF.", type: 'error' });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ivory dark:bg-brand-dark flex flex-col font-sans text-brand-dark dark:text-gray-100 selection:bg-brand-purple selection:text-white transition-theme overflow-hidden">
      
      {/* GLOBAL BACKGROUND BLOBS */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-purple/20 rounded-full blur-[100px] animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-purpleDark/20 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[120px] animate-blob animation-delay-4000"></div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Header */}
      <header className="fixed w-full top-0 z-50 transition-all duration-300 backdrop-blur-md bg-white/70 dark:bg-brand-dark/70 border-b border-white/20 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="cursor-pointer"
            onClick={() => setStep('CATEGORY')}
          >
             <ShortListLogo />
          </div>
          
          <div className="flex items-center gap-4 md:gap-8">
            <div className="hidden md:flex items-center gap-1 bg-gray-100 dark:bg-gray-800/50 p-1 rounded-full">
              {['Start', 'Template', 'Details', 'Refine'].map((label, idx) => {
                 const stepIdx = ['CATEGORY', 'TEMPLATE', 'FORM', 'PREVIEW'].indexOf(step);
                 const isActive = idx <= stepIdx;
                 const isCurrent = idx === stepIdx;
                 return (
                   <div key={label} className={`
                     px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300
                     ${isCurrent ? 'bg-white dark:bg-brand-purple text-brand-dark dark:text-white shadow-md' : isActive ? 'text-brand-purple dark:text-brand-purpleLight' : 'text-gray-400 dark:text-gray-600'}
                   `}>
                     {label}
                   </div>
                 );
              })}
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`relative z-10 flex-1 w-full pt-28 px-4 pb-12 ${step === 'PREVIEW' ? 'max-w-[90rem] mx-auto' : 'max-w-6xl mx-auto'}`}>
        
        {/* Loading Overlay */}
        {analyzingTemplate && (
          <div className="fixed inset-0 bg-white/90 dark:bg-brand-dark/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center animate-fade-in">
             <div className="relative">
               <div className="w-24 h-24 border-4 border-gray-200 dark:border-gray-800 rounded-full"></div>
               <div className="w-24 h-24 border-4 border-brand-purple rounded-full animate-spin absolute top-0 left-0 border-t-transparent"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                 <Wand2 className="text-brand-purple animate-pulse" size={32} />
               </div>
             </div>
            <h3 className="mt-8 text-2xl font-bold text-brand-dark dark:text-white">Designing Structure...</h3>
            <p className="text-gray-500 font-medium">AI is analyzing the template layout</p>
          </div>
        )}

        {/* STEP 1: Categories (LANDING) */}
        {step === 'CATEGORY' && (
          <div key="category" className="animate-fade-in-up">
            <div className="text-center mb-16 space-y-6">
              <div className="inline-block animate-float">
                <span className="bg-brand-purple text-white px-6 py-2 rounded-full text-sm font-bold tracking-wide uppercase shadow-lg shadow-brand-purple/30">
                  AI-Powered Resume Builder
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-brand-dark dark:text-white tracking-tight leading-tight">
                Craft Your Future <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-pink-500">In Seconds</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed font-medium">
                Select a role to get started. Our AI will handle the formatting, content polishing, and design for you.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
              {CATEGORIES.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => handleCategorySelect(cat)}
                  className="group relative bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-300 text-left overflow-hidden border border-white/20 hover:-translate-y-2"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-brand-purple/10 to-transparent rounded-bl-[100px] transition-all group-hover:scale-110 group-hover:from-brand-purple/20"></div>
                  
                  <div className="h-16 w-16 bg-ivory dark:bg-gray-700 text-brand-purple rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-brand-purple group-hover:text-white transition-colors duration-300 group-hover:rotate-6">
                    <Wand2 size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-dark dark:text-white mb-2 relative z-10 group-hover:text-brand-purple transition-colors">{cat}</h3>
                  <p className="text-gray-500 dark:text-gray-400 relative z-10 leading-relaxed font-body">Professional templates tailored for {cat.toLowerCase()} careers.</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Templates */}
        {step === 'TEMPLATE' && selectedCategory && (
          <div key="template">
            <TemplateGallery 
              category={selectedCategory} 
              onSelect={handleTemplateSelect} 
              onBack={() => setStep('CATEGORY')}
            />
          </div>
        )}

        {/* STEP 3: Form */}
        {step === 'FORM' && schema && (
          <div key="form">
            <DynamicForm 
              placeholders={schema.placeholders}
              onSubmit={handleFormSubmit}
              isGenerating={generatingResume}
              onBack={() => setStep('TEMPLATE')}
            />
          </div>
        )}

        {/* STEP 4: Preview (Live Editor) */}
        {step === 'PREVIEW' && (
          <div key="preview" className="animate-fade-in-up pb-10">
            {/* Toolbar */}
            <div className="glass-panel flex flex-col xl:flex-row justify-between items-center mb-8 gap-4 p-4 rounded-[1.5rem] shadow-lg sticky top-24 z-30">
              <div className="flex items-center gap-4 pl-2">
                <div className="bg-green-100 dark:bg-green-900/30 p-2.5 rounded-full text-green-600 dark:text-green-400 shadow-sm animate-pulse">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-brand-dark dark:text-white">Live Editor Active</h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wide">Click text to edit</p>
                </div>
              </div>
              
              {/* Undo/Redo & Actions */}
              <div className="flex flex-wrap gap-3 justify-center items-center">
                 <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-full mr-2">
                   <button 
                     onClick={handleUndo}
                     disabled={historyIndex <= 0}
                     className="p-3 hover:bg-white dark:hover:bg-gray-600 rounded-full transition-all disabled:opacity-30 disabled:cursor-not-allowed text-gray-600 dark:text-gray-300"
                     title="Undo"
                   >
                     <Undo size={18} />
                   </button>
                   <button 
                     onClick={handleRedo}
                     disabled={historyIndex >= history.length - 1}
                     className="p-3 hover:bg-white dark:hover:bg-gray-600 rounded-full transition-all disabled:opacity-30 disabled:cursor-not-allowed text-gray-600 dark:text-gray-300"
                     title="Redo"
                   >
                     <Redo size={18} />
                   </button>
                 </div>

                 <button 
                  onClick={handleChangeTemplate}
                  className="px-5 py-3 bg-white dark:bg-gray-700 rounded-full text-gray-700 dark:text-gray-200 text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-600 transition-all flex items-center gap-2 hover:scale-105 shadow-sm"
                >
                  <Palette size={16} /> Change Template
                </button>
                <button 
                  onClick={() => handleFormSubmit(userData!)}
                  className="px-5 py-3 bg-white dark:bg-gray-700 rounded-full text-gray-700 dark:text-gray-200 text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-600 transition-all flex items-center gap-2 hover:scale-105 shadow-sm"
                >
                  <RefreshCw size={16} className={generatingResume ? "animate-spin" : ""} /> Regenerate
                </button>
                <button 
                  onClick={handleDownload}
                  disabled={downloading}
                  className="px-6 py-3 bg-brand-dark text-white rounded-full text-sm font-bold hover:bg-black shadow-lg hover:shadow-xl transition-all flex items-center gap-2 hover:scale-105"
                >
                  {downloading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Saving PDF...
                    </>
                  ) : (
                    <>
                      <Download size={18} /> Download PDF
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Split View Container */}
            <div className="flex flex-col xl:flex-row h-[calc(100vh-200px)] gap-8 relative">
              
              {/* Left: Resume Preview */}
              <div className="flex-1 relative group bg-gray-200 dark:bg-black/40 rounded-[2rem] shadow-inner border border-black/5 dark:border-white/10 overflow-hidden flex flex-col">
                <div className="flex-1 overflow-auto custom-scrollbar flex justify-center p-12">
                  {/* Standard A4 Container: 794px x 1123px */}
                  <div 
                    className="bg-white shadow-2xl transition-transform duration-300 origin-top"
                    style={{ 
                      width: '794px', 
                      height: '1123px',
                      minHeight: '1123px',
                      transform: `scale(${zoomLevel})`, 
                      transformOrigin: 'top center' 
                    }}
                  >
                    <iframe 
                      ref={iframeRef}
                      title="final-resume"
                      srcDoc={previewHtml}
                      className="w-full h-full border-0"
                      style={{ overflow: 'hidden' }}
                    />
                  </div>
                </div>

                {/* Zoom Controls */}
                <div className="absolute bottom-8 left-8 flex items-center gap-2 z-10 glass-panel rounded-full p-1.5 shadow-xl">
                  <button 
                    onClick={() => setZoomLevel(prev => Math.max(prev - 0.1, 0.4))}
                    className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                  >
                    <ZoomOut size={18} />
                  </button>
                  <span className="text-xs font-bold w-12 text-center">{(zoomLevel * 100).toFixed(0)}%</span>
                  <button 
                    onClick={() => setZoomLevel(prev => Math.min(prev + 0.1, 1.5))}
                    className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                  >
                    <ZoomIn size={18} />
                  </button>
                </div>
              </div>

              {/* Right: Chat Panel */}
              <div className="shrink-0 z-20 xl:w-[400px]">
                <ChatPanel 
                  currentHtml={finalHtml} 
                  suggestions={suggestions} 
                  onUpdateHtml={handleUpdateHtml}
                  isMobile={isMobile}
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}