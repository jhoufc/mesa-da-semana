const { toWeekly, calculateWeeklySummary, generateShoppingList, getEquivalentPersons, calculateQuantity } = require('./planningEngine');

describe('toWeekly', () => {
  test('weekly returns same amount', () => {
    expect(toWeekly(500, 'weekly')).toBe(500);
  });

  test('biweekly divides by 2', () => {
    expect(toWeekly(1000, 'biweekly')).toBe(500);
  });

  test('monthly divides by 4.33', () => {
    expect(toWeekly(4330, 'monthly')).toBeCloseTo(1000, 0);
  });

  test('one_time returns 0', () => {
    expect(toWeekly(5000, 'one_time')).toBe(0);
  });

  test('unknown frequency returns 0', () => {
    expect(toWeekly(100, 'unknown')).toBe(0);
  });
});

describe('calculateWeeklySummary', () => {
  test('no incomes returns sem_renda_cadastrada', () => {
    const result = calculateWeeklySummary([], []);
    expect(result.status).toBe('sem_renda_cadastrada');
    expect(result.weeklyIncome).toBe(0);
  });

  test('income > expenses = planejavel', () => {
    const incomes = [{ amount: 500, frequency: 'weekly' }];
    const expenses = [{ amount: 100, frequency: 'weekly' }];
    const result = calculateWeeklySummary(incomes, expenses);
    expect(result.status).toBe('planejavel');
    expect(result.weeklyIncome).toBe(500);
    expect(result.weeklyExpenses).toBe(100);
    expect(result.available).toBe(400);
    expect(result.reserve).toBeCloseTo(20, 1);
    expect(result.marketBudget).toBeCloseTo(380, 1);
  });

  test('expenses >= income = critico', () => {
    const incomes = [{ amount: 500, frequency: 'weekly' }];
    const expenses = [{ amount: 500, frequency: 'weekly' }];
    const result = calculateWeeklySummary(incomes, expenses);
    expect(result.status).toBe('critico');
    expect(result.available).toBe(0);
  });

  test('expenses >= 70% income = apertado', () => {
    const incomes = [{ amount: 1000, frequency: 'weekly' }];
    const expenses = [{ amount: 750, frequency: 'weekly' }];
    const result = calculateWeeklySummary(incomes, expenses);
    expect(result.status).toBe('apertado');
  });

  test('mixed frequencies calculate correctly', () => {
    const incomes = [
      { amount: 500, frequency: 'weekly' },
      { amount: 2000, frequency: 'monthly' },
    ];
    const expenses = [
      { amount: 160, frequency: 'monthly' },
      { amount: 80, frequency: 'monthly' },
    ];
    const result = calculateWeeklySummary(incomes, expenses);
    expect(result.weeklyIncome).toBeCloseTo(500 + 2000 / 4.33, 1);
    expect(result.weeklyExpenses).toBeCloseTo((160 + 80) / 4.33, 1);
  });

  test('QA scenario: family with R$500/week and typical bills', () => {
    const incomes = [{ amount: 500, frequency: 'weekly' }];
    const expenses = [
      { amount: 160, frequency: 'monthly' },
      { amount: 80, frequency: 'monthly' },
      { amount: 100, frequency: 'monthly' },
      { amount: 60, frequency: 'monthly' },
      { amount: 39.90, frequency: 'monthly' },
    ];
    const result = calculateWeeklySummary(incomes, expenses);
    const expectedWeeklyExpenses = (160 + 80 + 100 + 60 + 39.90) / 4.33;
    expect(result.weeklyIncome).toBe(500);
    expect(result.weeklyExpenses).toBeCloseTo(expectedWeeklyExpenses, 0);
    expect(result.available).toBeCloseTo(500 - expectedWeeklyExpenses, 0);
    expect(result.marketBudget).toBeGreaterThan(0);
  });
});

