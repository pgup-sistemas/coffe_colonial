import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, MapPin, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';
import { getMesas, addReserva } from '../services/api';
import { Mesa } from '../types';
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
  const [mesas, setMesas] = useState<Mesa[]>([]);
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

  useEffect(() => {
    const fetchMesasDisponiveis = async () => {
      try {
        const allMesas = await getMesas();
        setMesas(allMesas);
      } catch (error) {
        console.error("Failed to fetch mesas:", error);
      }
    };
    fetchMesasDisponiveis();
  }, []);

  const mesasDisponiveis = mesas.filter(mesa => 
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
      [name]: name === 'num_pessoas' || name === 'mesa_id' ? parseInt(value) || null : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.mesa_id) {
        alert("Por favor, selecione uma mesa.");
        return;
    }
    setLoading(true);

    try {
        const horaFim = new Date();
        const [hour, minute] = form.horario_inicio.split(':');
        horaFim.setHours(parseInt(hour) + 2, parseInt(minute));

        const newReserva = {
            codigo: `CF${String(Math.floor(Math.random() * 99999)).padStart(5, '0')}`,
            nome_contato: form.nome_contato,
            telefone: form.telefone,
            email: form.email,
            data_reserva: form.data_reserva,
            horario_inicio: form.horario_inicio,
            horario_fim: horaFim.toTimeString().slice(0, 5),
            num_pessoas: form.num_pessoas,
            mesa_id: form.mesa_id,
            valor_garantia: valorGarantia,
            status: 'pendente' as const,
            observacoes: form.observacoes,
        };
        
        await addReserva(newReserva);
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate payment redirect
        
        alert(`Reserva criada com sucesso! Código: ${newReserva.codigo}\nValor da garantia: R$ ${valorGarantia.toFixed(2)}\nEm um sistema real, você seria redirecionado para o pagamento.`);
        
        setForm({
            nome_contato: '', telefone: '', email: '', data_reserva: '',
            horario_inicio: '', num_pessoas: 2, mesa_id: null, observacoes: ''
        });
        setStep(1);
    } catch (error) {
        console.error("Failed to create reservation:", error);
        alert("Falha ao criar a reserva. Tente novamente.");
    } finally {
        setLoading(false);
    }
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const canProceedToStep2 = form.data_reserva && form.horario_inicio && form.num_pessoas >= 2;
  const canProceedToStep3 = form.mesa_id !== null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Fazer Reserva</h1>
          <p className="text-xl text-gray-600">Reserve sua mesa e garanta sua experiência</p>
        </motion.div>

        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map(s => (
              <React.Fragment key={s}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= s ? 'bg-amber-600 text-white' : 'bg-gray-300 text-gray-600'}`}>{s}</div>
                {s < 3 && <div className={`w-16 h-1 ${step > s ? 'bg-amber-600' : 'bg-gray-300'}`}></div>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
              <h2 className="text-2xl font-semibold mb-6 flex items-center"><Calendar className="w-6 h-6 mr-2" />Data e Horário</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Data da Reserva</label>
                  <input type="date" name="data_reserva" value={form.data_reserva} onChange={handleInputChange} min={minDate.toISOString().split('T')[0]} max={maxDate.toISOString().split('T')[0]} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Horário</label>
                  <select name="horario_inicio" value={form.horario_inicio} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500">
                    <option value="">Selecione</option>
                    {Array.from({ length: 14 }, (_, i) => `${(8 + i).toString().padStart(2, '0')}:00`).map(time => <option key={time} value={time}>{time}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Número de Pessoas</label>
                  <select name="num_pessoas" value={form.num_pessoas} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500">
                    {Array.from({ length: 7 }, (_, i) => i + 2).map(num => <option key={num} value={num}>{num} pessoa{num > 1 ? 's' : ''}</option>)}
                  </select>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <button type="button" onClick={nextStep} disabled={!canProceedToStep2} className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md transition-colors">Próximo</button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
              <h2 className="text-2xl font-semibold mb-6 flex items-center"><MapPin className="w-6 h-6 mr-2" />Escolha sua Mesa</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mesasDisponiveis.map(mesa => (
                  <div key={mesa.id} className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${form.mesa_id === mesa.id ? 'border-amber-600 bg-amber-50' : 'border-gray-300 hover:border-amber-400'}`} onClick={() => handleInputChange({ target: { name: 'mesa_id', value: String(mesa.id) } } as any)}>
                    <div className="flex justify-between items-center mb-2"><span className="font-semibold">Mesa {mesa.numero}</span><span className="text-sm text-gray-600 flex items-center"><Users className="w-4 h-4 mr-1" />{mesa.capacidade}</span></div>
                    <p className="text-sm text-gray-600">{mesa.localizacao}</p>
                    {mesa.observacoes && <p className="text-xs text-amber-600 mt-1">{mesa.observacoes}</p>}
                  </div>
                ))}
              </div>
              {mesasDisponiveis.length === 0 && <div className="text-center py-8"><p className="text-gray-500">Não há mesas disponíveis para {form.num_pessoas} pessoas. Tente outro horário ou data.</p></div>}
              <div className="mt-6 flex justify-between">
                <button type="button" onClick={prevStep} className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-2 rounded-md transition-colors">Anterior</button>
                <button type="button" onClick={nextStep} disabled={!canProceedToStep3} className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md transition-colors">Próximo</button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
              <h2 className="text-2xl font-semibold mb-6 flex items-center"><CreditCard className="w-6 h-6 mr-2" />Dados e Confirmação</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nome Completo</label>
                  <input type="text" name="nome_contato" value={form.nome_contato} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                  <input type="tel" name="telefone" value={form.telefone} onChange={handleInputChange} placeholder="(00) 00000-0000" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
                  <input type="email" name="email" value={form.email} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Observações (opcional)</label>
                  <textarea name="observacoes" value={form.observacoes} onChange={handleInputChange} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500" placeholder="Alguma observação especial..."></textarea>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold mb-3">Resumo da Reserva</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span>Data:</span><span>{new Date(form.data_reserva).toLocaleDateString('pt-BR', {timeZone: 'UTC'})}</span></div>
                  <div className="flex justify-between"><span>Horário:</span><span>{form.horario_inicio}</span></div>
                  <div className="flex justify-between"><span>Mesa:</span><span>{mesas.find(m => m.id === form.mesa_id)?.numero} ({mesas.find(m => m.id === form.mesa_id)?.localizacao})</span></div>
                  <div className="flex justify-between"><span>Pessoas:</span><span>{form.num_pessoas}</span></div>
                  <hr className="my-2" />
                  <div className="flex justify-between font-semibold"><span>Valor da Garantia:</span><span>R$ {valorGarantia.toFixed(2)}</span></div>
                </div>
              </div>
              <div className="mt-6 flex justify-between">
                <button type="button" onClick={prevStep} className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-2 rounded-md transition-colors">Anterior</button>
                <button type="submit" disabled={loading} className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md transition-colors flex items-center space-x-2">
                  {loading ? (<><LoadingSpinner size="sm" /><span>Processando...</span></>) : (<><CreditCard className="w-4 h-4" /><span>Confirmar e Pagar</span></>)}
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
