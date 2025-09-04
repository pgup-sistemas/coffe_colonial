import React from 'react';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../contexts/CartContext';

const Carrinho: React.FC = () => {
  const { items, updateQuantity, removeItem, clearCart, total, itemCount } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center py-16">
            <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-600 mb-4">Seu carrinho está vazio</h2>
            <p className="text-gray-500 mb-8">Adicione alguns itens deliciosos do nosso cardápio!</p>
            <a
              href="/cardapio"
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg transition-colors"
            >
              Ver Cardápio
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Seu Carrinho</h1>
          <p className="text-xl text-gray-600">{itemCount} {itemCount === 1 ? 'item' : 'itens'} selecionado{itemCount !== 1 ? 's' : ''}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Itens do Carrinho */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Itens</h2>
                <button
                  onClick={clearCart}
                  className="text-red-600 hover:text-red-700 text-sm flex items-center space-x-1"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Limpar Carrinho</span>
                </button>
              </div>

              <div className="space-y-4">
                {items.map((cartItem, index) => (
                  <motion.div
                    key={cartItem.item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center space-x-4 border-b border-gray-200 pb-4"
                  >
                    <img
                      src={cartItem.item.imagem_url}
                      alt={cartItem.item.nome}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{cartItem.item.nome}</h3>
                      <p className="text-sm text-gray-600">{cartItem.item.descricao}</p>
                      <p className="text-lg font-bold text-amber-600">
                        R$ {cartItem.item.preco.toFixed(2)}
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(cartItem.item.id, cartItem.quantidade - 1)}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      
                      <span className="w-8 text-center font-semibold">
                        {cartItem.quantidade}
                      </span>
                      
                      <button
                        onClick={() => updateQuantity(cartItem.item.id, cartItem.quantidade + 1)}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-semibold">
                        R$ {(cartItem.item.preco * cartItem.quantidade).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeItem(cartItem.item.id)}
                        className="text-red-600 hover:text-red-700 text-sm mt-1"
                      >
                        Remover
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Resumo */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-lg shadow-md p-6 sticky top-8"
            >
              <h2 className="text-xl font-semibold mb-4">Resumo do Pedido</h2>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Taxa de serviço (10%):</span>
                  <span>R$ {(total * 0.1).toFixed(2)}</span>
                </div>
                <hr />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total:</span>
                  <span>R$ {(total * 1.1).toFixed(2)}</span>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-yellow-800">
                  <strong>Importante:</strong> Este é um carrinho virtual para visualização. 
                  Os pedidos devem ser feitos presencialmente ou via reserva de mesa.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href="/reserva"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg text-center font-semibold transition-colors block"
                >
                  Reservar Mesa
                </a>
                
                <a
                  href="/walkin"
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg text-center font-semibold transition-colors block"
                >
                  Walk-in (Ir ao Local)
                </a>
                
                <a
                  href="/cardapio"
                  className="w-full text-amber-600 hover:text-amber-700 py-2 text-center transition-colors block"
                >
                  Continuar Comprando
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carrinho;
