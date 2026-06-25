import { Link } from 'react-router-dom';

export function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* ═══ HERO — gradient escuro ═══ */}
      <section className="gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px'}} />

        <header className="relative px-5 py-5 flex justify-between items-center max-w-2xl mx-auto w-full">
          <span className="font-display text-xl text-warm-300">Mesa da Semana</span>
          <Link
            to="/login"
            className="text-sm font-semibold text-white/80 border border-white/20 rounded-full px-5 py-2 hover:bg-white/10 transition-all backdrop-blur-sm"
          >
            Entrar
          </Link>
        </header>

        <div className="relative px-5 pt-8 pb-16 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-warm-500/15 border border-warm-500/20 text-warm-400 text-xs font-bold uppercase tracking-widest rounded-full px-4 py-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-warm-400 animate-pulse" />
            100% gratuito
          </div>
          <h1 className="font-display text-[2.75rem] leading-[1.05] text-white mb-5">
            Saiba quanto<br />
            pode gastar no<br />
            mercado <span className="text-gradient">esta semana</span>
          </h1>
          <p className="text-[1.05rem] text-white/50 leading-relaxed mb-8 max-w-[360px]">
            Cadastre sua renda e contas. O app calcula quanto sobra e monta
            uma lista de compra que cabe no seu bolso.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/cadastro">
              <button className="gradient-warm text-night-900 font-bold rounded-full px-8 py-4 text-base shadow-warm hover:opacity-90 transition-all w-full sm:w-auto">
                Criar conta grátis
              </button>
            </Link>
            <Link to="/dicas">
              <button className="text-white/60 font-semibold rounded-full px-6 py-4 text-sm hover:text-white/90 transition-colors w-full sm:w-auto">
                Ver dicas de economia →
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ CARD EXEMPLO — fundo claro ═══ */}
      <section className="bg-warm-50 px-5 py-14">
        <div className="max-w-2xl mx-auto">
          <p className="text-[0.65rem] text-earth-400 uppercase tracking-[0.2em] font-bold mb-8 text-center">
            Veja como fica na prática
          </p>
          <div className="bg-white rounded-3xl p-6 shadow-card max-w-sm mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl gradient-brand flex items-center justify-center shadow-brand">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-earth-400">Entrou esta semana</p>
                <p className="font-display text-[1.75rem] text-gray-900 leading-none">R$ 520</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="gradient-card-dark rounded-2xl p-3 text-center">
                <p className="text-[0.55rem] text-white/50 font-bold uppercase tracking-wider">Contas</p>
                <p className="font-bold text-white text-lg mt-0.5">R$ 180</p>
              </div>
              <div className="gradient-brand rounded-2xl p-3 text-center shadow-brand">
                <p className="text-[0.55rem] text-white/70 font-bold uppercase tracking-wider">Mercado</p>
                <p className="font-bold text-white text-lg mt-0.5">R$ 300</p>
              </div>
              <div className="gradient-warm rounded-2xl p-3 text-center shadow-warm">
                <p className="text-[0.55rem] text-night-900/50 font-bold uppercase tracking-wider">Reserva</p>
                <p className="font-bold text-night-900 text-lg mt-0.5">R$ 40</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ COMO FUNCIONA — gradient escuro ═══ */}
      <section className="gradient-hero px-5 py-16">
        <div className="max-w-2xl mx-auto">
          <p className="text-[0.65rem] text-white/30 uppercase tracking-[0.2em] font-bold mb-3 text-center">Como funciona</p>
          <h2 className="font-display text-[1.75rem] text-white mb-10 text-center">
            Três passos para organizar
          </h2>
          <div className="space-y-6">
            {[
              {
                n: '01', title: 'Cadastre renda e contas',
                desc: 'Informe salário, bicos e benefícios. Depois as contas: aluguel, luz, água, celular.',
                gradient: 'gradient-brand', shadow: 'shadow-brand',
                icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
              },
              {
                n: '02', title: 'Atualize os preços',
                desc: 'Coloque o preço do arroz, feijão, frango e tudo que compra no seu mercado.',
                gradient: 'gradient-warm', shadow: 'shadow-warm',
                icon: <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />,
              },
              {
                n: '03', title: 'Receba a lista de compra',
                desc: 'O sistema monta uma lista que cabe no orçamento. Prioriza o essencial.',
                gradient: 'bg-night-500', shadow: 'shadow-night',
                icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />,
              },
            ].map((s) => (
              <div key={s.n} className="flex gap-5 items-start">
                <div className={`w-14 h-14 rounded-2xl ${s.gradient} ${s.shadow} flex items-center justify-center flex-shrink-0`}>
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>{s.icon}</svg>
                </div>
                <div className="pt-0.5">
                  <p className="text-[0.6rem] text-white/25 font-bold tracking-widest mb-1">{s.n}</p>
                  <p className="font-semibold text-[1.05rem] text-white mb-1">{s.title}</p>
                  <p className="text-sm text-white/40 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ NÚMEROS — fundo claro ═══ */}
      <section className="bg-warm-50 px-5 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-[1.75rem] text-gray-900 mb-3">
            Feito para famílias reais
          </h2>
          <p className="text-sm text-earth-400 mb-10 max-w-xs mx-auto">
            Sem planilha complicada. Tudo pensado para quem tem pouco tempo e orçamento apertado.
          </p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { n: '50+', label: 'Itens na lista base', color: 'text-brand-600' },
              { n: '5min', label: 'Para organizar tudo', color: 'text-night-600' },
              { n: 'R$0', label: 'Custo para você', color: 'text-warm-600' },
            ].map((item) => (
              <div key={item.n} className="bg-white rounded-2xl p-5 shadow-card">
                <p className={`font-display text-[2rem] ${item.color} leading-none`}>{item.n}</p>
                <p className="text-[0.6rem] text-earth-400 mt-2 font-semibold uppercase tracking-wider leading-tight">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRIVACIDADE — gradient escuro ═══ */}
      <section className="gradient-hero px-5 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white/[0.04] border border-white/[0.06] rounded-3xl p-6 backdrop-blur-sm">
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 rounded-2xl bg-brand-600/20 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h2 className="font-display text-xl text-white mb-2">Seus dados são só seus</h2>
                <p className="text-sm text-white/40 leading-relaxed mb-5">
                  Cada família tem espaço isolado. Nenhuma outra família vê seus dados.
                  Não pedimos CPF, documentos ou dados bancários.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Dados isolados', 'Sem CPF', 'Sem documentos', 'Criptografia'].map((t) => (
                    <span key={t} className="text-[0.55rem] font-bold uppercase tracking-wider bg-white/[0.06] border border-white/[0.08] text-white/40 rounded-full px-3 py-1.5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FAQ — fundo claro ═══ */}
      <section className="bg-warm-50 px-5 py-16">
        <div className="max-w-2xl mx-auto">
          <p className="text-[0.65rem] text-earth-400 uppercase tracking-[0.2em] font-bold mb-3 text-center">Tire suas dúvidas</p>
          <h2 className="font-display text-[1.75rem] text-gray-900 mb-10 text-center">Perguntas comuns</h2>
          <div className="space-y-3">
            {[
              { q: 'Preciso pagar alguma coisa?', a: 'Não. O Mesa da Semana é 100% gratuito. Você pode doar se quiser, mas nenhuma funcionalidade é bloqueada.' },
              { q: 'Meus dados ficam seguros?', a: 'Sim. Cada família tem um espaço isolado. Ninguém mais vê seus dados. Usamos criptografia e boas práticas.' },
              { q: 'Os preços são automáticos?', a: 'Não. Você cadastra os preços do mercado onde compra. Assim a sugestão reflete sua realidade.' },
              { q: 'Posso usar no celular?', a: 'Sim! O app foi feito primeiro para celular. Funciona em qualquer tela.' },
            ].map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 shadow-card">
                <p className="font-semibold text-[0.95rem] text-gray-900 mb-2">{f.q}</p>
                <p className="text-sm text-earth-400 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DICAS + DOAR — gradient escuro ═══ */}
      <section className="gradient-hero px-5 py-16">
        <div className="max-w-2xl mx-auto grid grid-cols-2 gap-4">
          <Link to="/dicas" className="block">
            <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 h-full hover:bg-white/[0.08] transition-all">
              <div className="w-12 h-12 rounded-2xl gradient-warm shadow-warm flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-night-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <p className="font-semibold text-base text-white mb-1">Dicas</p>
              <p className="text-xs text-white/30">Orientações para economizar no dia a dia</p>
            </div>
          </Link>
          <Link to="/doar" className="block">
            <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 h-full hover:bg-white/[0.08] transition-all">
              <div className="w-12 h-12 rounded-2xl gradient-brand shadow-brand flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <p className="font-semibold text-base text-white mb-1">Apoiar</p>
              <p className="text-xs text-white/30">Ajude a manter o app gratuito</p>
            </div>
          </Link>
        </div>
      </section>

      {/* ═══ CTA FINAL — fundo claro ═══ */}
      <section className="bg-warm-50 px-5 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-[1.75rem] text-gray-900 mb-3">
            Comece a organizar hoje
          </h2>
          <p className="text-sm text-earth-400 mb-8 max-w-xs mx-auto">
            Leva menos de 5 minutos. Sem cartão, documento ou dados bancários.
          </p>
          <Link to="/cadastro">
            <button className="gradient-card-dark text-white font-bold rounded-full px-10 py-4 text-base shadow-night hover:opacity-90 transition-all w-full sm:w-auto">
              Criar minha conta grátis
            </button>
          </Link>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-night-950 text-white/30 px-5 py-10">
        <div className="max-w-2xl mx-auto">
          <p className="font-display text-xl text-warm-400 mb-1">Mesa da Semana</p>
          <p className="text-sm mb-8 text-white/20">
            Organize o dinheiro da semana e cuide melhor da sua família.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
            {['Termos de Uso', 'Privacidade', 'Cookies', 'Dicas', 'Apoiar'].map((t) => (
              <Link key={t} to={`/${t === 'Termos de Uso' ? 'termos' : t === 'Apoiar' ? 'doar' : t.toLowerCase()}`} className="hover:text-white/60 transition-colors">
                {t}
              </Link>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-white/[0.06]">
            <p className="text-[0.6rem] text-white/15">
              Este sistema oferece sugestões de organização. Não substitui orientação profissional.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
