'use client'

import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Camila F.',
    text: 'Minha pele mudou completamente! Os tratamentos são incríveis e o atendimento é impecável. Recomendo para todas as amigas.',
    rating: 5,
  },
  {
    name: 'Jessica S.',
    text: 'A depilação a laser foi sem dor e os resultados são duradouros. Equipe muito profissional e atenciosa.',
    rating: 5,
  },
  {
    name: 'Marina L.',
    text: 'Fiz drenagem linfática e a diferença é visível. O ambiente é luxuoso e relaxante. Voltaria sempre!',
    rating: 5,
  },
  {
    name: 'Amanda T.',
    text: 'Melhor decisão que tomei para cuidar da minha beleza. Resultados reais e equipe excepcional.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            O que Nossas Clientes Dizem
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Depoimentos reais de pacientes satisfeitas
          </p>
          <div className="h-1 w-16 bg-primary rounded-full mx-auto mt-6"></div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Name */}
              <p className="font-semibold text-primary">— {testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
