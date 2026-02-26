export default function Skills() {
  const skillCategories = [
    {
      category: 'Languages',
      skills: ['Java', 'JavaScript', 'TypeScript', 'SQL', 'HTML5', 'CSS3'],
    },
    {
      category: 'Frameworks & Technologies',
      skills: ['Spring Boot', 'NodeJS', 'ExpressJS', 'ReactJS', 'Apache Kafka'],
    },
    {
      category: 'Databases & Storage',
      skills: ['Firebase Database', 'MongoDB', 'PostgreSQL', 'MySQL'],
    },
    {
      category: 'Developer Tools',
      skills: ['VS Code', 'IntelliJ IDEA', 'Android Studio', 'Git', 'GitHub', 'Postman', 'MySQL Workbench'],
    },
    {
      category: 'Additional Skills',
      skills: ['Docker', 'Microservices', 'API Design', 'Authentication', 'Real-time Systems', 'Cloud Integration'],
    },
  ]

  return (
    <section className="space-y-8">
      <h2 className="text-3xl font-bold">Skills & Expertise</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, index) => (
          <div key={index} className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">{category.category}</h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-secondary/40 text-foreground rounded-lg border border-primary/20 text-sm font-medium hover:border-primary/50 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="mt-12 pt-8 border-t border-border space-y-6">
        <h3 className="text-lg font-semibold">Education</h3>
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-primary">B.E. in Computer Engineering</h4>
            <p className="text-muted-foreground">Thakur College of Engineering, Mumbai</p>
            <p className="text-sm text-muted-foreground">August 2023 - October 2026 | CGPA: 8.19 / 10</p>
          </div>
          <div>
            <h4 className="font-semibold text-primary">Diploma in Engineering</h4>
            <p className="text-muted-foreground">Thakur Polytechnic, Mumbai</p>
            <p className="text-sm text-muted-foreground">August 2020 - March 2023 | Percentage: 86.13%</p>
          </div>
        </div>
      </div>
    </section>
  )
}
