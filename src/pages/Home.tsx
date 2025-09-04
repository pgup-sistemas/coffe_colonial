import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Coffee, Clock, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-800 to-amber-900 text-white">
        <div 
          className="absolute inset-0 bg-black opacity-40 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&h=1080)'
          }}
        ></div>
        <div className="relative container mx-auto px-4 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Bem-vindos ao Café Colonial
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Desfrute da autêntica experiência do café colonial com sabores tradicionais 
              e o aconchego de casa
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/cardapio"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Ver Cardápio
              </Link>
              <Link
                to="/reserva"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-amber-900 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Fazer Reserva
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Por que escolher nosso Café Colonial?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tradição, qualidade e sabor em cada mesa
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-center p-6 bg-white rounded-lg shadow-md"
            >
              <Coffee className="w-16 h-16 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Produtos Artesanais</h3>
              <p className="text-gray-600">
                Todos os nossos produtos são feitos artesanalmente com ingredientes selecionados e receitas tradicionais.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-center p-6 bg-white rounded-lg shadow-md"
            >
              <Clock className="w-16 h-16 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Sempre Fresquinho</h3>
              <p className="text-gray-600">
                Preparamos tudo na hora para garantir o máximo de frescor e sabor em cada mordida.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-center p-6 bg-white rounded-lg shadow-md"
            >
              <Star className="w-16 h-16 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Ambiente Acolhedor</h3>
              <p className="text-gray-600">
                Um espaço pensado para reunir família e amigos em momentos especiais de confraternização.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-amber-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Pronto para uma experiência única?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Reserve sua mesa agora ou venha diretamente ao nosso estabelecimento
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/reserva"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors inline-flex items-center justify-center space-x-2"
              >
                <Calendar className="w-5 h-5" />
                <span>Reservar Mesa</span>
              </Link>
              <Link
                to="/walkin"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-amber-900 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Walk-in (Chegada Direta)
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
