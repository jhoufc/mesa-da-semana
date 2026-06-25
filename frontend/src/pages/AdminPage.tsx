import { useState, useEffect } from 'react';
import { useAuth } from '../lib/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

interface Reply {
  message: string;
  fromAdmin: boolean;
  createdAt: string;
}

interface Ticket {
  _id: string;
  userName: string;
  category: string;
  subject: string;
  message: string;
  status: string;
  replies: Reply[];
  createdAt: string;
  updatedAt: string;
}

const statusLabels: Record<string, { label: string; color: string }> = {
  aberto: { label: 'Aberto', color: 'bg-warm-100 text-warm-700' },
  respondido: { label: 'Respondido', color: 'bg-brand-100 text-brand-700' },
  fechado: { label: 'Fechado', color: 'bg-earth-100 text-earth-600' },
};

const categoryLabels: Record<string, string> = {
  sugestao: 'Sugestão', problema: 'Problema', duvida: 'Dúvida', outro: 'Outro',
};

async function adminRequest(url: string, options?: RequestInit) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, { credentials: 'include', headers: { 'Content-Type': 'application/json' }, signal: controller.signal, ...options });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro');
    return data;
  } finally { clearTimeout(timeout); }
}

export function AdminPage() {
  const { user } = useAuth();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewingId, setViewingId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [filter, setFilter] = useState('all');
  const [sending, setSending] = useState(false);

  const load = () => {
    const url = filter === 'all' ? '/api/admin/tickets' : `/api/admin/tickets?status=${filter}`;
    adminRequest(url)
      .then((d) => setTickets(d as Ticket[]))
      .catch(() => { /* silencioso */ })
      .finally(() => setLoading(false));
  };

  useEffect(load, [filter]);

  if (user?.role !== 'system_admin') {
    return (
      <div className="space-y-5 pt-2">
        <h2 className="font-display text-3xl text-gray-900">Acesso restrito</h2>
        <p className="text-sm text-earth-400">Esta página é exclusiva para administradores.</p>
      </div>
    );
  }

  const handleReply = async (ticketId: string) => {
    if (!replyText.trim()) return;
    setSending(true);
    try {
      await adminRequest(`/api/admin/tickets/${ticketId}/reply`, {
        method: 'POST',
        body: JSON.stringify({ message: replyText }),
      });
      setReplyText('');
      load();
    } catch { /* silencioso */ }
    finally { setSending(false); }
  };

  const handleClose = async (ticketId: string) => {
    try {
      await adminRequest(`/api/admin/tickets/${ticketId}/close`, { method: 'PATCH' });
      load();
    } catch { /* silencioso */ }
  };

  const viewing = viewingId ? tickets.find((t) => t._id === viewingId) : null;

  if (loading) return <p className="text-center py-16 text-earth-400 text-sm">Carregando...</p>;

  return (
    <div className="space-y-5 pt-2">
      <h2 className="font-display text-3xl text-gray-900">Painel Admin</h2>

      {/* Detalhe */}
      {viewing ? (
        <div className="space-y-4">
          <button onClick={() => setViewingId(null)} className="text-sm text-brand-600 font-semibold">← Voltar</button>

          <Card>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-[0.55rem] font-bold uppercase tracking-wider rounded-full px-2 py-1 ${statusLabels[viewing.status]?.color}`}>
                {statusLabels[viewing.status]?.label}
              </span>
              <span className="text-[0.6rem] text-earth-400">{categoryLabels[viewing.category]}</span>
            </div>
            <p className="text-xs text-earth-400 mb-1">De: <strong>{viewing.userName}</strong></p>
            <p className="font-semibold text-gray-900 mb-2">{viewing.subject}</p>
            <p className="text-sm text-earth-500 leading-relaxed">{viewing.message}</p>
            <p className="text-[0.6rem] text-earth-300 mt-2">{new Date(viewing.createdAt).toLocaleString('pt-BR')}</p>
          </Card>

          {viewing.replies.map((r, i) => (
            <div key={i} className={`rounded-2xl p-4 ${r.fromAdmin ? 'bg-brand-50 border border-brand-100 ml-4' : 'bg-white border border-earth-100 mr-4'}`}>
              <p className={`text-[0.6rem] font-bold uppercase tracking-wider mb-1 ${r.fromAdmin ? 'text-brand-600' : 'text-earth-400'}`}>
                {r.fromAdmin ? 'Você (Admin)' : viewing.userName}
              </p>
              <p className="text-sm text-gray-800 leading-relaxed">{r.message}</p>
              <p className="text-[0.6rem] text-earth-300 mt-1">{new Date(r.createdAt).toLocaleString('pt-BR')}</p>
            </div>
          ))}

          {viewing.status !== 'fechado' && (
            <>
              <div className="flex gap-2">
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Responder ao usuário..."
                  rows={3}
                  className="flex-1 rounded-xl border border-earth-200 px-3 py-2 text-sm resize-none focus:border-brand-400 outline-none"
                  style={{ fontSize: '16px' }}
                />
                <button
                  onClick={() => handleReply(viewing._id)}
                  disabled={!replyText.trim() || sending}
                  className="w-10 h-10 rounded-full gradient-brand shadow-brand flex items-center justify-center self-end disabled:opacity-50"
                >
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
              <Button onClick={() => handleClose(viewing._id)} variant="secondary" fullWidth>
                Fechar ticket
              </Button>
            </>
          )}
        </div>
      ) : (
        <>
          {/* Filtros */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {[
              { key: 'all', label: 'Todos' },
              { key: 'aberto', label: 'Abertos' },
              { key: 'respondido', label: 'Respondidos' },
              { key: 'fechado', label: 'Fechados' },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => { setFilter(f.key); setLoading(true); }}
                className={`text-xs font-semibold rounded-full px-3 py-1.5 whitespace-nowrap transition-colors ${
                  filter === f.key ? 'bg-brand-600 text-white' : 'bg-white text-earth-500 border border-earth-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Contadores */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Abertos', count: tickets.filter((t) => t.status === 'aberto').length, color: 'text-warm-600' },
              { label: 'Respondidos', count: tickets.filter((t) => t.status === 'respondido').length, color: 'text-brand-600' },
              { label: 'Fechados', count: tickets.filter((t) => t.status === 'fechado').length, color: 'text-earth-500' },
            ].map((c) => (
              <div key={c.label} className="bg-white rounded-2xl p-3 shadow-card text-center">
                <p className={`font-display text-2xl ${c.color}`}>{c.count}</p>
                <p className="text-[0.6rem] text-earth-400 font-semibold uppercase">{c.label}</p>
              </div>
            ))}
          </div>

          {/* Lista */}
          {tickets.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 shadow-card text-center">
              <p className="text-earth-400 text-sm">Nenhum ticket encontrado.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tickets.map((t) => (
                <button key={t._id} onClick={() => setViewingId(t._id)} className="w-full text-left bg-white rounded-2xl p-4 shadow-card border border-earth-100 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[0.55rem] font-bold uppercase tracking-wider rounded-full px-2 py-0.5 ${statusLabels[t.status]?.color}`}>
                        {statusLabels[t.status]?.label}
                      </span>
                      <span className="text-[0.6rem] text-earth-400">{categoryLabels[t.category]}</span>
                    </div>
                    <span className="text-[0.6rem] text-earth-300">
                      {new Date(t.updatedAt).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <p className="font-semibold text-sm text-gray-900">{t.subject}</p>
                  <p className="text-xs text-earth-400 mt-0.5">
                    {t.userName} · {t.replies.length} resposta{t.replies.length !== 1 ? 's' : ''}
                  </p>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
