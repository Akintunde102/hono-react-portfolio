import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-primary/20 border border-primary/30 animate-glow">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm text-white/80">Available for freelance work</span>
          </div>

          {/* Main heading */}
          <h1 className="font-space font-bold text-5xl md:text-7xl mb-6 leading-tight">
            Hi, I'm{' '}
            <span className="gradient-text">Your Name</span>
            <br />
            <span className="text-3xl md:text-5xl text-white/80">Full Stack Developer</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
            Turning caffeine into clean code 🚀 Building blazingly fast apps with Hono, React & TypeScript.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/projects" className="btn-primary">
              View My Work 🚀
            </Link>
            <Link to="/contact" className="btn-secondary">
              Get In Touch 💬
            </Link>
          </div>

          {/* Tech badges */}
          <div className="mt-16 flex flex-wrap justify-center gap-4">
            {['React', 'TypeScript', 'Hono', 'Node.js', 'PostgreSQL', 'Docker'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-mono">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
