interface SkillBadgeProps {
  name: string
  level: number
}

export default function SkillBadge({ name, level }: SkillBadgeProps) {
  const getColor = () => {
    if (level >= 90) return 'from-green-400 to-emerald-500'
    if (level >= 80) return 'from-blue-400 to-cyan-500'
    if (level >= 70) return 'from-purple-400 to-pink-500'
    return 'from-yellow-400 to-orange-500'
  }

  return (
    <div className="flex items-center gap-3 group">
      <span className="font-medium w-24 text-sm">{name}</span>
      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${getColor()} rounded-full transition-all duration-1000 group-hover:shadow-lg`}
          style={{ width: `${level}%` }}
        />
      </div>
      <span className="text-xs text-white/50 w-10">{level}%</span>
    </div>
  )
}
