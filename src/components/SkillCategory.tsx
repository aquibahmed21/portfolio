interface Skill { name: string; level: number; note?: string }
interface Props { title: string; skills: Skill[]; wide?: boolean; className?: string }

const SkillCategory = ({ title, skills, wide = false, className = '' }: Props) => (
  <div className={`card p-6 ${className}`}>
    <h3 className="text-lg font-semibold text-white">{title}</h3>
    <div className={`mt-5 ${wide ? 'grid gap-x-10 gap-y-6 md:grid-cols-2' : 'space-y-5'}`}>
      {skills.map((s) => (
        <div key={s.name}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="font-medium text-slate-200">{s.name}</span>
            <span className="tabular-nums text-slate-500">{s.level}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
            <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-400" style={{ width: `${s.level}%` }} />
          </div>
          {s.note && <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.note}</p>}
        </div>
      ))}
    </div>
  </div>
);

export default SkillCategory;
