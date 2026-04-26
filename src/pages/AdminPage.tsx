import { useStore } from '../store/useStore';
import { formatCurrency } from '../lib/utils';
import { Badge } from '../components/ui/Badge';
import { LayoutDashboard, Users, Package as PkgIcon, ReceiptText } from 'lucide-react';

export function AdminPage() {
  const { orders, products, updateOrderStatus } = useStore();

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalSales = orders.length;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-black text-slate-900 mb-8 tracking-tight">Painel Administrativo</h1>
      
      {/* Overview stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shadow-inner">
            <ReceiptText size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Receita Total</p>
            <p className="text-2xl font-black text-slate-900">{formatCurrency(totalRevenue)}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shadow-inner">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Vendas (Pedidos)</p>
            <p className="text-2xl font-black text-slate-900">{totalSales}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shadow-inner">
            <PkgIcon size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Produtos Ativos</p>
            <p className="text-2xl font-black text-slate-900">{products.length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest">Últimos Pedidos</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3 font-bold uppercase tracking-wider text-xs">ID</th>
                    <th className="px-6 py-3 font-bold uppercase tracking-wider text-xs">Cliente</th>
                    <th className="px-6 py-3 font-bold uppercase tracking-wider text-xs">Data</th>
                    <th className="px-6 py-3 font-bold uppercase tracking-wider text-xs">Total</th>
                    <th className="px-6 py-3 font-bold uppercase tracking-wider text-xs">Status</th>
                    <th className="px-6 py-3 font-bold uppercase tracking-wider text-xs">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-slate-500 font-medium">
                        Nenhum pedido realizado ainda.
                      </td>
                    </tr>
                  ) : (
                    orders.map(order => (
                      <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-mono font-bold text-indigo-600">#{order.id}</td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900">{order.customerInfo.name}</p>
                          <p className="text-xs text-slate-500 font-medium">{order.customerInfo.email}</p>
                        </td>
                        <td className="px-6 py-4 text-slate-500 text-xs font-medium">
                          {new Date(order.date).toLocaleString('pt-BR')}
                        </td>
                        <td className="px-6 py-4 font-black text-slate-900">
                          {formatCurrency(order.total)}
                        </td>
                        <td className="px-6 py-4">
                          <Badge 
                            variant={
                              order.status === 'Entregue' ? 'success' : 
                              order.status === 'Enviado' ? 'warning' : 'default'}
                          >
                            {order.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <select 
                            className="text-xs font-bold uppercase tracking-wider bg-slate-100 border-none text-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                          >
                            <option value="Pendente">Pendente</option>
                            <option value="Processando">Processando</option>
                            <option value="Enviado">Enviado</option>
                            <option value="Entregue">Entregue</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Inventory Status */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest">Estoque</h2>
            </div>
            <div className="p-0">
              <ul className="divide-y divide-slate-50">
                {products.map(product => (
                  <li key={product.id} className="flex justify-between items-center px-6 py-4 hover:bg-slate-50/50 transition-colors">
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden p-1 border border-slate-50">
                        <img src={product.image} className="w-full h-full object-cover rounded-lg mix-blend-multiply" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 line-clamp-1">{product.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5 font-medium">{product.category}</p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className={`font-mono font-black text-sm ${product.stock < 10 ? 'text-rose-600' : 'text-slate-900'}`}>
                        {product.stock} un.
                      </p>
                      {product.stock === 0 && <span className="text-[10px] text-rose-500 font-bold uppercase tracking-wider block mt-1">Esgotado</span>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
