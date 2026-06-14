import React, { useState, useEffect, useRef } from 'react';
import { ResumeCategory, Template } from '../types';
import { TEMPLATES, MOCK_PREVIEW_DATA } from '../constants';
import { X, Eye, Check, Sparkles, AlertCircle } from 'lucide-react';

interface TemplateGalleryProps {
  category: ResumeCategory;
  onSelect: (template: Template) => void;
  onBack: () => void;
}

// Logic to inject mock data for the preview
const injectMockData = (html: string) => {
  let preview = html;
  Object.keys(MOCK_PREVIEW_DATA).forEach(key => {
    const regex = new RegExp(`{{${key}}}`, 'g');
    preview = preview.replace(regex, MOCK_PREVIEW_DATA[key]);
  });
  // Clean up remaining handlebars
  preview = preview.replace(/{{.*?}}/g, '');
  return preview;
};

// --- SCALED PREVIEW COMPONENT ---
// Renders the resume content in an iframe scaled to fit the container
const ResumePreview = ({ html, className = "" }: { html: string, className?: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.2);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const { width, height } = containerRef.current.getBoundingClientRect();
      const A4_WIDTH = 794;
      const A4_HEIGHT = 1123;
      
      // Calculate scales
      const scaleX = width / A4_WIDTH;
      const scaleY = height / A4_HEIGHT;
      
      // Use the smaller scale to ensure the entire page fits (Contain)
      // Multiply by 0.95 to add a tiny visual margin/breathing room
      setScale(Math.min(scaleX, scaleY) * 0.95);
    };

    updateScale();
    // Use ResizeObserver to handle window resizing or modal animations
    const observer = new ResizeObserver(updateScale);
    if (containerRef.current) observer.observe(containerRef.current);
    
    return () => observer.disconnect();
  }, []);

  // Delay showing to prevent flash of unscaled content
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={containerRef} className={`w-full h-full flex items-center justify-center overflow-hidden bg-gray-100 dark:bg-gray-800/50 ${className}`}>
      <div 
        className={`bg-white shadow-lg transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        style={{
          width: '794px',
          height: '1123px',
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          flexShrink: 0,
        }}
      >
        <iframe 
          title="resume-preview"
          srcDoc={html} 
          className="w-full h-full border-0 pointer-events-none select-none"
          tabIndex={-1}
          scrolling="no"
        />
      </div>
    </div>
  );
};

const TemplateGallery: React.FC<TemplateGalleryProps> = ({ category, onSelect, onBack }) => {
  const filteredTemplates = TEMPLATES.filter(t => t.category === category);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLayout, setSelectedLayout] = useState("All");
  const [selectedVibe, setSelectedVibe] = useState("All");
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading state for skeleton effect
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 450);
    return () => clearTimeout(timer);
  }, [category]);

  // Extract unique layouts from the filtered templates for dynamic filter list
  const layoutStyles = ["All", ...Array.from(new Set(filteredTemplates.map(t => t.layoutStyle).filter(Boolean)))];
  
  // Extract unique vibes/keywords from the filtered templates
  const vibeStyles = ["All", ...Array.from(new Set(filteredTemplates.flatMap(t => t.designKeywords || []).filter(Boolean)))];

  // Apply search and dynamic filters
  const finalFiltered = filteredTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (template.designKeywords && template.designKeywords.some(k => k.toLowerCase().includes(searchTerm.toLowerCase())));
    const matchesLayout = selectedLayout === "All" || template.layoutStyle === selectedLayout;
    const matchesVibe = selectedVibe === "All" || (template.designKeywords && template.designKeywords.includes(selectedVibe));
    
    return matchesSearch && matchesLayout && matchesVibe;
  });

  return (
    <div className="animate-fade-in-up font-body">
      {/* Dynamic Header */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between mb-10 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold bg-brand-purple/10 text-brand-purple dark:bg-brand-purple/20 dark:text-brand-purpleLight px-3 py-1 rounded-full uppercase tracking-widest font-mono">STEP 02 : CHOOSE LAYOUT</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark dark:text-white tracking-tight flex items-center gap-3">
            {category} <span className="text-brand-purple animate-pulse">●</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium text-base mt-1">Select a polished resume structure to build from.</p>
        </div>
        <button 
          onClick={onBack} 
          className="xl:self-end px-6 py-3 rounded-full border-2 border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 font-bold hover:border-brand-purple hover:text-brand-purple dark:hover:border-brand-purple dark:hover:text-brand-purpleLight transition-all transform hover:scale-105 shadow-sm active:scale-95 flex items-center gap-2"
        >
          &larr; Change Category
        </button>
      </div>

      {/* FILTER PANEL - PREMIUM INTERACTIVE BOARD */}
      <div className="glass-panel p-6 rounded-[2rem] shadow-xl mb-10 border border-gray-100 dark:border-gray-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/5 rounded-full blur-xl pointer-events-none"></div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Real-time Search */}
          <div className="lg:col-span-4 relative">
            <label className="block text-xs font-bold uppercase text-gray-400 dark:text-gray-500 mb-2 font-mono tracking-wider">Search Layouts</label>
            <div className="relative">
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search templates, vibes, colors..."
                className="w-full pl-5 pr-11 py-3 bg-gray-50 dark:bg-gray-900/40 text-brand-dark dark:text-white placeholder-gray-400 dark:placeholder-gray-600 rounded-2xl border-0 focus:ring-2 focus:ring-brand-purple font-medium outline-none transition-all shadow-sm"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                {searchTerm ? (
                  <button onClick={() => setSearchTerm("")} className="hover:text-brand-purple p-1">&times;</button>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                )}
              </div>
            </div>
          </div>

          {/* Layout Structure Select */}
          <div className="lg:col-span-4">
            <label className="block text-xs font-bold uppercase text-gray-400 dark:text-gray-500 mb-2 font-mono tracking-wider font-bold">Layout Style</label>
            <div className="flex flex-wrap gap-1.5">
              {layoutStyles.slice(0, 5).map((layout) => (
                <button
                  key={layout}
                  onClick={() => setSelectedLayout(layout)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedLayout === layout 
                      ? "bg-brand-purple text-white shadow-md shadow-brand-purple/20" 
                      : "bg-gray-50/50 dark:bg-gray-900/30 hover:bg-gray-100 dark:hover:bg-gray-900/50 text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {layout === "All" ? "All Layouts" : layout}
                </button>
              ))}
            </div>
          </div>

          {/* Design Vibe Tags Select */}
          <div className="lg:col-span-4">
            <label className="block text-xs font-bold uppercase text-gray-400 dark:text-gray-500 mb-2 font-mono tracking-wider">Design Sentiment</label>
            <div className="flex flex-wrap gap-1.5">
              {vibeStyles.slice(0, 6).map((vibe) => (
                <button
                  key={vibe}
                  onClick={() => setSelectedVibe(vibe)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedVibe === vibe 
                      ? "bg-brand-purple text-white shadow-md shadow-brand-purple/20" 
                      : "bg-gray-50/50 dark:bg-gray-900/30 hover:bg-gray-100 dark:hover:bg-gray-900/50 text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {vibe === "All" ? "All Vibes" : vibe}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid rendering */}
      {finalFiltered.length === 0 && !isLoading ? (
        <div className="glass-panel text-center py-20 px-6 rounded-[2.5rem] border border-dashed border-gray-200 dark:border-gray-800">
          <AlertCircle className="mx-auto text-brand-purple mb-4 animate-bounce" size={40} />
          <h3 className="text-2xl font-bold mb-2">No layouts match your criteria</h3>
          <p className="text-gray-500 max-w-md mx-auto mb-6">Try clearing your search keyword or adjusting your layout and design filter choices.</p>
          <button 
            onClick={() => { setSearchTerm(""); setSelectedLayout("All"); setSelectedVibe("All"); }}
            className="bg-brand-purple text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-brand-purple/25 hover:bg-brand-purpleDark hover:-translate-y-0.5 transition-all"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading 
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm h-[500px] animate-pulse">
                  <div className="h-[400px] w-full bg-gray-200 dark:bg-gray-700"></div>
                  <div className="p-6 space-y-3">
                    <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                    <div className="h-4 w-full bg-gray-100 dark:bg-gray-700 rounded-full"></div>
                  </div>
                </div>
              ))
            : finalFiltered.map((template, idx) => (
                <div 
                  key={template.id} 
                  className="group flex flex-col bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 hover:glow-border"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  {/* Scaled Preview Thumbnail (A4 Ratio) */}
                  <div className="relative w-full aspect-[210/297] bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 overflow-hidden">
                     <ResumePreview html={injectMockData(template.htmlContent)} />
                     
                     {/* Overlay on Hover */}
                     <div className="absolute inset-0 bg-brand-dark/55 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3.5 z-10">
                       <button 
                        onClick={() => setPreviewTemplate(template)}
                        className="bg-white text-brand-dark px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-ivory shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:scale-105"
                       >
                         <Eye size={18} /> Deep Look
                       </button>
                       <button 
                        onClick={() => onSelect(template)}
                        className="bg-brand-purple text-white px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-brand-purpleDark shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-70 hover:scale-105"
                       >
                         <Sparkles size={18} /> Select & Generate
                       </button>
                     </div>
                  </div>
                  
                  {/* Bottom Stats */}
                  <div className="p-6 bg-white dark:bg-gray-800 relative z-20 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-bold text-xl text-brand-dark dark:text-white group-hover:text-brand-purple transition-all leading-snug">{template.name}</h3>
                        <p className="text-[11px] text-gray-400 font-mono mt-0.5">{template.layoutStyle || "Single Column"}</p>
                      </div>
                      <div className="flex flex-wrap gap-1 items-center justify-end">
                        {template.designKeywords && template.designKeywords.slice(0, 2).map(k => (
                          <span key={k} className="text-[10px] uppercase font-bold text-brand-purple bg-brand-purple/10 px-2.5 py-1 rounded-lg">{k}</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed font-body mt-2 flex-grow">{template.description}</p>
                  </div>
                </div>
              ))
          }
        </div>
      )}

      {/* Full Screen Preview Modal */}
      {previewTemplate && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8 animate-fade-in font-body">
          <div className="absolute inset-0 bg-brand-dark/90 backdrop-blur-md" onClick={() => setPreviewTemplate(null)}></div>
          
          <div className="bg-white dark:bg-gray-800 w-full max-w-6xl h-[95vh] rounded-[2rem] flex flex-col shadow-2xl overflow-hidden animate-scale-in transform transition-all relative z-10 border border-white/10">
            <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 flex-shrink-0">
              <div>
                <h3 className="font-bold text-2xl text-brand-dark dark:text-white flex items-center gap-2">
                  {previewTemplate.name}
                  <span className="text-xs text-brand-purple font-mono uppercase bg-brand-purple/10 px-2 py-0.5 rounded ml-2">High Definition</span>
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">{previewTemplate.description}</p>
              </div>
              <div className="flex items-center gap-3">
                 <button 
                  onClick={() => onSelect(previewTemplate)}
                  className="bg-brand-purple text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-brand-purpleDark hover:shadow-lg hover:shadow-brand-purple/30 transition-all transform hover:scale-105 flex items-center gap-2"
                >
                  <Check size={18} /> Choose Layout
                </button>
                <button 
                  onClick={() => setPreviewTemplate(null)}
                  className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            
            <div className="flex-1 bg-gray-50 dark:bg-black/50 overflow-hidden relative flex items-center justify-center p-4 md:p-8">
               {/* Resizable Preview Container */}
               <div className="w-full h-full max-w-[800px] relative">
                  <ResumePreview html={injectMockData(previewTemplate.htmlContent)} />
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateGallery;