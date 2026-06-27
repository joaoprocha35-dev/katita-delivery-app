// Importação da imagem local de churros cadastrada nos seus assets
import imgChurros from '../assets/images/churros.jpg';

export const churros = [
  { 
    id: "ch1", 
    name: "Churros de Brigadeiro", 
    price: 12.00, 
    description: "Churros frito recheado com brigadeiro", 
    selo: "doces",
    image: imgChurros // 👈 Vincula a imagem local ao card
  },
  { 
    id: "ch2", 
    name: "Churros de Doce de Leite", 
    price: 12.00, 
    description: "Churros frito recheado com doce de leite", 
    selo: "doces",
    image: imgChurros 
  },
  { 
    id: "ch3", 
    name: "Churros de Leite Ninho", 
    price: 14.00, 
    description: "Churros frito recheado com Leite Ninho", 
    selo: "doces",
    image: imgChurros 
  },
  { 
    id: "ch4", 
    name: "Churros de Chocolate", 
    price: 12.00, 
    description: "Churros frito recheado com chocolate", 
    selo: "doces",
    image: imgChurros 
  },
  { 
    id: "ch5", 
    name: "Churros de Paçoca", 
    price: 12.00, 
    description: "Churros frito recheado com paçoca", 
    selo: "doces",
    image: imgChurros 
  },
  { 
    id: "ch6", 
    name: "Churros Ovo Maltine", 
    price: 14.00, 
    description: "Churros frito recheado com Ovomaltine", 
    selo: "doces",
    image: imgChurros 
  }
];