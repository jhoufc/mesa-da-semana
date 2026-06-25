import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';

const tips = [
  {
    title: 'Separe as contas antes de ir ao mercado',
    content:
      'Antes de fazer a compra da semana, anote quanto precisa reservar para aluguel, luz, água e outras contas. O que sobrar é o que pode gastar no mercado.',
  },
  {
    title: 'Faça lista antes de sair de casa',
    content:
      'Ir ao mercado sem lista aumenta o risco de gastar mais do que pode. Use o planejador do Mesa da Semana para montar sua lista com base no orçamento.',
  },
  {
    title: 'Comece pelos itens essenciais',
    content:
      'Arroz, feijão, óleo, ovos, frango e legumes são a base. Compre primeiro o que alimenta a família por mais dias. Itens opcionais ficam para quando sobrar dinheiro.',
  },
  {
    title: 'Compare preços entre mercados',
    content:
      'Um mesmo produto pode ter preço diferente de um mercado para outro. Atualize os preços no app para saber onde compensa comprar.',
  },
  {
    title: 'Revise assinaturas que pesam no orçamento',
    content:
      'Streaming, aplicativos e planos de celular podem somar mais do que parece. Se o dinheiro está apertado, veja quais podem ser pausados por um tempo.',
  },
  {
    title: 'Cuidado com compras por impulso',
    content:
      'Promoções nem sempre são econômicas se você não precisa do produto. Pergunte: "minha família realmente vai usar isso esta semana?"',
  },
  {
    title: 'Converse em família sobre prioridades',
    content:
      'Organizar o dinheiro fica mais fácil quando todos entendem o que é prioridade. Combine junto o que é essencial e o que pode esperar.',
  },
];

export function TipsPage() {
  return (
    <div className="min-h-screen px-4 py-8 max-w-lg mx-auto">
      <Link to="/" className="text-brand-600 text-sm mb-4 inline-block">&larr; Voltar</Link>
      <h1 className="text-2xl font-bold mb-2">Dicas para economizar</h1>
      <p className="text-gray-500 text-sm mb-6">
        Orientações simples para ajudar sua família a organizar melhor o dinheiro da semana.
      </p>

      <div className="space-y-4">
        {tips.map((tip, i) => (
          <Card key={i}>
            <h2 className="font-semibold text-base mb-2">{tip.title}</h2>
            <p className="text-sm text-gray-600">{tip.content}</p>
          </Card>
        ))}
      </div>

      <p className="text-xs text-gray-400 text-center mt-8">
        Estas dicas são sugestões gerais. Ajuste conforme a realidade da sua família.
      </p>
    </div>
  );
}
