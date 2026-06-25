import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const states = [
  { value: '', label: 'Selecione' },
  { value: 'AC', label: 'AC' }, { value: 'AL', label: 'AL' }, { value: 'AM', label: 'AM' },
  { value: 'AP', label: 'AP' }, { value: 'BA', label: 'BA' }, { value: 'CE', label: 'CE' },
  { value: 'DF', label: 'DF' }, { value: 'ES', label: 'ES' }, { value: 'GO', label: 'GO' },
  { value: 'MA', label: 'MA' }, { value: 'MG', label: 'MG' }, { value: 'MS', label: 'MS' },
  { value: 'MT', label: 'MT' }, { value: 'PA', label: 'PA' }, { value: 'PB', label: 'PB' },
  { value: 'PE', label: 'PE' }, { value: 'PI', label: 'PI' }, { value: 'PR', label: 'PR' },
  { value: 'RJ', label: 'RJ' }, { value: 'RN', label: 'RN' }, { value: 'RO', label: 'RO' },
  { value: 'RR', label: 'RR' }, { value: 'RS', label: 'RS' }, { value: 'SC', label: 'SC' },
  { value: 'SE', label: 'SE' }, { value: 'SP', label: 'SP' }, { value: 'TO', label: 'TO' },
];

const shoppingOptions = [
  { value: 'weekly', label: 'Semanal' },
  { value: 'biweekly', label: 'Quinzenal' },
  { value: 'monthly', label: 'Mensal' },
];

export function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [adultsCount, setAdultsCount] = useState('1');
  const [children0to3, setChildren0to3] = useState('0');
  const [children4to10, setChildren4to10] = useState('0');
  const [children11to16, setChildren11to16] = useState('0');
  const [shoppingFrequency, setShoppingFrequency] = useState('weekly');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleFinish = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await api.family.update({
        city,
        state,
        adultsCount: parseInt(adultsCount),
        children0to3: parseInt(children0to3),
        children4to10: parseInt(children4to10),
        children11to16: parseInt(children11to16),
        shoppingFrequency,
        onboardingComplete: true,
      });
      await api.items.importDefaults();
      navigate('/app');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <h1 className="text-xl font-bold text-center mb-1 text-brand-700">Vamos nos conhecer</h1>
        <p className="text-center text-sm text-gray-500 mb-6">
          Etapa {step} de 3 — leva menos de 2 minutos
        </p>

        <div className="flex gap-1 mb-6">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-1 flex-1 rounded ${s <= step ? 'bg-brand-500' : 'bg-gray-200'}`} />
          ))}
        </div>

        {step === 1 && (
          <Card>
            <h2 className="font-semibold mb-3">Localização aproximada</h2>
            <p className="text-sm text-gray-500 mb-4">Isso ajuda a entender os preços da sua região.</p>
            <Input label="Cidade" value={city} onChange={(e) => setCity(e.target.value)} />
            <Select label="Estado" options={states} value={state} onChange={(e) => setState(e.target.value)} />
            <Button onClick={() => setStep(2)} fullWidth>Próximo</Button>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <h2 className="font-semibold mb-3">Composição da família</h2>
            <p className="text-sm text-gray-500 mb-4">Não pedimos nomes, apenas quantidades.</p>
            <Input label="Adultos" type="number" min="1" max="20" value={adultsCount} onChange={(e) => setAdultsCount(e.target.value)} />
            <Input label="Crianças de 0 a 3 anos" type="number" min="0" max="20" value={children0to3} onChange={(e) => setChildren0to3(e.target.value)} />
            <Input label="Crianças de 4 a 10 anos" type="number" min="0" max="20" value={children4to10} onChange={(e) => setChildren4to10(e.target.value)} />
            <Input label="Crianças de 11 a 16 anos" type="number" min="0" max="20" value={children11to16} onChange={(e) => setChildren11to16(e.target.value)} />
            <div className="flex gap-2">
              <Button onClick={() => setStep(1)} variant="secondary" fullWidth>Voltar</Button>
              <Button onClick={() => setStep(3)} fullWidth>Próximo</Button>
            </div>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <form onSubmit={handleFinish}>
              <h2 className="font-semibold mb-3">Preferência de compra</h2>
              <Select
                label="Com que frequência você faz compras?"
                options={shoppingOptions}
                value={shoppingFrequency}
                onChange={(e) => setShoppingFrequency(e.target.value)}
              />
              <div className="bg-gray-50 rounded-lg p-3 mb-4 text-sm text-gray-600">
                <p className="font-medium mb-1">Resumo:</p>
                <p>{city}{state ? `, ${state}` : ''}</p>
                <p>{adultsCount} adulto(s), {parseInt(children0to3) + parseInt(children4to10) + parseInt(children11to16)} criança(s)</p>
                <p>Compra {shoppingOptions.find((o) => o.value === shoppingFrequency)?.label?.toLowerCase()}</p>
                <p className="text-xs text-gray-400 mt-2">Você pode mudar tudo isso depois.</p>
              </div>
              {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
              <div className="flex gap-2">
                <Button type="button" onClick={() => setStep(2)} variant="secondary" fullWidth>Voltar</Button>
                <Button type="submit" fullWidth disabled={saving}>
                  {saving ? 'Salvando...' : 'Concluir'}
                </Button>
              </div>
            </form>
          </Card>
        )}
      </div>
    </div>
  );
}
