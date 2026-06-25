import { useState, useEffect, type FormEvent } from 'react';
import { api } from '../lib/api';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import type { FamilyItem } from '../types';

const categoryLabels: Record<string, string> = {
  base_alimentar: 'Base alimentar', proteinas: 'Proteínas', hortifruti: 'Hortifruti',
  cafe_da_manha: 'Café da manhã', infantil: 'Infantil', higiene: 'Higiene',
  limpeza: 'Limpeza', gas_cozinha: 'Gás/Cozinha', outros: 'Outros',
};

const categoryOptions = Object.entries(categoryLabels).map(([value, label]) => ({ value, label }));

const priorityLabels: Record<string, string> = {
  essential: 'Essencial', important: 'Importante', optional: 'Opcional',
};

const priorityOptions = Object.entries(priorityLabels).map(([value, label]) => ({ value, label }));

function formatMoney(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function ItemsPage() {
  const [items, setItems] = useState<FamilyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [priceInput, setPriceInput] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('outros');
  const [newPriority, setNewPriority] = useState('essential');
  const [newPrice, setNewPrice] = useState('');
  const [newUnit, setNewUnit] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState('all');

  const load = () => {
    api.items.family()
      .then((data) => setItems(data as FamilyItem[]))
      .catch(() => { /* silencioso */ })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleImport = async () => {
    setLoading(true);
    try {
      await api.items.importDefaults();
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao importar.');
      setLoading(false);
    }
  };

  const handlePriceUpdate = async (e: FormEvent, id: string) => {
    e.preventDefault();
    const parsed = parseFloat(priceInput.replace(',', '.'));
    if (isNaN(parsed) || parsed <= 0) return;
    try {
      await api.items.updatePrice(id, { price: parsed });
      setEditingId(null);
      setPriceInput('');
      load();
    } catch { /* silencioso */ }
  };

  const handleToggleActive = async (item: FamilyItem) => {
    try {
      await api.items.update(item._id, { isActive: !item.isActive });
      load();
    } catch { /* silencioso */ }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.items.remove(id);
      load();
    } catch { /* silencioso */ }
  };

  const handleChangePriority = async (id: string, priority: string) => {
    try {
      await api.items.update(id, { priority });
      load();
    } catch { /* silencioso */ }
  };

  const handleAddItem = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const price = newPrice ? parseFloat(newPrice.replace(',', '.')) : null;
      await api.items.create({
        name: newName,
        category: newCategory,
        priority: newPriority,
        price,
        unit: newUnit || undefined,
      });
      setNewName('');
      setNewPrice('');
      setNewUnit('');
      setNewCategory('outros');
      setNewPriority('essential');
      setShowAdd(false);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao adicionar.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-center py-16 text-earth-400 text-sm">Carregando...</p>;

  if (items.length === 0) {
    return (
      <div className="space-y-5 pt-2">
        <h2 className="font-display text-3xl text-gray-900">Itens e Preços</h2>
        <div className="bg-white rounded-3xl p-8 shadow-card text-center">
          <div className="w-16 h-16 rounded-2xl gradient-warm shadow-warm flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-night-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
          </div>
          <p className="text-lg font-semibold text-gray-800 mb-2">Importe a lista base</p>
          <p className="text-sm text-earth-400 mb-6 max-w-[280px] mx-auto">
            Comece com 50 itens de alimentos, higiene e limpeza. Depois cadastre os preços do seu mercado.
          </p>
          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
          <Button onClick={handleImport} fullWidth>Importar lista base</Button>
        </div>
      </div>
    );
  }

  const missingPrice = items.filter((i) => i.isActive && !i.price);
  const activeItems = items.filter((i) => i.isActive);
  const inactiveItems = items.filter((i) => !i.isActive);

  const filteredItems = filter === 'all' ? items :
    filter === 'no-price' ? missingPrice :
    filter === 'inactive' ? inactiveItems : activeItems;

  const grouped = filteredItems.reduce<Record<string, FamilyItem[]>>((acc, item) => {
    (acc[item.category] ??= []).push(item);
    return acc;
  }, {});

  return (
    <div className="space-y-5 pt-2">
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-display text-3xl text-gray-900">Itens e Preços</h2>
        <Button onClick={() => setShowAdd(!showAdd)} variant={showAdd ? 'secondary' : 'primary'} className="text-xs px-3 py-2 min-h-[36px]">
          {showAdd ? 'Cancelar' : '+ Novo'}
        </Button>
      </div>

      {/* Adicionar item */}
      {showAdd && (
        <Card>
          <form onSubmit={handleAddItem} className="space-y-0">
            <Input label="Nome do item" value={newName} onChange={(e) => setNewName(e.target.value)} required placeholder="Ex: Leite em pó" />
            <div className="grid grid-cols-2 gap-3">
              <Select label="Categoria" options={categoryOptions} value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
              <Select label="Prioridade" options={priorityOptions} value={newPriority} onChange={(e) => setNewPriority(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input label="Preço (R$)" type="text" inputMode="decimal" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} placeholder="Opcional" />
              <Input label="Unidade" value={newUnit} onChange={(e) => setNewUnit(e.target.value)} placeholder="Ex: kg, L" />
            </div>
            {error && <p className="text-red-600 text-xs mb-2">{error}</p>}
            <Button type="submit" fullWidth disabled={saving}>
              {saving ? 'Salvando...' : 'Adicionar item'}
            </Button>
          </form>
        </Card>
      )}

      {/* Filtros */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {[
          { key: 'all', label: `Todos (${items.length})` },
          { key: 'no-price', label: `Sem preço (${missingPrice.length})` },
          { key: 'active', label: `Ativos (${activeItems.length})` },
          { key: 'inactive', label: `Ocultos (${inactiveItems.length})` },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`text-xs font-semibold rounded-full px-3 py-1.5 whitespace-nowrap transition-colors ${
              filter === f.key
                ? 'bg-brand-600 text-white'
                : 'bg-white text-earth-500 border border-earth-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Alerta sem preço */}
      {missingPrice.length > 0 && filter !== 'no-price' && (
        <div className="bg-warm-100 border border-warm-200 rounded-2xl p-4">
          <p className="text-sm text-warm-800 font-semibold">
            {missingPrice.length} {missingPrice.length === 1 ? 'item' : 'itens'} sem preço
          </p>
          <p className="text-xs text-warm-600 mt-1">
            Cadastre os preços para uma sugestão de compra mais completa.
          </p>
        </div>
      )}

      {/* Lista agrupada */}
      {Object.entries(grouped).map(([cat, catItems]) => (
        <div key={cat}>
          <p className="text-[0.6rem] text-earth-400 uppercase tracking-[0.15em] font-bold mb-2 px-1">
            {categoryLabels[cat] || cat}
          </p>
          <div className="space-y-2">
            {catItems.map((item) => (
              <div
                key={item._id}
                className={`bg-white rounded-2xl border p-4 shadow-card transition-opacity ${
                  item.isActive ? 'border-earth-100' : 'border-earth-200 opacity-50'
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold text-sm ${item.isActive ? 'text-gray-900' : 'text-earth-400 line-through'}`}>
                      {item.name}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[0.6rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        item.priority === 'essential' ? 'bg-brand-100 text-brand-700' :
                        item.priority === 'important' ? 'bg-warm-100 text-warm-700' :
                        'bg-earth-100 text-earth-600'
                      }`}>
                        {priorityLabels[item.priority]}
                      </span>
                      {item.packageQuantity && (
                        <span className="text-xs text-earth-400">{item.packageQuantity}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    {editingId === item._id ? (
                      <form onSubmit={(e) => handlePriceUpdate(e, item._id)} className="flex items-center gap-2">
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-earth-400">R$</span>
                          <input
                            type="text"
                            inputMode="decimal"
                            placeholder="0,00"
                            value={priceInput}
                            onChange={(e) => setPriceInput(e.target.value)}
                            className="w-24 border border-brand-300 rounded-xl pl-8 pr-2 py-2.5 text-sm text-right bg-brand-50 focus:ring-2 focus:ring-brand-200 outline-none"
                            autoFocus
                          />
                        </div>
                        <button type="submit" className="w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center hover:bg-brand-700 transition-colors">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </button>
                        <button type="button" onClick={() => setEditingId(null)} className="w-9 h-9 rounded-full bg-earth-100 text-earth-500 flex items-center justify-center hover:bg-earth-200 transition-colors">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </form>
                    ) : (
                      <button
                        onClick={() => { setEditingId(item._id); setPriceInput(item.price ? String(item.price).replace('.', ',') : ''); }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-2 transition-colors ${
                          item.price
                            ? 'bg-brand-50 text-brand-700 hover:bg-brand-100 border border-brand-100'
                            : 'bg-warm-50 text-warm-700 hover:bg-warm-100 border border-warm-200 border-dashed'
                        }`}
                      >
                        <span className="text-sm font-bold">
                          {item.price ? formatMoney(item.price) : 'Preço?'}
                        </span>
                        <svg className="w-3.5 h-3.5 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>

                {/* Ações */}
                <div className="flex gap-3 mt-3 pt-3 border-t border-earth-50">
                  <select
                    value={item.priority}
                    onChange={(e) => handleChangePriority(item._id, e.target.value)}
                    className="text-xs bg-transparent text-earth-500 border-none p-0 focus:ring-0"
                  >
                    {priorityOptions.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => handleToggleActive(item)}
                    className={`text-xs font-semibold ${item.isActive ? 'text-earth-400' : 'text-brand-600'}`}
                  >
                    {item.isActive ? 'Ocultar' : 'Ativar'}
                  </button>
                  {!item.globalItemId && (
                    <button onClick={() => handleDelete(item._id)} className="text-xs text-red-500 font-semibold">
                      Excluir
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
