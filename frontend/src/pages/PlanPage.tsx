import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import type { ShoppingPlan } from '../types';

interface PlanItem {
  name: string;
  estimatedPrice: number;
  estimatedTotal?: number;
  quantity: number;
  suggestedFor?: string;
  isChecked?: boolean;
}

interface PlanResult {
  plan: ShoppingPlan;
  summary: { marketBudget: number; status: string };
  excluded: Array<{ name: string; price: number }>;
  missingPrice: Array<{ name: string }>;
  remainingBudget: number;
  equivalentPersons?: number;
}

function formatMoney(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function shareWhatsApp(items: PlanItem[], budget: number, total: number) {
  const lines = [
    `*Lista de compra - Mesa da Semana*`,
    `Orçamento: ${formatMoney(budget)}`,
    '',
    ...items.map((i) => `${i.isChecked ? '✅' : '⬜'} ${i.name}${i.quantity > 1 ? ` (${i.quantity}x)` : ''}: ${formatMoney(i.estimatedTotal ?? i.estimatedPrice * i.quantity)}`),
    '',
    `Total: ${formatMoney(total)}`,
    '', '_Mesa da Semana — mesadasemana.squareapp.com_',
  ];
  window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
}

type Tab = 'new' | 'saved' | 'active';

export function PlanPage() {
  const [tab, setTab] = useState<Tab>('new');
  const [result, setResult] = useState<PlanResult | null>(null);
  const [editedItems, setEditedItems] = useState<PlanItem[]>([]);
  const [savedPlans, setSavedPlans] = useState<ShoppingPlan[]>([]);
  const [activePlan, setActivePlan] = useState<ShoppingPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [saveName, setSaveName] = useState('');
  const [showSaveInput, setShowSaveInput] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadPlans = () => {
    api.plans.list()
      .then((data) => setSavedPlans(data as ShoppingPlan[]))
      .catch(() => { /* silencioso */ });
  };

  useEffect(loadPlans, []);

  const handleGenerate = async () => {
    setError('');
    setLoading(true);
    try {
      const data = await api.plans.generate() as PlanResult;
      setResult(data);
      setEditedItems(data.plan.items.map((i) => ({ ...i, isChecked: false })));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao gerar plano.');
    } finally {
      setLoading(false);
    }
  };

  const removeItem = (index: number) => {
    setEditedItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!result || !saveName.trim()) return;
    setSaving(true);
    try {
      await api.plans.save(result.plan._id, saveName.trim());
      setShowSaveInput(false);
      setSaveName('');
      loadPlans();
    } catch { /* silencioso */ }
    finally { setSaving(false); }
  };

  const handleClone = async (id: string) => {
    try {
      const clone = await api.plans.clone(id) as ShoppingPlan;
      setActivePlan(clone);
      setTab('active');
      loadPlans();
    } catch { /* silencioso */ }
  };

  const handleCheckItem = async (planId: string, index: number) => {
    try {
      const updated = await api.plans.checkItem(planId, index) as ShoppingPlan;
      setActivePlan(updated);
    } catch { /* silencioso */ }
  };

  const handleDeletePlan = async (id: string) => {
    try {
      await api.plans.remove(id);
      if (activePlan?._id === id) setActivePlan(null);
      loadPlans();
    } catch { /* silencioso */ }
  };

  const editedTotal = editedItems.reduce((s, i) => s + (i.estimatedTotal ?? i.estimatedPrice * i.quantity), 0);
  const editedRemaining = result ? result.plan.budget - editedTotal : 0;

  const saved = savedPlans.filter((p) => p.status === 'saved');
  const recent = savedPlans.filter((p) => p.status !== 'saved');

  return (
    <div className="space-y-5 pt-2">
      <h2 className="font-display text-3xl text-gray-900">Compras</h2>

      {/* Abas */}
      <div className="flex gap-1 bg-earth-100 rounded-full p-1">
        {([
          { key: 'new' as Tab, label: 'Nova' },
          { key: 'saved' as Tab, label: `Salvas${saved.length ? ` (${saved.length})` : ''}` },
          { key: 'active' as Tab, label: 'Em uso' },
        ]).map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 text-xs font-semibold py-2.5 rounded-full transition-all ${
              tab === t.key ? 'bg-white text-gray-900 shadow-sm' : 'text-earth-500'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ═══ ABA: NOVA SUGESTÃO ═══ */}
      {tab === 'new' && !result && (
        <div className="bg-white rounded-3xl p-8 shadow-card text-center">
          <div className="w-16 h-16 rounded-2xl gradient-brand shadow-brand flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <p className="text-lg font-semibold text-gray-800 mb-2">Montar sugestão de compra</p>
          <p className="text-sm text-earth-400 mb-2 max-w-[300px] mx-auto">
            Com base na sua renda, contas e preços, vamos sugerir uma lista que cabe no orçamento semanal.
          </p>
          <p className="text-xs text-earth-300 mb-6">Você pode editar, salvar e reutilizar depois.</p>
          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
          <Button onClick={handleGenerate} fullWidth disabled={loading}>
            {loading ? 'Gerando...' : 'Gerar sugestão'}
          </Button>
        </div>
      )}

      {tab === 'new' && result && (
        <>
          {/* Resumo */}
          <div className="gradient-card-dark rounded-3xl p-6 shadow-night">
            <div className="flex justify-between items-end mb-4">
              <div>
                <p className="text-[0.6rem] text-white/30 uppercase tracking-[0.15em] font-bold">Orçamento</p>
                <p className="font-display text-[2rem] text-white leading-none mt-1">{formatMoney(result.plan.budget)}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/[0.06] rounded-2xl p-3">
                <p className="text-[0.55rem] text-white/30 font-bold uppercase">Total lista</p>
                <p className="font-bold text-white text-lg mt-0.5">{formatMoney(editedTotal)}</p>
              </div>
              <div className="bg-brand-600/30 rounded-2xl p-3">
                <p className="text-[0.55rem] text-brand-300 font-bold uppercase">Sobra</p>
                <p className="font-bold text-brand-300 text-lg mt-0.5">{formatMoney(editedRemaining)}</p>
              </div>
            </div>
          </div>

          {result.equivalentPersons && (
            <div className="bg-brand-50 border border-brand-100 rounded-2xl p-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-xs text-brand-700">
                Sugestão para <strong>{result.equivalentPersons}</strong> pessoas-equivalentes na casa.
              </p>
            </div>
          )}

          {/* Lista editável */}
          {editedItems.length > 0 && (
            <Card title={`Itens (${editedItems.length})`}>
              <p className="text-xs text-earth-400 mb-3">Remova o que não precisa. Depois salve a lista.</p>
              {editedItems.map((item, i) => (
                <div key={i} className="py-2.5 border-b border-earth-50 last:border-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <button
                        onClick={() => removeItem(i)}
                        className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center flex-shrink-0 hover:bg-red-100 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                      <div className="min-w-0">
                        <span className="text-sm text-gray-800 truncate block">{item.name}</span>
                        {item.quantity > 1 && (
                          <span className="text-[0.6rem] text-earth-400">{item.quantity}x · {formatMoney(item.estimatedPrice)}/un</span>
                        )}
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-brand-700 flex-shrink-0 ml-2">
                      {formatMoney(item.estimatedTotal ?? item.estimatedPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </Card>
          )}

          {/* Não couberam */}
          {result.excluded.length > 0 && (
            <Card title="Não couberam">
              {result.excluded.map((item, i) => (
                <div key={i} className="flex justify-between py-1.5">
                  <span className="text-sm text-earth-500">{item.name}</span>
                  <span className="text-sm text-earth-400">{formatMoney(item.price)}</span>
                </div>
              ))}
            </Card>
          )}

          {/* Sem preço */}
          {result.missingPrice.length > 0 && (
            <div className="bg-warm-100 border border-warm-200 rounded-2xl p-4">
              <p className="text-sm text-warm-800 font-semibold mb-1">
                {result.missingPrice.length} itens sem preço
              </p>
              <p className="text-xs text-warm-600">
                {result.missingPrice.slice(0, 6).map((i) => i.name).join(', ')}
                {result.missingPrice.length > 6 && ` e mais ${result.missingPrice.length - 6}`}
              </p>
            </div>
          )}

          {/* Salvar */}
          {!showSaveInput ? (
            <div className="space-y-3">
              <Button onClick={() => setShowSaveInput(true)} fullWidth>
                Salvar esta lista
              </Button>
              <Button onClick={() => shareWhatsApp(editedItems, result.plan.budget, editedTotal)} variant="secondary" fullWidth>
                Compartilhar por WhatsApp
              </Button>
              <Button onClick={() => { setResult(null); setEditedItems([]); }} variant="secondary" fullWidth>
                Gerar nova sugestão
              </Button>
            </div>
          ) : (
            <Card>
              <p className="text-sm font-semibold text-gray-800 mb-3">Dê um nome para esta lista</p>
              <p className="text-xs text-earth-400 mb-3">Ex: "Compra base do mês", "Compra leve", "Feira da semana"</p>
              <Input
                label="Nome da lista"
                value={saveName}
                onChange={(e) => setSaveName(e.target.value)}
                placeholder="Compra base"
              />
              <div className="flex gap-2">
                <Button onClick={() => setShowSaveInput(false)} variant="secondary" fullWidth>Cancelar</Button>
                <Button onClick={handleSave} fullWidth disabled={saving || !saveName.trim()}>
                  {saving ? 'Salvando...' : 'Salvar'}
                </Button>
              </div>
            </Card>
          )}
        </>
      )}

      {/* ═══ ABA: LISTAS SALVAS ═══ */}
      {tab === 'saved' && (
        <>
          {saved.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 shadow-card text-center">
              <div className="w-14 h-14 rounded-2xl bg-warm-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-warm-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </div>
              <p className="font-semibold text-gray-800 mb-1">Nenhuma lista salva</p>
              <p className="text-sm text-earth-400 mb-4">
                Gere uma sugestão de compra e salve para reutilizar nas próximas semanas.
              </p>
              <Button onClick={() => setTab('new')} variant="secondary" fullWidth>
                Ir para Nova sugestão
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-earth-400">
                Toque em "Usar" para ativar uma lista e levar ao mercado.
              </p>
              {saved.map((plan) => (
                <div key={plan._id} className="bg-white rounded-2xl p-4 shadow-card border border-earth-100">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <p className="font-semibold text-sm text-gray-900">{plan.title}</p>
                      <p className="text-xs text-earth-400 mt-0.5">
                        {plan.items.length} itens · {formatMoney(plan.estimatedTotal)}
                      </p>
                    </div>
                    <span className="text-[0.55rem] font-bold uppercase tracking-wider bg-warm-100 text-warm-700 rounded-full px-2 py-1">
                      Salva
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {plan.items.slice(0, 5).map((item, i) => (
                      <span key={i} className="text-[0.6rem] bg-earth-50 text-earth-500 rounded-full px-2 py-0.5">
                        {item.name}
                      </span>
                    ))}
                    {plan.items.length > 5 && (
                      <span className="text-[0.6rem] text-earth-400">+{plan.items.length - 5}</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={() => handleClone(plan._id)} className="flex-1 text-xs py-2 min-h-[36px]">
                      Usar esta lista
                    </Button>
                    <button
                      onClick={() => handleDeletePlan(plan._id)}
                      className="w-9 h-9 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition-colors flex-shrink-0"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* ═══ ABA: EM USO (checklist no mercado) ═══ */}
      {tab === 'active' && (
        <>
          {!activePlan && recent.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 shadow-card text-center">
              <p className="font-semibold text-gray-800 mb-1">Nenhuma lista em uso</p>
              <p className="text-sm text-earth-400 mb-4">
                Use uma lista salva ou gere uma nova sugestão.
              </p>
            </div>
          ) : (
            <>
              {/* Plano ativo com checklist */}
              {activePlan && (
                <div className="space-y-4">
                  <div className="gradient-card-dark rounded-2xl p-4">
                    <p className="font-semibold text-white text-sm">{activePlan.title}</p>
                    <div className="flex gap-4 mt-2">
                      <div>
                        <p className="text-[0.55rem] text-white/30 uppercase font-bold">Total</p>
                        <p className="text-white font-bold">{formatMoney(activePlan.estimatedTotal)}</p>
                      </div>
                      <div>
                        <p className="text-[0.55rem] text-white/30 uppercase font-bold">Comprados</p>
                        <p className="text-brand-400 font-bold">
                          {activePlan.items.filter((i) => i.isChecked).length}/{activePlan.items.length}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Card>
                    <p className="text-xs text-earth-400 mb-3">Marque os itens conforme coloca no carrinho.</p>
                    {activePlan.items.map((item, i) => (
                      <button
                        key={i}
                        onClick={() => handleCheckItem(activePlan._id, i)}
                        className="w-full flex items-center gap-3 py-3 border-b border-earth-50 last:border-0 text-left"
                      >
                        <div className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                          item.isChecked ? 'bg-brand-600 border-brand-600' : 'border-earth-300'
                        }`}>
                          {item.isChecked && (
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className={`text-sm flex-1 ${item.isChecked ? 'line-through text-earth-400' : 'text-gray-800'}`}>
                          {item.name}
                          {item.quantity > 1 && <span className="text-earth-400"> ({item.quantity}x)</span>}
                        </span>
                        <span className={`text-sm font-semibold flex-shrink-0 ${item.isChecked ? 'text-earth-400' : 'text-brand-700'}`}>
                          {formatMoney(item.estimatedTotal)}
                        </span>
                      </button>
                    ))}
                  </Card>

                  <Button
                    onClick={() => shareWhatsApp(activePlan.items, activePlan.budget, activePlan.estimatedTotal)}
                    variant="secondary"
                    fullWidth
                  >
                    Compartilhar por WhatsApp
                  </Button>
                </div>
              )}

              {/* Listas recentes não salvas */}
              {recent.length > 0 && !activePlan && (
                <div className="space-y-3">
                  <p className="text-xs text-earth-400">Listas recentes (não salvas)</p>
                  {recent.slice(0, 5).map((plan) => (
                    <div key={plan._id} className="bg-white rounded-2xl p-4 shadow-card border border-earth-100">
                      <p className="font-semibold text-sm text-gray-900">{plan.title}</p>
                      <p className="text-xs text-earth-400 mt-0.5 mb-3">
                        {plan.items.length} itens · {formatMoney(plan.estimatedTotal)}
                      </p>
                      <div className="flex gap-2">
                        <Button onClick={() => setActivePlan(plan)} variant="secondary" className="flex-1 text-xs py-2 min-h-[36px]">
                          Abrir
                        </Button>
                        <button
                          onClick={() => handleDeletePlan(plan._id)}
                          className="text-xs text-red-500 font-semibold px-3"
                        >
                          Excluir
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </>
      )}

      <p className="text-[0.6rem] text-earth-300 text-center pt-2">
        Os valores dependem dos preços que você cadastrou.
      </p>
    </div>
  );
}
