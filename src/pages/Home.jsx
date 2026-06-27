import { useState, useMemo } from 'react';
import { cardapioCompleto } from '../data/index.js'; 
import CategoryNav from '../components/CategoryNav.jsx';
import MostPopular from '../components/MostPopular.jsx'; 
import ProductCard from '../components/ProductCard.jsx';
import ProductModal from '../components/ProductModal.jsx';
import styles from './Home.module.scss';

const BACKGROUND_ICONS = [
  <svg viewBox="0 0 24 24"><path fill="currentColor" d="M22 13c0 .55-.45 1-1 1H3c-.55 0-1-.45-1-1v-1c0-3.31 2.69-6 6-6h8c3.31 0 6 2.69 6 6v1M2 16c0-.55.45-1 1-1h18c.55 0 1 .45 1 1v1c0 1.66-1.34 3-3 3H5c-1.66 0-3-1.34-3-3v-1m3-4h14v1H5v-1Z"/></svg>,
  <svg viewBox="0 0 24 24"><path fill="currentColor" d="M19.34 15.12c.16-.92.05-1.9-.39-2.73l-1.63-3.08a4.934 4.934 0 0 0-4.32-2.61c-1.89 0-3.56 1.07-4.34 2.66L7.02 12.4c-.45.85-.56 1.84-.4 2.76c.26 1.5.12 3-.42 4.4l-.24.64c-.21.55.07 1.17.63 1.38c.55.21 1.17-.07 1.38-.63l.24-.64c.73-1.89.92-3.92.56-5.94c-.08-.47-.02-.97.2-1.39l1.64-3.06c.38-.72 1.13-1.16 1.95-1.16c.8 0 1.54.43 1.93 1.14l1.64 3.09c.21.4.26.88.17 1.34c-.4 2.02-.23 4.05.5 5.94l.24.64c.17.45.6.72 1.04.72c.11 0 .23-.02.34-.06c.55-.21.84-.83.63-1.38l-.24-.64c-.54-1.4-.68-2.91-.52-4.41M12 11.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5s1.5.67 1.5 1.5s-.67 1.5-1.5 1.5Z"/></svg>,
  <svg viewBox="0 0 24 24"><path fill="currentColor" d="M18.4 2.3c-2.3 0-4.6 1.3-5.8 3.5c-.8 1.5-1 3.2-.6 4.8l-4.1 4.1c-.8-.3-1.7-.3-2.5 0c-.8.3-1.5.9-1.9 1.7L2.4 18.6c-.6.6-.6 1.5 0 2l1 1c.6.6 1.5.6 2 0l2.2-1.1c.8-.4 1.4-1.1 1.7-1.9c.3-.8.3-1.7 0-2.5l4.1-4.1c1.6.4 3.3.2 4.8-.6c2.2-1.2 3.5-3.5 3.5-5.8c0-3.5-2.8-6.3-6.3-6.3M5.1 19.3l-1.3.6l-.6-.6l.6-1.3c.2-.4.5-.7.9-.9c.4-.2.8-.2 1.2 0c.4.2.7.5.9.9c.2.4.2.8 0 1.3M17 9c-.6 0-1-.4-1-1s.4-1 1-1s1 .4 1 1s-.4 1-1 1Z"/></svg>,
  <svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12c0 1 .1 2 .4 3c.2.8 1 1.3 1.8 1.1c.8-.2 1.3-1 1.1-1.8C5.1 13.5 5 12.8 5 12c0-3.9 3.1-7 7-7s7 3.1 7 7c0 .8-.1 1.5-.3 2.3c-.2.8.3 1.6 1.1 1.8c.8.2 1.6-.3 1.8-1.1c.3-1 .4-2 .4-3c0-5.5-4.5-10-10-10zm0 4c-.6 0-1 .4-1 1s.4 1 1 1s1-.4 1-1s-.4-1-1-1zm-4 4c-.6 0-1 .4-1 1s.4 1 1 1s1-.4 1-1s-.4-1-1-1zm8 0c-.6 0-1 .4-1 1s.4 1 1 1s1-.4 1-1s-.4-1-1-1zm-4 4c-.6 0-1 .4-1 1s.4 1 1 1s1-.4 1-1s-.4-1-1-1Z"/></svg>,
  <svg viewBox="0 0 24 24"><path fill="currentColor" d="M17.42 8H6.58c-.51 0-.94.38-.99.89L4.4 20.82c-.06.58.4 1.09.99 1.09h13.22c.59 0 1.05-.51.99-1.09L18.41 8.9c-.05-.51-.48-.89-.99-.89zM12 19c-1.66 0-3-1.34-3-3s1.34-3 3-3s3 1.34 3 3s-1.34 3-3 3zm4.5-12c0-1.66-1.34-3-3-3h-1.32l1.6-1.6c.39-.39.39-1.02 0-1.41a.996.996 0 0 0-1.41 0L9.41 2.96c-.56.57-.8 1.37-.65 2.13l.6 3.03A1.003 1.003 0 0 0 10.34 9h5.16c.55 0 1-.45 1-1z"/></svg>
];