describe('generateShoppingList', () => {
  const items = [
    { _id: '1', name: 'Arroz', price: 25, priority: 'essential', isActive: true, category: 'base' },
    { _id: '2', name: 'Feijão', price: 8, priority: 'essential', isActive: true, category: 'base' },
    { _id: '3', name: 'Carne', price: 35, priority: 'important', isActive: true, category: 'prot' },
    { _id: '4', name: 'Aveia', price: 6, priority: 'optional', isActive: true, category: 'cafe' },
    { _id: '5', name: 'Banana', price: null, priority: 'essential', isActive: true, category: 'fruta' },
    { _id: '6', name: 'Atum', price: 8, priority: 'optional', isActive: false, category: 'prot' },
  ];

  test('includes essentials first within budget', () => {
    const result = generateShoppingList(items, 100);
    expect(result.included.length).toBeGreaterThan(0);
    expect(result.included[0].name).toBe('Arroz');
    expect(result.included[1].name).toBe('Feijão');
  });

  test('excludes items that exceed budget', () => {
    const result = generateShoppingList(items, 30);
    expect(result.included.some((i) => i.name === 'Arroz')).toBe(true);
    expect(result.excluded.length).toBeGreaterThan(0);
  });

  test('reports items missing price', () => {
    const result = generateShoppingList(items, 100);
    expect(result.missingPrice.some((i) => i.name === 'Banana')).toBe(true);
  });

  test('ignores inactive items', () => {
    const result = generateShoppingList(items, 1000);
    expect(result.included.some((i) => i.name === 'Atum')).toBe(false);
  });

  test('calculates total and remaining correctly', () => {
    const result = generateShoppingList(items, 100);
    const expectedTotal = result.included.reduce((s, i) => s + i.estimatedTotal, 0);
    expect(result.estimatedTotal).toBeCloseTo(expectedTotal, 2);
    expect(result.remainingBudget).toBeCloseTo(100 - expectedTotal, 2);
  });

  test('zero budget returns empty list', () => {
    const result = generateShoppingList(items, 0);
    expect(result.included.length).toBe(0);
    expect(result.estimatedTotal).toBe(0);
  });

  test('respects priority order: essential > important > optional', () => {
    const result = generateShoppingList(items, 40);
    const includedNames = result.included.map((i) => i.name);
    if (includedNames.includes('Carne')) {
      expect(includedNames.indexOf('Arroz')).toBeLessThan(includedNames.indexOf('Carne'));
    }
  });
});

describe('getEquivalentPersons', () => {
  test('null family returns 1', () => {
    expect(getEquivalentPersons(null)).toBe(1);
  });

  test('2 adults + 1 child 4-10 = 2.55', () => {
    expect(getEquivalentPersons({ adultsCount: 2, children0to3: 0, children4to10: 1, children11to16: 0 })).toBeCloseTo(2.55, 2);
  });

  test('family from QA scenario', () => {
    const family = { adultsCount: 2, children0to3: 1, children4to10: 1, children11to16: 0 };
    expect(getEquivalentPersons(family)).toBeCloseTo(2 + 0.35 + 0.55, 2);
  });
});

describe('generateShoppingList with family', () => {
  const items = [
    { _id: '1', name: 'Arroz 5kg', price: 25, priority: 'essential', isActive: true, category: 'base_alimentar' },
    { _id: '2', name: 'Fralda pacote', price: 30, priority: 'essential', isActive: true, category: 'infantil' },
    { _id: '3', name: 'Sabonete', price: 3, priority: 'essential', isActive: true, category: 'higiene' },
    { _id: '4', name: 'Leite 1L', price: 6, priority: 'essential', isActive: true, category: 'proteinas' },
  ];

  test('family with babies gets fraldas', () => {
    const family = { adultsCount: 2, children0to3: 1, children4to10: 0, children11to16: 0 };
    const result = generateShoppingList(items, 500, family);
    const fralda = result.included.find((i) => i.name === 'Fralda pacote');
    expect(fralda).toBeDefined();
    expect(fralda.quantity).toBe(1);
  });

  test('family without children skips fraldas', () => {
    const family = { adultsCount: 2, children0to3: 0, children4to10: 0, children11to16: 0 };
    const result = generateShoppingList(items, 500, family);
    const fralda = result.included.find((i) => i.name === 'Fralda pacote');
    expect(fralda).toBeUndefined();
  });

  test('arroz is always qty 1 per week regardless of family size', () => {
    const family = { adultsCount: 3, children0to3: 0, children4to10: 2, children11to16: 1 };
    const result = generateShoppingList(items, 1000, family);
    const arroz = result.included.find((i) => i.name === 'Arroz 5kg');
    expect(arroz.quantity).toBe(1);
  });

  test('leite scales with family size (high consumption item)', () => {
    const small = { adultsCount: 1, children0to3: 0, children4to10: 0, children11to16: 0 };
    const large = { adultsCount: 3, children0to3: 0, children4to10: 2, children11to16: 1 };
    const resultSmall = generateShoppingList(items, 1000, small);
    const resultLarge = generateShoppingList(items, 1000, large);
    const leiteSmall = resultSmall.included.find((i) => i.name === 'Leite 1L');
    const leiteLarge = resultLarge.included.find((i) => i.name === 'Leite 1L');
    expect(leiteLarge.quantity).toBeGreaterThan(leiteSmall.quantity);
  });

  test('returns equivalentPersons in result', () => {
    const family = { adultsCount: 2, children0to3: 1, children4to10: 0, children11to16: 0 };
    const result = generateShoppingList(items, 500, family);
    expect(result.equivalentPersons).toBeCloseTo(2.35, 2);
  });
});
