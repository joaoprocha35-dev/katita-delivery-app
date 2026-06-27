import { RouterProvider } from 'react-router-dom'
import { CartProvider } from './context/CartContext.jsx' // Gerenciador de estado do carrinho
import { router } from './routes/index.jsx' // Configuração do React Router DOM

function App() {
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  )
}

export default App