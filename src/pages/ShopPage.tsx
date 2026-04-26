import { useState, useMemo } from 'react';
import { useStore } from '../store/useStore';
import { formatCurrency } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Search, FilterX } from 'lucide-react';
import { Input } from '../components/ui/Input';

export function ShopPage() {
  const { products, addToCart } = useStore();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  const categories = ['Todas', ...new Set(products.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.description.toLowerCase().includes(search.toLowerCase());
      const matchCategory = selectedCategory === 'Todas' || p.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [products, search, selectedCategory]);

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <h1 className="text-5xl font-black tracking-tight text-slate-900">Catálogo Premium</h1>
            <p className="mt-2 text-slate-500 text-lg font-medium">
              Encontre o que há de melhor para você. ({filteredProducts.length} itens)
            </p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <Input
                type="text"
                placeholder="Buscar produtos..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-md">
              <h3 className="font-bold text-slate-900 mb-6 flex items-center justify-between uppercase tracking-wider text-sm">
                Categorias
                {(selectedCategory !== 'Todas' || search !== '') && (
                  <button 
                    onClick={() => { setSelectedCategory('Todas'); setSearch(''); }}
                    className="text-xs text-rose-500 hover:text-rose-600 flex items-center font-bold"
                  >
                    <FilterX size={14} className="mr-1" />
                    Limpar
                  </button>
                )}
              </h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                      selectedCategory === category
                        ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 border-dashed shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Nenhum produto encontrado.</h3>
              <p className="text-slate-500 font-medium">Tente buscar usando termos diferentes ou limpe os filtros.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-3xl shadow-lg p-6 relative border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="bg-slate-100 w-full aspect-square rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden group">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-700 mix-blend-multiply opacity-95"
                    />
                    {product.stock <= 5 && product.stock > 0 && (
                      <div className="absolute top-4 right-4 bg-rose-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg animate-pulse">
                        Últimos
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-[10px] font-black text-indigo-600 tracking-widest uppercase">
                        {product.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight line-clamp-1">
                      {product.name}
                    </h3>
                    
                    <div className="flex items-center justify-between mt-4">
                      <p className="text-2xl font-black text-indigo-600">
                        {formatCurrency(product.price)}
                      </p>
                      <button 
                        onClick={() => addToCart(product)}
                        disabled={product.stock === 0}
                        className="bg-emerald-500 disabled:bg-slate-300 disabled:hover:scale-100 text-white w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-emerald-100 hover:scale-105 transition-all"
                      >
                        {product.stock === 0 ? 'X' : '+'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
  );
}
