import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { Button } from '../components/ui/Button';
import type { WeeklySummary, Income, Expense, FamilyItem } from '../types';

function formatMoney(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

interface SetupStatus {
  hasIncome: boolean;
  hasExpenses: boolean;
  hasItems: boolean;
  hasItemsWithPrice: boolean;
}

export function DashboardPage() {
  const [summary, setSummary] = useState<WeeklySummary | null>(null);
  const [setup, setSetup] = useState<SetupStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.plans.summary().catch(() => null),
      api.incomes.list().catch(() => []),
      api.expenses.list().catch(() => []),
      api.items.family().catch(() => []),
    ]).then(([s, incomes, expenses, items]) => {
      setSummary(s as WeeklySummary | null);
      const inc = incomes as Income[];
      const exp = expenses as Expense[];
      const itm = items as FamilyItem[];
      setSetup({
        hasIncome: inc.length > 0,
        hasExpenses: exp.length > 0,
        hasItems: itm.length > 0,
        hasItemsWithPrice: itm.some((i) => i.price && i.price > 0),
      });
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center py-16 text-earth-400 text-sm">Carregando...</p>;

  const needsSetup = setup && (!setup.hasIncome || !setup.hasItems);

  const statusMap: Record<string, { label: string; dot: string }> = {
    critico: { label: 'Situação apertada', dot: 'bg-red-500' },
    apertado: { label: 'Dinheiro apertado', dot: 'bg-warm-500' },
    planejavel: { label: 'Dá para planejar!', dot: 'bg-brand-500' },
  };

  return (
    <div className="space-y-5 pt-2">
      {/* Onboarding checklist */}
      {needsSetup && (
        <>
          <h2 className="font-display text-3xl text-gray-900">Vamos começar</h2>
          <p className="text-sm text-earth-400">
            Complete os passos abaixo para que possamos montar sugestões de compra para sua família.
          </p>
          <div className="space-y-3">
            <OnboardingStep
              done={!!setup?.hasIncome}
              title="Cadastre sua renda"
              desc="Informe quanto entra por semana ou mês."
              to="/app/renda"
              number={1}
            />
            <OnboardingStep
              done={!!setup?.hasExpenses}
              title="Cadastre suas contas"
              desc="Aluguel, luz, água, celular e outras."
              to="/app/contas"
              number={2}
            />
            <OnboardingStep
              done={!!setup?.hasItems}
              title="Importe a lista de itens"
              desc="50 itens de alimentos, higiene e limpeza."
              to="/app/itens"
              number={3}
            />
            <OnboardingStep
              done={!!setup?.hasItemsWithPrice}
              title="Cadastre alguns preços"
              desc="Coloque o preço de pelo menos 10 itens."
              to="/app/itens"
              number={4}
            />
          </div>
          {setup?.hasIncome && (
            <p className="text-xs text-earth-300 text-center pt-2">
              Você já pode ver o resumo abaixo, mas a sugestão de compra fica melhor com mais dados.
            </p>
          )}
        </>
      )}

      {/* Dashboard quando tem renda */}
      {summary && summary.status !== 'sem_renda_cadastrada' && (
        <>
          {!needsSetup && (
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-display text-3xl text-gray-900">Sua Semana</h2>
              <div className="flex items-center gap-2 bg-white rounded-full px-3 py-1.5 shadow-card mt-1">
                <span className={`w-2 h-2 rounded-full ${(statusMap[summary.status] ?? { dot: 'bg-brand-500' }).dot}`} />
                <span className="text-xs font-semibold text-earth-600">
                  {(statusMap[summary.status] ?? { label: 'Dá para planejar!' }).label}
                </span>
              </div>
            </div>
          )}

          {/* Card principal */}
          <div className="gradient-card-dark rounded-3xl p-6 shadow-night relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/[0.02] -translate-y-8 translate-x-8" />
            <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-brand-500/[0.05] translate-y-6 -translate-x-4" />

            <div className="relative">
              <p className="text-[0.6rem] text-white/30 uppercase tracking-[0.15em] font-bold">Renda semanal</p>
              <p className="font-display text-[2.75rem] text-white leading-none mt-1 mb-6">{formatMoney(summary.weeklyIncome)}</p>

              <div className="flex items-center gap-3 mb-6 bg-white/[0.04] rounded-2xl p-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/15 flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
                <div>
                  <p className="text-[0.6rem] text-white/25 uppercase tracking-wider font-bold">Contas da semana</p>
                  <p className="font-bold text-red-400 text-xl">{formatMoney(summary.weeklyExpenses)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="gradient-brand rounded-2xl p-4 shadow-brand">
                  <p className="text-[0.55rem] text-white/60 font-bold uppercase tracking-wider">Disponível</p>
                  <p className="font-display text-[1.5rem] text-white mt-1 leading-none">{formatMoney(summary.available)}</p>
                </div>
                <div className="gradient-warm rounded-2xl p-4 shadow-warm">
                  <p className="text-[0.55rem] text-night-900/40 font-bold uppercase tracking-wider">Sugestão mercado</p>
                  <p className="font-display text-[1.5rem] text-night-900 mt-1 leading-none">{formatMoney(summary.marketBudget)}</p>
                </div>
              </div>

              {summary.reserve > 0 && (
                <p className="text-[0.6rem] text-white/15 text-center mt-4">
                  Reserva sugerida: {formatMoney(summary.reserve)}
                </p>
              )}
            </div>
          </div>

          {/* CTA */}
          <Link to="/app/planejar">
            <button className="w-full gradient-brand text-white font-bold rounded-full py-4 text-base shadow-brand hover:opacity-90 transition-all flex items-center justify-center gap-3">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              Planejar compra da semana
            </button>
          </Link>

          {/* Atalhos */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { to: '/app/renda', label: 'Renda', gradient: 'gradient-brand', shadow: 'shadow-brand',
                icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /> },
              { to: '/app/contas', label: 'Contas', gradient: 'gradient-card-dark', shadow: 'shadow-night',
                icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /> },
              { to: '/app/familia', label: 'Família', gradient: 'gradient-warm', shadow: 'shadow-warm',
                icon: <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /> },
            ].map((s) => (
              <Link key={s.to} to={s.to} className="bg-white rounded-2xl p-3 shadow-card flex flex-col items-center gap-2 hover:shadow-md transition-shadow">
                <div className={`w-10 h-10 rounded-xl ${s.gradient} ${s.shadow} flex items-center justify-center`}>
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>{s.icon}</svg>
                </div>
                <p className="text-xs font-semibold text-gray-800">{s.label}</p>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* Sem renda e sem setup */}
      {(!summary || summary.status === 'sem_renda_cadastrada') && !needsSetup && (
        <div className="bg-white rounded-3xl p-8 shadow-card text-center">
          <p className="text-lg font-semibold text-gray-800 mb-2">Cadastre sua renda</p>
          <p className="text-sm text-earth-400 mb-6">Para começar a organizar.</p>
          <Link to="/app/renda"><Button fullWidth>Cadastrar renda</Button></Link>
        </div>
      )}

      <p className="text-[0.6rem] text-earth-300 text-center pt-2">
        Estimativas baseadas nos dados que você cadastrou.
      </p>
    </div>
  );
}

function OnboardingStep({ done, title, desc, to, number }: { done: boolean; title: string; desc: string; to: string; number: number }) {
  return (
    <Link to={to}>
      <div className={`bg-white rounded-2xl p-4 shadow-card flex items-center gap-4 transition-all ${done ? 'opacity-60' : 'hover:shadow-md'}`}>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
          done ? 'bg-brand-100' : 'bg-earth-100'
        }`}>
          {done ? (
            <svg className="w-5 h-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <span className="text-sm font-bold text-earth-400">{number}</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className={`font-semibold text-sm ${done ? 'text-earth-400 line-through' : 'text-gray-900'}`}>{title}</p>
          <p className="text-xs text-earth-400 mt-0.5">{desc}</p>
        </div>
        {!done && (
          <svg className="w-5 h-5 text-earth-300 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        )}
      </div>
    </Link>
  );
}
