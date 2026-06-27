import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { RiShoppingBag3Line } from 'react-icons/ri';
import styles from './Header.module.scss';

function Header() {
  const { cartCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkStoreStatus = () => {
      const currentHour = new Date().getHours();
      
      // Lógica precisa para o horário: 18h até 01h da manhã (passando pela meia-noite)
      if (currentHour >= 18 || currentHour < 1) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    checkStoreStatus();
    const interval = setInterval(checkStoreStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className={`${styles.header} navbar sticky-top navbar-light shadow-sm px-3 px-md-4`}>
      <div className="container-fluid d-flex justify-content-between align-items-center">
        
        {/* Lado Esquerdo: Identificação da Marca e Status de Funcionamento */}
        <Link to="/" className="d-flex flex-column text-decoration-none">
          <span className={styles.brandTitle}>Katita Lanches</span>
          <div className="d-flex align-items-center mt-0.5">
            <span className={`${styles.statusBadge} ${isOpen ? styles.open : styles.closed}`}>
              {isOpen ? 'Aberto' : 'Fechado'}
            </span>
            <span className={styles.deliveryText}>• 40-60 min</span>
          </div>
        </Link>

        {/* Lado Direito: Botão Flutuante do Carrinho */}
        <Link to="/sacola" className={styles.cartButton} aria-label="Ver sacola de compras">
          <RiShoppingBag3Line className={styles.cartIcon} />
          {cartCount > 0 && (
            <span className={`${styles.badgeNotification} badge rounded-pill bg-danger animate__animated animate__bounceIn`}>
              {cartCount}
            </span>
          )}
        </Link>

      </div>
    </header>
  );
}

export default Header;