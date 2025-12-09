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
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading state for skeleton effect
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [category]);

  return (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
        <div>
          <h2 className="text-4xl font-extrabold text-brand-dark dark:text-white mb-2 flex items-center gap-2">
            {category} <span className="text-brand-purple text-2xl">●</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Pick a style that fits your vibe.</p>
        </div>
        <button 
          onClick={onBack} 
          className="px-6 py-2 rounded-full border-2 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-bold hover:border-brand-purple hover:text-brand-purple dark:hover:border-brand-purple dark:hover:text-brand-purple transition-all transform hover:scale-105"
        >
          Change Category
        </button>
      </div>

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
          : filteredTemplates.map((template, idx) => (
              <div 
                key={template.id} 
                className="group flex flex-col bg-white dark:bg-gray-800 rounded-3xl border-2 border-transparent hover:border-brand-purple/30 dark:hover:border-brand-purple/50 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 hover:rotate-1"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Scaled Preview Thumbnail (A4 Ratio) */}
                <div className="w-full aspect-[210/297] relative bg-gray-100 dark:bg-gray-900 overflow-hidden">
                   <ResumePreview html={injectMockData(template.htmlContent)} />
                   
                   {/* Overlay on Hover */}
                   <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 z-10">
                     <button 
                      onClick={() => setPreviewTemplate(template)}
                      className="bg-white text-brand-dark px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-ivory shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:scale-105"
                     >
                       <Eye size={18} /> Quick Look
                     </button>
                     <button 
                      onClick={() => onSelect(template)}
                      className="bg-brand-purple text-white px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-brand-purpleDark shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75 hover:scale-105"
                     >
                       <Sparkles size={18} /> Select This
                     </button>
                   </div>
                </div>
                
                <div className="p-6 bg-white dark:bg-gray-800 relative z-20 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-xl text-brand-dark dark:text-white group-hover:text-brand-purple transition-colors">{template.name}</h3>
                    {template.designKeywords && (
                      <div className="flex gap-1 flex-wrap justify-end">
                        {template.designKeywords.slice(0, 1).map(k => (
                          <span key={k} className="text-[10px] uppercase font-bold text-brand-purple bg-brand-purple/10 px-2 py-1 rounded-full">{k}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3 leading-relaxed font-body">{template.description}</p>
                </div>
              </div>
            ))
        }
      </div>

      {/* Full Screen Preview Modal */}
      {previewTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 animate-fade-in">
          <div className="absolute inset-0 bg-brand-dark/90 backdrop-blur-md" onClick={() => setPreviewTemplate(null)}></div>
          
          <div className="bg-white dark:bg-gray-800 w-full max-w-6xl h-[95vh] rounded-[2rem] flex flex-col shadow-2xl overflow-hidden animate-scale-in transform transition-all relative z-10 border border-white/10">
            <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 flex-shrink-0">
              <div>
                <h3 className="font-bold text-2xl text-brand-dark dark:text-white">{previewTemplate.name}</h3>
                <span className="text-xs text-brand-purple font-bold uppercase tracking-wide bg-brand-purple/10 px-2 py-1 rounded-md">Full Preview</span>
              </div>
              <div className="flex gap-3">
                 <button 
                  onClick={() => onSelect(previewTemplate)}
                  className="bg-brand-purple text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-brand-purpleDark hover:shadow-lg hover:shadow-brand-purple/30 transition-all transform hover:scale-105 flex items-center gap-2"
                >
                  <Check size={18} /> Use Template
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