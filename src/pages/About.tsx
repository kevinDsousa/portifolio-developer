export function About() {
  return (
    <div className="space-y-8 py-8">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold">Sobre Mim</h1>
        <p className="text-lg text-muted-foreground">
          Desenvolvedor apaixonado por tecnologia e inovação
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Tecnologias</h2>
        <div className="flex flex-wrap gap-2">
          {[
            'React',
            'TypeScript',
            'Node.js',
            'Python',
            'PostgreSQL',
            'MongoDB',
            'Docker',
            'AWS',
          ].map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Experiência</h2>
        <p className="text-muted-foreground">
          Adicione informações sobre sua experiência profissional aqui
        </p>
      </section>
    </div>
  )
}

