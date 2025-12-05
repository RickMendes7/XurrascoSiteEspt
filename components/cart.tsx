'use client';

import { X, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

interface CartProps {
  items: string[];
  onRemove: (index: number) => void;
}

export default function Cart({ items, onRemove }: CartProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleCheckout = () => {
    if (items.length === 0) return;
    const itemList = items
      .reduce((acc, item) => {
        const count = acc.items.filter((i) => i === item).length + 1;
        return {
          ...acc,
          count: count,
          items: [...acc.items, item],
        };
      }, { count: 0, items: [] as string[] })
      .items;

    const uniqueItems = [...new Set(itemList)] as string[];
    const message = encodeURIComponent(
      `Olá! Gostaria de pedir:\n${uniqueItems.join('\n')}\n\nTotal de itens: ${items.length}`
    );
    window.open(`https://wa.me/5511996311105?text=${message}`, '_blank');
  };

  return (
    <>
      {/* Floating Cart Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:opacity-90 transition transform hover:scale-110 relative"
      >
        <ShoppingCart size={24} />
        {items.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
            {items.length}
          </span>
        )}
      </button>

      {/* Cart Sidebar */}
      {isOpen && (
        <div className="fixed inset-0 z-40">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Cart Panel */}
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-background shadow-xl flex flex-col border-l border-border">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-border">
              <h2 className="text-2xl font-bold">Seu Pedido</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-muted rounded-lg transition"
              >
                <X size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {items.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  Seu carrinho está vazio
                </p>
              ) : (
                items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center bg-muted p-3 rounded-lg"
                  >
                    <span className="font-medium">{item}</span>
                    <button
                      onClick={() => onRemove(index)}
                      className="text-destructive hover:bg-destructive/10 p-1 rounded transition"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border p-6 space-y-3">
                <div className="text-lg font-semibold">
                  Total de itens: <span className="text-primary">{items.length}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition"
                >
                  Finalizar no WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
