import React from 'react';

const FloralBorders = {
  'floral-1': (accent) => (
    <div className="absolute inset-0 pointer-events-none p-4 opacity-70">
      {/* Top Left */}
      <svg className="absolute top-0 left-0 w-32 h-32" viewBox="0 0 100 100" fill="none" stroke={accent} strokeWidth="0.5">
        <path d="M10,10 Q30,10 30,30 T50,50" />
        <path d="M10,20 Q40,20 40,40" />
        <circle cx="30" cy="30" r="2" fill={accent} />
        <path d="M20,10 Q20,40 40,40" />
        <path d="M5,15 Q25,35 45,35" />
      </svg>
      {/* Bottom Right */}
      <svg className="absolute bottom-0 right-0 w-32 h-32 rotate-180" viewBox="0 0 100 100" fill="none" stroke={accent} strokeWidth="0.5">
        <path d="M10,10 Q30,10 30,30 T50,50" />
        <path d="M30,30 r-2,2 m4,-4 r2,-2" />
        <circle cx="30" cy="30" r="2" fill={accent} />
      </svg>
    </div>
  ),
  'floral-2': (accent) => (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between">
      <div className="h-4 w-full bg-no-repeat bg-center opacity-30" style={{ backgroundImage: `radial-gradient(circle, ${accent} 2px, transparent 1px)`, backgroundSize: '20px 20px' }}></div>
      <div className="h-4 w-full bg-no-repeat bg-center opacity-30 rotate-180" style={{ backgroundImage: `radial-gradient(circle, ${accent} 2px, transparent 1px)`, backgroundSize: '20px 20px' }}></div>
      <svg className="absolute top-8 left-8 w-16 h-16 opacity-40" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
      </svg>
    </div>
  ),
  'floral-3': (accent) => (
    <div className="absolute inset-4 border-2 pointer-events-none opacity-40 rounded-[2rem]" style={{ borderColor: accent }}>
      <div className="absolute -top-3 -left-3 w-10 h-10 bg-white p-1">
        <svg viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.5">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
          <path d="M12 16L12 8" />
          <path d="M8 12L16 12" />
        </svg>
      </div>
    </div>
  )
};

export default function FloralTemplate({ data, variant = 'floral-1' }) {
  const { fullName, email, phone, address, profileSummary, education, experience, skills, photo, colorAccent, watermark } = data;

  return (
    <div id="pdf-document" className="w-full bg-[#faf9f6] p-16 min-h-full font-serif text-slate-800 relative overflow-hidden">
      {FloralBorders[variant] ? FloralBorders[variant](colorAccent) : FloralBorders['floral-1'](colorAccent)}

      {/* Content Container */}
      <div className="relative z-10 space-y-12">
        {/* Header */}
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            {photo ? (
              <img src={photo} className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl" style={{ borderColor: colorAccent }} />
            ) : (
              <div className="w-20 h-20 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center text-slate-300">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </div>
            )}
          </div>
          <div className="space-y-2">
            <h1 className="text-5xl font-black tracking-tight text-slate-900 font-serif italic" style={{ color: colorAccent }}>{fullName || "The Name"}</h1>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
              <span>{email}</span>
              <span>{phone}</span>
              <span>{address}</span>
            </div>
          </div>
          <div className="h-1px w-32 bg-slate-200 mx-auto"></div>
        </div>

        {/* Sections */}
        <div className="grid grid-cols-1 gap-12 max-w-2xl mx-auto">
          {/* Profile */}
          {profileSummary && (
            <div className="space-y-4 text-center">
              <h3 className="text-sm font-black uppercase tracking-[0.3em] text-slate-400">Introduction</h3>
              <p className="text-lg leading-relaxed text-slate-600 font-serif font-medium">{profileSummary}</p>
            </div>
          )}

          {/* Combined Grid for Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Experience */}
            <div className="space-y-8">
              <h3 className="text-sm font-black uppercase tracking-[0.3em] text-slate-400 border-b pb-2">Experience</h3>
              {experience.map((exp, i) => (
                <div key={i} className="space-y-1">
                  <h4 className="text-base font-black text-slate-800">{exp.position}</h4>
                  <p className="text-xs font-bold opacity-60 italic">{exp.company} | {exp.year}</p>
                  <p className="text-sm text-slate-500 leading-relaxed mt-2">{exp.desc}</p>
                </div>
              ))}
            </div>

            {/* Education & Skills */}
            <div className="space-y-12">
              <div className="space-y-8">
                <h3 className="text-sm font-black uppercase tracking-[0.3em] text-slate-400 border-b pb-2">Education</h3>
                {education.map((edu, i) => (
                  <div key={i} className="space-y-1">
                    <h4 className="text-base font-black text-slate-800">{edu.degree}</h4>
                    <p className="text-xs font-bold opacity-60 italic">{edu.school}, {edu.year}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <h3 className="text-sm font-black uppercase tracking-[0.3em] text-slate-400 border-b pb-2">Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-white border border-slate-100 rounded-full text-xs font-bold text-slate-600 shadow-sm">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {watermark && (
        <div className="absolute bottom-8 left-0 right-0 text-center opacity-20 text-[10px] font-black uppercase tracking-widest">
          Created with PDF Craft Elegance
        </div>
      )}
    </div>
  );
}
