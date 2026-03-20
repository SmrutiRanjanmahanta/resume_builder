function SectionTitle({ children }) {
  return (
    <div className="mt-5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
      {children}
    </div>
  )
}

export default function TemplateTwo({ data }) {
  const p = data.personal

  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr]">
      <div className="rounded-2xl bg-gradient-to-b from-indigo-600 to-fuchsia-600 p-5 text-white">
        <div className="flex items-center gap-3">
          {data.photoDataUrl ? (
            <img src={data.photoDataUrl} alt="Profile" className="h-14 w-14 rounded-2xl object-cover" />
          ) : (
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15 text-sm font-semibold">
              {p.fullName?.trim()?.[0] || 'Y'}
            </div>
          )}
          <div>
            <div className="text-base font-semibold leading-tight">{p.fullName}</div>
            <div className="mt-1 text-[12px] text-white/80">{p.role}</div>
          </div>
        </div>

        <div className="mt-5 grid gap-2 text-[12px] text-white/85">
          {p.email ? <div>{p.email}</div> : null}
          {p.phone ? <div>{p.phone}</div> : null}
          {p.location ? <div>{p.location}</div> : null}
          {p.website ? <div>{p.website}</div> : null}
          {p.linkedin ? <div>{p.linkedin}</div> : null}
        </div>

        {data.skills?.length ? (
          <>
            <div className="mt-6 text-[11px] font-semibold uppercase tracking-wide text-white/80">
              Skills
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {data.skills.map((s) => (
                <div key={s} className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold">
                  {s}
                </div>
              ))}
            </div>
          </>
        ) : null}
      </div>

      <div>
        {p.summary ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-[13px] leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
            {p.summary}
          </div>
        ) : null}

        {data.experience?.length ? (
          <>
            <SectionTitle>Experience</SectionTitle>
            <div className="mt-3 grid gap-3">
              {data.experience.map((exp) => (
                <div key={exp.id} className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900 dark:text-white">
                        {exp.title || 'Role'}
                      </div>
                      <div className="mt-0.5 text-[12px] text-slate-600 dark:text-slate-300">{exp.company}</div>
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-300">
                      {exp.start || ''}{exp.start && exp.end ? ' — ' : ''}{exp.end || ''}
                    </div>
                  </div>
                  <ul className="mt-2 list-disc pl-5 text-[12px] leading-relaxed text-slate-700 dark:text-slate-200">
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
                <div key={pr.id} className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="text-[13px] font-semibold text-slate-900 dark:text-white">{pr.name}</div>
                    {pr.link ? (
                      <div className="text-[11px] font-medium text-slate-500 dark:text-slate-300">{pr.link}</div>
                    ) : null}
                  </div>
                  {pr.description ? (
                    <div className="mt-2 text-[12px] leading-relaxed text-slate-700 dark:text-slate-200">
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
                <div key={edu.id || idx} className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-slate-900 dark:text-white">{edu.school}</div>
                      <div className="mt-0.5 text-[12px] text-slate-700 dark:text-slate-200">{edu.degree}</div>
                      {edu.details ? (
                        <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-300">{edu.details}</div>
                      ) : null}
                    </div>
                    <div className="shrink-0 text-[11px] font-medium text-slate-500 dark:text-slate-300">
                      {edu.start || ''}{edu.start && edu.end ? ' — ' : ''}{edu.end || ''}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}
