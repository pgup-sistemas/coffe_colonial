import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { getCategorias, getItensCardapio } from '../services/api';
import { useCart } from '../contexts/CartContext';
import { ItemCardapio, Categoria } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';

const Cardapio: React.FC = () => {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [itens, setItens] = useState<ItemCardapio[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const { addItem } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [catData, itemData] = await Promise.all([getCategorias(), getItensCardapio()]);
        setCategorias(catData);
        setItens(itemData);
      } catch (error) {
        console.error("Failed to fetch menu data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredItems = itens.filter(item => {
    const matchesCategory = selectedCategory === null || item.categoria_id === selectedCategory;
    const matchesSearch = item.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (item.descricao && item.descricao.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch && item.disponivel;
  });

  const handleAddToCart = (item: ItemCardapio) => {
    addItem(item);
    const button = document.activeElement as HTMLButtonElement;
    if (button) {
      button.classList.add('animate-pulse');
      setTimeout(() => button.classList.remove('animate-pulse'), 500);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex justify-center items-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Nosso Cardápio</h1>
          <p className="text-xl text-gray-600">Delícias tradicionais feitas com carinho</p>
        </motion.div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === null
                    ? 'bg-amber-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Todas
              </button>
              {categorias.filter(cat => cat.ativa).map(categoria => (
                <button
                  key={categoria.id}
                  onClick={() => setSelectedCategory(categoria.id)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === categoria.id
                      ? 'bg-amber-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {categoria.nome}
                </button>
              ))}
            </div>

            <div className="flex gap-4 items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Buscar itens..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <div className="flex bg-gray-200 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-1 rounded transition-colors ${
                    viewMode === 'grid' ? 'bg-white shadow' : ''
                  }`}
                >
                  Grade
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-1 rounded transition-colors ${
                    viewMode === 'list' ? 'bg-white shadow' : ''
                  }`}
                >
                  Lista
                </button>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`grid gap-6 ${
            viewMode === 'grid'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1'
          }`}
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow ${
                viewMode === 'list' ? 'flex' : ''
              }`}
            >
              <img
                src={item.imagem_url || 'https://img-wrapper.vercel.app/image?url=https://placehold.co/400x300.png?text=Sem+Imagem'}
                alt={item.nome}
                className={`object-cover ${
                  viewMode === 'list' ? 'w-32 h-32' : 'w-full h-48'
                }`}
              />
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">{item.nome}</h3>
                  <span className="text-lg font-bold text-amber-600">
                    R$ {item.preco.toFixed(2)}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3 flex-grow">{item.descricao}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-xs text-gray-500">
                    {item.tempo_preparo ? `${item.tempo_preparo} min` : ''}
                  </span>
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Adicionar</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Nenhum item encontrado com os filtros selecionados.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cardapio;
