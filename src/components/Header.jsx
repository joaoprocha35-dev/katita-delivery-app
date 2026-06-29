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
        
        {/* Lado Esquerdo: Nova Estrutura de Logotipo Identidade Visual Katita */}
        <Link to="/" className="d-flex flex-column text-decoration-none">
          <div className={styles.logoWrapper}>
            <span className={styles.brandTitleMain}>Katita</span>
            <span className={styles.brandTitleSub}>Lanches e Porções</span>
          </div>
          
          <div className="d-flex align-items-center mt-1">
            <span className={`${styles.statusBadge} ${isOpen ? styles.open : styles.closed}`}>
              {isOpen ? 'Aberto' : 'Fechado'}
            </span>
          </div>
        </Link>

        {/* Lado Direito: Botão Flutuante do Carrinho Adaptado ao Modo Escuro */}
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