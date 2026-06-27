// Importações das imagens locais cadastradas nos seus assets
import imgCocaLata from '../assets/images/coca.jpg';
import suco from '../assets/images/sucos.jpg';
import imgAgua from '../assets/images/agua.jpg';

export const bebidas = [
  {
    id: 'refri-lata',
    name: 'Refrigerante em Lata 350ml',
    description: 'Gelado e refrescante. Escolha entre Coca-Cola, Guaraná Antarctica ou Fanta.',
    price: 6.00,
    selo: 'bebidas',
    image: imgCocaLata
  },
  {
    id: 'suco-natural',
    name: 'Suco Natural 500ml',
    description: 'Suco natural feito na hora. Opções: Laranja, Limão ou Morango.',
    price: 9.50,
    selo: 'bebidas',
    image: suco
  },
  {
    id: 'agua-mineral',
    name: 'Água Mineral 500ml',
    description: 'Sem gás / Com gás bem gelada.',
    price: 4.00,
    selo: 'bebidas',
    image: imgAgua
  }
];