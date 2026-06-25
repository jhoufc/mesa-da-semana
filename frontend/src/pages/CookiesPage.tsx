import { Link } from 'react-router-dom';

export function CookiesPage() {
  return (
    <div className="min-h-screen px-4 py-8 max-w-lg mx-auto">
      <Link to="/" className="text-brand-600 text-sm mb-4 inline-block">&larr; Voltar</Link>
      <h1 className="text-2xl font-bold mb-4">Política de Cookies</h1>
      <div className="prose prose-sm text-gray-700 space-y-3">
        <h2 className="text-lg font-semibold">1. Cookies necessários</h2>
        <p>
          Usamos cookies essenciais para manter sua sessão de login segura e o funcionamento
          básico do site. Esses cookies não podem ser desativados.
        </p>
        <h2 className="text-lg font-semibold">2. Cookies de análise</h2>
        <p>
          Podemos usar cookies de análise para entender como o site é usado de forma agregada.
          Esses cookies só são ativados se você permitir no banner de consentimento.
        </p>
        <h2 className="text-lg font-semibold">3. Cookies de publicidade</h2>
        <p>
          Cookies de publicidade podem ser usados em páginas públicas para exibir anúncios.
          Eles só são ativados com seu consentimento.
        </p>
        <h2 className="text-lg font-semibold">4. Como gerenciar</h2>
        <p>
          Você pode limpar os cookies do navegador a qualquer momento. Ao visitar o site novamente,
          o banner de consentimento será exibido para que você faça sua escolha.
        </p>
      </div>
    </div>
  );
}
