import React, { useState, useEffect } from 'react';
import { FaMinus, FaPlus, FaTimes } from 'react-icons/fa';
import { useCart } from '../context/CartContext.jsx';
import { acrescimos as listaSalgados, acrescimosDoces as listaDoces } from '../data/acrescimos.js';
import styles from './ProductModal.module.scss';

function ProductModal({ product, onClose }) {
  if (!product) return null;

  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState([]);
  
  // Identifica se o item atual pertence à categoria de shakes
  const isShake = product.selo === 'shakes' || product.isShake;
  
  // Estados específicos para Milkshakes
  const [selectedSize, setSelectedSize] = useState('300ML');
  const [selectedFlavor, setSelectedFlavor] = useState('');

  // Define o sabor inicial padrão quando o modal abre
  useEffect(() => {
    if (isShake && product.flavors && product.flavors.length > 0) {
      setSelectedFlavor(product.flavors[0]);
    }
  }, [product, isShake]);
  
  // Define o preço base dinâmico
  const basePrice = isShake ? (product.prices?.[selectedSize] || 0) : (product.price || 0);
  
  const [totalPrice, setTotalPrice] = useState(basePrice);

  // Define qual lista usar. Se for salgados, essa lista nem será exibida.
  const isSweetCategory = product.selo === 'doces' || product.selo === 'shakes';
  const currentAddonsList = isSweetCategory ? listaDoces : listaSalgados;

  // REQUISITO: Bloqueia adicionais para Bebidas e Salgados
  const hasAddons = product.selo !== 'bebidas' && product.selo !== 'salgados';

  // Recalcula o valor total
  useEffect(() => {
    const addonsPriceSum = selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
    setTotalPrice((basePrice + addonsPriceSum) * quantity);
  }, [selectedAddons, quantity, basePrice]);

  const handleAddonToggle = (addon) => {
    setSelectedAddons((prevSelected) => {
      const isAlreadySelected = prevSelected.some((item) => item.id === addon.id);
      if (isAlreadySelected) {
        return prevSelected.filter((item) => item.id !== addon.id);
      } else {
        return [...prevSelected, addon];
      }
    });
  };

  const handleConfirm = () => {
    const productToCart = {
      ...product,
      price: basePrice, 
      name: isShake 
        ? `${product.name} ${selectedSize} (${selectedFlavor})` 
        : product.name
    };

    addToCart(productToCart, selectedAddons, quantity);
    onClose();
  };

  const formatCurrency = (value) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>{product.name}</h2>
          <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Fechar">
            <FaTimes />
          </button>
        </div>

        <div className={styles.modalBody}>
          <p className={styles.productDescription}>{product.description}</p>
          <span className={styles.basePrice}>Preço Unitário: {formatCurrency(basePrice)}</span>

          {/* SEÇÃO: SELEÇÃO DE TAMANHOS PARA MILKSHAKES */}
          {isShake && product.prices && (
            <>
              <hr className={styles.divider} />
              <div className={styles.sizeSection}>
                <h3 className={styles.addonsTitle}>Escolha o Tamanho</h3>
                <div className="d-flex gap-2 mt-2 flex-wrap">
                  {Object.keys(product.prices).map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        style={{
                          flex: '1',
                          minWidth: '100px',
                          padding: '12px 8px',
                          borderRadius: '8px',
                          fontWeight: '600',
                          fontFamily: 'Poppins, sans-serif',
                          fontSize: '0.9rem',
                          textAlign: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          border: active ? '2px solid #22d3ee' : '1px solid #cbd5e1',
                          background: active ? '#ecfeff' : '#ffffff',
                          color: active ? '#0891b2' : '#475569'
                        }}
                      >
                        <div>{size}</div>
                        <div style={{ fontSize: '0.8rem', fontWeight: '400', marginTop: '2px' }}>
                          {formatCurrency(product.prices[size])}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* SEÇÃO: SELEÇÃO DE SABORES EXCLUSIVOS PARA MILKSHAKES */}
          {isShake && product.flavors && (
            <>
              <hr className={styles.divider} />
              <div className={styles.addonsSection}>
                <h3 className={styles.addonsTitle}>Escolha o Sabor</h3>
                <p className={styles.addonsSubtitle}>Selecione uma das opções abaixo:</p>
                <div className={styles.addonsList} style={{ maxHeight: '220px', overflowY: 'auto' }}>
                  {product.flavors.map((flavor, idx) => {
                    const isSelected = selectedFlavor === flavor;
                    return (
                      <label key={idx} className={`${styles.addonLabel} ${isSelected ? styles.addonSelected : ''}`} style={{ cursor: 'pointer' }}>
                        <div className="d-flex align-items-center gap-2">
                          <input
                            type="radio"
                            name="shake-flavor"
                            className="form-check-input mt-0"
                            checked={isSelected}
                            onChange={() => setSelectedFlavor(flavor)}
                          />
                          <span className={styles.addonName}>{flavor}</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* SEÇÃO DE ADICIONAIS GERAIS */}
          {hasAddons && (
            <>
              <hr className={styles.divider} />
              <div className={styles.addonsSection}>
                <h3 className={styles.addonsTitle}>
                  {isShake ? 'Turbine seu Shake' : 'Turbine seu pedido'}
                </h3>
                <p className={styles.addonsSubtitle}>Escolha os adicionais abaixo:</p>

                <div className={styles.addonsList}>
                  {currentAddonsList.map((addon) => {
                    const isChecked = selectedAddons.some((item) => item.id === addon.id);
                    return (
                      <label key={addon.id} className={`${styles.addonLabel} ${isChecked ? styles.addonSelected : ''}`}>
                        <div className="d-flex align-items-center gap-2">
                          <input
                            type="checkbox"
                            className="form-check-input mt-0"
                            checked={isChecked}
                            onChange={() => handleAddonToggle(addon)}
                          />
                          <span className={styles.addonName}>{addon.name}</span>
                        </div>
                        <span className={styles.addonPrice}>+ {formatCurrency(addon.price)}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        <div className={styles.modalFooter}>
          <button type="button" className={styles.backToMenuButton} onClick={onClose}>
            ← Escolher mais produtos
          </button>

          <div className="d-flex align-items-center gap-3 w-100">
            <div className={styles.quantityContainer}>
              <button type="button" className={styles.qtyButton} onClick={() => setQuantity((q) => Math.max(1, q - 1))} disabled={quantity <= 1}>
                <FaMinus />
              </button>
              <span className={styles.qtyValue}>{quantity}</span>
              <button type="button" className={styles.qtyButton} onClick={() => setQuantity((q) => q + 1)}>
                <FaPlus />
              </button>
            </div>

            <button type="button" className={styles.submitButton} onClick={handleConfirm}>
              <span>Adicionar</span>
              <span>{formatCurrency(totalPrice)}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ProductModal;