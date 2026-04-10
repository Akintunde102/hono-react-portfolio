export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-white/50 font-space">
          Built with 💜 using Hono + React | {new Date().getFullYear()}
        </p>
        <div className="mt-4 flex justify-center gap-4">
          <a href="#" className="text-white/50 hover:text-primary transition-colors">GitHub</a>
          <a href="#" className="text-white/50 hover:text-primary transition-colors">Twitter</a>
          <a href="#" className="text-white/50 hover:text-primary transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}
