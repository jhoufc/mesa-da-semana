import { useState, useEffect, type FormEvent } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import { useAuth } from '../lib/AuthContext';

interface Reply {
  message: string;
  fromAdmin: boolean;
  createdAt: string;
}

interface Ticket {
  _id: string;
  category: string;
  subject: string;
  message: string;
  status: string;
  replies: Reply[];
  createdAt: string;
  updatedAt: string;
}

const categoryOptions = [
  { value: 'sugestao', label: 'Sugestão de melhoria' },
  { value: 'problema', label: 'Problema / Bug' },
  { value: 'duvida', label: 'Dúvida' },
  { value: 'outro', label: 'Outro' },
];

const categoryLabels: Record<string, string> = {
  sugestao: 'Sugestão', problema: 'Problema', duvida: 'Dúvida', outro: 'Outro',
};

const statusLabels: Record<string, { label: string; color: string }> = {
  aberto: { label: 'Aberto', color: 'bg-warm-100 text-warm-700' },
  respondido: { label: 'Respondido', color: 'bg-brand-100 text-brand-700' },
  fechado: { label: 'Fechado', color: 'bg-earth-100 text-earth-600' },
};

async function request(url: string, options?: RequestInit) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, { credentials: 'include', headers: { 'Content-Type': 'application/json' }, signal: controller.signal, ...options });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro');
    return data;
  } finally { clearTimeout(timeout); }
}

