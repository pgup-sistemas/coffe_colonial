import React, { useState, useEffect } from 'react';
import { Clock, Users, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockMesas, mockReservas } from '../../data/mockData';

const Monitor: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hoje = new Date().toISOString().split('T')[0];
  const reservasHoje = mockReservas.filter(r => r.data_reserva === hoje);

  const getProximasReservas = (mesaId: number) => {
    return reservasHoje
      .filter(r => r.mesa_id === mesaId && r.status === 'confirmada')
      .sort((a, b) => a.horario_inicio.localeCompare(b.horario_inicio));
  };

  const getMesaStatus = (mesa: any) => {
    const proximas = getProximasReservas(mesa.id);
    const agora = currentTime.toTimeString().slice(0, 5);
    
    if (mesa.status === 'ocupada') {
      return {
        status: 'ocupada',
        color: 'bg-red-100 border-red-300 text-red-800',
        icon: AlertCircle,
        text: 'Ocupada'
      };
    }
    
    if (proximas.length > 0) {
      const proximaReserva = proximas[0];
      if (proximaReserva.horario_inicio <= agora && proximaReserva.horario_fim >= agora) {
        return {
          status: 'reservada',
          color: 'bg-yellow-100 border-yellow-300 text-yellow-800',
          icon: Clock,
          text: `Reservada até ${proximaReserva.horario_fim}`,
          reserva: proximaReserva
        };
      } else if (proximaReserva.horario_inicio > agora) {
        return {
          status: 'proxima-reserva',
          color: 'bg-blue-100 border-blue-300 text-blue-800',
          icon: Clock,
          text: `Próxima: ${proximaReserva.horario_inicio}`,
          reserva: proximaReserva
        };
      }
    }
    
    return {
      status: 'livre',
      color: 'bg-green-100 border-green-300 text-green-800',
      icon: CheckCircle,
      text: 'Disponível'
    };
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Monitor de Mesas</h1>
          <p className="text-gray-600 mt-2">Acompanhamento em tempo real</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-800">
            {currentTime.toLocaleTimeString('pt-BR')}
          </p>
          <p className="text-gray-600">
            {currentTime.toLocaleDateString('pt-BR')}
          </p>
        </div>
      </div>

      {/* Legenda */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <h2 className="font-semibold mb-3">Legenda</h2>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-green-400 rounded mr-2"></div>
            <span className="text-sm">Disponível</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-400 rounded mr-2"></div>
            <span className="text-sm">Próxima Reserva</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-yellow-400 rounded mr-2"></div>
            <span className="text-sm">Reservada</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-red-400 rounded mr-2"></div>
            <span className="text-sm">Ocupada</span>
          </div>
        </div>
      </div>

      {/* Grid de Mesas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockMesas.map((mesa, index) => {
          const status = getMesaStatus(mesa);
          const StatusIcon = status.icon;
          
          return (
            <motion.div
              key={mesa.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`border-2 rounded-lg p-4 ${status.color} transition-all duration-300`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-xl font-bold">Mesa {mesa.numero}</h3>
                  <p className="text-sm opacity-75">{mesa.localizacao}</p>
                </div>
                <StatusIcon className="w-6 h-6" />
              </div>
              
              <div className="flex items-center mb-2">
                <Users className="w-4 h-4 mr-1" />
                <span className="text-sm">Até {mesa.capacidade} pessoas</span>
              </div>
              
              <div className="font-semibold text-sm mb-3">
                {status.text}
              </div>
              
              {status.reserva && (
                <div className="bg-white bg-opacity-50 rounded p-2 text-xs">
                  <p><strong>Cliente:</strong> {status.reserva.nome_contato}</p>
                  <p><strong>Pessoas:</strong> {status.reserva.num_pessoas}</p>
                  <p><strong>Telefone:</strong> {status.reserva.telefone}</p>
                </div>
              )}
              
              {mesa.observacoes && (
                <p className="text-xs mt-2 opacity-75">{mesa.observacoes}</p>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Próximas Reservas */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Próximas Reservas Hoje</h2>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Horário
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mesa
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pessoas
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reservasHoje
                .filter(r => r.status === 'confirmada')
                .sort((a, b) => a.horario_inicio.localeCompare(b.horario_inicio))
                .map((reserva) => (
                <tr key={reserva.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {reserva.horario_inicio} - {reserva.horario_fim}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    Mesa {reserva.mesa?.numero}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {reserva.nome_contato}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {reserva.num_pessoas}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      Confirmada
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {reservasHoje.filter(r => r.status === 'confirmada').length === 0 && (
          <p className="text-gray-500 text-center py-4">Nenhuma reserva confirmada para hoje</p>
        )}
      </div>
    </div>
  );
};

export default Monitor;
