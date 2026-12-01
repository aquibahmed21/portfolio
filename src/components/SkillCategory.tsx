
interface Skill {
  name: string;
  level: number;
  note?: string;
}

interface SkillCategoryProps {
  title: string;
  skills: Skill[];
  wide?: boolean;
}

const SkillCategory = ({ title, skills, wide = false }: SkillCategoryProps) => {
  return (
    <div className="p-6 bg-white border border-gray-100 rounded-lg shadow-sm">
      <h3 className="text-2xl font-semibold mb-6">{title}</h3>
      <div className={wide ? 'grid md:grid-cols-2 gap-x-12 gap-y-6' : 'space-y-4'}>
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between mb-1">
              <span className="font-medium">{skill.name}</span>
              <span className="text-gray-600">{skill.level}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${skill.level}%` }}
              />
            </div>
            {skill.note && <p className="text-sm text-gray-600 mt-2">{skill.note}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillCategory;
