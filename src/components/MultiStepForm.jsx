import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Mail, Phone, MapPin, GraduationCap, Briefcase, Star, Camera, ChevronRight, ChevronLeft, Trash2, Plus, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';

export default function MultiStepForm({ onComplete }) {
  const { userData, updateUserData } = useApp();
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const nextStep = () => step < totalSteps ? setStep(step + 1) : onComplete();
  const prevStep = () => step > 1 && setStep(step - 1);

  const handleFieldChange = (field, value) => {
    updateUserData({ [field]: value });
  };

  const addItem = (field, newItem) => {
    updateUserData({ [field]: [...userData[field], newItem] });
  };

  const removeItem = (field, index) => {
    updateUserData({ [field]: userData[field].filter((_, i) => i !== index) });
  };

  const updateItem = (field, index, subfield, value) => {
    const updated = [...userData[field]];
    updated[index] = { ...updated[index], [subfield]: value };
    updateUserData({ [field]: updated });
  };

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    const reader = new FileReader();
    reader.onload = () => {
      updateUserData({ photo: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop, 
    accept: {'image/*': []},
    multiple: false
  });

  return (
    <div className="flex flex-col h-full">
      {/* Progress Bar */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Step {step} of {totalSteps}</span>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{Math.round((step/totalSteps)*100)}% Complete</span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(step/totalSteps)*100}%` }}
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 bg-[length:200%_100%] animate-gradient-x rounded-full"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-4 -mr-4 scrollbar-hide">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="space-y-10"
            >
              <div className="space-y-3">
                <h3 className="text-3xl font-serif font-black dark:text-white">Tell us about you</h3>
                <p className="text-slate-500 font-medium">This info will appear at the top of your document.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <InputGroup label="Full Name" icon={User} value={userData.fullName} onChange={(v) => handleFieldChange('fullName', v)} placeholder="Jane Cooper" />
                <InputGroup label="Email Address" icon={Mail} value={userData.email} onChange={(v) => handleFieldChange('email', v)} placeholder="jane@example.com" />
                <InputGroup label="Phone Number" icon={Phone} value={userData.phone} onChange={(v) => handleFieldChange('phone', v)} placeholder="+1 (555) 000-0000" />
                <InputGroup label="Location" icon={MapPin} value={userData.address} onChange={(v) => handleFieldChange('address', v)} placeholder="San Francisco, CA" />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Professional Summary</label>
                <textarea 
                  value={userData.profileSummary}
                  onChange={(e) => handleFieldChange('profileSummary', e.target.value)}
                  className="input-clean min-h-[160px] resize-none leading-relaxed"
                  placeholder="Creative developer with 5+ years of experience..."
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Identity Photo</label>
                <div {...getRootProps()} className={`border-2 border-dashed rounded-3xl p-10 cursor-pointer text-center transition-all duration-300 ${isDragActive ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/10' : 'border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/30 hover:border-indigo-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                  <input {...getInputProps()} />
                  {userData.photo ? (
                    <div className="flex items-center justify-center space-x-4">
                      <img src={userData.photo} alt="Preview" className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500" />
                      <span className="text-sm font-semibold text-indigo-600">Photo Uploaded! Click to change.</span>
                    </div>
                  ) : (
                    <div className="text-slate-400 flex flex-col items-center">
                      <Camera className="mb-2" size={32} />
                      <p className="text-sm font-medium">Drag & drop or <span className="text-indigo-600">browse</span></p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-end">
                <div className="space-y-2">
                  <h3 className="text-2xl font-serif font-bold dark:text-white">Education</h3>
                  <p className="text-sm text-slate-500">List your academic background.</p>
                </div>
                <button onClick={() => addItem('education', { school: '', degree: '', year: '' })} className="flex items-center text-sm font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 dark:bg-slate-800 px-4 py-2 rounded-xl">
                  <Plus size={16} className="mr-1" /> Add Education
                </button>
              </div>

              <div className="space-y-6">
                {userData.education.length === 0 && (
                  <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-3xl">
                    <GraduationCap className="mx-auto text-slate-300 mb-4" size={48} />
                    <p className="text-slate-400 font-medium">No education added yet.</p>
                  </div>
                )}
                {userData.education.map((edu, idx) => (
                  <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card-premium p-8 relative group hover:ring-2 ring-indigo-500/20" key={idx}>
                    <button onClick={() => removeItem('education', idx)} className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all opacity-0 group-hover:opacity-100">
                      <Trash2 size={20} />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <InputGroup label="Institution" value={edu.school} onChange={(v) => updateItem('education', idx, 'school', v)} placeholder="Stanford University" />
                      <InputGroup label="Qualification" value={edu.degree} onChange={(v) => updateItem('education', idx, 'degree', v)} placeholder="M.S. Software Engineering" />
                      <InputGroup label="Duration" value={edu.year} onChange={(v) => updateItem('education', idx, 'year', v)} placeholder="2020 - 2022" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-end">
                <div className="space-y-2">
                  <h3 className="text-2xl font-serif font-bold dark:text-white">Experience</h3>
                  <p className="text-sm text-slate-500">Showcase your career highlights.</p>
                </div>
                <button onClick={() => addItem('experience', { company: '', position: '', year: '', desc: '' })} className="flex items-center text-sm font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 dark:bg-slate-800 px-4 py-2 rounded-xl">
                  <Plus size={16} className="mr-1" /> Add Work
                </button>
              </div>

              <div className="space-y-6">
                {userData.experience.length === 0 && (
                  <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-3xl">
                    <Briefcase className="mx-auto text-slate-300 mb-4" size={48} />
                    <p className="text-slate-400 font-medium">No experience added yet.</p>
                  </div>
                )}
                {userData.experience.map((exp, idx) => (
                  <motion.div layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card p-6 relative group" key={idx}>
                    <button onClick={() => removeItem('experience', idx)} className="absolute top-4 right-4 text-slate-400 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100">
                      <Trash2 size={18} />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <InputGroup label="Company" value={exp.company} onChange={(v) => updateItem('experience', idx, 'company', v)} placeholder="Google" />
                      <InputGroup label="Position" value={exp.position} onChange={(v) => updateItem('experience', idx, 'position', v)} placeholder="Senior Developer" />
                      <InputGroup label="Year Range" value={exp.year} onChange={(v) => updateItem('experience', idx, 'year', v)} placeholder="2022 - Present" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Description</label>
                      <textarea 
                        value={exp.desc}
                        onChange={(e) => updateItem('experience', idx, 'desc', e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 min-h-[80px] text-sm"
                        placeholder="Bullet points of your achievements..."
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div 
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-end">
                <div className="space-y-2">
                  <h3 className="text-2xl font-serif font-bold dark:text-white">Skills & Finalize</h3>
                  <p className="text-sm text-slate-500">What are you best at? Fine-tune settings.</p>
                </div>
                <button onClick={() => addItem('skills', { name: '', level: 80 })} className="flex items-center text-sm font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 dark:bg-slate-800 px-4 py-2 rounded-xl">
                  <Plus size={16} className="mr-1" /> Add Skill
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userData.skills.map((skill, idx) => (
                  <motion.div layout className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl group" key={idx}>
                    <input 
                      className="bg-transparent border-none focus:ring-0 font-medium text-sm flex-1 dark:text-white"
                      value={skill.name}
                      onChange={(e) => updateItem('skills', idx, 'name', e.target.value)}
                      placeholder="e.g. React.js"
                    />
                    <input 
                      type="range"
                      value={skill.level}
                      onChange={(e) => updateItem('skills', idx, 'level', parseInt(e.target.value))}
                      className="w-20 accent-indigo-600"
                    />
                    <button onClick={() => removeItem('skills', idx)} className="text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 size={16} />
                    </button>
                  </motion.div>
                ))}
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 pt-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Star className="text-amber-500" size={20} />
                    <span className="font-bold dark:text-white">Document Watermark</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={userData.watermark}
                    onChange={(e) => updateUserData({ watermark: e.target.checked })}
                    className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Info className="text-indigo-500" size={20} />
                    <span className="font-bold dark:text-white">Accent Color</span>
                  </div>
                  <input 
                    type="color" 
                    value={userData.colorAccent}
                    onChange={(e) => updateUserData({ colorAccent: e.target.value })}
                    className="w-10 h-10 border-none rounded-full overflow-hidden cursor-pointer"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Persistence / Navigation Actions */}
      <div className="mt-8 flex justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
        <button 
          onClick={prevStep}
          disabled={step === 1}
          className="flex items-center text-sm font-bold text-slate-500 hover:text-indigo-600 disabled:opacity-0 transition-all"
        >
          <ChevronLeft size={20} className="mr-1" /> Previous
        </button>
        <button 
          onClick={nextStep}
          className="btn-primary !px-8 !py-3 flex items-center shadow-indigo-500/40"
        >
          {step === totalSteps ? "Finish & Preview Templates" : "Next Step"} <ChevronRight size={20} className="ml-1" />
        </button>
      </div>
    </div>
  );
}

const InputGroup = ({ label, icon: Icon, value, onChange, placeholder, type = "text" }) => {
  return (
    <div className="space-y-3 group">
      <label className="text-xs font-black text-slate-400 uppercase tracking-[0.15em] ml-1">{label}</label>
      <div className="relative">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors pointer-events-none">
          {Icon && <Icon size={18} />}
        </div>
        <input 
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`input-clean ${Icon ? 'pl-14' : ''}`}
          placeholder={placeholder}
        />
      </div>
    </div>
  );
};
