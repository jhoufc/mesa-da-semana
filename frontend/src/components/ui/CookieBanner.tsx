import { useState, useEffect } from 'react';

const COOKIE_CONSENT_KEY = 'mesa-cookie-consent';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = document.cookie
      .split('; ')
      .find((c) => c.startsWith(COOKIE_CONSENT_KEY + '='));
    if (!consent) setVisible(true);
  }, []);

  const accept = (analytics: boolean) => {
    const value = analytics ? 'all' : 'necessary';
    document.cookie = `${COOKIE_CONSENT_KEY}=${value}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-earth-200 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] px-4 py-4">
      <div className="max-w-lg mx-auto">
        <p className="text-xs text-earth-600 mb-3 leading-relaxed">
          Usamos cookies necessários para manter sua sessão segura.
          Cookies de análise só são usados se você permitir.
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => accept(false)}
            className="flex-1 text-xs font-semibold py-2.5 rounded-full border border-earth-200 text-earth-600 hover:bg-earth-50 transition-colors"
          >
            Apenas necessários
          </button>
          <button
            onClick={() => accept(true)}
            className="flex-1 text-xs font-semibold py-2.5 rounded-full bg-brand-600 text-white hover:bg-brand-700 transition-colors"
          >
            Aceitar todos
          </button>
        </div>
        <p className="text-[0.6rem] text-earth-400 mt-2 text-center">
          <a href="/privacidade" className="underline">Privacidade</a>
          {' · '}
          <a href="/cookies" className="underline">Cookies</a>
        </p>
      </div>
    </div>
  );
}
