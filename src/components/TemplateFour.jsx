function Chip({ children }) {
  return (
    <div className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white/90">
      {children}
    </div>
  )
}

function SectionTitle({ children }) {
  return (
    <div className="mt-5 flex items-center gap-2">
      <div className="h-2 w-2 rounded-full bg-gradient-to-br from-fuchsia-400 to-amber-300" />
      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-300">
        {children}
      </div>
      <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
    </div>
  )
}

export default function TemplateFour({ data }) {
  const p = data.personal

  return (
    <div className="font-sans">
      <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
        <div className="relative bg-gradient-to-br from-indigo-600 via-fuchsia-600 to-amber-400 p-6 text-white">
          <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/15 blur-2xl" />
          <div className="absolute -bottom-12 -left-10 h-52 w-52 rounded-full bg-black/10 blur-2xl" />

          <div className="relative flex items-start justify-between gap-6">
            <div className="min-w-0">
              <div className="text-[24px] font-semibold leading-tight tracking-tight">{p.fullName}</div>
              <div className="mt-1 text-[13px] font-semibold text-white/90">{p.role}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.email ? <Chip>{p.email}</Chip> : null}
                {p.phone ? <Chip>{p.phone}</Chip> : null}
                {p.location ? <Chip>{p.location}</Chip> : null}
                {p.website ? <Chip>{p.website}</Chip> : null}
                {p.linkedin ? <Chip>{p.linkedin}</Chip> : null}
              </div>
            </div>

            {data.photoDataUrl ? (
              <img
                src={data.photoDataUrl}
                alt="Profile"
                className="h-20 w-20 shrink-0 rounded-2xl border border-white/30 object-cover"
              />
            ) : (
              <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-white/30 bg-white/10 text-lg font-semibold">
                {p.fullName?.trim()?.[0] || 'Y'}
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-6 bg-white p-6 text-slate-900 dark:bg-[#0E1324] dark:text-slate-100 md:grid-cols-[1fr_260px]">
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
                          <div className="mt-0.5 text-[12px] font-medium text-slate-600 dark:text-slate-300">
                            {exp.company}
                          </div>
                        </div>
                        <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-300">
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
                          <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                            {pr.link}
                          </div>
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
          </div>

          <div>
            {data.skills?.length ? (
              <>
                <SectionTitle>Skills</SectionTitle>
                <div className="mt-3 flex flex-wrap gap-2">
                  {data.skills.map((s) => (
                    <div
                      key={s}
                      className="rounded-full bg-gradient-to-r from-indigo-500/15 via-fuchsia-500/15 to-amber-400/15 px-2.5 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200 dark:text-slate-200 dark:ring-white/10"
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
                    <div key={edu.id || idx} className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                      <div className="text-[13px] font-semibold text-slate-900 dark:text-white">{edu.school}</div>
                      <div className="mt-0.5 text-[12px] text-slate-700 dark:text-slate-200">{edu.degree}</div>
                      <div className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-300">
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
