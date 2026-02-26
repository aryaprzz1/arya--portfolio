export default function About() {
  return (
    <section className="space-y-8">
      <div className="space-y-6">
        <h2 className="text-3xl font-bold">About</h2>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
          I'm a passionate backend engineer and full-stack developer currently pursuing B.E. in Computer Engineering at Thakur College of Engineering. With expertise in building scalable microservices, real-time systems, and distributed architectures, I focus on clean code and high-performance solutions.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
          My experience spans across Spring Boot microservices, Node.js APIs, Firebase integration, and modern cloud technologies. I'm particularly interested in system design, API optimization, and leveraging AI/ML to create intelligent applications. I'm committed to continuous learning and contributing to the developer community.
        </p>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-border">
        <div>
          <div className="text-3xl font-bold text-primary">3</div>
          <p className="text-sm text-muted-foreground mt-2">Major Projects</p>
        </div>
        <div>
          <div className="text-3xl font-bold text-primary">200+</div>
          <p className="text-sm text-muted-foreground mt-2">Users Impacted</p>
        </div>
        <div>
          <div className="text-3xl font-bold text-primary">8.19/10</div>
          <p className="text-sm text-muted-foreground mt-2">CGPA</p>
        </div>
      </div>
    </section>
  )
}
