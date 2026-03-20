import { useMemo } from 'react'

function Section({ title, children }) {
  return (
    <div className="rounded-3xl border border-white/20 bg-white/50 p-5 dark:border-white/10 dark:bg-white/5">
      <div className="text-sm font-semibold text-slate-900 dark:text-white">{title}</div>
      <div className="mt-4 grid gap-4">{children}</div>
    </div>
  )
}

function Input({ label, value, onChange, placeholder }) {
  return (
    <label className="grid gap-2">
      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 rounded-2xl border border-slate-200 bg-white/70 px-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-200/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-indigo-300/50 dark:focus:ring-indigo-300/20"
      />
    </label>
  )
}

function TextArea({ label, value, onChange, placeholder, rows = 4 }) {
  return (
    <label className="grid gap-2">
      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-200/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-indigo-300/50 dark:focus:ring-indigo-300/20"
      />
    </label>
  )
}

function PillInput({ label, items, onChange, placeholder }) {
  const value = useMemo(() => (items || []).join(', '), [items])

  return (
    <label className="grid gap-2">
      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      <input
        value={value}
        onChange={(e) => {
          const list = e.target.value
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
          onChange(list)
        }}
        placeholder={placeholder}
        className="h-11 rounded-2xl border border-slate-200 bg-white/70 px-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-200/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-indigo-300/50 dark:focus:ring-indigo-300/20"
      />
      <div className="flex flex-wrap gap-2">
        {(items || []).slice(0, 12).map((s) => (
          <span
            key={s}
            className="rounded-full border border-white/20 bg-white/60 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            {s}
          </span>
        ))}
      </div>
    </label>
  )
}

