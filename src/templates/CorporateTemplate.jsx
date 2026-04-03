import React from 'react';

export default function CorporateTemplate({ data }) {
  const { fullName, email, phone, address, profileSummary, education, experience, skills, photo, colorAccent, watermark } = data;

  return (
    <div id="pdf-document" className="w-full bg-white min-h-full font-sans text-slate-900 relative flex">
      {/* Sidebar */}
      <div className="w-[30%] bg-slate-900 text-white p-8 space-y-10">
        {photo && (
          <div className="flex justify-center">
            <img src={photo} className="w-32 h-32 rounded-2xl object-cover border-4 border-slate-700" />
          </div>
        )}

        <div className="space-y-6">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400">Contact</h3>
          <div className="space-y-4 text-xs font-medium text-slate-300">
            <p className="flex items-center break-all">{email}</p>
            <p>{phone}</p>
            <p>{address}</p>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400">Skills</h3>
          <div className="space-y-4">
            {skills.map((skill, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-[10px] font-bold uppercase">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${skill.level}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-[70%] p-12 space-y-10">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-slate-900 border-b-4 inline-block pb-1" style={{ borderColor: colorAccent }}>{fullName || "Full Name"}</h1>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{experience[0]?.position || "Professional"}</p>
        </div>

        {profileSummary && (
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Professional Summary</h3>
            <p className="text-sm leading-relaxed text-slate-600">{profileSummary}</p>
          </div>
        )}

        <div className="space-y-10">
          <section className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Work Experience</h3>
            <div className="space-y-8">
              {experience.map((exp, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-base font-black text-slate-900">{exp.position}</h4>
                    <span className="text-[10px] font-black text-slate-400 uppercase">{exp.year}</span>
                  </div>
                  <p className="text-xs font-black" style={{ color: colorAccent }}>{exp.company}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">{exp.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Education</h3>
            <div className="grid grid-cols-1 gap-6">
              {education.map((edu, i) => (
                <div key={i} className="space-y-1">
                  <h4 className="text-base font-black text-slate-900">{edu.degree}</h4>
                  <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase">
                    <span>{edu.school}</span>
                    <span>{edu.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {watermark && (
        <div className="absolute bottom-4 right-4 opacity-10 text-[8px] font-black uppercase">Professional PDF via PDF Craft</div>
      )}
    </div>
  );
}
