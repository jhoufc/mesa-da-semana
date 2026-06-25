import { useState, useEffect, type FormEvent } from 'react';
import { api } from '../lib/api';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import type { Income } from '../types';

const frequencyOptions = [
  { value: 'weekly', label: 'Semanal' },
  { value: 'biweekly', label: 'Quinzenal' },
  { value: 'monthly', label: 'Mensal' },
  { value: 'one_time', label: 'Única vez' },
];

const frequencyLabels: Record<string, string> = {
  weekly: 'Semanal',
  biweekly: 'Quinzenal',
  monthly: 'Mensal',
  one_time: 'Única vez',
};

function formatMoney(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function IncomePage() {
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState('monthly');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => {
    api.incomes.list()
      .then((data) => setIncomes(data as Income[]))
      .catch(() => { /* erro tratado silenciosamente */ })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await api.incomes.create({
        description,
        amount: parseFloat(amount.replace(',', '.')),
        frequency,
      });
      setDescription('');
      setAmount('');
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
      await api.incomes.remove(id);
      load();
    } catch { /* silencioso */ }
  };

  if (loading) return <p className="text-center py-8 text-gray-500">Carregando...</p>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Rendas</h2>
        <Button onClick={() => setShowForm(!showForm)} variant={showForm ? 'secondary' : 'primary'}>
          {showForm ? 'Cancelar' : '+ Adicionar'}
        </Button>
      </div>

      {showForm && (
        <Card>
          <form onSubmit={handleSubmit}>
            <Input
              label="Descrição"
              placeholder="Ex: Salário, Bico, Benefício"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
            <Input
              label="Valor (R$)"
              type="text"
              inputMode="decimal"
              placeholder="0,00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
            <Select
              label="Frequência"
              options={frequencyOptions}
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
            />
            {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
            <Button type="submit" fullWidth disabled={saving}>
              {saving ? 'Salvando...' : 'Salvar renda'}
            </Button>
          </form>
        </Card>
      )}

      {incomes.length === 0 ? (
        <Card>
          <p className="text-gray-600">Você ainda não cadastrou nenhuma renda.</p>
          <p className="text-sm text-gray-500 mt-1">
            Cadastre quanto entra por semana ou por mês para que possamos ajudar a organizar.
          </p>
        </Card>
      ) : (
        incomes.map((income) => (
          <Card key={income._id}>
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold">{income.description}</p>
                <p className="text-sm text-gray-500">{frequencyLabels[income.frequency]}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-brand-700">{formatMoney(income.amount)}</p>
                <button
                  onClick={() => handleDelete(income._id)}
                  className="text-xs text-red-500 mt-1"
                >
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
