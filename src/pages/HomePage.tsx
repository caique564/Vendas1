import { ArrowRight, Star, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { formatCurrency } from '../lib/utils';
import { Button } from '../components/ui/Button';

export function HomePage() {
  const { products, addToCart } = useStore();
  const featuredProducts = products.filter(p => p.featured).slice(0, 3);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 py-24 sm:py-32 flex flex-col justify-center">
        <div className="absolute inset-0 bg-indigo-50 rounded-l-[100px] -z-10 translate-x-20 hidden lg:block opacity-50" />
        
        <div className="mx-auto flex flex-col md:flex-row w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 items-center justify-between gap-12">
          
          <div className="w-full md:w-3/5 flex flex-col justify-center text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 w-fit animate-in fade-in slide-in-from-bottom-4 duration-500">
              <span className="animate-pulse text-lg leading-none">●</span>
              Estoque Renovado
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
              Tecnologia que <span className="text-indigo-600">Eleva</span> seu Estilo de Vida.
            </h1>
            
            <p className="text-lg text-slate-600 max-w-md mb-8 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
              Produtos exclusivos, entrega expressa em 24h e a confiança de quem é referência no mercado digital.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
              <Link to="/shop" className="w-full sm:w-auto">
                <Button size="lg" className="w-full text-base border-0 shadow-xl shadow-indigo-200">
                  Ver Catálogo Completo
                </Button>
              </Link>
              <Link to="/shop" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full text-base border-2 hover:bg-white text-slate-700">
                  Saiba Mais
                </Button>
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6 border-t border-slate-200 pt-8 animate-in fade-in duration-700 delay-500">
              <div>
                <div className="font-bold text-slate-900">Frete Grátis</div>
                <div className="text-xs text-slate-500 mt-1">Em compras acima de R$199</div>
              </div>
              <div>
                <div className="font-bold text-slate-900">Compra Segura</div>
                <div className="text-xs text-slate-500 mt-1">Criptografia ponta a ponta</div>
              </div>
              <div className="hidden md:block">
                <div className="font-bold text-slate-900">Suporte 24/7</div>
                <div className="text-xs text-slate-500 mt-1">Especialistas prontos para ajudar</div>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-2/5 relative animate-in fade-in zoom-in duration-700 delay-300">
            {featuredProducts[0] && (
              <div className="bg-white rounded-3xl shadow-2xl p-6 relative border border-slate-100 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="bg-slate-100 w-full aspect-square rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden">
                  <img src={featuredProducts[0].image} alt="Featured" className="w-full h-full object-cover opacity-90 mix-blend-multiply" />
                  <div className="absolute top-4 left-4 bg-indigo-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                    Destaque
                  </div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-slate-900">{featuredProducts[0].name}</h3>
                  <div className="flex text-amber-400 text-sm">★★★★★</div>
                </div>
                <p className="text-sm text-slate-500 mb-6 line-clamp-2">{featuredProducts[0].description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <span className="text-slate-400 line-through text-sm">{formatCurrency(featuredProducts[0].price * 1.3)}</span>
                    <div className="text-3xl font-black text-indigo-600">{formatCurrency(featuredProducts[0].price)}</div>
                  </div>
                  <button 
                    onClick={() => addToCart(featuredProducts[0])}
                    className="bg-emerald-500 text-white w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-emerald-100 hover:scale-105 transition-all"
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6 shadow-sm">
                <Star size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Qualidade Premium</h3>
              <p className="text-slate-500">Apenas os melhores produtos, de marcas renomadas e com garantia de satisfação.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-14 w-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6 shadow-sm">
                <Zap size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Entrega Expressa</h3>
              <p className="text-slate-500">Logística avançada para que seu pedido chegue rápido e seguro na sua porta.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-14 w-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600 mb-6 shadow-sm">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Compra Segura</h3>
              <p className="text-slate-500">Ambiente 100% criptografado e certificado. Seus dados sempre protegidos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-black tracking-tight text-slate-900">Em Destaque</h2>
              <p className="mt-2 text-slate-500 font-medium tracking-wide">OS PRODUTOS MAIS DESEJADOS DO MOMENTO.</p>
            </div>
            <Link to="/shop" className="hidden sm:flex items-center text-indigo-600 font-bold hover:text-indigo-700 uppercase tracking-widest text-sm">
              Ver todos <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-3xl shadow-xl p-6 relative border border-slate-100 hover:-translate-y-2 transition-all duration-300">
                <div className="bg-slate-100 w-full aspect-square rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden group">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-700 mix-blend-multiply opacity-95"
                  />
                  <div className="absolute top-4 left-4 bg-indigo-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                    {product.category}
                  </div>
                </div>
                <div className="flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-slate-900 w-full line-clamp-1">
                      {product.name}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-500 mb-6 flex-1 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <div className="text-2xl font-black text-indigo-600">
                        {formatCurrency(product.price)}
                      </div>
                    </div>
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
          <div className="mt-12 flex justify-center sm:hidden">
            <Link to="/shop" className="w-full">
              <Button variant="outline" className="w-full text-base font-bold text-slate-700">
                Ver todos os produtos
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
