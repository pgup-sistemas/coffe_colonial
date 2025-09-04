import React, { useState, useEffect } from 'react';
import { Mesa } from '../../types';
import LoadingSpinner from '../LoadingSpinner';

interface MesaFormProps {
  mesa: Mesa | null;
  onSave: (mesaData: any) => void;
  onClose: () => void;
  loading: boolean;
}

const MesaForm: React.FC<MesaFormProps> = ({ mesa, onSave, onClose, loading }) => {
  const [formData, setFormData] = useState({
    numero: mesa?.numero || 0,
    capacidade: mesa?.capacidade || 2,
    localizacao: mesa?.localizacao || 'Salão Principal',
    status: mesa?.status || 'livre',
    observacoes: mesa?.observacoes || '',
  });

  useEffect(() => {
    if (mesa) {
      setFormData({
        numero: mesa.numero,
        capacidade: mesa.capacidade,
        localizacao: mesa.localizacao || 'Salão Principal',
        status: mesa.status,
        observacoes: mesa.observacoes || '',
      });
    }
  }, [mesa]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSave = {
        ...formData,
        numero: Number(formData.numero),
        capacidade: Number(formData.capacidade),
    };
    onSave(dataToSave);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Número da Mesa</label>
          <input
            type="number"
            name="numero"
            value={formData.numero}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Capacidade</label>
          <input
            type="number"
            name="capacidade"
            value={formData.capacidade}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Localização</label>
          <input
            type="text"
            name="localizacao"
            value={formData.localizacao}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
          >
            <option value="livre">Livre</option>
            <option value="ocupada">Ocupada</option>
            <option value="reservada">Reservada</option>
            <option value="indisponivel">Indisponível</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
          <textarea
            name="observacoes"
            value={formData.observacoes}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-500 focus:border-amber-500"
          />
        </div>
      </div>
      <div className="mt-6 flex justify-end space-x-3">
        <button
          type="button"
          onClick={onClose}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-md transition-colors"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400 text-white px-4 py-2 rounded-md transition-colors flex items-center"
        >
          {loading && <LoadingSpinner size="sm" className="mr-2" />}
          Salvar
        </button>
      </div>
    </form>
  );
};

export default MesaForm;
