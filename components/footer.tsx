'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-xl font-bold text-primary mb-2">BellaDerme</h3>
          <p className="text-muted-foreground text-sm mb-6">
            Estética Avançada
          </p>
          <p className="text-muted-foreground text-sm">
            © {currentYear} BellaDerme Estética Avançada — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