function Home() {
  const [activeCategory, setActiveCategory] = useState('burgers');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Geração das 30 partículas dinâmicas no formato de lanche
  const particulas = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      iconIndex: i % BACKGROUND_ICONS.length,
      left: `${Math.random() * 95}%`,
      delay: `${Math.random() * -20}s`,
      duration: `${18 + Math.random() * 12}s`,
      scale: 0.5 + Math.random() * 0.4
    }));
  }, []);

  const obterProdutos = () => {
    if (activeCategory === 'frango' || activeCategory === 'frangos') {
      return cardapioCompleto.frangos || cardapioCompleto.frango || [];
    }
    return cardapioCompleto[activeCategory] || [];
  };

  const produtosFiltrados = obterProdutos();

  const handleSelectProduct = (product) => {
    const categoriaAlvo = product.category;
    const produtoCompleto = cardapioCompleto[categoriaAlvo]?.find(p => p.id === product.id) || product;
    setSelectedProduct(produtoCompleto);
  };

  return (
    <div className={styles.homeContainer}>
      
      {/* Fundo Animado com Lanches */}
      <div className={styles.particleContainer}>
        {particulas.map((p) => (
          <div
            key={p.id}
            className={styles.particle}
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
              transform: `scale(${p.scale})`
            }}
          >
            {BACKGROUND_ICONS[p.iconIndex]}
          </div>
        ))}
      </div>

      {/* Conteúdo Superior */}
      <div className={styles.topSection}>
        <div className={styles.searchSection}>
          <h1 className={styles.welcomeTitle}>O que vai pedir hoje?</h1>
        </div>

        <MostPopular onSelectProduct={handleSelectProduct} />

        <div className={styles.navWrapper}>
          <CategoryNav 
            activeCategory={activeCategory} 
            setActiveCategory={(cat) => setActiveCategory(cat.toLowerCase())} 
          />
        </div>
      </div>

      {/* Seção Inferior de Itens com Grid Correto de Ponta a Ponta */}
      <div className={styles.menuSection}>
        <div className="container-fluid px-0">
          <div className="container px-3">
            <h2 className={styles.sectionTitle}>
              {activeCategory === 'dogs' ? 'Hot Dogs' : activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}
            </h2>

            {produtosFiltrados.length > 0 ? (
              <div className="row g-3">
                {produtosFiltrados.map((produto) => {
                  const produtoSeguro = {
                    ...produto,
                    price: typeof produto.price === 'number' ? produto.price : 0
                  };

                  return (
                    <div key={produto.id} className="col-12 col-md-6 col-lg-4">
                      <ProductCard 
                        product={produtoSeguro} 
                        onSelect={handleSelectProduct} 
                      />
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={styles.emptySearch}>
                <p>Nenhum item encontrado nesta categoria. 😕</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
      
    </div>
  );
}

export default Home;