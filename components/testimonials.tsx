export default function Testimonials() {
  const testimonials = [
    {
      name: 'João Silva',
      role: 'Cliente Regular',
      text: 'Melhor espetinho que já comi na vida! Atendimento impecável e entrega rápida.',
      rating: 5,
    },
    {
      name: 'Carla Mendes',
      role: 'Empresária',
      text: 'Qualidade incrível, carne sempre fresca e bem temperada. Meus clientes adoram!',
      rating: 5,
    },
    {
      name: 'Lucas Santos',
      role: 'Organizador de Eventos',
      text: 'Perfeito para eventos. Entrega no prazo, produto excelente. Recomendo demais!',
      rating: 5,
    },
  ];

  return (
    <section id="depoimentos" className="py-20 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white">O Que Dizem Nossos Clientes</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Confira os depoimentos de quem já experimentou nossos espetinhos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-primary/10 border-l-4 border-primary rounded-lg p-8 hover:shadow-2xl transition-all hover:bg-primary/20"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className="text-primary text-xl">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-100 mb-6 italic text-lg">"{testimonial.text}"</p>
              <div>
                <p className="font-bold text-white">{testimonial.name}</p>
                <p className="text-gray-400 text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
