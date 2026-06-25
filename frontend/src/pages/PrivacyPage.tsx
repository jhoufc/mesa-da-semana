import { Link } from 'react-router-dom';

export function PrivacyPage() {
  return (
    <div className="min-h-screen px-4 py-8 max-w-lg mx-auto">
      <Link to="/" className="text-brand-600 text-sm mb-4 inline-block">&larr; Voltar</Link>
      <h1 className="text-2xl font-bold mb-4">Política de Privacidade</h1>
      <div className="prose prose-sm text-gray-700 space-y-3">
        <p>
          Nós coletamos apenas os dados necessários para ajudar sua família a organizar renda, contas e compras.
        </p>
        <p>
          Os dados financeiros cadastrados por você são privados e não são compartilhados com outras famílias.
        </p>
        <p>
          Não coletamos CPF, documentos, dados bancários ou nome de crianças no funcionamento básico do serviço.
        </p>
        <p>
          Os preços são cadastrados pela própria família e podem variar conforme mercado, cidade e momento da compra.
        </p>
        <p>
          Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento através das configurações da conta.
        </p>
        <p>
          Usamos cookies necessários para manter sua sessão segura. Cookies de análise e publicidade só são usados conforme suas escolhas no banner de consentimento.
        </p>
      </div>
    </div>
  );
}
