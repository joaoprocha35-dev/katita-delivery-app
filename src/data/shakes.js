// Importação das imagens locais da sua pasta de assets
import imgShakeTradicional from '../assets/images/shake-tradicional.jpg'; 
import imgShakeEspecial from '../assets/images/shake-especial.jpg';

export const shakes = [
  { 
    id: "shake-tradicional", 
    name: "Milkshake Tradicional", 
    description: "Escolha o tamanho e o seu sabor favorito abaixo.", 
    selo: "shakes",
    isShake: true, 
    image: imgShakeTradicional,
    price: 12.00, // Preço inicial de exibição (A partir de...)
    prices: {
      "300ML": 12.00,
      "500ML": 17.00,
      "700ML": 22.00
    },
    flavors: [
      "Chocolate",
      "Morango",
      "Creme",
      "Açaí",
      "Coco",
      "Amendoim",
      "Limão",
      "Maracujá",
      "Napolitano",
      "Uva",
      "Leite Condensado"
    ]
  },
  { 
    id: "shake-especial-a", 
    name: "Milkshake Especial (Premium)", 
    description: "Escolha o tamanho e o seu sabor especial favorito abaixo.", 
    selo: "shakes",
    isShake: true, 
    image: imgShakeEspecial,
    price: 15.00, 
    prices: {
      "300ML": 15.00,
      "500ML": 19.00,
      "700ML": 25.00
    },
    flavors: [
      "Oreo",
      "Paçoca",
      "Brigadeiro",
      "Negresco",
      "Prestígio"
    ]
  },
  { 
    id: "shake-especial-b", 
    name: "Milkshake Especial (Exclusivos)", 
    description: "Escolha o tamanho e o seu sabor especial exclusivo abaixo.", 
    selo: "shakes",
    isShake: true, 
    image: imgShakeEspecial,
    price: 15.00, 
    prices: {
      "300ML": 15.00,
      "500ML": 18.00, // Subiu R$ 3,00 em relação ao de 300ML
      "700ML": 24.00  // Subiu mais R$ 6,00 em relação ao de 500ML
    },
    flavors: [
      "Ferrero Rocher",
      "Leite Ninho",
      "Nutella",
      "Ovomaltine"
    ]
  }
];