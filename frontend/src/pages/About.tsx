import { useEffect, useState } from 'react'
import Footer from '../components/Footer'
import SkillBadge from '../components/SkillBadge'

interface About {
  name: string
  title: string
  tagline: string
  bio: string
  vibeCheck: string[]
  stats: {
    yearsCoding: number
    projectsBuilt: number
    coffeeConsumed: number
  }
}

interface Skill {
  id: string
  name: string
  category: string
  level: number
}

export default function About() {
  const [about, setAbout] = useState<About | null>(null)
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/about').then((res) => res.json()),
      fetch('/api/skills').then((res) => res.json()),
    ])
      .then(([aboutData, skillsData]) => {
        if (aboutData.success) setAbout(aboutData.data)
        if (skillsData.success) setSkills(skillsData.data)
      })
      .finally(() => setLoading(false))
  }, [])

  const categories = [
    { key: 'frontend', label: 'Frontend', icon: '⚛️' },
    { key: 'backend', label: 'Backend', icon: '🔥' },
    { key: 'devops', label: 'DevOps', icon: '🚀' },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <section className="flex-1 px-6 pt-28 pb-16">
        <div className="max-w-4xl mx-auto">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : about && (
            <>
              {/* Header */}
              <div className="text-center mb-16">
                <span className="text-primary font-mono">// About Me</span>
                <h1 className="font-space font-bold text-4xl md:text-5xl mt-2">
                  <span className="gradient-text">Who Am I?</span>
                </h1>
              </div>

              {/* Bio Card */}
              <div className="card p-8 mb-12 relative overflow-hidden">
                {/* Code decoration */}
                <div className="absolute top-4 right-4 text-white/10 font-mono text-xs">
                  main() {'{'} life = "interesting"; {'}'}
                </div>

                <div className="relative">
                  <h2 className="font-space font-bold text-2xl mb-4">
                    {about.name} <span className="text-primary">//</span> {about.title}
                  </h2>
                  <p className="text-lg text-white/80 mb-4">{about.tagline}</p>
                  <p className="text-white/60 mb-6">{about.bio}</p>

                  {/* Vibe check */}
                  <div className="bg-primary/10 rounded-xl p-4 border border-primary/20">
                    <h3 className="font-space font-semibold mb-2 flex items-center gap-2">
                      <span>✨</span> Vibe Check
                    </h3>
                    <ul className="grid grid-cols-2 gap-2">
                      {about.vibeCheck.map((vibe, i) => (
                        <li key={i} className="text-sm text-white/70">
                          {vibe}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-12">
                {[
                  { label: 'Years Coding', value: `${about.stats.yearsCoding}+`, emoji: '💻' },
                  { label: 'Projects Built', value: `${about.stats.projectsBuilt}+`, emoji: '🚀' },
                  { label: 'Coffee Consumed', value: about.stats.coffeeConsumed.toLocaleString(), emoji: '☕' },
                ].map((stat) => (
                  <div key={stat.label} className="card p-6 text-center">
                    <div className="text-3xl mb-2">{stat.emoji}</div>
                    <div className="font-space font-bold text-2xl gradient-text">{stat.value}</div>
                    <div className="text-sm text-white/50">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div>
                <h2 className="font-space font-bold text-2xl mb-8 text-center">
                  <span className="gradient-text">Tech Stack</span>
                </h2>

                <div className="space-y-8">
                  {categories.map((cat) => {
                    const catSkills = skills.filter((s) => s.category === cat.key)
                    if (catSkills.length === 0) return null
                    return (
                      <div key={cat.key} className="card p-6">
                        <h3 className="font-space font-semibold mb-4 flex items-center gap-2">
                          <span>{cat.icon}</span> {cat.label}
                        </h3>
                        <div className="space-y-3">
                          {catSkills.map((skill) => (
                            <SkillBadge key={skill.id} name={skill.name} level={skill.level} />
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
