'use client'

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 md:order-1">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/professional-aesthetician-treating-patient-luxury-.jpg"
                alt="Profissional de estética atendendo paciente"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Excelência em
              <span className="block text-primary">Estética Avançada</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Na BellaDerme, acreditamos que a beleza verdadeira vem do bem-estar e da confiança.
              Com mais de uma década de experiência, nossa equipe de profissionais qualificados utiliza
              os mais modernos aparelhos e tecnologias para oferecer resultados excepcionais.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Cada paciente recebe um atendimento personalizado e humanizado, com protocolos
              específicos para suas necessidades individuais. Nosso compromisso é transformar
              sua autoestima e bem-estar através de tratamentos seguros e eficazes.
            </p>
            <a
              href="#contact"
              className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105"
            >
              Saiba Mais
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
