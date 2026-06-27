import { Outlet } from 'react-router-dom';
import Header from '../components/Header.jsx';
import BottomCartBar from '../components/BottomCartBar.jsx';

function RootLayout() {
  return (
    <div className="app-container d-flex flex-column min-height-vh-100">
      {/* Cabeçalho Fixo com o Sininho */}
      <Header />

      {/* Conteúdo Dinâmico das Páginas (Home ou Carrinho) */}
      <main className="flex-grow-1 container py-4" style={{ marginBottom: '80px' }}>
        <Outlet />
      </main>

      {/* Barra Inferior da Sacola Flutuante */}
      <BottomCartBar />
    </div>
  );
}

export default RootLayout;