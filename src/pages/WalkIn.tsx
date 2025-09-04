import React, { useState } from 'react';
import { Users, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockMesas } from '../data/mockData';
import LoadingSpinner from '../components/LoadingSpinner';

interface WalkInForm {
  nome_contato: string;
  telefone: string;
  num_pessoas: number;
  mesa_id: number | null;
}

const WalkIn: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<WalkInForm>({
    nome_contato: '',
    telefone: '',
    num_pessoas: 2,
    mesa_id: null
  });

  const mesasDisponiveis = mockMesas.filter(mesa => 
    mesa.disponivel && 
    mesa.status === 'livre' && 
    mesa.capacidade >= form.num_pessoas
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'num_pessoas' || name === 'mesa_id' ? parseInt(value) || 0 : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simular processamento
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert(`Mesa ocupada com sucesso!\nMesa ${mockMesas.find(m => m.id === form.mesa_id)?.numero}\nBom apetite!`);
    
    setLoading(false);
    
    // Reset form
    setForm({
      nome_contato: '',
      telefone: '',
      num_pessoas: 2,
      mesa_id: null
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Walk-in</h1>
          <p className="text-xl text-gray-600">Chegada direta - Ocupe uma mesa disponível</p>
        </motion.div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-green-800 mb-2">Como funciona o Walk-in:</h3>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Chegue diretamente ao estabelecimento</li>
              <li>• Selecione uma mesa disponível no momento</li>
              <li>• Faça seus pedidos diretamente no local</li>
              <li>• Pagamento apenas no final do atendimento</li>
              <li>• Sujeito à disponibilidade (reservas têm prioridade)</li>
            </ul>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Responsável
                </label>
                <input
                  type="text"
                  name="nome_contato"
                  value={form.nome_contato}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone (opcional)
                </label>
                <input
                  type="tel"
                  name="telefone"
                  value={form.telefone}
                  onChange={handleInputChange}
                  placeholder="(00) 00000-0000"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Número de Pessoas
                </label>
                <select
                  name="num_pessoas"
                  value={form.num_pessoas}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                >
                  {Array.from({ length: 7 }, (_, i) => i + 2).map(num => (
                    <option key={num} value={num}>
                      {num} pessoa{num > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Mesas Disponíveis Agora
              </h3>

              {mesasDisponiveis.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mesasDisponiveis.map(mesa => (
                    <div
                      key={mesa.id}
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                        form.mesa_id === mesa.id
                          ? 'border-amber-600 bg-amber-50'
                          : 'border-gray-300 hover:border-amber-400'
                      }`}
                      onClick={() => setForm(prev => ({ ...prev, mesa_id: mesa.id }))}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold">Mesa {mesa.numero}</span>
                        <span className="text-sm text-gray-600 flex items-center">
                          <Users className="w-4 h-4 mr-1" />
                          {mesa.capacidade}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{mesa.localizacao}</p>
                      <div className="flex items-center text-xs text-green-600">
                        <Clock className="w-3 h-3 mr-1" />
                        Disponível agora
                      </div>
                      {mesa.observacoes && (
                        <p className="text-xs text-amber-600 mt-1">{mesa.observacoes}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">
                    Não há mesas disponíveis no momento para {form.num_pessoas} pessoas.
                  </p>
                  <p className="text-sm text-gray-400">
                    Tente reduzir o número de pessoas ou considere fazer uma reserva.
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading || !form.mesa_id || !form.nome_contato}
                className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-md transition-colors flex items-center space-x-2"
              >
                {loading ? (
                  <>
                    <LoadingSpinner size="sm" />
                    <span>Ocupando Mesa...</span>
                  </>
                ) : (
                  <>
                    <Users className="w-5 h-5" />
                    <span>Ocupar Mesa</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-6"
        >
          <h3 className="font-semibold text-amber-800 mb-3">Dica: Prefere garantir sua mesa?</h3>
          <p className="text-amber-700 mb-4">
            Com uma reserva você tem a garantia de ter sua mesa no horário desejado, 
            sem depender da disponibilidade no momento da chegada.
          </p>
          <a
            href="/reserva"
            className="inline-flex items-center px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 transition-colors"
          >
            Fazer Reserva
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default WalkIn;
