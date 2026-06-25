import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/app');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar conta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-night-900">
      <div className="flex-1 flex flex-col items-center justify-end px-5 pb-6 pt-12">
        <h1 className="font-display text-3xl text-white mb-2">Criar Conta</h1>
        <p className="text-sm text-night-300">
          Leva menos de 2 minutos. É grátis.
        </p>
      </div>

      <div className="bg-warm-50 rounded-t-[2rem] px-6 pt-8 pb-10 w-full max-w-md mx-auto">
        <form onSubmit={handleSubmit}>
          <Input
            label="Seu nome ou apelido"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="name"
            placeholder="Como podemos te chamar?"
          />
          <Input
            label="E-mail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            placeholder="seu@email.com"
          />
          <Input
            label="Senha (mínimo 8 caracteres)"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Escolha uma senha segura"
          />
          {error && <p className="text-red-600 text-xs mb-3">{error}</p>}
          <Button type="submit" fullWidth disabled={loading}>
            {loading ? 'Criando...' : 'Criar minha conta'}
          </Button>
        </form>

        <p className="text-center text-xs mt-5 text-earth-400">
          Ao criar sua conta, você concorda com os{' '}
          <Link to="/termos" className="underline">Termos</Link>{' '}
          e a <Link to="/privacidade" className="underline">Privacidade</Link>.
        </p>

        <p className="text-center text-sm mt-4 text-earth-500">
          Já tem conta?{' '}
          <Link to="/login" className="text-brand-600 font-bold">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
