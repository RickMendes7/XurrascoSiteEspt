'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    {
      src: '/placeholder.svg?key=gallery1',
      alt: 'Espetinhos na brasa',
    },
    {
      src: '/placeholder.svg?key=gallery2',
      alt: 'Churrasco artesanal',
    },
    {
      src: '/placeholder.svg?key=gallery3',
      alt: 'Preparação de espetinhos',
    },
    {
      src: '/placeholder.svg?key=gallery4',
      alt: 'Carne premium assada',
    },
    {
      src: '/placeholder.svg?key=gallery5',
      alt: 'Frango suculento',
    },
    {
      src: '/placeholder.svg?key=gallery6',
      alt: 'Variedade de espetinhos',
    },
  ];

  return (
    <section id="galeria" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-primary">Galeria</h2>
          <p className="text-foreground text-lg max-w-2xl mx-auto">
            Veja nossos espetinhos sendo preparados na brasa com qualidade e dedicação
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl aspect-square cursor-pointer group"
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition">
                  <div className="text-white text-4xl">🔍</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-primary transition"
            >
              <X size={32} />
            </button>
            <img src={selectedImage || "/placeholder.svg"} alt="Expandido" className="w-full rounded-lg" />
          </div>
        </div>
      )}
    </section>
  );
}
