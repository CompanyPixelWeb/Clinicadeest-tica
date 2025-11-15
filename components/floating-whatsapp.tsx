'use client'

import { MessageCircle } from 'lucide-react'

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/5599999999999"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all animate-bounce z-40"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  )
}
