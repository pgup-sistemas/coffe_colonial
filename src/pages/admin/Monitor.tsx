import React, { useState, useEffect } from 'react';
import { Clock, Users, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { getMesas, getReservas } from '../../services/api';
import { Mesa, Reserva } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';

const Monitor: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [mesasData, reservasData] = await Promise.all([getMesas(), getReservas()]);
        setMesas(mesasData);
        setReservas(reservasData);
      } catch (error) {
        console.error("Failed to fetch monitor data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 30000); // Auto-refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);
  
  const hoje = new Date().toISOString().split('T')[0];
  const reservasHoje = reservas.filter(r => r.data_reserva === hoje);

  const getMesaStatusInfo = (mesa: Mesa) => {
    if (mesa.status === 'ocupada') {
      return { status: 'ocupada', color: 'bg-red-100 border-red-300 text-red-800', icon: AlertCircle, text: 'Ocupada' };
    }
    if (mesa.status === 'indisponivel') {
      return { status: 'indisponivel', color: 'bg-gray-100 border-gray-300 text-gray-800', icon: AlertCircle, text: 'Indisponível' };
    }

    const agora = currentTime.toTimeString().slice(0, 5);
    const reservaAtual = reservasHoje.find(r => r.mesa_id === mesa.id && r.status === 'confirmada' && r.horario_inicio <= agora && r.horario_fim > agora);

    if (reservaAtual) {
      return { status: 'reservada', color: 'bg-yellow-100 border-yellow-300 text-yellow-800', icon: Clock, text: `Reservada até ${reservaAtual.horario_fim}`, reserva: reservaAtual };
    }

    const proximaReserva = reservasHoje
      .filter(r => r.mesa_id === mesa.id && r.status === 'confirmada' && r.horario_inicio > agora)
      .sort((a, b) => a.horario_inicio.localeCompare(b.horario_inicio))[0];
      
    if (proximaReserva) {
      return { status: 'proxima-reserva', color: 'bg-blue-100 border-blue-300 text-blue-800', icon: Clock, text: `Próxima: ${proximaReserva.horario_inicio}`, reserva: proximaReserva };
    }

    return { status: 'livre', color: 'bg-green-100 border-green-300 text-green-800', icon: CheckCircle, text: 'Disponível' };
  };

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center h-full">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Monitor de Mesas</h1>
          <p className="text-gray-600 mt-2">Acompanhamento em tempo real</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-800">{currentTime.toLocaleTimeString('pt-BR')}</p>
          <p className="text-gray-600">{currentTime.toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <h2 className="font-semibold mb-3">Legenda</h2>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center"><div className="w-4 h-4 bg-green-400 rounded mr-2"></div><span className="text-sm">Disponível</span></div>
          <div className="flex items-center"><div className="w-4 h-4 bg-blue-400 rounded mr-2"></div><span className="text-sm">Próxima Reserva</span></div>
          <div className="flex items-center"><div className="w-4 h-4 bg-yellow-400 rounded mr-2"></div><span className="text-sm">Reservada</span></div>
          <div className="flex items-center"><div className="w-4 h-4 bg-red-400 rounded mr-2"></div><span className="text-sm">Ocupada</span></div>
          <div className="flex items-center"><div className="w-4 h-4 bg-gray-400 rounded mr-2"></div><span className="text-sm">Indisponível</span></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mesas.map((mesa, index) => {
          const statusInfo = getMesaStatusInfo(mesa);
          const StatusIcon = statusInfo.icon;
          
          return (
            <motion.div
              key={mesa.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`border-2 rounded-lg p-4 ${statusInfo.color} transition-all duration-300`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-xl font-bold">Mesa {mesa.numero}</h3>
                  <p className="text-sm opacity-75">{mesa.localizacao}</p>
                </div>
                <StatusIcon className="w-6 h-6" />
              </div>
              
              <div className="flex items-center mb-2"><Users className="w-4 h-4 mr-1" /><span className="text-sm">Até {mesa.capacidade} pessoas</span></div>
              <div className="font-semibold text-sm mb-3">{statusInfo.text}</div>
              
              {statusInfo.reserva && (
                <div className="bg-white bg-opacity-50 rounded p-2 text-xs">
                  <p><strong>Cliente:</strong> {statusInfo.reserva.nome_contato}</p>
                  <p><strong>Pessoas:</strong> {statusInfo.reserva.num_pessoas}</p>
                  <p><strong>Telefone:</strong> {statusInfo.reserva.telefone}</p>
                </div>
              )}
              
              {mesa.observacoes && (<p className="text-xs mt-2 opacity-75">{mesa.observacoes}</p>)}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Monitor;
