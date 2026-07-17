// Importações das imagens locais cadastradas nos seus assets
import imgCocaLata from '../assets/images/coca.jpg';
import suco from '../assets/images/sucos.jpg';
import imgAgua from '../assets/images/agua.jpg';
import imcoca1l from '../assets/images/coca_1litro.webp';
import fanta2l from '../assets/images/fanta-laranja2.jpg';

export const bebidas = [
  {
    id: 'refri-lata',
    name: 'Refrigerante em Lata 350ml',
    description: 'Gelado e refrescante.',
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
    description: 'Sem gás.',
    price: 4.00,
    selo: 'bebidas',
    image: imgAgua
  },
  {
    id: 'coca-cola',
    name: 'coca 1 litro',
    description: ' coca cola de 2 litros',
    price: 10.00,
    selo: 'bebidas',
    image: imcoca1l
  },
  {
    id: 'agua-mineral',
    name: 'Água / gás 500ml',
    description: 'Com gás.',
    price: 4.00,
    selo: 'bebidas',
    image: imgAgua
  },
   {
    id: 'fanta 2 litros',
    name: 'fanta laranja 2 litros',
    description: 'Gelada e refrescante',
    price: 14.00,
    selo: 'bebidas',
    image: fanta2l
  }

];