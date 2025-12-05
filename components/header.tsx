'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  onToggleDark: () => void;
  isDark: boolean;
}

export default function Header({ onToggleDark, isDark }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background border-b-2 border-primary shadow-lg">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <Link href="/" className="flex items-center hover:opacity-80 transition">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Xurrasco-W7jCE3bN58Uoph4gufCM8bL0EDEe8M.png"
              alt="Xurrasco Logo"
              width={200}
              height={60}
              className="h-16 w-auto"
              priority
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <Link href="#sobre" className="text-foreground hover:text-primary font-medium transition">
            Sobre
          </Link>
          <Link href="#produtos" className="text-foreground hover:text-primary font-medium transition">
            Produtos
          </Link>
          <Link href="#processo" className="text-foreground hover:text-primary font-medium transition">
            Processo
          </Link>
          <Link href="#galeria" className="text-foreground hover:text-primary font-medium transition">
            Galeria
          </Link>
          <Link href="#depoimentos" className="text-foreground hover:text-primary font-medium transition">
            Depoimentos
          </Link>
          <Link href="#contato" className="text-foreground hover:text-primary font-medium transition">
            Contato
          </Link>
        </div>

        <div className="flex gap-4 items-center">
          <button
            onClick={onToggleDark}
            className="p-2 hover:bg-muted rounded-lg transition"
            aria-label="Alternar tema"
          >
            {isDark ? (
              <Sun size={20} className="text-primary" />
            ) : (
              <Moon size={20} className="text-primary" />
            )}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition"
            aria-label="Menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-t-2 border-primary p-4 flex flex-col gap-4">
          <Link href="#sobre" className="text-foreground hover:text-primary font-medium transition">
            Sobre
          </Link>
          <Link href="#produtos" className="text-foreground hover:text-primary font-medium transition">
            Produtos
          </Link>
          <Link href="#processo" className="text-foreground hover:text-primary font-medium transition">
            Processo
          </Link>
          <Link href="#galeria" className="text-foreground hover:text-primary font-medium transition">
            Galeria
          </Link>
          <Link href="#depoimentos" className="text-foreground hover:text-primary font-medium transition">
            Depoimentos
          </Link>
          <Link href="#contato" className="text-foreground hover:text-primary font-medium transition">
            Contato
          </Link>
        </div>
      )}
    </header>
  );
}
