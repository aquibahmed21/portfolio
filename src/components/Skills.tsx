import SkillCategory from './SkillCategory';
import Reveal from './Reveal';
import Tilt from './Tilt';

const Skills = () => {
  const skillCategories = [
    {
      id: 1,
      title: 'Frontend',
      skills: [
        { name: 'TypeScript', level: 85 },
        { name: 'Javascript', level: 80 },
        { name: 'React', level: 55 },
      ],
    },
    {
      id: 2,
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 55 },
        { name: 'Express', level: 70 },
        { name: 'MongoDB', level: 60 },
      ],
    },
    {
      id: 3,
      title: 'Tools',
      skills: [
        { name: 'Git', level: 90 },
      ],
    },
  ];

  const aiSkills = {
    id: 4,
    title: 'Setup, LLMs & Claude',
    skills: [
      {
        name: 'Claude Code',
        level: 80,
        note: 'My daily tool for most side projects. I let it draft, then I read, run and correct what it wrote.',
      },
      {
        name: 'Setting up environments & servers',
        level: 75,
        note: 'Linux, tunnels, Android toolchains and deployments. I get things running quickly.',
      },
      {
        name: 'Local LLMs (llama.cpp, LM Studio)',
        level: 60,
        note: 'I run and wire them into apps, including one on my phone. I have not trained or fine-tuned any.',
      },
      {
        name: 'RAG',
        level: 30,
        note: 'I understand how it works but have not shipped one yet. Still learning.',
      },
    ],
  };

  return (
    <section id="skills" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="h2">What I work with.</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {skillCategories.map((category, i) => (
            <Reveal key={category.id} delay={i * 80}>
              <Tilt max={4} className="h-full"><SkillCategory {...category} className="h-full" /></Tilt>
            </Reveal>
          ))}
          <Reveal className="md:col-span-3">
            <SkillCategory {...aiSkills} wide />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Skills;
