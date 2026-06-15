import {Monitor, Server, Wrench, Bug} from "lucide-react";
const skillCategories = [
  {
    category: "Frontend",
    icon: <Monitor />,
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 80 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  {
    category: "Backend",
    icon: <Server />,
    skills: [
      { name: "Node.js", level: 85 },
      { name: "GraphQL", level: 80 },
      { name: "PostgreSQL", level: 78 },
      { name: "Redis", level: 72 },
    ],
  },
  {
    category: "DevOps & Tools",
    icon: <Wrench />,
    skills: [
      { name: "Docker", level: 75 },
      { name: "AWS", level: 70 },
      { name: "GitHub Actions", level: 82 },
      { name: "Vercel", level: 90 },
    ],
  },
  {
    category: "Testing & Design",
    icon: <Bug />,
    skills: [
      { name: "Jest", level: 85 },
      { name: "Cypress", level: 60 },
      { name: "Figma", level: 80 },
      { name: "Prisma", level: 75 },
    ],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            What I Know
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Skills that{" "}
            <span className="font-serif italic font-normal text-white">
              get things done.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A snapshot of the technologies and tools I use to build fast,
            scalable, and beautiful products.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500 animate-fade-in"
              style={{ animationDelay: `${(idx + 1) * 150}ms` }}
            >
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="text-xl font-semibold">{cat.category}</h3>
              </div>

              {/* Skill Bars */}
              <div className="space-y-4">
                {cat.skills.map((skill, skillIdx) => (
                  <div key={skillIdx}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-muted-foreground">
                        {skill.name}
                      </span>
                      <span className="text-sm text-primary font-medium">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full transition-all duration-700"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};