export default function ResumeForm({ data, setData }) {
  const setPersonal = (patch) => setData((d) => ({ ...d, personal: { ...d.personal, ...patch } }))

  const onPhotoChange = async (file) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : ''
      setData((d) => ({ ...d, photoDataUrl: result }))
    }
    reader.readAsDataURL(file)
  }

  const addExperience = () => {
    const id = crypto?.randomUUID ? crypto.randomUUID() : String(Date.now())
    setData((d) => ({
      ...d,
      experience: [
        ...d.experience,
        { id, company: '', title: '', start: '', end: '', bullets: [''] },
      ],
    }))
  }

  const updateExperience = (id, patch) => {
    setData((d) => ({
      ...d,
      experience: d.experience.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    }))
  }

  const removeExperience = (id) => {
    setData((d) => ({ ...d, experience: d.experience.filter((x) => x.id !== id) }))
  }

  const addProject = () => {
    const id = crypto?.randomUUID ? crypto.randomUUID() : String(Date.now())
    setData((d) => ({
      ...d,
      projects: [...d.projects, { id, name: '', link: '', description: '' }],
    }))
  }

  const updateProject = (id, patch) => {
    setData((d) => ({
      ...d,
      projects: d.projects.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    }))
  }

  const removeProject = (id) => {
    setData((d) => ({ ...d, projects: d.projects.filter((x) => x.id !== id) }))
  }

  const updateEducation = (idx, patch) => {
    setData((d) => ({
      ...d,
      education: d.education.map((e, i) => (i === idx ? { ...e, ...patch } : e)),
    }))
  }

  return (
    <div className="grid gap-4">
      <Section title="Personal Info">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Full Name"
            value={data.personal.fullName}
            onChange={(v) => setPersonal({ fullName: v })}
            placeholder="John Doe"
          />
          <Input
            label="Role / Title"
            value={data.personal.role}
            onChange={(v) => setPersonal({ role: v })}
            placeholder="Frontend Developer"
          />
          <Input
            label="Email"
            value={data.personal.email}
            onChange={(v) => setPersonal({ email: v })}
            placeholder="john@email.com"
          />
          <Input
            label="Phone"
            value={data.personal.phone}
            onChange={(v) => setPersonal({ phone: v })}
            placeholder="+91 00000 00000"
          />
          <Input
            label="Location"
            value={data.personal.location}
            onChange={(v) => setPersonal({ location: v })}
            placeholder="City, Country"
          />
          <Input
            label="Website"
            value={data.personal.website}
            onChange={(v) => setPersonal({ website: v })}
            placeholder="portfolio.com"
          />
          <Input
            label="LinkedIn"
            value={data.personal.linkedin}
            onChange={(v) => setPersonal({ linkedin: v })}
            placeholder="linkedin.com/in/..."
          />
        </div>
        <TextArea
          label="Professional Summary"
          value={data.personal.summary}
          onChange={(v) => setPersonal({ summary: v })}
          placeholder="Write a short summary..."
          rows={4}
        />

        <label className="grid gap-2">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Profile Photo</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => onPhotoChange(e.target.files?.[0])}
            className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-2xl file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-slate-800 dark:text-slate-300 dark:file:bg-white dark:file:text-slate-900"
          />
          {data.photoDataUrl ? (
            <div className="flex items-center gap-3">
              <img
                src={data.photoDataUrl}
                alt="Profile"
                className="h-14 w-14 rounded-2xl border border-white/20 object-cover dark:border-white/10"
              />
              <button
                type="button"
                onClick={() => setData((d) => ({ ...d, photoDataUrl: '' }))}
                className="rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                Remove
              </button>
            </div>
          ) : null}
        </label>
      </Section>

      <Section title="Education">
        {data.education.map((edu, idx) => (
          <div key={edu.id || idx} className="grid gap-4 sm:grid-cols-2">
            <Input
              label="School"
              value={edu.school}
              onChange={(v) => updateEducation(idx, { school: v })}
              placeholder="University Name"
            />
            <Input
              label="Degree"
              value={edu.degree}
              onChange={(v) => updateEducation(idx, { degree: v })}
              placeholder="B.Tech / B.Sc"
            />
            <Input
              label="Start"
              value={edu.start}
              onChange={(v) => updateEducation(idx, { start: v })}
              placeholder="2019"
            />
            <Input
              label="End"
              value={edu.end}
              onChange={(v) => updateEducation(idx, { end: v })}
              placeholder="2023"
            />
            <div className="sm:col-span-2">
              <Input
                label="Details"
                value={edu.details}
                onChange={(v) => updateEducation(idx, { details: v })}
                placeholder="CGPA, achievements, coursework"
              />
            </div>
          </div>
        ))}
      </Section>

      <Section title="Skills">
        <PillInput
          label="Skills (comma separated)"
          items={data.skills}
          onChange={(skills) => setData((d) => ({ ...d, skills }))}
          placeholder="React, JavaScript, Tailwind"
        />
      </Section>

      <Section title="Experience">
        <div className="grid gap-4">
          {data.experience.map((exp) => (
            <div
              key={exp.id}
              className="rounded-3xl border border-white/20 bg-white/50 p-4 dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {exp.title || 'New Experience'}
                </div>
                <button
                  type="button"
                  onClick={() => removeExperience(exp.id)}
                  className="rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
                >
                  Remove
                </button>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Input
                  label="Company"
                  value={exp.company}
                  onChange={(v) => updateExperience(exp.id, { company: v })}
                  placeholder="Company Name"
                />
                <Input
                  label="Title"
                  value={exp.title}
                  onChange={(v) => updateExperience(exp.id, { title: v })}
                  placeholder="Frontend Developer"
                />
                <Input
                  label="Start"
                  value={exp.start}
                  onChange={(v) => updateExperience(exp.id, { start: v })}
                  placeholder="2023"
                />
                <Input
                  label="End"
                  value={exp.end}
                  onChange={(v) => updateExperience(exp.id, { end: v })}
                  placeholder="Present"
                />
              </div>

              <div className="mt-4 grid gap-3">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Bullet Points
                </div>
                {(exp.bullets || []).map((b, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      value={b}
                      onChange={(e) => {
                        const next = [...(exp.bullets || [])]
                        next[i] = e.target.value
                        updateExperience(exp.id, { bullets: next })
                      }}
                      placeholder="Describe impact, metrics, ownership..."
                      className="h-11 flex-1 rounded-2xl border border-slate-200 bg-white/70 px-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-200/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-indigo-300/50 dark:focus:ring-indigo-300/20"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = (exp.bullets || []).filter((_, idx) => idx !== i)
                        updateExperience(exp.id, { bullets: next.length ? next : [''] })
                      }}
                      className="rounded-2xl border border-slate-200 bg-white/70 px-3 text-xs font-semibold text-slate-800 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
                    >
                      −
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => updateExperience(exp.id, { bullets: [...(exp.bullets || []), ''] })}
                  className="w-fit rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                >
                  + Add bullet
                </button>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addExperience}
            className="rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            + Add Experience
          </button>
        </div>
      </Section>

      <Section title="Projects">
        <div className="grid gap-4">
          {data.projects.map((p) => (
            <div
              key={p.id}
              className="rounded-3xl border border-white/20 bg-white/50 p-4 dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {p.name || 'New Project'}
                </div>
                <button
                  type="button"
                  onClick={() => removeProject(p.id)}
                  className="rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
                >
                  Remove
                </button>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Input
                  label="Project Name"
                  value={p.name}
                  onChange={(v) => updateProject(p.id, { name: v })}
                  placeholder="Resume Builder"
                />
                <Input
                  label="Link"
                  value={p.link}
                  onChange={(v) => updateProject(p.id, { link: v })}
                  placeholder="https://github.com/..."
                />
              </div>
              <div className="mt-4">
                <TextArea
                  label="Description"
                  value={p.description}
                  onChange={(v) => updateProject(p.id, { description: v })}
                  placeholder="What you built, tech used, outcome..."
                  rows={3}
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addProject}
            className="rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            + Add Project
          </button>
        </div>
      </Section>
    </div>
  )
}
