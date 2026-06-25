import { useState, useEffect, type FormEvent } from 'react';
import { api } from '../lib/api';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import type { Expense } from '../types';

const categoryOptions = [
  { value: 'moradia', label: 'Moradia/Aluguel' },
  { value: 'luz', label: 'Luz' },
  { value: 'agua', label: 'Água' },
  { value: 'gas', label: 'Gás' },
  { value: 'internet', label: 'Internet' },
  { value: 'celular', label: 'Celular' },
  { value: 'transporte', label: 'Transporte' },
  { value: 'escola', label: 'Escola/Creche' },
  { value: 'saude', label: 'Saúde' },
  { value: 'divida', label: 'Dívida/Parcela' },
  { value: 'assinatura', label: 'Assinatura' },
  { value: 'outros', label: 'Outros' },
];

const frequencyOptions = [
  { value: 'monthly', label: 'Mensal' },
  { value: 'weekly', label: 'Semanal' },
  { value: 'biweekly', label: 'Quinzenal' },
  { value: 'one_time', label: 'Única vez' },
];

function formatMoney(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function ExpensePage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('moradia');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState('monthly');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => {
    api.expenses.list()
      .then((data) => setExpenses(data as Expense[]))
      .catch(() => { /* erro tratado silenciosamente */ })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await api.expenses.create({
        name,
        category,
        amount: parseFloat(amount.replace(',', '.')),
        frequency,
      });
      setName('');
      setAmount('');
      setCategory('moradia');
      setFrequency('monthly');
      setShowForm(false);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.expenses.remove(id);
      load();
    } catch { /* silencioso */ }
  };

  if (loading) return <p className="text-center py-8 text-gray-500">Carregando...</p>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Contas e Gastos</h2>
        <Button onClick={() => setShowForm(!showForm)} variant={showForm ? 'secondary' : 'primary'}>
          {showForm ? 'Cancelar' : '+ Adicionar'}
        </Button>
      </div>

      {showForm && (
        <Card>
          <form onSubmit={handleSubmit}>
            <Input
              label="Nome da conta"
              placeholder="Ex: Aluguel, Luz, Netflix"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Select label="Categoria" options={categoryOptions} value={category} onChange={(e) => setCategory(e.target.value)} />
            <Input
              label="Valor médio (R$)"
              type="text"
              inputMode="decimal"
              placeholder="0,00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
            <Select label="Frequência" options={frequencyOptions} value={frequency} onChange={(e) => setFrequency(e.target.value)} />
            {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
            <Button type="submit" fullWidth disabled={saving}>
              {saving ? 'Salvando...' : 'Salvar conta'}
            </Button>
          </form>
        </Card>
      )}

      {expenses.length === 0 ? (
        <Card>
          <p className="text-gray-600">Você ainda não cadastrou nenhuma conta.</p>
          <p className="text-sm text-gray-500 mt-1">
            Cadastre suas contas fixas para que possamos calcular quanto sobra para o mercado.
          </p>
        </Card>
      ) : (
        expenses.map((expense) => (
          <Card key={expense._id}>
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold">{expense.name}</p>
                <p className="text-sm text-gray-500">
                  {categoryOptions.find((c) => c.value === expense.category)?.label}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-red-600">{formatMoney(expense.amount)}</p>
                <button onClick={() => handleDelete(expense._id)} className="text-xs text-red-500 mt-1">
                  Remover
                </button>
              </div>
            </div>
          </Card>
        ))
      )}
    </div>
  );
}
