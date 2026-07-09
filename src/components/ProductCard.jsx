import styles from './ProductCard.module.scss';

// 👇 Adicionado o "index = 0" nas props
function ProductCard({ product, onSelect, index = 0 }) {
  const formatarPreco = (valor) => {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  return (
    <div 
      className={styles.cardContainer} 
      onClick={() => onSelect(product)}
      // 👇 Define o atraso em cascata multiplicando o index
      style={{ '--cascade-delay': `${index * 0.08}s` }} 
    >
      <div className={styles.cardContent}>
        <div className={styles.imageWrapper}>
          <img 
            src={product.image || 'https://via.placeholder.com/150'} 
            alt={product.name} 
            className={styles.productImage}
          />
        </div>

        <div className={styles.infoWrapper}>
          <h3 className={styles.productName}>{product.name}</h3>
          <p className={styles.productDescription}>{product.description}</p>
          <span className={styles.productPrice}>{formatarPreco(product.price)}</span>
        </div>
      </div>

      <button 
        className={styles.addButton} 
        onClick={(e) => {
          e.stopPropagation(); 
          onSelect(product);
        }}
        aria-label="Adicionar item"
      >
        <svg viewBox="0 0 24 24" width="24" height="24">
          <path fill="currentColor" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
        </svg>
      </button>
    </div>
  );
}

export default ProductCard;