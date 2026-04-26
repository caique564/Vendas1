import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { formatCurrency } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Truck, CreditCard, CheckCircle2, ChevronRight, Lock } from 'lucide-react';

export function CheckoutPage() {
  const { cart, placeOrder } = useStore();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2>(1);
  const [shippingCost, setShippingCost] = useState<number | null>(null);
  const [cep, setCep] = useState('');
  
  // Form State
  const [customer, setCustomer] = useState({ name: '', email: '' });
  const [isSuccess, setIsSuccess] = useState(false);

  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  // If cart is empty and not in success mode, go back to shop
  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Seu carrinho está vazio.</h2>
        <Button onClick={() => navigate('/shop')}>Voltar para a loja</Button>
      </div>
    );
  }

  const handleCalculateShipping = () => {
    if (cep.length >= 8) {
      // Fake shipping calculation
      const randomBase = Math.floor(Math.random() * 30) + 15; // 15 to 45
      setShippingCost(randomBase);
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingCost) {
      alert('Por favor, calcule o frete antes de prosseguir.');
      return;
    }
    
    placeOrder({
      name: customer.name,
      email: customer.email,
      shippingBase: shippingCost
    });
    
    setIsSuccess(true);
  };

    if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center py-12 bg-slate-50">
        <div className="max-w-md w-full bg-white p-10 rounded-3xl border border-slate-100 text-center shadow-2xl relative overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-500">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-100 to-indigo-100 rounded-bl-[100px] -z-0 opacity-50 pointer-events-none mix-blend-multiply" />
          <div className="relative z-10">
            <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">Pedido Confirmado!</h2>
            <p className="text-slate-600 mb-10 font-medium text-lg leading-relaxed">
              Muito obrigado, <span className="font-black text-slate-900">{customer.name}</span>! Sua compra foi processada com sucesso.
            </p>
            <Button size="lg" className="w-full h-16 text-lg shadow-xl shadow-indigo-200 rounded-2xl" onClick={() => navigate('/')}>
              Voltar ao Início
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-8">Finalizar Pedido</h1>
        
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Checkout Form */}
          <div className="flex-1">
            <form id="checkout-form" onSubmit={handleCheckout} className="space-y-8">
              {/* Step 1: Info */}
              <div className={`p-8 rounded-3xl border transition-all duration-300 ${step === 1 ? 'border-transparent bg-white shadow-xl scale-[1.02]' : 'border-slate-100 bg-white/50 opacity-60'}`}>
                <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3 border-b border-slate-100 pb-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm text-white shadow-lg shadow-indigo-200">1</span>
                  Dados Pessoais
                </h2>
                
                {step === 1 ? (
                  <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Nome Completo</label>
                        <Input required value={customer.name} onChange={e => setCustomer({...customer, name: e.target.value})} placeholder="João da Silva" className="bg-slate-50 border-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">E-mail</label>
                        <Input required type="email" value={customer.email} onChange={e => setCustomer({...customer, email: e.target.value})} placeholder="joao@exemplo.com" className="bg-slate-50 border-none" />
                      </div>
                    </div>
                    
                    <div className="pt-6 border-t border-slate-100">
                      <label className="text-sm font-bold text-slate-700 uppercase tracking-wide block mb-3">Simular Frete</label>
                      <div className="flex gap-4">
                        <Input value={cep} onChange={e => setCep(e.target.value)} placeholder="00000-000" className="max-w-[200px] bg-slate-50 border-none" />
                        <Button type="button" variant="outline" className="border-2 border-slate-200 text-slate-700" onClick={handleCalculateShipping}>
                          Calcular
                        </Button>
                      </div>
                      {shippingCost !== null && (
                        <div className="mt-6 p-5 bg-emerald-50 text-emerald-800 rounded-2xl flex items-center justify-between border-2 border-emerald-100 shadow-sm animate-in zoom-in duration-300">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-100 rounded-xl text-emerald-600">
                              <Truck size={24} />
                            </div>
                            <span className="font-bold">Transportadora Expressa (3 a 5 dias úteis)</span>
                          </div>
                          <span className="font-black text-xl">{formatCurrency(shippingCost)}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="pt-8 pt-4 flex justify-end">
                      <Button 
                        type="button" 
                        size="lg"
                        className="shadow-xl shadow-indigo-200 bg-indigo-600"
                        onClick={() => {
                          if(!customer.name || !customer.email || shippingCost === null) {
                            alert("Preencha todos os dados e calcule o frete."); return;
                          }
                          setStep(2);
                        }}
                      >
                        Continuar para Pagamento <ChevronRight size={20} className="ml-2" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-center px-4 bg-slate-50 p-4 rounded-2xl">
                    <div className="text-sm text-slate-500">
                      <p className="font-bold text-slate-900">{customer.name} ({customer.email})</p>
                      <p className="mt-1 font-medium text-emerald-600">Frete Expresso: {formatCurrency(shippingCost || 0)}</p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setStep(1)} className="text-indigo-600 font-bold hover:bg-slate-200">Editar</Button>
                  </div>
                )}
              </div>

            {/* Step 2: Payment (Simulated) */}
            <div className={`p-8 rounded-3xl border transition-all duration-300 relative overflow-hidden ${step === 2 ? 'border-transparent bg-white shadow-xl scale-[1.02]' : 'border-slate-100 bg-white/50 opacity-60'}`}>
              {step === 2 && (
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-100 to-rose-100 rounded-bl-[100px] -z-0 opacity-50 pointer-events-none mix-blend-multiply" />
              )}
              <h2 className="relative z-10 text-xl font-black text-slate-900 mb-6 flex items-center gap-3 border-b border-slate-100 pb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm text-white shadow-lg shadow-indigo-200">2</span>
                Pagamento Seguro
              </h2>
              {step === 2 && (
                <div className="relative z-10 space-y-8 animate-in slide-in-from-right-8 duration-300">
                  <div className="bg-slate-50 p-6 border-2 border-slate-100 rounded-2xl flex items-center gap-5 shadow-inner">
                    <div className="p-3 bg-white rounded-xl shadow-sm text-slate-500 border border-slate-100">
                      <CreditCard size={32} />
                    </div>
                    <div>
                      <p className="text-lg font-black text-slate-900">Cartão de Crédito</p>
                      <p className="text-sm text-slate-500 font-medium">Este é um ambiente simulado. Nenhum dado real é necessário.</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white">
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Número do Cartão Fictício</label>
                      <Input placeholder="0000 0000 0000 0000" disabled defaultValue="4111 1111 1111 1111" className="bg-slate-100 font-black tracking-widest text-lg" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-[400px]">
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl sticky top-32">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center justify-between border-b border-slate-100 pb-4">
              <span>Resumo do Pedido</span>
              <span className="text-sm font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">{cart.length} itens</span>
            </h3>
            
            <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-4 bg-slate-50/50 p-3 rounded-2xl border border-slate-50">
                  <div className="h-20 w-20 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100 p-1">
                    <img src={item.product.image} className="w-full h-full object-cover rounded-lg mix-blend-multiply" alt="" />
                  </div>
                  <div className="flex-1 text-sm flex flex-col justify-center">
                    <p className="font-bold text-slate-900 line-clamp-1">{item.product.name}</p>
                    <p className="text-slate-500 text-xs mt-1 font-medium">Qtd: {item.quantity}</p>
                    <p className="font-black text-indigo-600 mt-2">{formatCurrency(item.product.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-slate-100 pt-6 space-y-4 text-sm bg-slate-50 rounded-2xl p-6 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-bold uppercase tracking-wider text-xs">Subtotal</span>
                <span className="font-black text-slate-900">{formatCurrency(cartTotal)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-bold uppercase tracking-wider text-xs">Frete Expresso</span>
                <span className="font-black text-emerald-600">
                  {shippingCost === null ? 'A calcular' : formatCurrency(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between items-center border-t border-slate-200 pt-4 mt-2">
                <span className="font-black text-slate-900 text-xl tracking-tight">Total Geral</span>
                <span className="font-black text-4xl text-indigo-600">
                  {formatCurrency(cartTotal + (shippingCost || 0))}
                </span>
              </div>
            </div>

            <Button 
              type="submit" 
              form="checkout-form"
              className="w-full h-16 text-lg shadow-xl shadow-emerald-200 rounded-2xl font-black bg-emerald-500 hover:bg-emerald-600 text-white disabled:bg-slate-300 disabled:shadow-none"
              disabled={step !== 2}
            >
              <Lock size={20} className="mr-3" />
              Confirmar Pagamento
            </Button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
