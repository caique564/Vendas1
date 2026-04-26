import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Button } from '../ui/Button';
import { formatCurrency } from '../../lib/utils';
import { useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';

export function CartSidebar() {
  const { cart, isCartOpen, toggleCart, updateQuantity, removeFromCart } = useStore();
  const navigate = useNavigate();
  const sidebarRef = useRef<HTMLDivElement>(null);

  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  useEffect(() => {
    // Disable body scroll when cart is open
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={toggleCart} 
      />
      
      {/* Sidebar */}
      <div 
        ref={sidebarRef}
        className="relative z-50 w-full max-w-md bg-white shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300 border-l border-slate-100"
      >
        <div className="flex items-center justify-between p-6 bg-slate-900 text-white">
          <h2 className="text-xl font-black uppercase tracking-widest flex items-center gap-3">
            <ShoppingBag size={24} />
            Carrinho ({cart.length})
          </h2>
          <button 
            onClick={toggleCart}
            className="p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-slate-800"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center shadow-inner">
                <ShoppingBag size={36} className="text-indigo-300" />
              </div>
              <div>
                <p className="text-slate-900 font-bold text-xl">Carrinho Vazio</p>
                <p className="text-slate-500 mt-2 font-medium">Navegue pelo catálogo e escolha produtos incríveis.</p>
              </div>
              <Button onClick={() => { toggleCart(); navigate('/shop'); }} className="mt-6 shadow-xl shadow-indigo-200">
                Iniciar Compras
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-5 bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
                  <div className="h-24 w-24 flex-shrink-0 rounded-2xl overflow-hidden bg-slate-100 border border-slate-50 p-2">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      className="h-full w-full object-cover mix-blend-multiply rounded-xl"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="text-base font-bold text-slate-900 line-clamp-2 leading-tight">
                          {item.product.name}
                        </h3>
                      </div>
                      <p className="text-sm font-black text-indigo-600 mt-1">
                        {formatCurrency(item.product.price * item.quantity)}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center bg-slate-50 rounded-xl p-1 border border-slate-200">
                        <button
                          onClick={() => {
                            if (item.quantity > 1) {
                              updateQuantity(item.product.id, item.quantity - 1);
                            } else {
                              removeFromCart(item.product.id);
                            }
                          }}
                          className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-white rounded-lg shadow-sm transition-all"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-bold w-10 text-center text-slate-900">{item.quantity}</span>
                        <button
                          onClick={() => {
                            if (item.quantity < item.product.stock) {
                              updateQuantity(item.product.id, item.quantity + 1);
                            }
                          }}
                          className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-white rounded-lg shadow-sm transition-all disabled:opacity-30 disabled:hover:bg-transparent"
                          disabled={item.quantity >= item.product.stock}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-8 bg-white border-t border-slate-100 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
            <div className="flex items-end justify-between mb-6">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-sm">Subtotal</span>
              <span className="font-black text-3xl text-slate-900">{formatCurrency(cartTotal)}</span>
            </div>
            <Button 
              className="w-full shadow-xl shadow-indigo-200"
              size="lg"
              onClick={() => {
                toggleCart();
                navigate('/checkout');
              }}
            >
              Finalizar Compra
              <ArrowRight size={20} className="ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
