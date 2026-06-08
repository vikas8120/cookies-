import { useEffect, useState } from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function CartDrawer({ open, onClose }) {
  const { cart, updateCartItem, removeFromCart } = useShop();
  const [rendered, setRendered] = useState(open);
  const [visible, setVisible] = useState(open);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    if (open) {
      setRendered(true);
      requestAnimationFrame(() => setVisible(true));
      return undefined;
    }

    setVisible(false);
    const timer = window.setTimeout(() => setRendered(false), 280);
    return () => window.clearTimeout(timer);
  }, [open]);

  if (!rendered) return null;

  return (
    <>
      <button
        className={`fixed inset-0 z-[80] bg-chocolate/30 transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-label="Close cart"
      />
      <aside
        className={`fixed right-0 top-0 z-[90] h-full w-full max-w-md overflow-y-auto bg-cream shadow-2xl transform-gpu transition-transform duration-300 ease-out ${
          visible ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!visible}
      >
        <div className="flex items-center justify-between border-b border-chocolate/10 p-5">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Your box</p>
            <h3 className="text-xl font-black text-chocolate">Cart & checkout</h3>
          </div>
          <button onClick={onClose} className="rounded-full bg-white p-2 text-chocolate shadow-sm transition-transform hover:scale-105">
            <X size={18} />
          </button>
        </div>
        <div className="space-y-4 p-5">
          {cart.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-chocolate/20 bg-white p-8 text-center text-chocolate/60">
              Your cart is empty. Add some tasty cookies.
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="rounded-3xl bg-white p-4 shadow-sm">
                <div className="flex gap-4">
                  <img src={item.image} alt={item.name} className="h-24 w-24 rounded-2xl object-cover" loading="lazy" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-chocolate">{item.name}</h4>
                        <p className="text-sm text-chocolate/60">${item.price} each</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-chocolate/40 transition-colors hover:text-chocolate">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full bg-cream p-1">
                        <button
                          onClick={() => updateCartItem(item.id, item.quantity - 1)}
                          className="rounded-full p-2 transition-transform hover:scale-105"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="min-w-6 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateCartItem(item.id, item.quantity + 1)}
                          className="rounded-full p-2 transition-transform hover:scale-105"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <p className="text-lg font-black text-chocolate">${item.price * item.quantity}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="sticky bottom-0 border-t border-chocolate/10 bg-cream p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-chocolate/60">Total</span>
            <span className="text-2xl font-black text-chocolate">${total.toFixed(2)}</span>
          </div>
          <button className="w-full rounded-full bg-chocolate px-6 py-4 text-sm font-semibold text-white shadow-luxe transition-transform hover:-translate-y-0.5">
            Checkout demo
          </button>
        </div>
      </aside>
    </>
  );
}
