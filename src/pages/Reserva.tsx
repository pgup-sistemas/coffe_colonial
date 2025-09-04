import React, { useState } from 'react';
import { Calendar, Clock, Users, MapPin, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockMesas } from '../data/mockData';
import LoadingSpinner from '../components/LoadingSpinner';

interface ReservaForm {
  nome_contato: string;
  telefone: string;
  email: string;
  data_reserva: string;
  horario_inicio: string;
  num_pessoas: number;
  mesa_id: number | null;
  observacoes: string;
}

const Reserva: React.FC = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<ReservaForm>({
    nome_contato: '',
    telefone: '',
    email: '',
    data_reserva: '',
    horario_inicio: '',
    num_pessoas: 2,
    mesa_id: null,
    observacoes: ''
  });

  const mesasDisponiveis = mockMesas.filter(mesa => 
    mesa.disponivel && 
    mesa.status === 'livre' && 
    mesa.capacidade >= form.num_pessoas
  );

  const valorGarantia = form.num_pessoas * 10;
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simular redirecionamento para pagamento
    alert(`Reserva criada! Código: CF${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}\nValor da garantia: R$ ${valorGarantia.toFixed(2)}\nRedirecionando para pagamento...`);
    
    setLoading(false);
    
    // Reset form
    setForm({
      nome_contato: '',
      telefone: '',
      email: '',
      data_reserva: '',
      horario_inicio: '',
      num_pessoas: 2,
      mesa_id: null,
      observacoes: ''
    });
    setStep(1);
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const canProceedToStep2 = form.data_reserva && form.horario_inicio && form.num_pessoas >= 2;
  const canProceedToStep3 = form.mesa_id !== null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Fazer Reserva</h1>
          <p className="text-xl text-gray-600">Reserve sua mesa e garante sua experiência</p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= stepNumber ? 'bg-amber-600 text-white' : 'bg-gray-300 text-gray-600'
                }`}>
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div className={`w-16 h-1 mx-2 ${
                    step > stepNumber ? 'bg-amber-600' : 'bg-gray-300'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
          {/* Step 1: Data, Hora e Pessoas */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-2" />
                Data e Horário
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data da Reserva
                  </label>
                  <input
                    type="date"
                    name="data_reserva"
                    value={form.data_reserva}
                    onChange={handleInputChange}
                    min={minDate.toISOString().split('T')[0]}
                    max={maxDate.toISOString().split('T')[0]}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Horário
                  </label>
                  <select
                    name="horario_inicio"
                    value={form.horario_inicio}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                  >
                    <option value="">Selecione</option>
                    {Array.from({ length: 14 }, (_, i) => {
                      const hour = 8 + i;
                      const time = `${hour.toString().padStart(2, '0')}:00`;
                      return (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      );
                    })}
                  </select>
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

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!canProceedToStep2}
                  className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md transition-colors"
                >
                  Próximo
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Seleção de Mesa */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <MapPin className="w-6 h-6 mr-2" />
                Escolha sua Mesa
              </h2>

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
                    <p className="text-sm text-gray-600">{mesa.localizacao}</p>
                    {mesa.observacoes && (
                      <p className="text-xs text-amber-600 mt-1">{mesa.observacoes}</p>
                    )}
                  </div>
                ))}
              </div>

              {mesasDisponiveis.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-500">
                    Não há mesas disponíveis para {form.num_pessoas} pessoas na data selecionada.
                    Tente outro horário ou reduza o número de pessoas.
                  </p>
                </div>
              )}

              <div className="mt-6 flex justify-between">
                <button
                  type="button"
                  onClick={prevStep}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-2 rounded-md transition-colors"
                >
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!canProceedToStep3}
                  className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md transition-colors"
                >
                  Próximo
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Dados de Contato e Confirmação */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <CreditCard className="w-6 h-6 mr-2" />
                Dados de Contato
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    name="nome_contato"
                    value={form.nome_contato}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    name="telefone"
                    value={form.telefone}
                    onChange={handleInputChange}
                    placeholder="(00) 00000-0000"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Observações (opcional)
                  </label>
                  <textarea
                    name="observacoes"
                    value={form.observacoes}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
                    placeholder="Alguma observação especial para sua reserva..."
                  />
                </div>
              </div>

              {/* Resumo da Reserva */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold mb-3">Resumo da Reserva</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Data:</span>
                    <span>{new Date(form.data_reserva).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Horário:</span>
                    <span>{form.horario_inicio} - {form.horario_inicio.split(':')[0]}:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mesa:</span>
                    <span>{mockMesas.find(m => m.id === form.mesa_id)?.numero} ({mockMesas.find(m => m.id === form.mesa_id)?.localizacao})</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pessoas:</span>
                    <span>{form.num_pessoas}</span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between font-semibold">
                    <span>Valor da Garantia:</span>
                    <span>R$ {valorGarantia.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-blue-800 mb-2">Informações Importantes:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• O valor da garantia será cobrado no cartão de crédito</li>
                  <li>• Cancelamento gratuito até 24 horas antes</li>
                  <li>• Duração padrão da mesa: 2 horas</li>
                  <li>• Confirmação será enviada por WhatsApp</li>
                </ul>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={prevStep}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-2 rounded-md transition-colors"
                >
                  Anterior
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md transition-colors flex items-center space-x-2"
                >
                  {loading ? (
                    <>
                      <LoadingSpinner size="sm" />
                      <span>Processando...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      <span>Confirmar e Pagar</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Reserva;
