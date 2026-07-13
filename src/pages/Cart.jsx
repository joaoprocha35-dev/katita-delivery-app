import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { FaTrash, FaMinus, FaPlus, FaWhatsapp, FaArrowLeft, FaClipboardList, FaMapMarkerAlt } from 'react-icons/fa';
import styles from './Cart.module.scss';

function Cart() {
  const { cartItems, cartSubtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  // Estado para controlar a exibição do modal de sucesso
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // 👇 CORREÇÃO DO SCROLL: Garante que a tela sempre carregue lá no topo!
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Define se o cliente quer receber em casa ('delivery') ou retirar no local ('pickup')
  const [deliveryType, setDeliveryType] = useState(() => {
    return localStorage.getItem('katita_delivery_type') || 'delivery';
  });

  // Salva o tipo de entrega no localStorage sempre que mudar
  useEffect(() => {
    localStorage.setItem('katita_delivery_type', deliveryType);
  }, [deliveryType]);

  // Inicializa o formulário buscando do localStorage para nunca mais apagar ao voltar à Home
  const [formData, setFormData] = useState(() => {
    const savedForm = localStorage.getItem('katita_form_data');
    return savedForm ? JSON.parse(savedForm) : {
      name: '',
      phone: '',
      address: '',
      number: '',
      neighborhood: '',
      reference: '',
      paymentMethod: 'Dinheiro',
      changeFor: ''
    };
  });

  // Grava as alterações do formulário no localStorage toda vez que o cliente digitar algo
  useEffect(() => {
    localStorage.setItem('katita_form_data', JSON.stringify(formData));
  }, [formData]);

  const WHATSAPP_NUMBER = "5514991477471"; // Establishamento WhatsApp
  const DELIVERY_FEE = deliveryType === 'delivery' ? 7.00 : 0.00;
  const totalGeneral = cartSubtotal + DELIVERY_FEE;

  const formatCurrency = (value) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFinalizeOrder = (e) => {
    e.preventDefault();

    let message = `*🍔 NOVO PEDIDO - KATITA LANCHES* 🍔\n`;
    message += `----------------------------------\n\n`;
    message += `*👤 CLIENTE:*\n${formData.name}\n`;
    message += `*📞 CONTATO:*\n${formData.phone}\n\n`;

    message += `*🛒 ITENS DO PEDIDO:*\n`;
    cartItems.forEach((item) => {
      message += `• ${item.quantity}x _${item.name}_\n`;
      if (item.addons && item.addons.length > 0) {
        const addonsText = item.addons.map((a) => a.name).join(', ');
        message += `  ┗ _Adicionais: ${addonsText}_\n`;
      }
      message += `  Valor unitário: ${formatCurrency(item.singleTotal)}\n\n`;
    });

    message += `----------------------------------\n`;

    if (deliveryType === 'delivery') {
      message += `*🛵 TIPO: Entrega*\n`;
      message += `*📍 ENDEREÇO:* ${formData.address}, Nº ${formData.number}\n`;
      message += `*🏘️ BAIRRO:* ${formData.neighborhood}\n`;
      if (formData.reference) message += `*📍 REF:* ${formData.reference}\n`;
    } else {
      message += `*🏪 TIPO: Retirada no Balcão*\n`;
    }

    message += `\n*💳 FORMA DE PAGAMENTO:*\n${formData.paymentMethod}\n`;
    if (formData.paymentMethod === 'Dinheiro' && formData.changeFor) {
      message += `_Levar troco para: ${formatCurrency(parseFloat(formData.changeFor))}_\n`;
    }

    message += `\n----------------------------------\n`;
    message += `*Subtotal:* ${formatCurrency(cartSubtotal)}\n`;
    message += `*Taxa de Entrega:* ${formatCurrency(DELIVERY_FEE)}\n`;
    message += `*TOTAL GERAL:* ${formatCurrency(totalGeneral)}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;

    // Limpa o carrinho e os dados temporários após o envio de sucesso
    clearCart();
    localStorage.removeItem('katita_form_data');
    localStorage.removeItem('katita_delivery_type');

    window.open(whatsappUrl, '_blank');

    // Dispara a exibição do Modal em vez de mudar de página instantaneamente
    setShowSuccessModal(true);
  };

  // Validador dinâmico de campos preenchidos
  const isFormInvalid = () => {
    if (!formData.name.trim() || !formData.phone.trim()) return true;
    if (deliveryType === 'delivery' && (!formData.address.trim() || !formData.number.trim() || !formData.neighborhood.trim())) return true;
    return false;
  };

  // Ajustado o guardrail: se a sacola esvaziar pelo clearCart(), mas o modal estiver aberto, ele não bloqueia a renderização
  if (cartItems.length === 0 && !showSuccessModal) {
    return (
      <div className={styles.cartContainer}>
        <div className={styles.emptyCart}>
          <p>Sua sacola está vazia no momento. Que tal escolher um lanche?</p>
          <button type="button" className={styles.backButton} onClick={() => navigate('/')}>
            Ver Cardápio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cartContainer}>
      <div className={styles.topNavigation}>
        <button type="button" className={styles.navBackLink} onClick={() => navigate('/')}>
          <FaArrowLeft /> Continuar Comprando
        </button>
      </div>

      <h1 className={styles.pageTitle}>Sua Sacola</h1>

      <form onSubmit={handleFinalizeOrder}>
        {/* Bloco 1: Itens do Pedido */}
        <div className={styles.cartCard}>
          <h2 className={styles.sectionTitle}><FaClipboardList /> Seus Itens</h2>
          <div className={styles.itemsList}>
            {cartItems.map((item) => (
              <div key={item.cartItemId} className={styles.cartItem}>
                <div className={styles.itemDetails}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  {item.addons.length > 0 && (
                    <p className={styles.itemAddons}>
                      + {item.addons.map((a) => a.name).join(', ')}
                    </p>
                  )}
                </div>
                <div className={styles.itemMeta}>
                  <span className={styles.itemPrice}>{formatCurrency(item.singleTotal * item.quantity)}</span>
                  <div className={styles.quantityControl}>
                    <button type="button" className={styles.qtyBtn} onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}>
                      <FaMinus />
                    </button>
                    <span className={styles.qtyNum}>{item.quantity}</span>
                    <button type="button" className={styles.qtyBtn} onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}>
                      <FaPlus />
                    </button>
                  </div>
                  <button type="button" className={styles.removeBtn} onClick={() => removeFromCart(item.cartItemId)}>
                    <FaTrash /> Remover
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bloco 2: Formulário de Entrega */}
        <div className={styles.cartCard}>
          <h2 className={styles.sectionTitle}><FaMapMarkerAlt /> Como quer receber?</h2>
          <div className={styles.deliveryToggle}>
            <div className={`${styles.toggleOption} ${deliveryType === 'delivery' ? styles.active : ''}`} onClick={() => setDeliveryType('delivery')}>
              Entrega
            </div>
            <div className={`${styles.toggleOption} ${deliveryType === 'pickup' ? styles.active : ''}`} onClick={() => setDeliveryType('pickup')}>
              Retirar no Local
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="name">Seu Nome *</label>
            <input type="text" id="name" name="name" className="form-control" required value={formData.name} onChange={handleInputChange} placeholder="Ex: João Silva" />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="phone">Seu Celular / WhatsApp *</label>
            <input type="tel" id="phone" name="phone" className="form-control" required value={formData.phone} onChange={handleInputChange} placeholder="Ex: (14) 99999-9999" />
            <span className={styles.helperText}>* Necessário para enviarmos a confirmação do pedido.</span>
          </div>

          {deliveryType === 'delivery' && (
            <div className="animate__animated animate__fadeIn">
              <div className="row">
                <div className="col-8">
                  <div className={styles.formGroup}>
                    <label htmlFor="address">Endereço / Rua *</label>
                    <input type="text" id="address" name="address" className="form-control" required={deliveryType === 'delivery'} value={formData.address} onChange={handleInputChange} placeholder="Nome da rua" />
                  </div>
                </div>
                <div className="col-4">
                  <div className={styles.formGroup}>
                    <label htmlFor="number">Número *</label>
                    <input type="text" id="number" name="number" className="form-control" required={deliveryType === 'delivery'} value={formData.number} onChange={handleInputChange} placeholder="Nº" />
                  </div>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="neighborhood">Bairro *</label>
                <input type="text" id="neighborhood" name="neighborhood" className="form-control" required={deliveryType === 'delivery'} value={formData.neighborhood} onChange={handleInputChange} placeholder="Seu bairro" />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="reference">Ponto de Referência (Opcional)</label>
                <input type="text" id="reference" name="reference" className="form-control" value={formData.reference} onChange={handleInputChange} placeholder="Ex: Próximo à padaria" />
              </div>
            </div>
          )}
        </div>

        {/* Bloco 3: Formas de Pagamento */}
        <div className={styles.cartCard}>
          <h2 className={styles.sectionTitle}>💳 Pagamento</h2>
          <div className={styles.formGroup}>
            <label htmlFor="paymentMethod">Escolha a forma de pagamento *</label>
            <select id="paymentMethod" name="paymentMethod" className="form-select" value={formData.paymentMethod} onChange={handleInputChange}>
              <option value="Dinheiro">Dinheiro</option>
              <option value="Cartão de Crédito">Cartão de Crédito</option>
              <option value="Cartão de Débito">Cartão de Débito</option>
              <option value="Pix">Pix</option>
            </select>
          </div>

          {formData.paymentMethod === 'Dinheiro' && (
            <div className={`${styles.formGroup} animate__animated animate__fadeIn`}>
              <label htmlFor="changeFor">Precisa de troco para quanto?</label>
              <input type="number" id="changeFor" name="changeFor" className="form-control" value={formData.changeFor} onChange={handleInputChange} placeholder="Ex: 50" />
            </div>
          )}
        </div>

        {/* Bloco 4: Resumos */}
        <div className={styles.cartCard}>
          <div className={styles.summaryRow}>
            <span>Itens:</span>
            <span>{formatCurrency(cartSubtotal)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Taxa de Entrega:</span>
            <span>{DELIVERY_FEE === 0 ? 'Grátis' : formatCurrency(DELIVERY_FEE)}</span>
          </div>
          <div className={`${styles.summaryRow} ${styles.totalHighlight}`}>
            <span>Total:</span>
            <span>{formatCurrency(totalGeneral)}</span>
          </div>
        </div>

        {/* Botões de Envio e Navegação de Rodapé */}
        <div className={styles.cartFooterActions}>
          <button type="submit" className={styles.submitOrderBtn} disabled={isFormInvalid()}>
            <FaWhatsapp /> Enviar Pedido para o WhatsApp
          </button>

          <button type="button" className={styles.backToMenuSecondary} onClick={() => navigate('/')}>
            <span>←</span> Adicionar mais produtos ao carrinho
          </button>
        </div>
      </form>

      {/* ================= MODAL DE CONFIRMAÇÃO KATITA LANCHES ================= */}
      {showSuccessModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContainer}>
            <div className={styles.modalIcon}>🍔</div>
            <h2 className={styles.modalTitle}>Pedido Enviado!</h2>
            <p className={styles.modalDescription}>
              Seu pedido já foi enviado para a produção!
            </p>
            <div className={styles.modalBadge}>
              ✨ OBRIGADA PELA PREFERÊNCIA! ✨
            </div>
            <button
              type="button"
              className={styles.modalButton}
              onClick={() => {
                setShowSuccessModal(false);
                navigate('/'); // Redirecionamento seguro acionado ao fechar
              }}
            >
              Entendido!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;