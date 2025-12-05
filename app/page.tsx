'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/header';
import Hero from '@/components/hero';
import About from '@/components/about';
import Products from '@/components/products';
import Gallery from '@/components/gallery';
import Process from '@/components/process';
import Testimonials from '@/components/testimonials';
import Contact from '@/components/contact';
import Footer from '@/components/footer';

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved) {
      const dark = JSON.parse(saved);
      setIsDark(dark);
      if (dark) document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    localStorage.setItem('darkMode', JSON.stringify(!isDark));
    document.documentElement.classList.toggle('dark');
  };

  return (
    <main className="bg-background text-foreground">
      <Header onToggleDark={toggleDarkMode} isDark={isDark} />
      <Hero />
      <About />
      <Products />
      <Process />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
