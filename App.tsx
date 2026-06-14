import React, { useState, useEffect, useRef } from 'react';
import { CATEGORIES } from './constants';
import { AppStep, ResumeCategory, Template, ResumeSchema, UserFormData } from './types';
import TemplateGallery from './components/TemplateGallery';
import DynamicForm from './components/DynamicForm';
import ChatPanel from './components/ChatPanel';
import { analyzeTemplate, generateResumeContent, generateSmartSuggestions } from './services/geminiService';
import { generateStaticDocumentHtml, validateDocument } from './documentExporter';
import { 
  Download, RefreshCw, Wand2, ZoomIn, ZoomOut, CheckCircle2, AlertCircle, Palette, 
  Sun, Moon, Undo, Redo, Sparkles, GraduationCap, Briefcase, Award, Crown, Cpu, 
  Layers, Check, Settings, ShieldCheck, Eye, LayoutDashboard, Lightbulb, Sliders,
  HelpCircle, ChevronRight, FileText, BarChart3
} from 'lucide-react';

// External library declarations
declare global {
  interface Window {
    html2pdf: any;
  }
}

// --- DESIGN SYSTEM PARAMETERS ---

const ACCENT_PALETTES = [
  { name: 'Royal Violet', hex: '#7C3AED', bg: 'bg-indigo-600/10 text-indigo-500' },
  { name: 'Navy Sapphire', hex: '#2563EB', bg: 'bg-blue-600/10 text-blue-500' },
  { name: 'Forest Mint', hex: '#059669', bg: 'bg-emerald-600/10 text-emerald-500' },
  { name: 'Warm Amber', hex: '#D97706', bg: 'bg-amber-600/10 text-amber-500' },
  { name: 'Crimson Slate', hex: '#DC2626', bg: 'bg-rose-600/10 text-rose-500' },
  { name: 'Plum Luxe', hex: '#9333EA', bg: 'bg-purple-600/10 text-purple-500' },
  { name: 'Executive Obsidian', hex: '#111827', bg: 'bg-gray-600/10 text-gray-500' },
];

const TYPOGRAPHY_STYLES = [
  { id: 'sans', name: 'Inter Sans', desc: 'Clean, sleek, balanced structure' },
  { id: 'serif', name: 'Editorial Serif', desc: 'Classic, authoritative, stately' },
  { id: 'display', name: 'Space Grotesk', desc: 'Geometric modern typography' },
  { id: 'mono', name: 'Fira Technical', desc: 'High-tech corporate developer look' },
];

const SPACING_PROFILES = [
  { id: 'compact', name: 'Compact', desc: 'Denser, fits more data blocks' },
  { id: 'normal', name: 'Standard', desc: 'Optimal professional balance' },
  { id: 'relaxed', name: 'Executive Space', desc: 'Spacious high-end proportions' },
];

