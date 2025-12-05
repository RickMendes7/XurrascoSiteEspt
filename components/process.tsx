export default function Process() {
  const steps = [
    {
      number: '1',
      title: 'Seleção de Ingredientes',
      description: 'Escolhemos os melhores ingredientes do mercado, priorizando qualidade e frescor',
    },
    {
      number: '2',
      title: 'Preparação Artesanal',
      description: 'Cada espetinho é montado manualmente com precisão e cuidado',
    },
    {
      number: '3',
      title: 'Tempero Perfeito',
      description: 'Temperamos com especiarias selecionadas seguindo nossa receita secreta',
    },
    {
      number: '4',
      title: 'Brasa na Hora',
      description: 'Assamos na brasa na hora do pedido, garantindo maciez e suculência',
    },
  ];

  return (
    <section id="processo" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-primary">Nosso Processo</h2>
          <p className="text-foreground text-lg max-w-2xl mx-auto">
            Qualidade em cada etapa, resultado perfeito em seu prato
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Circle number */}
              <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-3xl font-bold mb-4 mx-auto">
                {step.number}
              </div>
              
              {/* Content */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>

              {/* Line connector (hide on last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-primary/30"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
