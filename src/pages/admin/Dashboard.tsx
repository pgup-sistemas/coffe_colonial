import React, { useEffect, useState } from 'react';
import { Users, Calendar, DollarSign, Coffee, TrendingUp, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { getReservas, getMesas } from '../../services/api';
import { Reserva, Mesa } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';

const Dashboard: React.FC = () => {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [reservasData, mesasData] = await Promise.all([getReservas(), getMesas()]);
        setReservas(reservasData);
        setMesas(mesasData);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center h-full">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const hoje = new Date().toISOString().split('T')[0];
  const reservasHoje = reservas.filter(r => r.data_reserva === hoje);
  const mesasOcupadas = mesas.filter(m => m.status === 'ocupada').length;
  const receitaHoje = reservas
    .filter(r => r.status === 'finalizada' && r.data_reserva === hoje)
    .reduce((sum, r) => sum + (r.valor_garantia || 0), 0);

  const stats = [
    {
      title: 'Reservas Hoje',
      value: reservasHoje.length,
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Mesas Ocupadas',
      value: mesasOcupadas,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Receita Hoje',
      value: `R$ ${receitaHoje.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    },
    {
      title: 'Taxa Ocupação',
      value: mesas.length > 0 ? `${Math.round((mesasOcupadas / mesas.length) * 100)}%` : '0%',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <div className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`${stat.bgColor} rounded-lg p-6`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-lg shadow-md p-6"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Próximas Reservas Hoje
            </h2>
            <div className="space-y-3">
              {reservasHoje.slice(0, 5).map((reserva) => (
                <div key={reserva.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold">{reserva.nome_contato}</p>
                    <p className="text-sm text-gray-600">
                      Mesa {reserva.mesa?.numero} - {reserva.num_pessoas} pessoas
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{reserva.horario_inicio}</p>
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                      reserva.status === 'confirmada' ? 'bg-green-100 text-green-800' :
                      reserva.status === 'pendente' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {reserva.status}
                    </span>
                  </div>
                </div>
              ))}
              {reservasHoje.length === 0 && (
                <p className="text-gray-500 text-center py-4">Nenhuma reserva para hoje</p>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-lg shadow-md p-6"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Coffee className="w-5 h-5 mr-2" />
              Status das Mesas
            </h2>
            <div className="grid grid-cols-4 gap-3">
              {mesas.map((mesa) => (
                <div
                  key={mesa.id}
                  className={`p-3 rounded-lg text-center ${
                    mesa.status === 'livre' ? 'bg-green-100 text-green-800' :
                    mesa.status === 'ocupada' ? 'bg-red-100 text-red-800' :
                    mesa.status === 'reservada' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="font-semibold">{mesa.numero}</p>
                  <p className="text-xs capitalize">{mesa.status}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between text-sm">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                <span>Livre ({mesas.filter(m => m.status === 'livre').length})</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-400 rounded-full mr-2"></div>
                <span>Ocupada ({mesas.filter(m => m.status === 'ocupada').length})</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
                <span>Reservada ({mesas.filter(m => m.status === 'reservada').length})</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-semibold mb-4">Ações Rápidas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/admin/monitor" className="flex items-center justify-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <Clock className="w-5 h-5 mr-2 text-blue-600" />
              <span className="text-blue-800 font-semibold">Monitor de Mesas</span>
            </a>
            <a href="/admin/reservas" className="flex items-center justify-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <Calendar className="w-5 h-5 mr-2 text-green-600" />
              <span className="text-green-800 font-semibold">Gerenciar Reservas</span>
            </a>
            <a href="/admin/relatorios" className="flex items-center justify-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
              <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
              <span className="text-purple-800 font-semibold">Ver Relatórios</span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