const applyThemeStyling = (html: string, accent: string, font: string, space: string): string => {
  if (!html) return "";
  
  let fontOverride = "font-family: 'Inter', system-ui, sans-serif !important;";
  if (font === 'serif') fontOverride = "font-family: 'Georgia', Garamond, serif !important;";
  if (font === 'mono') fontOverride = "font-family: 'JetBrains Mono', monospace !important;";
  if (font === 'display') fontOverride = "font-family: 'Space Grotesk', sans-serif !important;";
  if (font === 'sans') fontOverride = "font-family: 'Outfit', sans-serif !important;";

  let spacingOverride = "";
  if (space === 'compact') {
    spacingOverride = `
      #resume-root { padding: 8mm 10mm !important; }
      .job-entry, .edu-entry, .section, div.section { margin-bottom: 7px !important; }
      p, li, ul, span, div, h1, h2, h3, h4, h5, h6 { margin-top: 1px !important; margin-bottom: 2px !important; font-size: 92% !important; }
    `;
  } else if (space === 'relaxed') {
    spacingOverride = `
      #resume-root { padding: 22mm 24mm !important; }
      .job-entry, .edu-entry, .section, div.section { margin-bottom: 25px !important; }
      p, li, ul, span, div, h1, h2, h3, h4, h5, h6 { margin-top: 5px !important; margin-bottom: 9px !important; font-size: 104% !important; }
    `;
  }

  const stylingBlock = `
    <style id="dynamic-stylist">
      /* SHORTLISTAI PREMIUM CUSTOMIZER INJECTIONS */
      body, #resume-root, #resume-root *, p, span, li, td, th, div {
        ${fontOverride}
      }
      
      .section-title, .section-head, h2, h3, .name, .job-title, .section-title, h1 {
        color: ${accent} !important;
      }
      
      .badge, .tag, .skill-item, .skill-tag {
        background-color: ${accent}12 !important;
        color: ${accent} !important;
        border: 1px solid ${accent}25 !important;
      }
      
      .border-accent, hr, .divider {
        border-color: ${accent}25 !important;
      }
      
      .top-banner, .header-border, .accent-bar {
        background-color: ${accent} !important;
      }

      .left-sidebar {
        border-right: 2px solid ${accent}12 !important;
      }

      ${spacingOverride}
    </style>
  `;

  let cleaned = html.replace(/<style id="dynamic-stylist">[\s\S]*?<\/style>/gi, '');
  
  if (cleaned.includes('</head>')) {
    return cleaned.replace('</head>', `${stylingBlock}</head>`);
  }
  return cleaned + stylingBlock;
};

const calculateATSScore = (userData: UserFormData | null): { score: number, items: { label: string, done: boolean, value: number, desc: string }[] } => {
  const items = [
    { label: 'Primary Demographics', done: !!(userData?.full_name && userData?.email && userData?.phone), value: 20, desc: 'Add core name, email, and phone contact methods' },
    { label: 'Executive Summary', done: !!(userData?.professional_summary && userData?.professional_summary.length > 25), value: 15, desc: 'Write a powerful 2-3 sentence introductory overview' },
    { label: 'Dynamic Skills Array', done: !!(userData?.skills_list && userData?.skills_list.length > 0), value: 15, desc: 'Include highly relevant keywords to defeat parsers' },
    { label: 'Collegiate History', done: !!(userData?.education_list && userData?.education_list.length > 0), value: 15, desc: 'Identify your diplomas and high academic credentials' },
    { label: 'Employment History', done: !!(userData?.experience_list && userData?.experience_list.length > 0), value: 25, desc: 'Feature detailed bullet points outlining job duties' },
    { label: 'Personal Architecture', done: !!(userData?.projects_list && userData?.projects_list.length > 0), value: 10, desc: 'Detail independent portfolio creations and studies' },
  ];

  const score = items.reduce((acc, curr) => acc + (curr.done ? curr.value : 0), 0);
  return { score, items };
};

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

const SAVE_KEY = 'shortlist_ai_resume_progress_v1';

const loadSavedState = () => {
  try {
    const serialized = localStorage.getItem(SAVE_KEY);
    if (!serialized) return null;
    return JSON.parse(serialized);
  } catch (err) {
    console.error('Failed to parse saved resume state:', err);
    return null;
  }
};

// --- MAIN APP ---

