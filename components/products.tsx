export default function Products() {
  const products = [
    {
      name: 'Espetinho de Carne',
      description: 'Carne vermelha de primeira qualidade, macia e suculenta na brasa',
      price: 'A partir de R$ 35,00',
      icon: '🔥',
    },
    {
      name: 'Espetinho de Frango',
      description: 'Peito de frango premium, temperado com especiarias selecionadas',
      price: 'A partir de R$ 28,00',
      icon: '🍗',
    },
    {
      name: 'Espetinho Misto',
      description: 'Combinação perfeita de carne e frango, o melhor dos dois mundos',
      price: 'A partir de R$ 38,00',
      icon: '✨',
    },
    {
      name: 'Espetinho de Queijo',
      description: 'Queijo derretido na brasa com vegetais frescos, vegetariano',
      price: 'A partir de R$ 25,00',
      icon: '🧀',
    },
    {
      name: 'Espetinho de Linguiça',
      description: 'Linguiça caseira artesanal, temperada com toque especial',
      price: 'A partir de R$ 30,00',
      icon: '🌶️',
    },
    {
      name: 'Espetinho Premium',
      description: 'Nossa especialidade: carne wagyu com flores de sal e alecrim',
      price: 'A partir de R$ 65,00',
      icon: '👑',
    },
  ];

  return (
    <section id="produtos" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-primary">Nossos Produtos</h2>
          <p className="text-foreground text-lg max-w-2xl mx-auto">
            Conheça nossa variedade de espetinhos artesanais, preparados com carinho e qualidade
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-background border-2 border-primary/10 rounded-xl p-8 hover:shadow-xl hover:border-primary transition-all"
            >
              <div className="text-5xl mb-4">{product.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-3">{product.name}</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">{product.description}</p>
              <p className="text-primary font-bold text-lg">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
