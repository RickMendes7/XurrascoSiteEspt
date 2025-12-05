export default function About() {
  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 md:order-1">
            <img
              src="/churrasco-artesanal-na-brasa.jpg"
              alt="Processo de churrasco"
              className="w-full rounded-lg shadow-2xl"
            />
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <h2 className="text-4xl font-bold mb-6 text-primary">Sobre a Xurrasco</h2>
            <p className="text-foreground text-lg mb-4 leading-relaxed">
              A Xurrasco é mais que um negócio, é uma paixão pela tradição do churrasco brasileiro. Desde o início, trabalhamos com ingredientes de primeira qualidade, selecionados cuidadosamente para garantir o melhor sabor em cada espetinho.
            </p>
            <p className="text-foreground text-lg mb-6 leading-relaxed">
              Nosso diferencial é o compromisso com a excelência. Cada espetinho é preparado na hora, assado na brasa com madeira de qualidade, resultando em um sabor autêntico e irresistível.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0 mt-1">✓</div>
                <p className="text-foreground">Ingredientes premium selecionados</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0 mt-1">✓</div>
                <p className="text-foreground">Preparado na hora com madeira de qualidade</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0 mt-1">✓</div>
                <p className="text-foreground">Mais de 10 anos de experiência</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