export default function App() {
  const savedState = React.useMemo(() => loadSavedState(), []);

  const [step, setStep] = useState<AppStep>(() => savedState?.step || 'CATEGORY');
  const [selectedCategory, setSelectedCategory] = useState<ResumeCategory | null>(() => savedState?.selectedCategory || null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(() => savedState?.selectedTemplate || null);
  const [schema, setSchema] = useState<ResumeSchema | null>(() => savedState?.schema || null);
  const [finalHtml, setFinalHtml] = useState<string>(() => savedState?.finalHtml || "");
  const [previewHtml, setPreviewHtml] = useState<string>(() => savedState?.previewHtml || "");

  const [accentColor, setAccentColor] = useState<string>(() => savedState?.accentColor || '#7C3AED');
  const [typography, setTypography] = useState<string>(() => savedState?.typography || 'sans');
  const [spacing, setSpacing] = useState<string>(() => savedState?.spacing || 'normal');

  const [history, setHistory] = useState<string[]>(() => savedState?.history || []);
  const [historyIndex, setHistoryIndex] = useState<number>(() => savedState?.hasOwnProperty('historyIndex') ? savedState.historyIndex : -1);

  const [userData, setUserData] = useState<UserFormData | null>(() => savedState?.userData || null);
  const [suggestions, setSuggestions] = useState<string[]>(() => savedState?.suggestions || []);
  const [zoomLevel, setZoomLevel] = useState(0.85);
  const [downloading, setDownloading] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [analyzingTemplate, setAnalyzingTemplate] = useState(false);
  const [generatingResume, setGeneratingResume] = useState(false);

  // Live state representing current active Studio Editor Tab: 'style' | 'ats'
  const [studioTab, setStudioTab] = useState<'style' | 'ats'>('style');

  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Show welcome back toast if state is successfully restored
  useEffect(() => {
    if (savedState) {
      setToast({ message: "Welcome back! Restored your resume progress.", type: 'success' });
    }
  }, [savedState]);

  // Debounced auto-save effect
  useEffect(() => {
    const timeout = setTimeout(() => {
      try {
        const stateToSave = {
          step,
          selectedCategory,
          selectedTemplate,
          schema,
          finalHtml,
          previewHtml,
          history,
          historyIndex,
          userData,
          suggestions,
          accentColor,
          typography,
          spacing
        };
        localStorage.setItem(SAVE_KEY, JSON.stringify(stateToSave));
      } catch (err) {
        console.error('Failed to auto-save resume state to localStorage:', err);
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [step, selectedCategory, selectedTemplate, schema, finalHtml, previewHtml, history, historyIndex, userData, suggestions, accentColor, typography, spacing]);

  const handleResetProgress = () => {
    if (window.confirm("Are you sure you want to discard your current resume draft and start fresh? This cannot be undone.")) {
      try {
        localStorage.removeItem(SAVE_KEY);
      } catch (err) {
        console.error('Failed to clear saved state:', err);
      }
      setStep('CATEGORY');
      setSelectedCategory(null);
      setSelectedTemplate(null);
      setSchema(null);
      setFinalHtml("");
      setPreviewHtml("");
      setHistory([]);
      setHistoryIndex(-1);
      setUserData(null);
      setSuggestions([]);
      setToast({ message: "Draft cleared. Starting a fresh resume!", type: 'success' });
    }
  };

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
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      const nextHtml = history[newIndex];
      setHistoryIndex(newIndex);
      setFinalHtml(nextHtml);
    }
  };

  // Automatically update preview when finalHtml or design parameters change
  useEffect(() => {
    if (finalHtml) {
      const styled = applyThemeStyling(finalHtml, accentColor, typography, spacing);
      setPreviewHtml(injectLiveEditScript(styled));
    }
  }, [finalHtml, accentColor, typography, spacing]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'RESUME_UPDATE') {
        const raw = event.data.html;
        const cleaned = raw.replace(/<script id="RESUME_LIVE_EDITOR_SCRIPT">[\s\S]*?<\/script>/gi, '');
        // Strip developer-style dynamic tags to preserve clean database content
        const cleanContent = cleaned.replace(/<style id="dynamic-stylist">[\s\S]*?<\/style>/gi, '');
        setFinalHtml(cleanContent);
        addToHistory(cleanContent);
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
    const cleanContent = newHtml.replace(/<style id="dynamic-stylist">[\s\S]*?<\/style>/gi, '');
    setFinalHtml(cleanContent);
    addToHistory(cleanContent);
    setToast({ message: "Updated by AI!", type: 'success' });
  };

  const handleDownload = async () => {
    const sourceHtml = finalHtml || previewHtml;
    const documentHtml = generateStaticDocumentHtml(applyThemeStyling(sourceHtml, accentColor, typography, spacing));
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
          scale: 2.2, 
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
            {step !== 'CATEGORY' && (
              <button
                onClick={handleResetProgress}
                className="text-xs font-bold bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/30 px-4 py-2 rounded-full transition-all flex items-center gap-1.5"
                title="Discard your current resume draft and start from scratch"
              >
                Discard Draft
              </button>
            )}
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
          <div className="animate-fade-in-up font-body">
            {/* Ambient Landing Banner */}
            <div className="text-center max-w-4xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-purple/10 text-brand-purple dark:bg-brand-purple/20 dark:text-brand-purpleLight rounded-full font-mono font-bold text-xs mb-6 uppercase tracking-wider relative">
                <span className="w-1.5 h-1.5 bg-brand-purple rounded-full animate-ping"></span>
                STEP 01 : SELECT LEVEL
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-brand-dark dark:text-white tracking-tight mb-6 leading-[1.1]">
                Your Career, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-pink-500">Perfectly Architected.</span>
              </h1>
              <p className="text-gray-500 dark:text-gray-400 font-medium text-lg md:text-xl max-w-2xl mx-auto">
                ShortListAI leverages deep, structurally compliant layouts matched to industry standards. Choose your stage below to begin.
              </p>
            </div>

            {/* HIGH FIDELITY METRIC GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-14">
              <div className="glass-panel p-6 rounded-3xl flex items-center gap-4 border border-gray-100 dark:border-gray-800">
                <div className="bg-brand-purple/10 text-brand-purple p-3.5 rounded-2xl shrink-0"><FileText size={22} /></div>
                <div>
                  <div className="font-extrabold text-2xl text-brand-dark dark:text-white leading-tight">30+</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono mt-0.5">Premium Formats</div>
                </div>
              </div>
              <div className="glass-panel p-6 rounded-3xl flex items-center gap-4 border border-gray-100 dark:border-gray-800">
                <div className="bg-emerald-500/10 text-emerald-500 p-3.5 rounded-2xl shrink-0"><ShieldCheck size={22} /></div>
                <div>
                  <div className="font-extrabold text-2xl text-brand-dark dark:text-white leading-tight">99.2%</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono mt-0.5">ATS Scanner Score</div>
                </div>
              </div>
              <div className="glass-panel p-6 rounded-3xl flex items-center gap-4 border border-gray-100 dark:border-gray-800">
                <div className="bg-amber-500/10 text-amber-500 p-3.5 rounded-2xl shrink-0"><Sparkles size={22} /></div>
                <div>
                  <div className="font-extrabold text-2xl text-brand-dark dark:text-white leading-tight">Instant</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono mt-0.5">AI Copilot Editing</div>
                </div>
              </div>
            </div>

            {/* BENTO GRID SELECTOR */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left mt-6">
              {[
                {
                  cat: ResumeCategory.ENTRY_LEVEL,
                  title: 'Graduate & Entry',
                  subtitle: 'Kickstart Your Career',
                  icon: <GraduationCap size={28} />,
                  bgColor: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300',
                  hoverColor: 'hover:border-indigo-500/40 hover:shadow-indigo-500/5 dark:hover:border-indigo-500/60',
                  badge: 'Fresh Talent',
                  desc: 'Structured to highlight educational milestones, academic matrices, internship highlights, and skills.'
                },
                {
                  cat: ResumeCategory.MID_LEVEL,
                  title: 'Experienced Professional',
                  subtitle: 'Fast-Track Career Growth',
                  icon: <Briefcase size={28} />,
                  bgColor: 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300',
                  hoverColor: 'hover:border-blue-500/40 hover:shadow-blue-500/5 dark:hover:border-blue-500/60',
                  badge: '2-5 Years Exp',
                  desc: 'Highlights company deliverables, structural business value, project highlights, and progression curves.'
                },
                {
                  cat: ResumeCategory.SENIOR,
                  title: 'Senior & Executive',
                  subtitle: 'Leadership & Mastery',
                  icon: <Award size={28} />,
                  bgColor: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300',
                  hoverColor: 'hover:border-emerald-500/40 hover:shadow-emerald-500/5 dark:hover:border-emerald-500/60',
                  badge: '5+ Years Exp',
                  desc: 'Crafted for managers and technical veterans. Showcases leadership scope, strategic value, and business metrics.'
                },
                {
                  cat: ResumeCategory.LEADERSHIP,
                  title: 'C-Suite Directors',
                  subtitle: 'Strategic Leadership',
                  icon: <Crown size={28} />,
                  bgColor: 'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300',
                  hoverColor: 'hover:border-amber-500/40 hover:shadow-amber-500/5 dark:hover:border-amber-500/60',
                  badge: 'Boardroom Scale',
                  desc: 'Sophisticated executive layouts. Accentuates board directives, organizational turnarounds, and governance.'
                },
                {
                  cat: ResumeCategory.TECHNICAL,
                  title: 'Technical Experts',
                  subtitle: 'Code, Design & Infrastructure',
                  icon: <Cpu size={28} />,
                  bgColor: 'bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-300',
                  hoverColor: 'hover:border-cyan-500/40 hover:shadow-cyan-500/5 dark:hover:border-cyan-500/60',
                  badge: 'Tech-Optimized',
                  desc: 'Features clean, highly dense multi-column maps for coding structures, infrastructure tools, and live work links.'
                },
                {
                  cat: ResumeCategory.CREATIVE,
                  title: 'Creative Specialists',
                  subtitle: 'Visuals & Design Expression',
                  icon: <Layers size={28} />,
                  bgColor: 'bg-pink-500/10 text-pink-600 dark:bg-pink-500/20 dark:text-pink-300',
                  hoverColor: 'hover:border-pink-500/40 hover:shadow-pink-500/5 dark:hover:border-pink-500/60',
                  badge: 'Asymmetric Stylist',
                  desc: 'Stated, artistic, and visually high-concept formats showing campaigns, portfolios, and exhibition histories.'
                },
              ].map((meta, i) => (
                <button 
                  key={i} 
                  onClick={() => handleCategorySelect(meta.cat)} 
                  className={`group relative bg-white dark:bg-gray-800/85 p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800/60 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col items-start text-left shrink-0 ${meta.hoverColor}`}
                >
                  <div className="absolute top-6 right-6 text-[10px] font-black uppercase tracking-wider bg-gray-100 dark:bg-gray-700/80 px-3 py-1 rounded-full text-gray-500 dark:text-gray-400">
                    {meta.badge}
                  </div>
                  <div className={`h-14 w-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${meta.bgColor}`}>
                    {meta.icon}
                  </div>
                  <div className="text-xs font-bold text-brand-purple uppercase tracking-widest font-mono mb-1">{meta.subtitle}</div>
                  <h3 className="text-2xl font-black text-brand-dark dark:text-white group-hover:text-brand-purple transition-colors mb-3 pr-20 leading-tight">{meta.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mt-1 flex-grow">{meta.desc}</p>
                  
                  {/* Footer Arrow Action Indicators */}
                  <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-brand-purple select-none opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                    Browse Templates <ChevronRight size={14} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'TEMPLATE' && selectedCategory && (
          <TemplateGallery category={selectedCategory} onSelect={handleTemplateSelect} onBack={() => setStep('CATEGORY')} />
        )}

        {step === 'FORM' && schema && (
          <DynamicForm 
            placeholders={schema.placeholders} 
            onSubmit={handleFormSubmit} 
            isGenerating={generatingResume} 
            onBack={() => setStep('TEMPLATE')} 
            initialData={userData}
            onChange={(data) => setUserData(data)}
          />
        )}

        {step === 'PREVIEW' && (
          <div className="animate-fade-in-up">
            {/* Control Strip */}
            <div className="glass-panel flex flex-col xl:flex-row justify-between items-center mb-8 gap-4 p-4 rounded-[2rem] shadow-lg sticky top-24 z-30 border border-gray-100 dark:border-gray-800/60">
              <div className="flex items-center gap-4 pl-4">
                <div className="bg-brand-purple/10 p-2 rounded-full text-brand-purple"><CheckCircle2 size={24} /></div>
                <div>
                  <h2 className="text-lg font-black tracking-tight text-brand-dark dark:text-white">Design & Text Editor Active</h2>
                  <p className="text-[10px] font-mono font-black uppercase text-brand-purple">Click content inside resume to edit directly</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-full">
                  <button onClick={handleUndo} disabled={historyIndex <= 0} className="p-3 hover:bg-white dark:hover:bg-gray-700 rounded-full transition-all disabled:opacity-20 text-gray-500 dark:text-gray-400" title="Undo change"><Undo size={16} /></button>
                  <button onClick={handleRedo} disabled={historyIndex >= history.length - 1} className="p-3 hover:bg-white dark:hover:bg-gray-700 rounded-full transition-all disabled:opacity-20 text-gray-500 dark:text-gray-400" title="Redo change"><Redo size={16} /></button>
                </div>
                <button 
                  onClick={handleRegenerate} 
                  disabled={generatingResume}
                  className="px-5 py-3 bg-white hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 text-brand-dark dark:text-white rounded-full text-sm font-bold shadow-sm transition-all flex items-center gap-2 border border-gray-100 dark:border-gray-800"
                >
                  <RefreshCw size={14} className={generatingResume ? 'animate-spin' : ''} /> Re-Generate
                </button>
                <button onClick={() => setStep('TEMPLATE')} className="px-5 py-3 bg-white hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 text-brand-dark dark:text-white rounded-full text-sm font-bold shadow-sm transition-all flex items-center gap-2 border border-gray-100 dark:border-gray-800">
                  <Palette size={14} /> Structural Styles
                </button>
                <div className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-full">
                  <button onClick={handleDownload} disabled={downloading} className="px-6 py-3 bg-brand-dark hover:bg-black text-white dark:bg-brand-purple dark:hover:bg-brand-purpleDark rounded-full text-sm font-bold shadow-lg transition-all flex items-center gap-2">
                    {downloading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Download size={18} />} Export PDF
                  </button>
                </div>
              </div>
            </div>

            {/* 3 COLUMN Fig-SaaS Layout */}
            <div className="flex flex-col xl:flex-row h-[calc(100vh-210px)] gap-8">
              
              {/* LEFT: Designer Studio / ATS Panel */}
              <div className="w-full xl:w-80 shrink-0 flex flex-col bg-white dark:bg-gray-800/90 border border-gray-100 dark:border-gray-800 shadow-xl rounded-[2rem] overflow-hidden">
                 {/* Tab selectors */}
                 <div className="flex border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/30">
                   <button 
                     onClick={() => setStudioTab('style')} 
                     className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all ${studioTab === 'style' ? 'border-brand-purple text-brand-purple bg-white dark:bg-gray-800' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                   >
                     <Sliders size={14} /> Style Preset
                   </button>
                   <button 
                     onClick={() => setStudioTab('ats')} 
                     className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all ${studioTab === 'ats' ? 'border-brand-purple text-brand-purple bg-white dark:bg-gray-800' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                   >
                     <BarChart3 size={14} /> ATS Optimizer
                   </button>
                 </div>

                 {/* Studio content space */}
                 <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
                   {studioTab === 'style' ? (
                     <div className="space-y-6">
                       {/* Color palette */}
                       <div>
                         <h4 className="text-xs font-extrabold uppercase text-gray-400 dark:text-gray-500 tracking-wider mb-2.5 font-mono">Accent Hue</h4>
                         <div className="grid grid-cols-4 gap-2.5">
                           {ACCENT_PALETTES.map((color) => (
                             <button
                               key={color.hex}
                               onClick={() => setAccentColor(color.hex)}
                               className={`h-10 rounded-xl transition-all relative flex items-center justify-center border-2 ${accentColor === color.hex ? 'border-brand-purple scale-110 shadow-sm' : 'border-transparent hover:scale-105'}`}
                               style={{ backgroundColor: color.hex }}
                               title={color.name}
                             >
                               {accentColor === color.hex && (
                                 <Check size={16} className={`text-white drop-shadow stroke-[3.5] pointer-events-none`} />
                               )}
                             </button>
                           ))}
                         </div>
                       </div>

                       {/* Typography styles */}
                       <div className="border-t border-gray-100 dark:border-gray-800 pt-5">
                         <h4 className="text-xs font-extrabold uppercase text-gray-400 dark:text-gray-500 tracking-wider mb-2.5 font-mono">Typography Family</h4>
                         <div className="space-y-2">
                           {TYPOGRAPHY_STYLES.map((t) => (
                             <button
                               key={t.id}
                               onClick={() => setTypography(t.id)}
                               className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                                 typography === t.id 
                                   ? 'bg-brand-purple/5 border-brand-purple text-brand-purple dark:bg-brand-purple/10 dark:border-brand-purpleLight dark:text-white' 
                                   : 'bg-transparent border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/30 text-gray-700 dark:text-gray-300'
                               }`}
                             >
                               <div>
                                 <div className="text-xs font-extrabold leading-tight">{t.name}</div>
                                 <div className="text-[10px] text-gray-400 mt-0.5">{t.desc}</div>
                               </div>
                               {typography === t.id && <div className="h-5 w-5 rounded-full bg-brand-purple text-white flex items-center justify-center shrink-0"><Check size={11} className="stroke-[3]" /></div>}
                             </button>
                           ))}
                         </div>
                       </div>

                       {/* Spacing profile */}
                       <div className="border-t border-gray-100 dark:border-gray-800 pt-5">
                         <h4 className="text-xs font-extrabold uppercase text-gray-400 dark:text-gray-500 tracking-wider mb-2.5 font-mono">Layout Density</h4>
                         <div className="space-y-2">
                           {SPACING_PROFILES.map((s) => (
                             <button
                               key={s.id}
                               onClick={() => setSpacing(s.id)}
                               className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                                 spacing === s.id 
                                   ? 'bg-brand-purple/5 border-brand-purple text-brand-purple dark:bg-brand-purple/10 dark:border-brand-purpleLight dark:text-white' 
                                   : 'bg-transparent border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/30 text-gray-700 dark:text-gray-300'
                               }`}
                             >
                               <div>
                                 <div className="text-xs font-extrabold leading-tight">{s.name}</div>
                                 <div className="text-[10px] text-gray-400 mt-0.5">{s.desc}</div>
                               </div>
                               {spacing === s.id && <div className="h-5 w-5 rounded-full bg-brand-purple text-white flex items-center justify-center shrink-0"><Check size={11} className="stroke-[3]" /></div>}
                             </button>
                           ))}
                         </div>
                       </div>
                     </div>
                   ) : (
                     <div className="space-y-6 animate-fade-in">
                       {/* Circular Score Gauge */}
                       {(() => {
                         const { score, items } = calculateATSScore(userData);
                         return (
                           <div className="space-y-5">
                             <div className="bg-gray-50/50 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800 p-5 rounded-2xl text-center">
                               <div className="relative inline-flex items-center justify-center mb-2.5">
                                 {/* Circular Progress Meter */}
                                 <svg className="w-24 h-24 transform -rotate-90">
                                   <circle cx="48" cy="48" r="40" className="stroke-gray-200 dark:stroke-gray-700" strokeWidth="6" fill="transparent" />
                                   <circle cx="48" cy="48" r="40" className="stroke-brand-purple" strokeWidth="6" strokeDasharray={251.2} strokeDashoffset={251.2 - (251.2 * score) / 100} strokeLinecap="round" fill="transparent" />
                                 </svg>
                                 <div className="absolute text-xl font-mono font-black text-brand-dark dark:text-white">{score}%</div>
                               </div>
                               <h5 className="font-bold text-sm leading-tight text-brand-dark dark:text-white">ATS Quality Benchmark</h5>
                               <p className="text-[10px] text-gray-400 mt-1 max-w-[200px] mx-auto">Score is computed dynamically from content depth and demographic compliance parameters.</p>
                             </div>

                             {/* Checklist Items */}
                             <div className="space-y-3">
                               <h4 className="text-[10px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-wider font-mono">Structural Checks</h4>
                               {items.map((item, idx) => (
                                 <div 
                                   key={idx} 
                                   className={`flex items-start gap-3 p-3.5 rounded-xl border border-dashed transition-colors ${
                                     item.done 
                                       ? 'border-emerald-500/10 bg-emerald-500/[0.02] dark:bg-emerald-500/[0.04]' 
                                       : 'border-yellow-500/10 bg-yellow-500/[0.01] dark:bg-yellow-500/[0.02]'
                                   }`}
                                 >
                                   <div className={`mt-0.5 shrink-0 ${item.done ? 'text-emerald-500' : 'text-yellow-500'}`}>
                                     {item.done ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
                                   </div>
                                   <div>
                                     <div className={`text-xs font-bold leading-tight ${item.done ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-700 dark:text-gray-300'}`}>{item.label}</div>
                                     <div className="text-[10px] text-gray-400 mt-0.5 leading-normal">{item.desc}</div>
                                   </div>
                                 </div>
                               ))}
                             </div>
                           </div>
                         );
                       })()}
                     </div>
                   )}
                 </div>
              </div>

              {/* CENTER: Canvas */}
              <div className="flex-1 bg-gray-200/50 dark:bg-black/30 rounded-[2.5rem] p-4 md:p-12 overflow-auto flex flex-col items-center shadow-inner relative custom-scrollbar">
                <div 
                  className="bg-white shadow-2xl transition-transform origin-top mb-12 shrink-0 rounded-sm" 
                  style={{ 
                    width: `794px`, 
                    height: `auto`, 
                    minHeight: '1123px', 
                    transform: `scale(${zoomLevel})` 
                  }}
                >
                  <iframe ref={iframeRef} title="resume-canvas" srcDoc={previewHtml} className="w-full h-full border-0 min-h-[1123px]" />
                </div>
                
                {/* Floating scale controls */}
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 glass-panel p-1.5 rounded-full flex gap-3.5 shadow-2xl border border-white/20 items-center z-40 backdrop-blur-md">
                  <button onClick={() => setZoomLevel(z => Math.max(z - 0.1, 0.4))} className="p-2.5 hover:bg-white dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full transition-all active:scale-90"><ZoomOut size={16} /></button>
                  <span className="text-xs font-mono font-bold w-12 text-center text-gray-700 dark:text-gray-300">{(zoomLevel * 100).toFixed(0)}%</span>
                  <button onClick={() => setZoomLevel(z => Math.min(z + 0.1, 1.4))} className="p-2.5 hover:bg-white dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full transition-all active:scale-90"><ZoomIn size={16} /></button>
                </div>
              </div>

              {/* RIGHT: AI Chat companion */}
              <div className="xl:w-96 shrink-0"><ChatPanel currentHtml={finalHtml} suggestions={suggestions} onUpdateHtml={handleUpdateHtml} isMobile={isMobile} /></div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
