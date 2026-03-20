function Line({ children }) {
  return <div className="text-[12px] leading-relaxed text-slate-600 dark:text-slate-300">{children}</div>
}

function SectionTitle({ children }) {
  return (
    <div className="mt-5 border-b border-slate-200 pb-1 text-[12px] font-semibold uppercase tracking-wide text-slate-900 dark:border-white/10 dark:text-white">
      {children}
    </div>
  )
}

export default function TemplateOne({ data }) {
  const p = data.personal

  return (
    <div className="font-sans">
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <div className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {p.fullName}
          </div>
          <div className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">{p.role}</div>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {p.email ? <Line>{p.email}</Line> : null}
            {p.phone ? <Line>{p.phone}</Line> : null}
            {p.location ? <Line>{p.location}</Line> : null}
            {p.website ? <Line>{p.website}</Line> : null}
            {p.linkedin ? <Line>{p.linkedin}</Line> : null}
          </div>
        </div>

        {data.photoDataUrl ? (
          <img
            src={data.photoDataUrl}
            alt="Profile"
            className="h-20 w-20 shrink-0 rounded-2xl border border-slate-200 object-cover dark:border-white/10"
          />
        ) : null}
      </div>

      {p.summary ? (
        <div className="mt-4 text-[13px] leading-relaxed text-slate-700 dark:text-slate-200">
          {p.summary}
        </div>
      ) : null}

      {data.skills?.length ? (
        <>
          <SectionTitle>Skills</SectionTitle>
          <div className="mt-2 flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <div
                key={s}
                className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-white/5 dark:text-slate-200"
              >
                {s}
              </div>
            ))}
          </div>
        </>
      ) : null}

      {data.experience?.length ? (
        <>
          <SectionTitle>Experience</SectionTitle>
          <div className="mt-3 grid gap-3">
            {data.experience.map((exp) => (
              <div key={exp.id} className="grid gap-1">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="text-[13px] font-semibold text-slate-900 dark:text-white">
                    {exp.title || 'Role'}
                    {exp.company ? (
                      <span className="font-medium text-slate-600 dark:text-slate-300"> • {exp.company}</span>
                    ) : null}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-300">
                    {exp.start || ''}{exp.start && exp.end ? ' — ' : ''}{exp.end || ''}
                  </div>
                </div>
                <ul className="mt-1 list-disc pl-5 text-[12px] leading-relaxed text-slate-700 dark:text-slate-200">
                  {(exp.bullets || []).filter(Boolean).map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      ) : null}

      {data.projects?.length ? (
        <>
          <SectionTitle>Projects</SectionTitle>
          <div className="mt-3 grid gap-3">
            {data.projects.map((pr) => (
              <div key={pr.id} className="grid gap-1">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="text-[13px] font-semibold text-slate-900 dark:text-white">{pr.name}</div>
                  {pr.link ? (
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-300">{pr.link}</div>
                  ) : null}
                </div>
                {pr.description ? (
                  <div className="text-[12px] leading-relaxed text-slate-700 dark:text-slate-200">
                    {pr.description}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </>
      ) : null}

      {data.education?.length ? (
        <>
          <SectionTitle>Education</SectionTitle>
          <div className="mt-3 grid gap-3">
            {data.education.map((edu, idx) => (
              <div key={edu.id || idx} className="flex items-baseline justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-slate-900 dark:text-white">{edu.school}</div>
                  <div className="text-[12px] text-slate-700 dark:text-slate-200">{edu.degree}</div>
                  {edu.details ? (
                    <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">{edu.details}</div>
                  ) : null}
                </div>
                <div className="shrink-0 text-[11px] font-medium text-slate-500 dark:text-slate-300">
                  {edu.start || ''}{edu.start && edu.end ? ' — ' : ''}{edu.end || ''}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}
