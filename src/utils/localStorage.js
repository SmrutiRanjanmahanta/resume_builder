export function getSession() {
  try {
    const raw = localStorage.getItem('rb_session')
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function setSession(session) {
  localStorage.setItem('rb_session', JSON.stringify(session))
}

export function clearSession() {
  localStorage.removeItem('rb_session')
}

function safeParseArray(raw) {
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function listResumes() {
  return safeParseArray(localStorage.getItem('rb_resumes') || '[]')
}

export function getResumeById(id) {
  const resumes = listResumes()
  return resumes.find((r) => r.id === id) || null
}

export function upsertResume(resume) {
  const resumes = listResumes()
  const idx = resumes.findIndex((r) => r.id === resume.id)
  const next = { ...resume, updatedAt: Date.now() }
  if (idx >= 0) resumes[idx] = next
  else resumes.unshift(next)
  localStorage.setItem('rb_resumes', JSON.stringify(resumes))
  return next
}

export function deleteResumeById(id) {
  const resumes = listResumes().filter((r) => r.id !== id)
  localStorage.setItem('rb_resumes', JSON.stringify(resumes))
}

export function createBlankResume({ name } = {}) {
  const now = Date.now()
  return {
    id: crypto?.randomUUID ? crypto.randomUUID() : String(now),
    name: name || 'Untitled Resume',
    createdAt: now,
    updatedAt: now,
    data: {
      template: 'one',
      photoDataUrl: '',
      personal: {
        fullName: 'Your Name',
        role: 'Your Role',
        email: 'you@email.com',
        phone: '+91 00000 00000',
        location: 'City, Country',
        website: '',
        linkedin: '',
        summary:
          'Write a crisp 2–3 line summary highlighting your impact, strengths, and what roles you are targeting.',
      },
      education: [
        {
          id: crypto?.randomUUID ? crypto.randomUUID() : String(now + 1),
          school: 'University Name',
          degree: 'B.Tech / B.Sc',
          start: '2019',
          end: '2023',
          details: 'CGPA: 8.5 / 10',
        },
      ],
      skills: ['React', 'JavaScript', 'Tailwind CSS', 'REST APIs'],
      experience: [
        {
          id: crypto?.randomUUID ? crypto.randomUUID() : String(now + 2),
          company: 'Company Name',
          title: 'Frontend Developer',
          start: '2023',
          end: 'Present',
          bullets: [
            'Built responsive UI with React and Tailwind, improving task completion by 18%.',
            'Collaborated with design and backend teams to ship weekly releases.',
          ],
        },
      ],
      projects: [
        {
          id: crypto?.randomUUID ? crypto.randomUUID() : String(now + 3),
          name: 'Project Name',
          link: '',
          description:
            'Describe what you built, the tech used, and the measurable outcome (performance, users, speed, etc.).',
        },
      ],
    },
  }
}
