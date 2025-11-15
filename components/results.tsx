'use client'

export default function Results() {
  const results = [
    {
      image: '/before-after-facial-treatment-skin-transformation.jpg',
      alt: 'Resultado antes e depois tratamento facial',
    },
    {
      image: '/before-after-skin-care-complexion-improvement.jpg',
      alt: 'Resultado antes e depois skincare avançado',
    },
    {
      image: '/before-after-body-contouring-aesthetic-treatment.jpg',
      alt: 'Resultado antes e depois tratamento corporal',
    },
    {
      image: '/before-after-skin-rejuvenation-laser-treatment.jpg',
      alt: 'Resultado antes e depois rejuvenescimento',
    },
  ]

  return (
    <section id="results" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Resultados que Transformam
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Veja os resultados reais dos nossos tratamentos
          </p>
          <div className="h-1 w-16 bg-primary rounded-full mx-auto mt-6"></div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map((result, index) => (
            <div
              key={index}
              className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative overflow-hidden h-80 bg-muted">
                <img
                  src={result.image || "/placeholder.svg"}
                  alt={result.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
