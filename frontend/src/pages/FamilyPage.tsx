import { useState, useEffect, type FormEvent } from 'react';
import { api } from '../lib/api';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import type { Family } from '../types';

const shoppingOptions = [
  { value: 'weekly', label: 'Semanal' },
  { value: 'biweekly', label: 'Quinzenal' },
  { value: 'monthly', label: 'Mensal' },
];

export function FamilyPage() {
  const [_family, setFamily] = useState<Family | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const [adultsCount, setAdultsCount] = useState('1');
  const [children0to3, setChildren0to3] = useState('0');
  const [children4to10, setChildren4to10] = useState('0');
  const [children11to16, setChildren11to16] = useState('0');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [shoppingFrequency, setShoppingFrequency] = useState('weekly');

  useEffect(() => {
    api.family.get()
      .then((f) => {
        const fam = f as Family;
        setFamily(fam);
        setAdultsCount(String(fam.adultsCount));
        setChildren0to3(String(fam.children0to3));
        setChildren4to10(String(fam.children4to10));
        setChildren11to16(String(fam.children11to16));
        setCity(fam.city || '');
        setState(fam.state || '');
        setShoppingFrequency(fam.shoppingFrequency);
      })
      .catch(() => { /* silencioso */ })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);
    try {
      await api.family.update({
        adultsCount: parseInt(adultsCount),
        children0to3: parseInt(children0to3),
        children4to10: parseInt(children4to10),
        children11to16: parseInt(children11to16),
        city,
        state,
        shoppingFrequency,
      });
      setSuccess('Dados salvos com sucesso!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar.');
    } finally {
      setSaving(false);
    }
  };

  const totalPeople = parseInt(adultsCount) + parseInt(children0to3) + parseInt(children4to10) + parseInt(children11to16);

  if (loading) return <p className="text-center py-16 text-earth-400 text-sm">Carregando...</p>;

  return (
    <div className="space-y-5 pt-2">
      <h2 className="font-display text-3xl text-gray-900">Minha Família</h2>
      <p className="text-sm text-earth-400">
        Informe quantas pessoas moram na casa. Não pedimos nomes, apenas quantidades.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Card title="Membros da casa">
          <div className="bg-brand-50 rounded-2xl p-4 mb-4 text-center">
            <p className="font-display text-3xl text-brand-700">{totalPeople}</p>
            <p className="text-xs text-brand-600 font-semibold uppercase tracking-wider">
              {totalPeople === 1 ? 'pessoa' : 'pessoas'} na casa
            </p>
          </div>
          <Input
            label="Adultos"
            type="number"
            min="1"
            max="20"
            value={adultsCount}
            onChange={(e) => setAdultsCount(e.target.value)}
          />
          <Input
            label="Crianças de 0 a 3 anos"
            type="number"
            min="0"
            max="20"
            value={children0to3}
            onChange={(e) => setChildren0to3(e.target.value)}
          />
          <Input
            label="Crianças de 4 a 10 anos"
            type="number"
            min="0"
            max="20"
            value={children4to10}
            onChange={(e) => setChildren4to10(e.target.value)}
          />
          <Input
            label="Crianças de 11 a 16 anos"
            type="number"
            min="0"
            max="20"
            value={children11to16}
            onChange={(e) => setChildren11to16(e.target.value)}
          />
        </Card>

        <Card title="Localização e preferências">
          <Input
            label="Cidade"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Sua cidade"
          />
          <Input
            label="Estado (sigla)"
            value={state}
            onChange={(e) => setState(e.target.value)}
            placeholder="Ex: SP"
            maxLength={2}
          />
          <Select
            label="Frequência de compra"
            options={shoppingOptions}
            value={shoppingFrequency}
            onChange={(e) => setShoppingFrequency(e.target.value)}
          />
        </Card>

        {error && <p className="text-red-600 text-sm text-center">{error}</p>}
        {success && <p className="text-brand-600 text-sm text-center font-semibold">{success}</p>}

        <Button type="submit" fullWidth disabled={saving}>
          {saving ? 'Salvando...' : 'Salvar dados da família'}
        </Button>
      </form>
    </div>
  );
}
