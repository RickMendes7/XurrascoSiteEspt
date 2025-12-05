import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-white">XURRASCO</h3>
            <p className="text-gray-300 leading-relaxed">
              O melhor espetinho da brasa, tradição e qualidade em cada pedaço. Espetinhos artesanais assados na brasa com ingredientes premium.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-white">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#sobre" className="text-gray-300 hover:text-primary transition">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#produtos" className="text-gray-300 hover:text-primary transition">
                  Produtos
                </a>
              </li>
              <li>
                <a href="#galeria" className="text-gray-300 hover:text-primary transition">
                  Galeria
                </a>
              </li>
              <li>
                <a href="#contato" className="text-gray-300 hover:text-primary transition">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4 text-white">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-300">
                <Phone size={18} className="text-primary" />
                <a href="tel:+5511996311105" className="hover:text-primary transition">
                  +55 (11) 99631-1105
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Mail size={18} className="text-primary" />
                <a href="mailto:contato@xurrasco.com" className="hover:text-primary transition">
                  contato@xurrasco.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <MapPin size={18} className="text-primary" />
                <span>Região de São Paulo</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold mb-4 text-white">Redes Sociais</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary/20 hover:bg-primary flex items-center justify-center text-white transition">
                f
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary/20 hover:bg-primary flex items-center justify-center text-white transition">
                📷
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary/20 hover:bg-primary flex items-center justify-center text-white transition">
                𝕏
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="text-center">
            <p className="text-gray-400">
              &copy; 2025 Xurrasco. Todos os direitos reservados. Feito com 🔥 e tradição.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
