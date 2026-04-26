import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Package, Menu, X, ShieldCheck } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Button } from '../ui/Button';
import { useState } from 'react';

export function Navbar() {
  const { cart, toggleCart } = useStore();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Catálogo', path: '/shop' },
    { name: 'Admin', path: '/admin' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-4 shadow-sm hover:shadow-md transition-all">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <span className="text-2xl font-black tracking-tighter text-indigo-600 italic">NEXUS.</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors ${
                location.pathname === link.path 
                  ? 'text-indigo-600 border-b-2 border-indigo-600' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-sm text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-full font-bold tracking-wider uppercase">
            <span className="animate-pulse text-lg leading-none">●</span>
            <span>Seguro</span>
          </div>

          <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
            <Button variant="primary" size="icon" onClick={toggleCart} className="relative shadow-lg">
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                  {cartItemCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white mt-4">
          <div className="flex flex-col space-y-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base font-medium px-4 ${
                  location.pathname === link.path ? 'text-indigo-600' : 'text-slate-900'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
