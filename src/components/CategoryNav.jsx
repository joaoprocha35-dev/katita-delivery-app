import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';

// Importações com os nomes exatos dos arquivos da sua pasta assets/images
import imgBurgers from '../assets/images/lanche.jpg';
import imgDogs from '../assets/images/hot-dog.jpg';
import imgFrango from '../assets/images/x-frango.jpg';
import imgPasteis from '../assets/images/pasteis.jpg';
import imgSalgados from '../assets/images/coxinha.png';
import imgBarcas from '../assets/images/barca.jpg'; 
import imgOmeletes from '../assets/images/lanche.jpg'; 
import imgBebidas from '../assets/images/coca.jpg'; 
import imgShakes from '../assets/images/shake-tradicional.jpg';

// Importa os estilos padrões do Swiper
import 'swiper/css';
import 'swiper/css/free-mode';
import styles from './CategoryNav.module.scss';

// Lista mapeada com as imagens locais corretas do seu projeto
const categoriasMestras = [
  { id: 'burgers', label: 'Burgers', image: imgBurgers },
  { id: 'dogs', label: 'Hot Dogs', image: imgDogs },
  { id: 'frangos', label: 'Frango', image: imgFrango },
  { id: 'pasteis', label: 'Pastéis', image: imgPasteis },
  { id: 'salgados', label: 'Salgados', image: imgSalgados },
  { id: 'barcas', label: 'Barcas', image: imgBarcas },
  { id: 'omeletes', label: 'Omeletes', image: imgOmeletes },
  { id: 'bebidas', label: 'Bebidas', image: imgBebidas },
  { id: 'shakes', label: 'Shakes', image: imgShakes }
];

function CategoryNav({ activeCategory, setActiveCategory }) {
  return (
    <div className={styles.navContainer}>
      <Swiper
        modules={[Autoplay, FreeMode]}
        slidesPerView="auto"
        spaceBetween={14}
        loop={true}
        freeMode={{
          enabled: true,
          momentum: false,
        }}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        }}
        speed={3500}
        className={styles.swiperContainer}
      >
        {categoriasMestras.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <SwiperSlide key={cat.id} className={styles.swiperSlideItem}>
              <button
                type="button"
                className={`${styles.categoryCard} ${isActive ? styles.active : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <div className={styles.iconContainer}>
                  <img 
                    src={cat.image} 
                    alt={cat.label} 
                    className={styles.categoryImage} 
                  />
                </div>
                <span className={styles.categoryLabel}>{cat.label}</span>
              </button>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}

export default CategoryNav;