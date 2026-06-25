const defaultItems = [
  // Base alimentar
  { name: 'Arroz 5kg', category: 'base_alimentar', unit: 'pacote', packageQuantity: '5kg', priority: 'essential' },
  { name: 'Feijão 1kg', category: 'base_alimentar', unit: 'pacote', packageQuantity: '1kg', priority: 'essential' },
  { name: 'Macarrão 500g', category: 'base_alimentar', unit: 'pacote', packageQuantity: '500g', priority: 'essential' },
  { name: 'Óleo 900ml', category: 'base_alimentar', unit: 'garrafa', packageQuantity: '900ml', priority: 'essential' },
  { name: 'Farinha de trigo 1kg', category: 'base_alimentar', unit: 'pacote', packageQuantity: '1kg', priority: 'important' },
  { name: 'Farinha de mandioca 1kg', category: 'base_alimentar', unit: 'pacote', packageQuantity: '1kg', priority: 'optional' },
  { name: 'Fubá 1kg', category: 'base_alimentar', unit: 'pacote', packageQuantity: '1kg', priority: 'optional' },
  { name: 'Açúcar 1kg', category: 'base_alimentar', unit: 'pacote', packageQuantity: '1kg', priority: 'essential' },
  { name: 'Sal 1kg', category: 'base_alimentar', unit: 'pacote', packageQuantity: '1kg', priority: 'essential' },
  { name: 'Café 500g', category: 'base_alimentar', unit: 'pacote', packageQuantity: '500g', priority: 'essential' },
  { name: 'Molho de tomate', category: 'base_alimentar', unit: 'unidade', packageQuantity: '340g', priority: 'important' },

  // Proteínas
  { name: 'Ovos 12 unidades', category: 'proteinas', unit: 'dúzia', packageQuantity: '12un', priority: 'essential' },
  { name: 'Ovos 30 unidades', category: 'proteinas', unit: 'bandeja', packageQuantity: '30un', priority: 'important' },
  { name: 'Frango kg', category: 'proteinas', unit: 'kg', packageQuantity: '1kg', priority: 'essential' },
  { name: 'Carne moída kg', category: 'proteinas', unit: 'kg', packageQuantity: '1kg', priority: 'important' },
  { name: 'Sardinha lata', category: 'proteinas', unit: 'lata', packageQuantity: '125g', priority: 'optional' },
  { name: 'Atum lata', category: 'proteinas', unit: 'lata', packageQuantity: '120g', priority: 'optional' },
  { name: 'Leite 1L', category: 'proteinas', unit: 'caixa', packageQuantity: '1L', priority: 'essential' },

  // Hortifruti
  { name: 'Banana kg', category: 'hortifruti', unit: 'kg', packageQuantity: '1kg', priority: 'essential' },
  { name: 'Maçã kg', category: 'hortifruti', unit: 'kg', packageQuantity: '1kg', priority: 'important' },
  { name: 'Laranja kg', category: 'hortifruti', unit: 'kg', packageQuantity: '1kg', priority: 'important' },
  { name: 'Batata kg', category: 'hortifruti', unit: 'kg', packageQuantity: '1kg', priority: 'essential' },
  { name: 'Mandioca kg', category: 'hortifruti', unit: 'kg', packageQuantity: '1kg', priority: 'optional' },
  { name: 'Cenoura kg', category: 'hortifruti', unit: 'kg', packageQuantity: '1kg', priority: 'important' },
  { name: 'Tomate kg', category: 'hortifruti', unit: 'kg', packageQuantity: '1kg', priority: 'essential' },
  { name: 'Cebola kg', category: 'hortifruti', unit: 'kg', packageQuantity: '1kg', priority: 'essential' },
  { name: 'Alho kg', category: 'hortifruti', unit: 'kg', packageQuantity: '1kg', priority: 'essential' },
  { name: 'Alface unidade', category: 'hortifruti', unit: 'unidade', packageQuantity: '1un', priority: 'optional' },
  { name: 'Repolho unidade', category: 'hortifruti', unit: 'unidade', packageQuantity: '1un', priority: 'optional' },

  // Café da manhã
  { name: 'Pão francês kg', category: 'cafe_da_manha', unit: 'kg', packageQuantity: '1kg', priority: 'essential' },
  { name: 'Pão de forma', category: 'cafe_da_manha', unit: 'pacote', packageQuantity: '500g', priority: 'important' },
  { name: 'Margarina', category: 'cafe_da_manha', unit: 'pote', packageQuantity: '500g', priority: 'important' },
  { name: 'Aveia', category: 'cafe_da_manha', unit: 'pacote', packageQuantity: '250g', priority: 'optional' },
  { name: 'Achocolatado', category: 'cafe_da_manha', unit: 'lata', packageQuantity: '400g', priority: 'optional' },

  // Infantil
  { name: 'Fralda pacote', category: 'infantil', unit: 'pacote', packageQuantity: '1pct', priority: 'essential' },
  { name: 'Lenço umedecido', category: 'infantil', unit: 'pacote', packageQuantity: '1pct', priority: 'important' },

  // Higiene
  { name: 'Sabonete', category: 'higiene', unit: 'unidade', packageQuantity: '1un', priority: 'essential' },
  { name: 'Creme dental', category: 'higiene', unit: 'tubo', packageQuantity: '90g', priority: 'essential' },
  { name: 'Papel higiênico', category: 'higiene', unit: 'pacote', packageQuantity: '4un', priority: 'essential' },
  { name: 'Absorvente', category: 'higiene', unit: 'pacote', packageQuantity: '8un', priority: 'essential' },
  { name: 'Shampoo', category: 'higiene', unit: 'frasco', packageQuantity: '350ml', priority: 'important' },
  { name: 'Desodorante', category: 'higiene', unit: 'unidade', packageQuantity: '1un', priority: 'important' },

  // Limpeza
  { name: 'Sabão em pó', category: 'limpeza', unit: 'caixa', packageQuantity: '1kg', priority: 'essential' },
  { name: 'Detergente', category: 'limpeza', unit: 'frasco', packageQuantity: '500ml', priority: 'essential' },
  { name: 'Água sanitária', category: 'limpeza', unit: 'frasco', packageQuantity: '1L', priority: 'important' },
  { name: 'Desinfetante', category: 'limpeza', unit: 'frasco', packageQuantity: '500ml', priority: 'important' },
  { name: 'Esponja', category: 'limpeza', unit: 'unidade', packageQuantity: '1un', priority: 'important' },
  { name: 'Saco de lixo', category: 'limpeza', unit: 'rolo', packageQuantity: '1rolo', priority: 'important' },

  // Gás
  { name: 'Gás de cozinha', category: 'gas_cozinha', unit: 'botijão', packageQuantity: '13kg', priority: 'essential' },
];

module.exports = defaultItems;
