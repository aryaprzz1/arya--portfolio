export default function Experience() {
  const experiences = [
    {
      title: 'Android Developer Intern',
      company: 'Static Inc.',
      period: 'July 2022 – August 2022',
      responsibilities: [
        'Developed the NET Diploma Application using Android Studio (Java), successfully deployed and used by over 200+ diploma students',
        'Implemented the Least Recently Used (LRU) caching algorithm to optimize screen transitions and reduce memory consumption',
        'Integrated Firebase SDK to enable secure user authentication and real-time cloud messaging features',
        'Connected and consumed third-party APIs to embed AI-powered features and blockchain-based functionality into the app',
      ],
    },
  ]

  return (
    <section className="space-y-8">
      <h2 className="text-3xl font-bold">Experience</h2>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div key={index} className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold">{exp.title}</h3>
                <p className="text-primary font-medium mt-1">{exp.company}</p>
              </div>
              <span className="text-sm text-muted-foreground whitespace-nowrap ml-4">
                {exp.period}
              </span>
            </div>

            <ul className="space-y-2 pl-0">
              {exp.responsibilities.map((responsibility, idx) => (
                <li key={idx} className="flex gap-3 text-muted-foreground">
                  <span className="text-primary font-bold mt-1">▸</span>
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>

            {index < experiences.length - 1 && (
              <div className="pt-8 border-b border-border" />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
