// Importação da imagem local da coxinha cadastrada nos seus assets
import imgCoxinha from '../assets/images/coxinha.png';
import enrolado from '../assets/images/enrolado-salsicha.jpg';
import kibe from '../assets/images/kibe.jpg';
import mini from '../assets/images/mini-hamburguer.jpg';
import risolio from '../assets/images/risolio.jpg';
import minip from '../assets/images/mini-pastel.jpg';
import minib from '../assets/images/mini-bauru.jpg';
import miniespeto from '../assets/images/mini-espeto.jpg';
import miniovo from '../assets/images/mini-ovo.jpg';

export const salgados = [
  { id: "s1", name: "Coxinha", price: 8.00, description: "Salgado frito de coxinha de frango", selo: "salgados", image: imgCoxinha },
  { id: "s2", name: "Bola de Carne", price: 8.00, description: "Salgado frito recheado com carne moída", selo: "salgados", image: kibe },
  { id: "s3", name: "Bola de Ovo", price: 8.00, description: "Salgado frito recheado com ovo cozido", selo: "salgados", image: miniovo },
  { id: "s4", name: "Espetinho", price: 10.00, description: "Espetinho de carne frito", selo: "salgados", image: miniespeto },
  { id: "s5", name: "Pastelão", price: 8.00, description: "Salgado assado recheado estilo pastelão", selo: "salgados", image: minip },
  { id: "s6", name: "Risoles", price: 8.00, description: "Salgado frito tradicional de risoles", selo: "salgados", image: risolio },
  { id: "s7", name: "Kibe", price: 8.00, description: "Kibe frito de carne tradicional", selo: "salgados", image: kibe },
  { id: "s8", name: "Enrolado de Salsicha", price: 8.00, description: "Salsicha inteira envolta em massa frita", selo: "salgados", image: enrolado },
  { id: "s9", name: "Bauruzinho", price: 8.00, description: "Mini salgado assado de bauru", selo: "salgados", image: minib },
  { id: "s10", name: "Bauru", price: 8.00, description: "Salgado assado de presunto e queijo", selo: "salgados", image: minib },
  { id: "s11", name: "Hot Dog", price: 8.00, description: "Salgado assado recheado com salsicha e molho", selo: "salgados", image: enrolado },
  { id: "s12", name: "Hambúrguer", price: 8.00, description: "Salgado assado recheado com carne de hambúrguer", selo: "salgados", image:  mini }
];