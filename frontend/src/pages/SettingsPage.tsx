import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');

  const handleExport = async () => {
    setExporting(true);
    setError('');
    try {
      const exportData = await fetch('/api/privacy/export', { credentials: 'include' });
      const json = await exportData.json();
      const blob = new Blob([JSON.stringify(json, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'meus-dados-mesa-da-semana.json';
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setError('Erro ao exportar dados.');
    } finally {
      setExporting(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    setError('');
    try {
      await fetch('/api/privacy/delete-account', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      });
      await logout();
      navigate('/');
    } catch {
      setError('Erro ao excluir conta.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Configurações</h2>

      <Card title="Sua conta">
        <p className="text-sm text-gray-600">{user?.name}</p>
        <p className="text-sm text-gray-500">{user?.email}</p>
      </Card>

      <Link to="/app/suporte" className="block">
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-900">Suporte e Sugestões</p>
              <p className="text-xs text-earth-400">Envie dúvidas, sugestões ou reporte problemas</p>
            </div>
            <svg className="w-5 h-5 text-earth-300 flex-shrink-0 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </Card>
      </Link>

      {user?.role === 'system_admin' && (
        <Link to="/app/admin" className="block">
          <Card>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-card-dark shadow-night flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-900">Painel Administrativo</p>
                <p className="text-xs text-earth-400">Gerenciar tickets e suporte</p>
              </div>
              <svg className="w-5 h-5 text-earth-300 flex-shrink-0 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Card>
        </Link>
      )}

      <Card title="Seus dados">
        <p className="text-sm text-gray-600 mb-3">
          Você pode exportar ou excluir todos os dados da sua família a qualquer momento.
        </p>
        <Button onClick={handleExport} variant="secondary" fullWidth disabled={exporting}>
          {exporting ? 'Exportando...' : 'Exportar meus dados'}
        </Button>
      </Card>

      <Card title="Excluir conta">
        <p className="text-sm text-gray-600 mb-3">
          Ao excluir sua conta, todos os dados da família serão apagados permanentemente.
          Essa ação não pode ser desfeita.
        </p>
        {!showConfirm ? (
          <Button onClick={() => setShowConfirm(true)} variant="danger" fullWidth>
            Quero excluir minha conta
          </Button>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-red-600 font-semibold">
              Tem certeza? Todos os dados serão apagados.
            </p>
            <div className="flex gap-2">
              <Button onClick={() => setShowConfirm(false)} variant="secondary" fullWidth>
                Cancelar
              </Button>
              <Button onClick={handleDelete} variant="danger" fullWidth disabled={deleting}>
                {deleting ? 'Excluindo...' : 'Confirmar exclusão'}
              </Button>
            </div>
          </div>
        )}
      </Card>

      {error && <p className="text-red-600 text-sm text-center">{error}</p>}

      <div className="text-center text-xs text-gray-400 space-y-1 pt-4">
        <p>Mesa da Semana — Versão 1.0</p>
        <p>
          Este sistema oferece sugestões de organização. Não substitui orientação profissional.
        </p>
      </div>
    </div>
  );
}
