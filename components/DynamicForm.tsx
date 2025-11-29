import React, { useState } from 'react';
import { Placeholder, PlaceholderType, UserFormData } from '../types';
import { Plus, Trash2, ArrowLeft, Wand2 } from 'lucide-react';

interface DynamicFormProps {
  placeholders: Placeholder[];
  onSubmit: (data: UserFormData) => void;
  isGenerating: boolean;
  onBack: () => void;
}

const DynamicForm: React.FC<DynamicFormProps> = ({ placeholders, onSubmit, isGenerating, onBack }) => {
  const [formData, setFormData] = useState<UserFormData>({});

  const handleChange = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  // Helper for List types
  const handleListAdd = (key: string) => {
    const current = formData[key] || [];
    setFormData(prev => ({ ...prev, [key]: [...current, ""] }));
  };

  const handleListChange = (key: string, index: number, value: string) => {
    const current = [...(formData[key] || [])];
    current[index] = value;
    setFormData(prev => ({ ...prev, [key]: current }));
  };

  const handleListRemove = (key: string, index: number) => {
    const current = [...(formData[key] || [])];
    current.splice(index, 1);
    setFormData(prev => ({ ...prev, [key]: current }));
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-in-up relative z-10">
      <div className="glass-panel rounded-[2rem] shadow-xl overflow-hidden transition-theme">
        <div className="bg-brand-purple/5 dark:bg-brand-purple/10 p-8 border-b border-brand-purple/10">
          <h2 className="text-3xl font-extrabold text-brand-dark dark:text-white">Tell us about yourself</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2 font-medium">The AI will magically format this into your chosen design.</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="p-8 space-y-8">
          {placeholders.map((p, idx) => {
            // Render based on type
            if (p.type === PlaceholderType.LIST) {
              const listItems = formData[p.key] || [""]; // Start with one empty item
              return (
                <div key={p.key} className="border-t border-dashed border-gray-200 dark:border-gray-700 pt-6 animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                  <div className="flex justify-between items-end mb-4">
                    <div>
                      <label className="block text-sm font-bold text-brand-dark dark:text-gray-200 uppercase tracking-wide">
                        {p.label} {p.required && <span className="text-brand-purple">*</span>}
                      </label>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-body">{p.helper_text || "Add items one by one. The AI will format them."}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {listItems.map((item: string, listIdx: number) => (
                      <div key={listIdx} className="flex gap-2 animate-slide-in-right group">
                        <textarea
                          className="w-full p-4 border-2 border-transparent bg-ivory text-gray-900 dark:bg-gray-800 dark:text-white rounded-2xl focus:border-brand-purple focus:ring-0 text-sm min-h-[80px] resize-y shadow-inner font-body transition-all"
                          placeholder={`Entry ${listIdx + 1}...`}
                          value={item}
                          onChange={(e) => handleListChange(p.key, listIdx, e.target.value)}
                        />
                        <button
                          type="button"
                          onClick={() => handleListRemove(p.key, listIdx)}
                          className="text-red-400 hover:text-red-600 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 p-3 rounded-xl transition-all self-start mt-1 opacity-50 group-hover:opacity-100"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => handleListAdd(p.key)}
                      className="text-brand-purple dark:text-brand-purpleLight text-sm font-bold flex items-center gap-2 hover:bg-brand-purple/10 px-5 py-3 rounded-full transition-colors mt-2"
                    >
                      <Plus size={16} /> Add Another Item
                    </button>
                  </div>
                </div>
              );
            }

            if (p.type === PlaceholderType.LONG_TEXT) {
              return (
                <div key={p.key} className="animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                  <label className="block text-sm font-bold text-brand-dark dark:text-gray-200 mb-2 uppercase tracking-wide">
                    {p.label} {p.required && <span className="text-brand-purple">*</span>}
                  </label>
                  <textarea
                    required={p.required}
                    className="w-full p-5 border-2 border-transparent bg-ivory text-gray-900 dark:bg-gray-800 dark:text-white rounded-2xl focus:border-brand-purple focus:ring-0 min-h-[140px] shadow-inner font-body transition-all"
                    placeholder={p.helper_text}
                    onChange={(e) => handleChange(p.key, e.target.value)}
                  />
                </div>
              );
            }

            // Default Short Text
            return (
              <div key={p.key} className="animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                <label className="block text-sm font-bold text-brand-dark dark:text-gray-200 mb-2 uppercase tracking-wide">
                  {p.label} {p.required && <span className="text-brand-purple">*</span>}
                </label>
                <input
                  type="text"
                  required={p.required}
                  className="w-full p-4 border-2 border-transparent bg-ivory text-gray-900 dark:bg-gray-800 dark:text-white rounded-full focus:border-brand-purple focus:ring-0 shadow-inner font-body transition-all"
                  placeholder={p.helper_text}
                  onChange={(e) => handleChange(p.key, e.target.value)}
                />
              </div>
            );
          })}

          <div className="flex gap-4 pt-8 border-t border-dashed border-gray-200 dark:border-gray-700 mt-8 sticky bottom-0 bg-white/80 dark:bg-brand-dark/80 backdrop-blur-md pb-4 z-20 rounded-b-[2rem]">
            <button
              type="button"
              onClick={onBack}
              className="px-8 py-4 rounded-full text-gray-600 dark:text-gray-300 font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2 transform hover:scale-105"
            >
              <ArrowLeft size={20} /> Back
            </button>
            <button
              type="submit"
              disabled={isGenerating}
              className={`flex-1 px-8 py-4 rounded-full text-white font-bold bg-gradient-to-r from-brand-purple to-brand-purpleDark hover:to-purple-900 shadow-lg hover:shadow-brand-purple/40 transition-all flex justify-center items-center gap-3 transform hover:scale-[1.02] ${isGenerating ? 'opacity-90 cursor-not-allowed' : ''}`}
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating Resume...
                </>
              ) : (
                <>
                  <Wand2 size={20} /> Generate Resume
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DynamicForm;