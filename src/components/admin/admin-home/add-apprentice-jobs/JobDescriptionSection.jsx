// File-path:src\components\admin\admin-home\add-apprentice-jobs\JobDescriptionSection.jsx
import React from 'react';
import { useAddApprenticeJobs } from "../../../../hooks/admin/admin-home/useAddApprenticeJobs";
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';

// Reusable Toolbar Button
const Btn = ({ onClick, active, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-2 py-1 border border-gray-300 mr-1 text-xs font-bold transition-colors ${
      active ? 'bg-mdl-blue text-white' : 'bg-gray-100 hover:bg-gray-200 text-black'
    }`}
  >
    {children}
  </button>
);

const JobDescriptionSection = ({ isOpen, toggle }) => {
  const { formData, updateField } = useAddApprenticeJobs();
  const data = formData.jobDescription;

  const editor = useEditor({
    extensions: [StarterKit, Underline],
    content: data.instructions,
    onUpdate: ({ editor }) => updateField('jobDescription', 'instructions', editor.getHTML()),
    editorProps: { attributes: { class: 'min-h-[150px] outline-none px-3 py-2 text-sm prose max-w-none' } },
  });

  const docOptions = ["VIII Certificate", "SSC Certificate", "ITI Certificate", "Graduation Certificate", "Diploma Certificate", "NAC Certificate", "Experience Certificate"];

  const handleDocToggle = (doc) => {
    const updated = data.selectedDocuments.includes(doc)
      ? data.selectedDocuments.filter(d => d !== doc)
      : [...data.selectedDocuments, doc];
    updateField('jobDescription', 'selectedDocuments', updated);
  };

  return (
    <div className="mb-2 shadow-sm border border-slate-300">
      {/* Global Class: section-header-bar */}
      <button type="button" onClick={toggle} className="section-header-bar">
        <span>Job Description</span>
        <span className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </button>

      {isOpen && (
        <div className="p-6 bg-white animate-fadeIn space-y-6">
          
          {/* Stipend - Global Class: gov-row-grid */}
          <div className="gov-row-grid">
            <label className="gov-label">Stipend</label>
            <input 
              type="text" 
              value={data.stipend} 
              onChange={(e) => updateField('jobDescription', 'stipend', e.target.value)} 
              className="gov-input" 
            />
          </div>

          {/* Job Description Textarea */}
          <div className="gov-row-grid">
            <div>
              <label className="gov-label">Job Description <span className="text-red-600">*</span></label>
              <p className="text-[11px] text-red-500 font-medium leading-tight">
                (Enter information such as probation period/Description of duties/Pay and allowances/Leave)
              </p>
            </div>
            <textarea 
              value={data.description} 
              onChange={(e) => updateField('jobDescription', 'description', e.target.value)} 
              className="gov-input min-h-24" 
            />
          </div>

          {/* Job Instructions (Rich Text) */}
          <div className="gov-row-grid">
            <label className="gov-label">Job Instructions</label>
            <div className="border border-gray-400">
              <div className="bg-gray-50 border-b border-gray-300 p-1 flex items-center">
                <Btn onClick={() => editor.chain().focus().toggleBold().run()} active={editor?.isActive('bold')}>B</Btn>
                <Btn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor?.isActive('bulletList')}>UL</Btn>
              </div>
              <EditorContent editor={editor} />
            </div>
          </div>

          {/* How to Apply / General Information */}
          <div className="gov-row-grid">
            <label className="gov-label">How to apply/General information</label>
            <textarea 
              value={data.howToApply || ''} 
              onChange={(e) => updateField('jobDescription', 'howToApply', e.target.value)} 
              className="gov-input min-h-24" 
            />
          </div>

          {/* Documents Checklist - Global Class: zebra-row */}
          <div className="gov-row-grid">
            <label className="gov-label">Documents <span className="text-red-600">*</span></label>
            <div className="border border-gray-300 rounded-sm overflow-hidden">
              <div className="bg-mdl-blue text-white px-4 py-1 text-xs font-bold flex">
                <span className="w-10">#</span><span>Document Name</span>
              </div>
              {docOptions.map((doc) => (
                <div key={doc} className="zebra-row text-xs">
                  <input 
                    type="checkbox" 
                    checked={data.selectedDocuments.includes(doc)} 
                    onChange={() => handleDocToggle(doc)} 
                    className="w-3.5 h-3.5 mr-6 accent-mdl-blue" 
                  />
                  <span className="text-slate-700">{doc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Enter Numbers of documents you want */}
          <div className="gov-row-grid">
            <label className="gov-label">Enter Numbers of documents you want</label>
            <div className="flex flex-col gap-2">
              <input 
                type="number" 
                value={data.documentCount || ''} 
                onChange={(e) => updateField('jobDescription', 'documentCount', e.target.value)} 
                className="gov-input max-w-100" 
              />
            </div>
          </div>

          {/* Upload Advertisement */}
          <div className="gov-row-grid pt-4 border-t border-gray-200">
            <label className="gov-label">Upload Advertisement <span className="text-red-600">*</span></label>
            <div>
              <input 
                type="file" 
                accept=".pdf" 
                onChange={(e) => updateField('jobDescription', 'advertisementFile', e.target.files[0])} 
                className="text-xs file:mr-4 file:py-1.5 file:px-4 file:border file:border-gray-300 file:text-xs file:font-bold file:bg-gray-100 file:text-black hover:file:bg-gray-200 cursor-pointer" 
              />
              <p className="text-[11px] text-red-600 mt-1 font-medium">Files of max 4 MB PDF allowed</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDescriptionSection;