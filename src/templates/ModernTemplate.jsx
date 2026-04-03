import React from 'react';

export default function ModernTemplate({ data }) {
  const { fullName, email, phone, address, profileSummary, education, experience, skills, photo, colorAccent, watermark } = data;

  return (
    <div id="pdf-document" className="w-full bg-white min-h-full font-sans text-slate-900 relative">
      {/* Header with Background Accent */}
      <div className="bg-slate-50 p-12 flex justify-between items-center border-b-2 border-slate-100">
        <div className="space-y-4 max-w-[60%]">
          <h1 className="text-5xl font-black tracking-tighter text-slate-900 leading-none">{fullName || "Your Full Name"}</h1>
          <p className="text-lg font-bold uppercase tracking-[0.2em] opacity-40 ml-1">{experience[0]?.position || "Expert Professional"}</p>
        </div>
        <div className="text-right space-y-1 text-xs font-black uppercase text-slate-400">
          <p className="flex items-center justify-end">{email}</p>
          <p>{phone}</p>
          <p>{address}</p>
        </div>
      </div>

      <div className="p-12 grid grid-cols-3 gap-12">
        <div className="col-span-2 space-y-12">
          {/* Summary */}
          {profileSummary && (
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-[0.3em] inline-block border-b-4 pb-1" style={{ borderColor: colorAccent }}>Core Profile</h3>
              <p className="text-base leading-relaxed text-slate-600">{profileSummary}</p>
            </div>
          )}

          {/* Experience */}
          <div className="space-y-8">
            <h3 className="text-sm font-black uppercase tracking-[0.3em] inline-block border-b-4 pb-1" style={{ borderColor: colorAccent }}>Career Journey</h3>
            <div className="space-y-10">
              {experience.map((exp, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between items-baseline mb-2">
                    <h4 className="text-xl font-black text-slate-900">{exp.position}</h4>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full">{exp.year}</span>
                  </div>
                  <p className="text-sm font-bold opacity-60 mb-3 uppercase tracking-wider">{exp.company}</p>
                  <p className="text-sm text-slate-500 leading-relaxed pl-4 border-l-2 border-slate-100 group-hover:border-indigo-400 transition-colors">{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-12 bg-slate-50/50 p-8 rounded-[3rem]">
          {/* Education */}
          <section className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-[0.3em] opacity-40">Education</h3>
            {education.map((edu, i) => (
              <div key={i} className="space-y-1">
                <h4 className="text-base font-black text-slate-900">{edu.degree}</h4>
                <p className="text-xs font-bold text-slate-500">{edu.school}</p>
                <p className="text-[10px] font-medium text-slate-400">{edu.year}</p>
              </div>
            ))}
          </section>

          {/* Skills */}
          <section className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-[0.3em] opacity-40">Proficiency</h3>
            <div className="space-y-4">
              {skills.map((skill, i) => (
                <div key={i} className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-widest">{skill.name}</p>
                  <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-900" style={{ width: `${skill.level}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {watermark && (
        <div className="absolute bottom-8 right-8 opacity-20 text-[10px] font-black uppercase italic">Modern Layout | Crafted by PDF Craft</div>
      )}
    </div>
  );
}
