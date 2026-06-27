// Importação das imagens locais da sua pasta de assets
import imgShakeTradicional from '../assets/images/shake-tradicional.jpg'; 
import imgShakeEspecial from '../assets/images/shake-especial.jpg';

// Nota: Certifique-se de que a extensão (.png, .jpg, .jpeg) 
// condiz exatamente com o nome do arquivo salvo na sua pasta!

export const shakes = [
  { 
    id: "shake-tradicional", 
    name: "Milkshake Tradicional", 
    description: "Escolha o tamanho e o seu sabor favorito abaixo.", 
    selo: "shakes",
    isShake: true, 
    image: imgShakeTradicional, // 👈 Usa a variável importada acima
    price: 12.00, 
    prices: {
      "300ML": 12.00,
      "500ML": 15.00,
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
    id: "shake-especial", 
    name: "Milkshake Especial", 
    description: "Escolha o tamanho e o seu sabor especial favorito abaixo.", 
    selo: "shakes",
    isShake: true, 
    image: imgShakeEspecial, // 👈 Usa a variável importada acima
    price: 15.00, 
    prices: {
      "300ML": 15.00,
      "500ML": 19.00,
      "700ML": 25.00
    },
    flavors: [
      "Ferrero Rocher",
      "Leite Ninho",
      "Nutella",
      "Ovomaltine",
      "Negresco",
      "Prestígio",
      "Paçoca",
      "Brigadeiro",
      "Oreo"
    ]
  }
];