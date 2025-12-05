'use client';

import { useState } from 'react';
import { ShoppingCart, Plus } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Espetinho de Frango',
    description: 'Frango suculento temperado na perfeição',
    price: 5.0,
    image: '/grilled-chicken-skewers-bbq.jpg',
    category: 'Frango',
  },
  {
    id: '2',
    name: 'Espetinho de Carne',
    description: 'Carne premium assada na brasa',
    price: 6.0,
    image: '/beef-skewers-bbq.jpg',
    category: 'Carne',
  },
  {
    id: '3',
    name: 'Queijo Coalho',
    description: 'Queijo derretido na brasa delicioso',
    price: 4.5,
    image: '/grilled-cheese-skewers.jpg',
    category: 'Vegetariano',
  },
  {
    id: '4',
    name: 'Linguiça Mista',
    description: 'Combinação de linguiça com vegetais',
    price: 5.5,
    image: '/sausage-bbq-skewers.jpg',
    category: 'Misto',
  },
  {
    id: '5',
    name: 'Camarão na Brasa',
    description: 'Camarão fresco assado perfeitamente',
    price: 7.0,
    image: '/grilled-shrimp-seafood.jpg',
    category: 'Frutos do Mar',
  },
  {
    id: '6',
    name: 'Pão de Alho Assado',
    description: 'Pão crocante com alho dourado',
    price: 3.0,
    image: '/garlic-bread-bbq.jpg',
    category: 'Acompanhamento',
  },
];

interface MenuProps {
  onAddToCart: (item: string) => void;
}

export default function Menu({ onAddToCart }: MenuProps) {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const categories = ['Todos', ...Array.from(new Set(menuItems.map((item) => item.category)))];
  const filteredItems = selectedCategory === 'Todos' ? menuItems : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="menu" className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-4 text-balance">Monte seu Pedido</h2>
        <p className="text-muted-foreground mb-12 text-pretty">
          Escolha os melhores espetinhos preparados na brasa
        </p>

        {/* Category Filter */}
        <div className="flex gap-3 mb-12 overflow-x-auto pb-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full whitespace-nowrap transition font-medium ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background text-foreground border border-border hover:border-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition hover:shadow-xl"
            >
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                <p className="text-muted-foreground mb-4 text-sm">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-primary">R$ {item.price.toFixed(2)}</span>
                  <button
                    onClick={() => onAddToCart(item.name)}
                    className="bg-primary text-primary-foreground p-2 rounded-lg hover:opacity-90 transition"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
