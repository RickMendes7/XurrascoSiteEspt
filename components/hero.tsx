'use client';

import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          className="w-full h-full object-cover"
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/istockphoto-1612222616-640_adpp_is-y0pX3IqpemWFHWLxxsLZp67weETuFZ.mp4"
        >
          Seu navegador não suporta vídeos.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance drop-shadow-lg">
          O Espetinho que Faz História
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-pretty drop-shadow-md opacity-95">
          Tradição e sabor na brasa, direto pra sua mesa
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#produtos"
            className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition transform hover:scale-105 shadow-lg"
          >
            Conheça Nossos Produtos
          </a>
          <a
            href="#contato"
            className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-background transition border-2 border-white shadow-lg"
          >
            Fale Conosco
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 z-10 text-white animate-bounce">
        <ArrowDown size={32} className="mx-auto" />
      </div>
    </section>
  );
}
