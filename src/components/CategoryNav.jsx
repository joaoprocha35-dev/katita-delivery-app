import React from 'react';
import styles from './CategoryNav.module.scss';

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
import imgChurros from '../assets/images/churros.jpg';

// Lista mapeada ajustada para exatamente 10 itens (Grid perfeito de 5 em cima e 5 embaixo)
const categoriasMestras = [
  { id: 'churros', label: 'churros', image: imgChurros }, // Categoria base para abrir o grid perfeitamente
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
      <div className={styles.categoryGrid}>
        {categoriasMestras.map((cat, index) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              // 👇 Define um atraso progressivo (0.05s, 0.10s, 0.15s...) para cada item
              style={{ '--cascade-delay': `${index * 0.08}s` }} 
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
          );
        })}
      </div>
    </div>
  );
}

export default CategoryNav;