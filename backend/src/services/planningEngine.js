function toWeekly(amount, frequency) {
  switch (frequency) {
    case 'weekly': return amount;
    case 'biweekly': return amount / 2;
    case 'monthly': return amount / 4.33;
    case 'one_time': return 0;
    default: return 0;
  }
}

function calculateWeeklySummary(incomes, expenses) {
  const weeklyIncome = incomes.reduce((sum, i) => sum + toWeekly(i.amount, i.frequency), 0);
  const weeklyExpenses = expenses.reduce((sum, e) => sum + toWeekly(e.amount, e.frequency), 0);
  const available = weeklyIncome - weeklyExpenses;
  const reserve = Math.max(0, available * 0.05);
  const marketBudget = Math.max(0, available - reserve);

  let status;
  if (weeklyIncome <= 0) status = 'sem_renda_cadastrada';
  else if (weeklyExpenses >= weeklyIncome) status = 'critico';
  else if (weeklyExpenses >= 0.7 * weeklyIncome) status = 'apertado';
  else status = 'planejavel';

  return {
    weeklyIncome: Math.round(weeklyIncome * 100) / 100,
    weeklyExpenses: Math.round(weeklyExpenses * 100) / 100,
    available: Math.round(available * 100) / 100,
    reserve: Math.round(reserve * 100) / 100,
    marketBudget: Math.round(marketBudget * 100) / 100,
    status,
  };
}

function getEquivalentPersons(family) {
  if (!family) return 1;
  return (
    (family.adultsCount || 1) * 1.0 +
    (family.children0to3 || 0) * 0.35 +
    (family.children4to10 || 0) * 0.55 +
    (family.children11to16 || 0) * 0.8
  );
}

// Itens que escalam com tamanho da família na compra SEMANAL.
// A maioria é qty=1 por semana. Apenas perecíveis de alto consumo
// escalam levemente (leite, pão, ovos, frutas).
const highConsumptionItems = new Set([
  'Leite 1L', 'Pão francês kg', 'Pão de forma', 'Ovos 12 unidades',
  'Ovos 30 unidades', 'Banana kg', 'Batata kg', 'Tomate kg',
]);

function calculateQuantity(item, equivalentPersons, family) {
  if (item.category === 'infantil') {
    const babies = family?.children0to3 || 0;
    const kids = (family?.children4to10 || 0) + (family?.children11to16 || 0);
    if (item.name?.includes('Fralda') || item.name?.includes('Lenço')) {
      return babies > 0 ? babies : 0;
    }
    return (babies + kids) > 0 ? 1 : 0;
  }

  // Gás de cozinha: 1 botijão a cada ~4 semanas para família média
  if (item.category === 'gas_cozinha') {
    return equivalentPersons > 3 ? 1 : 0;
  }

  // Itens de alto consumo semanal: escalam levemente com pessoas
  // Ex: 2 pessoas = 1 leite, 4 pessoas = 2 leites
  if (highConsumptionItems.has(item.name)) {
    return Math.max(1, Math.round(equivalentPersons / 2));
  }

  // Todo o resto: 1 unidade por semana independente do tamanho
  return 1;
}

function generateShoppingList(items, budget, family) {
  const equivalentPersons = getEquivalentPersons(family);
  const withPrice = items.filter((i) => i.isActive && i.price && i.price > 0);
  const noPrice = items.filter((i) => i.isActive && (!i.price || i.price <= 0));

  const priorityOrder = { essential: 0, important: 1, optional: 2 };
  withPrice.sort((a, b) => (priorityOrder[a.priority] ?? 2) - (priorityOrder[b.priority] ?? 2));

  const included = [];
  const excluded = [];
  let total = 0;

  for (const item of withPrice) {
    const qty = calculateQuantity(item, equivalentPersons, family);
    if (qty <= 0) continue;

    const itemTotal = Math.round(item.price * qty * 100) / 100;

    if (total + itemTotal <= budget) {
      included.push({
        ...item,
        quantity: qty,
        estimatedPrice: item.price,
        estimatedTotal: itemTotal,
        suggestedFor: qty > 1
          ? `${qty}x para ${Math.round(equivalentPersons * 10) / 10} pessoas-equivalentes`
          : undefined,
      });
      total += itemTotal;
    } else if (total + item.price <= budget) {
      included.push({
        ...item,
        quantity: 1,
        estimatedPrice: item.price,
        estimatedTotal: item.price,
        suggestedFor: `1x (reduzido pelo orçamento)`,
      });
      total += item.price;
    } else {
      excluded.push(item);
    }
  }

  return {
    included,
    excluded,
    missingPrice: noPrice.map((i) => ({ name: i.name, category: i.category })),
    estimatedTotal: Math.round(total * 100) / 100,
    remainingBudget: Math.round((budget - total) * 100) / 100,
    equivalentPersons: Math.round(equivalentPersons * 100) / 100,
  };
}

module.exports = { toWeekly, calculateWeeklySummary, generateShoppingList, getEquivalentPersons, calculateQuantity };