export function SupportPage() {
  const { user } = useAuth();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [viewingId, setViewingId] = useState<string | null>(null);
  const [category, setCategory] = useState('sugestao');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [replyText, setReplyText] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => {
    request('/api/tickets/mine')
      .then((d) => setTickets(d as Ticket[]))
      .catch(() => { /* silencioso */ })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await request('/api/tickets', {
        method: 'POST',
        body: JSON.stringify({ category, subject, message, userName: user?.name }),
      });
      setShowForm(false);
      setSubject('');
      setMessage('');
      setCategory('sugestao');
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao enviar.');
    } finally { setSaving(false); }
  };

  const handleReply = async (ticketId: string) => {
    if (!replyText.trim()) return;
    try {
      await request(`/api/tickets/${ticketId}/reply`, {
        method: 'POST',
        body: JSON.stringify({ message: replyText }),
      });
      setReplyText('');
      load();
    } catch { /* silencioso */ }
  };

  const viewing = viewingId ? tickets.find((t) => t._id === viewingId) : null;

  if (loading) return <p className="text-center py-16 text-earth-400 text-sm">Carregando...</p>;

  return (
    <div className="space-y-5 pt-2">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="font-display text-3xl text-gray-900">Suporte</h2>
          <p className="text-sm text-earth-400 mt-1">Envie sugestões, dúvidas ou reporte problemas.</p>
        </div>
        {!showForm && !viewing && (
          <Button onClick={() => setShowForm(true)} className="text-xs px-3 py-2 min-h-[36px]">
            + Nova
          </Button>
        )}
      </div>

      {/* Formulário */}
      {showForm && (
        <Card>
          <form onSubmit={handleSubmit} className="space-y-0">
            <Select label="Tipo" options={categoryOptions} value={category} onChange={(e) => setCategory(e.target.value)} />
            <Input label="Assunto" value={subject} onChange={(e) => setSubject(e.target.value)} required placeholder="Resumo em poucas palavras" />
            <div className="mb-4">
              <label className="block text-xs font-semibold text-earth-600 mb-1.5 uppercase tracking-wide">Mensagem</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                minLength={10}
                maxLength={2000}
                rows={4}
                placeholder="Descreva sua sugestão, dúvida ou problema..."
                className="w-full rounded-xl border border-earth-200 bg-white px-3.5 py-3 text-sm focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-colors resize-none"
                style={{ fontSize: '16px' }}
              />
            </div>
            {error && <p className="text-red-600 text-xs mb-3">{error}</p>}
            <div className="flex gap-2">
              <Button type="button" onClick={() => setShowForm(false)} variant="secondary" fullWidth>Cancelar</Button>
              <Button type="submit" fullWidth disabled={saving}>{saving ? 'Enviando...' : 'Enviar'}</Button>
            </div>
          </form>
        </Card>
      )}

      {/* Detalhe do ticket */}
      {viewing && (
        <div className="space-y-4">
          <button onClick={() => setViewingId(null)} className="text-sm text-brand-600 font-semibold">← Voltar</button>
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-[0.55rem] font-bold uppercase tracking-wider rounded-full px-2 py-1 ${statusLabels[viewing.status]?.color}`}>
                {statusLabels[viewing.status]?.label}
              </span>
              <span className="text-[0.6rem] text-earth-400">{categoryLabels[viewing.category]}</span>
            </div>
            <p className="font-semibold text-sm text-gray-900 mb-2">{viewing.subject}</p>
            <p className="text-sm text-earth-500 leading-relaxed">{viewing.message}</p>
            <p className="text-[0.6rem] text-earth-300 mt-2">
              {new Date(viewing.createdAt).toLocaleDateString('pt-BR')}
            </p>
          </Card>

          {/* Respostas */}
          {viewing.replies.map((r, i) => (
            <div key={i} className={`rounded-2xl p-4 ${r.fromAdmin ? 'bg-brand-50 border border-brand-100 ml-4' : 'bg-white border border-earth-100 mr-4'}`}>
              <p className="text-[0.6rem] font-bold uppercase tracking-wider mb-1 ${r.fromAdmin ? 'text-brand-600' : 'text-earth-400'}">
                {r.fromAdmin ? 'Equipe Mesa da Semana' : 'Você'}
              </p>
              <p className="text-sm text-gray-800 leading-relaxed">{r.message}</p>
              <p className="text-[0.6rem] text-earth-300 mt-1">{new Date(r.createdAt).toLocaleDateString('pt-BR')}</p>
            </div>
          ))}

          {/* Responder */}
          {viewing.status !== 'fechado' && (
            <div className="flex gap-2">
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Escrever resposta..."
                rows={2}
                className="flex-1 rounded-xl border border-earth-200 px-3 py-2 text-sm resize-none focus:border-brand-400 outline-none"
                style={{ fontSize: '16px' }}
              />
              <button
                onClick={() => handleReply(viewing._id)}
                disabled={!replyText.trim()}
                className="w-10 h-10 rounded-full gradient-brand shadow-brand flex items-center justify-center self-end disabled:opacity-50"
              >
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Lista de tickets */}
      {!showForm && !viewing && (
        <>
          {tickets.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 shadow-card text-center">
              <div className="w-14 h-14 rounded-2xl bg-brand-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <p className="font-semibold text-gray-800 mb-1">Nenhuma mensagem ainda</p>
              <p className="text-sm text-earth-400 mb-4">
                Tem uma sugestão ou encontrou um problema? Nos conte!
              </p>
              <Button onClick={() => setShowForm(true)} fullWidth>Enviar sugestão</Button>
            </div>
          ) : (
            <div className="space-y-3">
              {tickets.map((t) => (
                <button key={t._id} onClick={() => setViewingId(t._id)} className="w-full text-left bg-white rounded-2xl p-4 shadow-card border border-earth-100 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[0.55rem] font-bold uppercase tracking-wider rounded-full px-2 py-0.5 ${statusLabels[t.status]?.color}`}>
                      {statusLabels[t.status]?.label}
                    </span>
                    <span className="text-[0.6rem] text-earth-400">{categoryLabels[t.category]}</span>
                    {t.replies.length > 0 && (
                      <span className="text-[0.6rem] text-brand-600 font-semibold">{t.replies.length} resposta{t.replies.length > 1 ? 's' : ''}</span>
                    )}
                  </div>
                  <p className="font-semibold text-sm text-gray-900">{t.subject}</p>
                  <p className="text-xs text-earth-400 mt-0.5 line-clamp-1">{t.message}</p>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
