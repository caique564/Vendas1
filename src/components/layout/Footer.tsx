import { Package } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 px-4 sm:px-8 py-8 md:py-3 flex flex-col md:flex-row items-center justify-between text-xs md:text-sm mt-auto">
      <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 mb-4 md:mb-0">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span className="text-white font-medium italic">Plataforma Ativa</span>
        </div>
        <div className="md:border-l md:border-slate-700 md:pl-6 text-center md:text-left">
          E-commerce <span className="text-white">Nexus</span>
        </div>
      </div>
      
      <div className="flex flex-wrap justify-center md:items-center gap-4 uppercase tracking-tighter font-bold">
        <span>Gestão de Estoque</span>
        <span className="hidden md:inline text-slate-600">|</span>
        <span>Logística Expressa</span>
        <span className="hidden md:inline text-slate-600">|</span>
        <Link to="/admin" className="text-indigo-400 hover:text-indigo-300">
          Painel do Lojista ↗
        </Link>
      </div>
    </footer>
  );
}
