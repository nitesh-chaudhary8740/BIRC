// File-path:src\components\admin\admin-home\add-apprentice-jobs\BasicInfoSection.jsx
import React from 'react';
import { useAddApprenticeJobs } from '../../../../hooks/admin/admin-home/useAddApprenticeJobs';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';

// Modern Editor Component for Hindi Post Name
const PostNameHindiEditor = ({ value, onChange }) => {
  const editor = useEditor({
    extensions: [StarterKit, Underline],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'min-h-[120px] outline-none px-3 py-2 text-sm prose max-w-none',
      },
    },
  });

  if (!editor) return null;

  const btnStyle = (active) => 
    `px-2 py-1 border border-gray-300 mr-1 text-xs font-bold transition-colors ${
      active ? 'bg-mdl-blue text-white' : 'bg-gray-100 hover:bg-gray-200 text-black'
    }`;

  return (
    <div className="border border-gray-400 focus-within:border-black transition-all bg-white">
      <div className="bg-gray-50 border-b border-gray-300 p-1 flex items-center">
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={btnStyle(editor.isActive('bold'))}>B</button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={btnStyle(editor.isActive('italic'))}>I</button>
        <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()} className={btnStyle(editor.isActive('underline'))}>U</button>
        <div className="w-px h-4 bg-gray-400 mx-2" />
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={btnStyle(editor.isActive('bulletList'))}>UL</button>
        <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={btnStyle(editor.isActive('orderedList'))}>OL</button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
};

const BasicInfoSection = ({ isOpen, toggle }) => {
  const { formData, updateField } = useAddApprenticeJobs();
  const data = formData.basicInfo;

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateField('basicInfo', name, value);
  };

  const handleEditorChange = (content) => {
    updateField('basicInfo', 'postNameHindi', content);
  };

  const groupOptions = ["Group A", "Group B", "Group C", "Group D", "Group E", "Group F"];

  return (
    <div className="mb-2 shadow-sm border border-slate-300">
      {/* Global Class: section-header-bar */}
      <button type="button" onClick={toggle} className="section-header-bar">
        <span>Basic Information</span>
        <span className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </button>

      {isOpen && (
        <div className="p-6 bg-white grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 animate-fadeIn">
          {/* Date Opening */}
          <div>
            <label className="gov-label">Date of Job Opening <span className="text-red-600">*</span></label>
            <input type="date" name="dateOpening" value={data.dateOpening} onChange={handleChange} className="gov-input" />
          </div>

          {/* Date Closing */}
          <div>
            <label className="gov-label">Date of Job Closing <span className="text-red-600">*</span></label>
            <input type="date" name="dateClosing" value={data.dateClosing} onChange={handleChange} className="gov-input" />
          </div>

          {/* Time Opening */}
          <div>
            <label className="gov-label">Time of Job Post* (24 Hr)</label>
            <div className="flex items-center gap-2">
              <input type="text" name="timeOpening" placeholder="HH:MM" value={data.timeOpening} onChange={handleChange} className="gov-input" />
              <span className="text-[10px] font-bold text-gray-500 whitespace-nowrap">(HH:MM)</span>
            </div>
          </div>

          {/* Time Closing */}
          <div>
            <label className="gov-label">Time of Job Closing* (24 Hr)</label>
            <div className="flex items-center gap-2">
              <input type="text" name="timeClosing" placeholder="HH:MM" value={data.timeClosing} onChange={handleChange} className="gov-input" />
              <span className="text-[10px] font-bold text-gray-500 whitespace-nowrap">(HH:MM)</span>
            </div>
          </div>

          {/* Adv Ref No */}
          <div className="md:col-span-2">
            <label className="gov-label">Advertisement Reference No <span className="text-red-600">*</span></label>
            <input type="text" name="advRefNo" value={data.advRefNo} onChange={handleChange} className="gov-input" />
          </div>

          {/* Name of Group */}
          <div className="md:col-span-2">
            <label className="gov-label">Name of Group <span className="text-red-600">*</span></label>
            <select name="groupName" value={data.groupName} onChange={handleChange} className="gov-input">
              <option value="">Select</option>
              {groupOptions.map(group => <option key={group} value={group}>{group}</option>)}
            </select>
          </div>

          {/* Name of Post */}
          <div className="md:col-span-2">
            <label className="gov-label">Name of Post <span className="text-red-600">*</span></label>
            <input type="text" name="postName" value={data.postName} onChange={handleChange} className="gov-input" />
          </div>

          {/* Name of Post (Hindi) */}
          <div className="md:col-span-2">
            <label className="gov-label">Name of Post (Hindi) <span className="text-red-600">*</span></label>
            <PostNameHindiEditor value={data.postNameHindi} onChange={handleEditorChange} />
          </div>

          {/* Job Requirement */}
          <div className="md:col-span-2">
            <label className="gov-label">Job Requirement <span className="text-red-600">*</span></label>
            <textarea 
              name="jobRequirement" 
              value={data.jobRequirement} 
              onChange={handleChange} 
              className="gov-input min-h-25 resize-none" 
              placeholder="Enter job requirements..." 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default BasicInfoSection;