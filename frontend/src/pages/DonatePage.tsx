import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { QRCode } from '../components/ui/QRCode';

const PIX_KEY = '1a394c3f-ff60-498d-819d-0ad0e029e084';
const PIX_QR = '00020126580014BR.GOV.BCB.PIX01361a394c3f-ff60-498d-819d-0ad0e029e0845204000053039865802BR5925Jonathan Ferreira Gabriel6009SAO PAULO621405103mwN66e0I66304BC52';

export function DonatePage() {
  const [copied, setCopied] = useState(false);

  const copyKey = () => {
    navigator.clipboard.writeText(PIX_KEY).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => { /* silencioso */ });
  };

  return (
    <div className="min-h-screen px-4 py-8 max-w-lg mx-auto">
      <Link to="/" className="text-brand-600 text-sm mb-6 inline-block font-semibold">&larr; Voltar</Link>
      <h1 className="font-display text-3xl text-gray-900 mb-2">Ajude o Mesa da Semana</h1>
      <p className="text-sm text-earth-400 mb-8">
        O app é gratuito para todas as famílias. Sua doação ajuda a manter o projeto funcionando.
      </p>

      {/* QR Code */}
      <Card className="mb-5">
        <div className="text-center">
          <p className="text-xs text-earth-500 uppercase tracking-widest font-bold mb-4">
            Escaneie com o app do seu banco
          </p>
          <div className="flex justify-center mb-4">
            <QRCode value={PIX_QR} size={220} />
          </div>
          <p className="text-xs text-earth-400">
            QR Code Pix sem valor definido — você escolhe quanto doar.
          </p>
        </div>
      </Card>

      {/* Chave Pix */}
      <Card className="mb-5">
        <p className="text-xs text-earth-500 uppercase tracking-widest font-bold mb-3">
          Ou copie a chave Pix
        </p>
        <div className="bg-earth-50 rounded-xl p-3 mb-3">
          <p className="font-mono text-xs text-gray-800 break-all select-all text-center">
            {PIX_KEY}
          </p>
        </div>
        <button
          onClick={copyKey}
          className={`w-full rounded-full py-3 text-sm font-semibold transition-all ${
            copied
              ? 'bg-brand-100 text-brand-700 border border-brand-200'
              : 'bg-white text-brand-700 border border-earth-200 hover:bg-brand-50'
          }`}
        >
          {copied ? '✓ Chave copiada!' : 'Copiar chave Pix'}
        </button>
        <p className="text-[0.6rem] text-earth-300 text-center mt-2">
          Titular: Jonathan Ferreira Gabriel
        </p>
      </Card>

      {/* Transparência */}
      <Card className="mb-5">
        <p className="text-xs text-earth-500 uppercase tracking-widest font-bold mb-3">
          Como o dinheiro é usado
        </p>
        <div className="space-y-2">
          {[
            { icon: '🖥️', text: 'Manter o servidor e banco de dados' },
            { icon: '🔧', text: 'Melhorar o app com novas funcionalidades' },
            { icon: '🆓', text: 'Manter o projeto gratuito para famílias' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-base">{item.icon}</span>
              <p className="text-sm text-earth-600">{item.text}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="bg-brand-50 border border-brand-100 rounded-2xl p-4 mb-6">
        <p className="text-sm text-brand-800 font-semibold mb-1">
          Doar é 100% opcional
        </p>
        <p className="text-xs text-brand-600 leading-relaxed">
          O uso do Mesa da Semana é gratuito. Nenhuma funcionalidade é bloqueada por falta de doação.
          Se puder ajudar, qualquer valor faz diferença.
        </p>
      </div>

      <p className="text-[0.6rem] text-earth-300 text-center">
        O Mesa da Semana não oferece benefício fiscal por doações.
      </p>
    </div>
  );
}
