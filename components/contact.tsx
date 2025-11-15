'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Prepare WhatsApp message
    const message = `Olá! Meu nome é ${formData.name}. Telefone: ${formData.phone}. Email: ${formData.email}. Mensagem: ${formData.message}`
    const encodedMessage = encodeURIComponent(message)
    window.open(
      `https://wa.me/5599999999999?text=${encodedMessage}`,
      '_blank'
    )
    setFormData({ name: '', phone: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Agende sua Avaliação
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Entre em contato conosco e descubra como podemos ajudar você
          </p>
          <div className="h-1 w-16 bg-primary rounded-full mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            {/* Address */}
            <div className="flex gap-4">
              <div className="p-3 bg-primary bg-opacity-10 rounded-lg h-fit">
                <MapPin size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Endereço</h3>
                <p className="text-muted-foreground">
                  Rua da Beleza, 123<br />
                  Centro - Sua Cidade, XX 12345-678
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="p-3 bg-primary bg-opacity-10 rounded-lg h-fit">
                <Phone size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Telefone</h3>
                <a
                  href="tel:+5599999999999"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  (99) 99999-9999
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4">
              <div className="p-3 bg-primary bg-opacity-10 rounded-lg h-fit">
                <Mail size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">E-mail</h3>
                <a
                  href="mailto:contato@belladerme.com.br"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  contato@belladerme.com.br
                </a>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Redes Sociais</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="p-3 bg-primary bg-opacity-10 rounded-lg hover:bg-opacity-20 transition-all"
                >
                  <Instagram size={20} className="text-primary" />
                </a>
                <a
                  href="https://wa.me/5599999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-primary bg-opacity-10 rounded-lg hover:bg-opacity-20 transition-all"
                >
                  <Phone size={20} className="text-primary" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-primary bg-opacity-10 rounded-lg hover:bg-opacity-20 transition-all"
                >
                  <Facebook size={20} className="text-primary" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Seu Nome"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Seu Telefone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <input
                type="email"
                name="email"
                placeholder="Seu E-mail"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              />

              <textarea
                name="message"
                placeholder="Sua Mensagem"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-6 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-[1.02]"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
