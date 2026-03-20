function SectionTitle({ children }) {
  return (
    <div className="mt-5 flex items-center gap-3">
      <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/10" />
      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-300">
        {children}
      </div>
      <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/10" />
    </div>
  )
}

export default function TemplateThree({ data }) {
  const p = data.personal

  return (
    <div className="font-sans">
      <div className="rounded-2xl border border-slate-200 p-5 dark:border-white/10">
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0">
            <div className="text-[22px] font-semibold tracking-tight text-slate-900 dark:text-white">
              {p.fullName}
            </div>
            <div className="mt-1 text-[13px] font-medium text-indigo-600 dark:text-indigo-300">
              {p.role}
            </div>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-slate-600 dark:text-slate-300">
              {p.email ? <div>{p.email}</div> : null}
              {p.phone ? <div>{p.phone}</div> : null}
              {p.location ? <div>{p.location}</div> : null}
              {p.website ? <div>{p.website}</div> : null}
              {p.linkedin ? <div>{p.linkedin}</div> : null}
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

        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_240px]">
          <div>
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
                            <span className="font-medium text-slate-600 dark:text-slate-300">
                              {' '}
                              • {exp.company}
                            </span>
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
                        <div className="text-[13px] font-semibold text-slate-900 dark:text-white">
                          {pr.name}
                        </div>
                        {pr.link ? (
                          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-300">
                            {pr.link}
                          </div>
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
          </div>

          <div>
            {data.skills?.length ? (
              <>
                <SectionTitle>Skills</SectionTitle>
                <div className="mt-3 flex flex-wrap gap-2">
                  {data.skills.map((s) => (
                    <div
                      key={s}
                      className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                    >
                      {s}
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
                    <div key={edu.id || idx} className="grid gap-0.5">
                      <div className="text-[13px] font-semibold text-slate-900 dark:text-white">
                        {edu.school}
                      </div>
                      <div className="text-[12px] text-slate-700 dark:text-slate-200">{edu.degree}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-300">
                        {edu.start || ''}{edu.start && edu.end ? ' — ' : ''}{edu.end || ''}
                        {edu.details ? ` • ${edu.details}` : ''}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
