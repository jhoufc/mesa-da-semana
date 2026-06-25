import { Link } from 'react-router-dom';

export function TermsPage() {
  return (
    <div className="min-h-screen px-4 py-8 max-w-lg mx-auto">
      <Link to="/" className="text-brand-600 text-sm mb-4 inline-block">&larr; Voltar</Link>
      <h1 className="text-2xl font-bold mb-4">Termos de Uso</h1>
      <div className="prose prose-sm text-gray-700 space-y-3">
        <p>
          O Mesa da Semana oferece sugestões de organização com base nas informações e preços cadastrados pelo próprio usuário.
          As sugestões são estimativas e podem não refletir todos os custos reais da família.
        </p>
        <p>O serviço não vende produtos, não realiza pagamentos e não garante economia financeira.</p>
        <p>O uso do Mesa da Semana é gratuito.</p>
        <p>
          Este sistema não substitui orientação profissional financeira, social, jurídica ou nutricional.
        </p>
        <p>O usuário é responsável pelos dados que cadastra e pode pedir a exclusão da conta a qualquer momento.</p>
      </div>
    </div>
  );
}
