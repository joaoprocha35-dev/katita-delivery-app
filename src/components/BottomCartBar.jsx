import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { FaShoppingBag, FaArrowRight } from 'react-icons/fa';
import styles from './BottomCartBar.module.scss';

function BottomCartBar() {
  const { cartCount, cartSubtotal } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [isBumping, setIsBumping] = useState(false);

  // Efeito UX: Dispara a micro-animação na sacola sempre que a quantidade mudar
  useEffect(() => {
    if (cartCount === 0) return;
    setIsBumping(true);
    const timer = setTimeout(() => setIsBumping(false), 300);
    return () => clearTimeout(timer);
  }, [cartCount]);

  // Se o carrinho estiver vazio ou se o usuário já estiver na página da sacola, a barra some
  if (cartCount === 0 || location.pathname === '/sacola') {
    return null;
  }

  const formatCurrency = (value) => {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  };

  return (
    <div className={styles.barWrapper}>
      <div className="container h-100 d-flex align-items-center justify-content-center px-3">
        
        <button 
          type="button" 
          className={styles.cartBarButton}
          onClick={() => navigate('/sacola')}
          aria-label="Ver minha sacola de compras"
        >
          {/* Lado Esquerdo: Ícone União Sacola + Contador Numérico Dinâmico */}
          <div className="d-flex align-items-center gap-3">
            <div className={`${styles.bagIconContainer} ${isBumping ? styles.bump : ''}`}>
              <FaShoppingBag className={styles.bagIcon} />
              {/* O contador agora fica exatamente dentro da bolinha vermelha */}
              <div className={styles.countBadge}>
                {cartCount}
              </div>
            </div>
            <span className={styles.barText}>Ver Sacola</span>
          </div>

          {/* Lado Direito: Preço Acumulado e Seta */}
          <div className="d-flex align-items-center gap-2">
            <span className={styles.barPrice}>
              {formatCurrency(cartSubtotal)}
            </span>
            <div className={styles.arrowWrapper}>
              <FaArrowRight className={styles.arrowIcon} />
            </div>
          </div>
        </button>

      </div>
    </div>
  );
}

export default BottomCartBar;