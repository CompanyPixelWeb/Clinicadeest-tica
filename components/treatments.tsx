'use client'

import { Sparkles, Droplet, Wind, Waves, Zap, Wand2, Activity, Dice1 as Ice } from 'lucide-react'

const treatments = [
  {
    icon: Sparkles,
    title: 'Limpeza de Pele Profunda',
    description: 'Removendo impurezas e estimulando a regeneração celular',
  },
  {
    icon: Droplet,
    title: 'Peeling Químico',
    description: 'Renovação profunda com ingredientes de alta concentração',
  },
  {
    icon: Wand2,
    title: 'Skincare Avançado',
    description: 'Protocolos personalizados para cada tipo de pele',
  },
  {
    icon: Waves,
    title: 'Drenagem Linfática',
    description: 'Eliminação de toxinas e redução de inchaço',
  },
  {
    icon: Wind,
    title: 'Tratamento Contra Estrias',
    description: 'Tecnologia avançada para suavização e clareamento',
  },
  {
    icon: Zap,
    title: 'Depilação a Laser',
    description: 'Remoção permanente sem dor e segura para todos os tipos de pele',
  },
  {
    icon: Activity,
    title: 'Massagem Modeladora',
    description: 'Esculturando o corpo e melhorando a circulação',
  },
  {
    icon: Ice,
    title: 'Criolipólise',
    description: 'Congelamento de gordura sem cortes ou cicatrizes',
  },
]

export default function Treatments() {
  return (
    <section id="treatments" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos Tratamentos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore nossa ampla gama de serviços de estética avançada
          </p>
          <div className="h-1 w-16 bg-primary rounded-full mx-auto mt-6"></div>
        </div>

        {/* Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((treatment, index) => {
            const Icon = treatment.icon
            return (
              <div
                key={index}
                className="group bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:border-primary cursor-pointer hover:-translate-y-1"
              >
                <div className="mb-4 p-3 bg-primary bg-opacity-10 rounded-lg w-fit group-hover:bg-primary group-hover:bg-opacity-20 transition-all">
                  <Icon size={28} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {treatment.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {treatment.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
