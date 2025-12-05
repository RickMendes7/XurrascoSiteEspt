'use client';

import { Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      'Olá! Gostaria de fazer um pedido de espetinhos. Qual é a disponibilidade?'
    );
    window.open(`https://wa.me/5511996311105?text=${message}`, '_blank');
  };

  return (
    <section id="contato" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-primary">Entre em Contato</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Faça seu pedido e receba nossos deliciosos espetinhos na brasa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Phone */}
          <div className="bg-muted rounded-xl p-8 text-center hover:shadow-lg transition">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Phone className="text-primary" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
            <p className="text-muted-foreground mb-4">+55 (11) 99631-1105</p>
            <button
              onClick={handleWhatsApp}
              className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Chamar no WhatsApp
            </button>
          </div>

          {/* Email */}
          <div className="bg-muted rounded-xl p-8 text-center hover:shadow-lg transition">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Mail className="text-primary" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Email</h3>
            <p className="text-muted-foreground mb-4">contato@xurrasco.com</p>
            <a
              href="mailto:contato@xurrasco.com"
              className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition inline-block"
            >
              Enviar Email
            </a>
          </div>

          {/* Location */}
          <div className="bg-muted rounded-xl p-8 text-center hover:shadow-lg transition">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <MapPin className="text-primary" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Localização</h3>
            <p className="text-muted-foreground mb-4">Distribuindo qualidade em toda a região</p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition inline-block"
            >
              Ver no Mapa
            </a>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Pronto para Provar o Melhor Espetinho?</h3>
          <p className="text-lg mb-8 opacity-95">
            Faça seu pedido agora mesmo pelo WhatsApp e receba na sua porta!
          </p>
          <button
            onClick={handleWhatsApp}
            className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition text-lg"
          >
            Fazer Pedido Agora
          </button>
        </div>
      </div>
    </section>
  );
}
