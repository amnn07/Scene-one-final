import React, { useState, useEffect } from 'react';
import { Placeholder, PlaceholderType, UserFormData } from '../types';
import { Plus, Trash2, ArrowLeft, Wand2, GripVertical, Calendar, Building2, GraduationCap, Briefcase, Code, Link as LinkIcon } from 'lucide-react';

interface DynamicFormProps {
  placeholders: Placeholder[];
  onSubmit: (data: UserFormData) => void;
  isGenerating: boolean;
  onBack: () => void;
}

const DynamicForm: React.FC<DynamicFormProps> = ({ placeholders, onSubmit, isGenerating, onBack }) => {
  const [formData, setFormData] = useState<UserFormData>({});
  const [augmentedPlaceholders, setAugmentedPlaceholders] = useState<Placeholder[]>([]);

  // Initialize and inject Projects section if missing
  useEffect(() => {
    let newPlaceholders = [...placeholders];
    const hasProjects = newPlaceholders.some(p => p.key === 'projects_list');
    
    // Inject Projects list if it doesn't exist, usually before skills or at the end
    if (!hasProjects) {
      const skillsIndex = newPlaceholders.findIndex(p => p.key === 'skills_list');
      const projectPlaceholder: Placeholder = {
        key: 'projects_list',
        label: 'Projects',
        type: PlaceholderType.LIST,
        required: false,
        helper_text: 'Showcase your personal or professional projects.'
      };
      
      if (skillsIndex !== -1) {
        newPlaceholders.splice(skillsIndex, 0, projectPlaceholder);
      } else {
        newPlaceholders.push(projectPlaceholder);
      }
    }
    setAugmentedPlaceholders(newPlaceholders);
  }, [placeholders]);

  const handleChange = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  // Structured List Handlers
  const handleStructuredAdd = (key: string, initialObject: any = {}) => {
    const current = formData[key] || [];
    setFormData(prev => ({ ...prev, [key]: [...current, initialObject] }));
  };

  const handleStructuredChange = (key: string, index: number, field: string, value: string) => {
    const current = [...(formData[key] || [])];
    if (!current[index]) current[index] = {};
    current[index] = { ...current[index], [field]: value };
    setFormData(prev => ({ ...prev, [key]: current }));
  };

  const handleListRemove = (key: string, index: number) => {
    const current = [...(formData[key] || [])];
    current.splice(index, 1);
    setFormData(prev => ({ ...prev, [key]: current }));
  };

  // Render Helpers
  const renderExperienceFields = (key: string, item: any, index: number) => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <Building2 className="absolute top-3.5 left-3.5 text-gray-400" size={16} />
          <input
            className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium"
            placeholder="Company Name"
            value={item.company || ''}
            onChange={(e) => handleStructuredChange(key, index, 'company', e.target.value)}
          />
        </div>
        <div className="relative">
          <Briefcase className="absolute top-3.5 left-3.5 text-gray-400" size={16} />
          <input
            className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium"
            placeholder="Job Title / Role"
            value={item.role || ''}
            onChange={(e) => handleStructuredChange(key, index, 'role', e.target.value)}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <div className="absolute top-3.5 left-3.5 text-gray-400 text-xs font-bold uppercase pointer-events-none">Start</div>
          <input
            type="date"
            className="w-full pl-16 pr-4 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium text-gray-600 dark:text-gray-300"
            value={item.startDate || ''}
            onChange={(e) => handleStructuredChange(key, index, 'startDate', e.target.value)}
          />
        </div>
        <div className="relative">
          <div className="absolute top-3.5 left-3.5 text-gray-400 text-xs font-bold uppercase pointer-events-none">End</div>
          <input
            type="date"
            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium text-gray-600 dark:text-gray-300"
            value={item.endDate || ''}
            onChange={(e) => handleStructuredChange(key, index, 'endDate', e.target.value)}
          />
        </div>
      </div>
      <textarea
        className="w-full p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium resize-y min-h-[80px]"
        placeholder="Responsibilities / Description..."
        value={item.description || ''}
        onChange={(e) => handleStructuredChange(key, index, 'description', e.target.value)}
      />
    </div>
  );

  const renderEducationFields = (key: string, item: any, index: number) => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <GraduationCap className="absolute top-3.5 left-3.5 text-gray-400" size={16} />
          <input
            className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium"
            placeholder="College / University Name"
            value={item.school || ''}
            onChange={(e) => handleStructuredChange(key, index, 'school', e.target.value)}
          />
        </div>
        <input
          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium"
          placeholder="Course / Degree"
          value={item.degree || ''}
          onChange={(e) => handleStructuredChange(key, index, 'degree', e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <div className="absolute top-3.5 left-3.5 text-gray-400 text-xs font-bold uppercase pointer-events-none">Start</div>
          <input
            type="date"
            className="w-full pl-16 pr-4 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium text-gray-600 dark:text-gray-300"
            value={item.startDate || ''}
            onChange={(e) => handleStructuredChange(key, index, 'startDate', e.target.value)}
          />
        </div>
        <div className="relative">
          <div className="absolute top-3.5 left-3.5 text-gray-400 text-xs font-bold uppercase pointer-events-none">End</div>
          <input
            type="date"
            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium text-gray-600 dark:text-gray-300"
            value={item.endDate || ''}
            onChange={(e) => handleStructuredChange(key, index, 'endDate', e.target.value)}
          />
        </div>
        <input
          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium"
          placeholder="CGPA / Grade"
          value={item.cgpa || ''}
          onChange={(e) => handleStructuredChange(key, index, 'cgpa', e.target.value)}
        />
      </div>
    </div>
  );

  const renderProjectFields = (key: string, item: any, index: number) => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <Code className="absolute top-3.5 left-3.5 text-gray-400" size={16} />
          <input
            className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium"
            placeholder="Project Name"
            value={item.name || ''}
            onChange={(e) => handleStructuredChange(key, index, 'name', e.target.value)}
          />
        </div>
        <div className="relative">
          <LinkIcon className="absolute top-3.5 left-3.5 text-gray-400" size={16} />
          <input
            className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium"
            placeholder="Project Link (Optional)"
            value={item.link || ''}
            onChange={(e) => handleStructuredChange(key, index, 'link', e.target.value)}
          />
        </div>
      </div>
      <input
        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium"
        placeholder="Tech Stack (e.g. React, Node.js, MongoDB)"
        value={item.tech || ''}
        onChange={(e) => handleStructuredChange(key, index, 'tech', e.target.value)}
      />
      <textarea
        className="w-full p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium resize-y min-h-[60px]"
        placeholder="Short Description..."
        value={item.description || ''}
        onChange={(e) => handleStructuredChange(key, index, 'description', e.target.value)}
      />
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up relative z-10 pb-20">
      <div className="glass-panel rounded-[2.5rem] shadow-2xl overflow-hidden transition-theme">
        {/* Header */}
        <div className="bg-white/50 dark:bg-gray-800/50 p-8 md:p-10 border-b border-gray-100 dark:border-gray-700 backdrop-blur-sm">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark dark:text-white tracking-tight">Tell us about yourself</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-3 text-lg font-medium">The AI will magically format this into your chosen design.</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="p-8 md:p-10 space-y-12">
          {augmentedPlaceholders.map((p, idx) => {
            
            // --- SKILLS (Special Handling: Single CSV Input) ---
            if (p.key === 'skills_list') {
              return (
                <div key={p.key} className="animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                  <label className="block text-lg font-bold text-brand-dark dark:text-gray-200 mb-3 lowercase">
                    {p.label}
                  </label>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 font-medium">
                    Enter your skills separated by commas (e.g. Python, Leadership, Adobe XD).
                  </p>
                  <div className="bg-white dark:bg-gray-800 p-2 rounded-[1.5rem] shadow-sm border border-gray-100 dark:border-gray-700">
                    <textarea
                      required={p.required}
                      className="w-full p-5 bg-gray-50 dark:bg-gray-900/50 text-brand-dark dark:text-white rounded-2xl border-0 focus:ring-2 focus:ring-brand-purple/50 min-h-[100px] resize-y font-body text-base leading-relaxed placeholder-gray-400"
                      placeholder="Python, SQL, React, Project Management..."
                      value={formData[p.key] || ''}
                      onChange={(e) => handleChange(p.key, e.target.value)}
                    />
                  </div>
                </div>
              );
            }

            // --- STRUCTURED LISTS (Experience, Education, Projects) ---
            if (['experience_list', 'education_list', 'projects_list'].includes(p.key)) {
              const listItems = formData[p.key] || [{}]; // Start with one empty object
              const isExperience = p.key === 'experience_list';
              const isEducation = p.key === 'education_list';
              const isProjects = p.key === 'projects_list';

              return (
                <div key={p.key} className="animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                  {/* Section Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <h3 className="text-2xl font-bold lowercase text-brand-dark dark:text-white tracking-tight">
                      {p.label}
                    </h3>
                    <span className="px-2.5 py-1 bg-brand-purple/10 text-brand-purple dark:bg-brand-purple/20 dark:text-brand-purpleLight rounded-md text-[10px] font-bold uppercase tracking-widest border border-brand-purple/10">
                      Multi-Add
                    </span>
                  </div>

                  {/* Cards Container */}
                  <div className="space-y-4">
                    {listItems.map((item: any, listIdx: number) => (
                      <div key={listIdx} className="group relative bg-white dark:bg-gray-800 p-2 rounded-[1.5rem] shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-300">
                        <div className="absolute top-6 left-4 text-gray-300 dark:text-gray-600 cursor-move opacity-0 group-hover:opacity-100 transition-opacity">
                           <GripVertical size={16} />
                        </div>
                        
                        <div className="pl-8 pr-2 py-4">
                           <div className="flex justify-between items-center mb-4 px-1">
                             <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                               {isExperience ? 'Job' : isEducation ? 'School' : 'Project'} {listIdx + 1}
                             </span>
                             <button
                                type="button"
                                onClick={() => handleListRemove(p.key, listIdx)}
                                className="text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-all opacity-0 group-hover:opacity-100"
                                title="Remove item"
                              >
                                <Trash2 size={16} />
                              </button>
                           </div>

                           {isExperience && renderExperienceFields(p.key, item, listIdx)}
                           {isEducation && renderEducationFields(p.key, item, listIdx)}
                           {isProjects && renderProjectFields(p.key, item, listIdx)}
                        </div>
                      </div>
                    ))}

                    {/* Dashed Add Button */}
                    <button
                      type="button"
                      onClick={() => handleStructuredAdd(p.key)}
                      className="w-full py-5 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-[1.5rem] flex items-center justify-center gap-2 text-gray-400 dark:text-gray-500 font-bold hover:border-brand-purple hover:text-brand-purple dark:hover:border-brand-purple dark:hover:text-brand-purpleLight hover:bg-brand-purple/5 transition-all group"
                    >
                      <div className="bg-gray-100 dark:bg-gray-700 group-hover:bg-brand-purple group-hover:text-white rounded-full p-1 transition-colors">
                        <Plus size={16} />
                      </div>
                      <span>Add another {p.label.toLowerCase().replace(' list', '')} item</span>
                    </button>
                  </div>
                </div>
              );
            }

            // --- GENERIC LIST INPUTS (Fallback) ---
            if (p.type === PlaceholderType.LIST) {
              const listItems = formData[p.key] || [""];
               return (
                <div key={p.key} className="animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                  <div className="flex items-center gap-4 mb-6">
                    <h3 className="text-2xl font-bold lowercase text-brand-dark dark:text-white tracking-tight">{p.label}</h3>
                    <span className="px-2.5 py-1 bg-brand-purple/10 text-brand-purple rounded-md text-[10px] font-bold uppercase tracking-widest border border-brand-purple/10">Multi-Add</span>
                  </div>
                  <div className="space-y-4">
                    {listItems.map((item: string, listIdx: number) => (
                      <div key={listIdx} className="group relative bg-white dark:bg-gray-800 p-2 rounded-[1.5rem] shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="pl-4 pr-2 py-2">
                           <div className="flex justify-between mb-2">
                             <span className="text-xs font-bold text-gray-400">Entry {listIdx + 1}</span>
                             <button type="button" onClick={() => handleListRemove(p.key, listIdx)} className="text-gray-400 hover:text-red-500"><Trash2 size={16} /></button>
                           </div>
                           <textarea
                            className="w-full p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border-0 focus:ring-2 focus:ring-brand-purple/50 text-sm font-medium"
                            value={item}
                            onChange={(e) => {
                              const current = [...(formData[p.key] || [])];
                              current[listIdx] = e.target.value;
                              setFormData(prev => ({ ...prev, [p.key]: current }));
                            }}
                          />
                        </div>
                      </div>
                    ))}
                    <button type="button" onClick={() => handleStructuredAdd(p.key, "")} className="w-full py-5 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-[1.5rem] flex items-center justify-center gap-2 text-gray-400 hover:text-brand-purple font-bold">
                      <Plus size={16} /> Add another item
                    </button>
                  </div>
                </div>
              );
            }

            // --- LONG TEXT INPUTS ---
            if (p.type === PlaceholderType.LONG_TEXT) {
              return (
                <div key={p.key} className="animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                  <label className="block text-lg font-bold text-brand-dark dark:text-gray-200 mb-3 lowercase">
                    {p.label} {p.required && <span className="text-brand-purple">*</span>}
                  </label>
                  <div className="bg-white dark:bg-gray-800 p-2 rounded-[1.5rem] shadow-sm border border-gray-100 dark:border-gray-700">
                    <textarea
                      required={p.required}
                      className="w-full p-5 bg-gray-50 dark:bg-gray-900/50 text-brand-dark dark:text-white rounded-2xl border-0 focus:ring-2 focus:ring-brand-purple/50 min-h-[160px] resize-y font-body text-base leading-relaxed placeholder-gray-400"
                      placeholder={p.helper_text}
                      onChange={(e) => handleChange(p.key, e.target.value)}
                    />
                  </div>
                </div>
              );
            }

            // --- DEFAULT SHORT TEXT INPUTS ---
            return (
              <div key={p.key} className="animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                <label className="block text-lg font-bold text-brand-dark dark:text-gray-200 mb-3 lowercase">
                  {p.label} {p.required && <span className="text-brand-purple">*</span>}
                </label>
                <div className="bg-white dark:bg-gray-800 p-2 rounded-full shadow-sm border border-gray-100 dark:border-gray-700">
                  <input
                    type="text"
                    required={p.required}
                    className="w-full px-6 py-3 bg-gray-50 dark:bg-gray-900/50 text-brand-dark dark:text-white rounded-full border-0 focus:ring-2 focus:ring-brand-purple/50 font-medium placeholder-gray-400"
                    placeholder={p.helper_text}
                    onChange={(e) => handleChange(p.key, e.target.value)}
                  />
                </div>
              </div>
            );
          })}

          {/* Footer Actions */}
          <div className="flex flex-col md:flex-row gap-4 pt-8 mt-12">
            <button
              type="button"
              onClick={onBack}
              className="px-8 py-4 rounded-full text-gray-600 dark:text-gray-300 font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 transform hover:scale-105"
            >
              <ArrowLeft size={20} /> Back
            </button>
            <button
              type="submit"
              disabled={isGenerating}
              className={`flex-1 px-8 py-5 rounded-full text-white text-lg font-bold bg-gradient-to-r from-brand-purple to-brand-purpleDark hover:to-purple-900 shadow-xl shadow-brand-purple/20 transition-all flex justify-center items-center gap-3 transform hover:scale-[1.02] active:scale-95 ${isGenerating ? 'opacity-90 cursor-not-allowed' : ''}`}
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating Resume...
                </>
              ) : (
                <>
                  <Wand2 size={22} /> Generate Resume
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