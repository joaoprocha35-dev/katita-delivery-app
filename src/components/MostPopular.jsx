import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';

// Importação das imagens locais da sua pasta assets/images
import imgBurgers from '../assets/images/lanche.jpg';
import imgDogs from '../assets/images/hot-dog.jpg';
import imgPasteis from '../assets/images/pasteis.jpg';
import imgShakes from '../assets/images/shake-tradicional.jpg';
import imgChurros from '../assets/images/churros.jpg';

// Importa os estilos padrões do Swiper
import 'swiper/css';
import 'swiper/css/free-mode';
import styles from './MostPopular.module.scss';

// Itens mais pedidos extraídos fielmente do cardápio do seu sistema
const POPULAR_ITEMS = [
  { id: 'd1', name: 'Dog Katita', price: 19.00, category: 'dogs', image: imgDogs },
  { id: 'b1', name: 'X-Burguer Tradicional', price: 22.00, category: 'burgers', image: imgBurgers },
  { id: 'p1', name: 'Pastel Especial', price: 16.00, category: 'pasteis', image: imgPasteis },
  { id: 's1', name: 'Milkshake Tradicional', price: 15.00, category: 'shakes', image: imgShakes },
  { id: 'c1', name: 'Churros Recheado', price: 12.00, category: 'churros', image: imgChurros }
];

function MostPopular({ onSelectProduct }) {
  return (
    <section className={styles.popularContainer}>
      <h2 className={styles.sectionTitle}>
        {/* Envolvendo o texto em um span para aplicar a animação dupla */}
        <span className={styles.animatedTitleText}>Mais Pedidos da Semana</span>
      </h2>
      
      <Swiper
        modules={[Autoplay, FreeMode]}
        slidesPerView="auto"
        spaceBetween={16}
        loop={true}
        freeMode={{
          enabled: true,
          momentum: true, // Retornado para naturalidade ao arrastar com o dedo
        }}
        autoplay={{
          delay: 2500, // Aguarda exatos 4 segundos quando a tela para
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        }}
        speed={800} // Velocidade ajustada para uma transição suave
        className={styles.swiperContainer}
      >
        {POPULAR_ITEMS.map((item, index) => (
          <SwiperSlide 
            key={item.id} 
            className={styles.swiperSlideItem}
            style={{ '--cascade-delay': `${index * 0.15}s` }} // Delay dinâmico para a cascata
          >
            <div 
              className={styles.popularCard}
              onClick={() => onSelectProduct(item)}
            >
              <div className={styles.imageBadgeWrapper}>
                <img src={item.image} alt={item.name} className={styles.productImg} />
                <span className={styles.badge}>🔥 Top Rated</span>
              </div>
              <div className={styles.infoBlock}>
                <h3 className={styles.prodName}>{item.name}</h3>
                <p className={styles.prodPrice}>R$ {item.price.toFixed(2).replace('.', ',')}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default MostPopular;