import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Coffee, Users, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { Mesa } from '../../types';
import { getMesas, addMesa, updateMesa, deleteMesa } from '../../services/api';
import Modal from '../../components/Modal';
import MesaForm from '../../components/admin/MesaForm';
import LoadingSpinner from '../../components/LoadingSpinner';

const Mesas: React.FC = () => {
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMesa, setSelectedMesa] = useState<Mesa | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    fetchMesas();
  }, []);

  const fetchMesas = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMesas();
      setMesas(data);
    } catch (error: any) {
      console.error("Failed to fetch mesas:", error);
      setError("Falha ao carregar as mesas. Tente novamente mais tarde.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (mesa: Mesa | null = null) => {
    setSelectedMesa(mesa);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMesa(null);
  };

  const handleSaveMesa = async (formData: any) => {
    setFormLoading(true);
    try {
      if (selectedMesa) {
        await updateMesa(selectedMesa.id, formData);
      } else {
        await addMesa(formData);
      }
      fetchMesas();
      handleCloseModal();
    } catch (error) {
      console.error("Failed to save mesa:", error);
      alert("Falha ao salvar a mesa.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteMesa = async (mesaId: number) => {
    if (window.confirm("Tem certeza que deseja excluir esta mesa?")) {
      try {
        await deleteMesa(mesaId);
        fetchMesas();
      } catch (error) {
        console.error("Failed to delete mesa:", error);
        alert("Falha ao excluir a mesa.");
      }
    }
  };

  const getStatusColor = (status: Mesa['status']) => {
    switch (status) {
      case 'livre': return 'bg-green-100 text-green-800';
      case 'ocupada': return 'bg-red-100 text-red-800';
      case 'reservada': return 'bg-yellow-100 text-yellow-800';
      case 'indisponivel': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Gestão de Mesas</h1>
        <button
          onClick={() => handleOpenModal()}
          className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-md flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Adicionar Mesa</span>
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
          <strong className="font-bold">Erro: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Número</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Capacidade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Localização</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {mesas.map((mesa, index) => (
              <motion.tr
                key={mesa.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Coffee className="w-5 h-5 text-amber-600 mr-2" />
                    <span className="font-semibold">{mesa.numero}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Users className="w-5 h-5 text-gray-500 mr-2" />
                    <span>{mesa.capacidade}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 text-gray-500 mr-2" />
                    <span>{mesa.localizacao}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(mesa.status)}`}>
                    {mesa.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button onClick={() => handleOpenModal(mesa)} className="text-blue-600 hover:text-blue-900 p-1">
                      <Edit className="w-5 h-5" />
                    </button>
                    <button onClick={() => handleDeleteMesa(mesa.id)} className="text-red-600 hover:text-red-900 p-1">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={selectedMesa ? 'Editar Mesa' : 'Adicionar Nova Mesa'}
      >
        <MesaForm
          mesa={selectedMesa}
          onSave={handleSaveMesa}
          onClose={handleCloseModal}
          loading={formLoading}
        />
      </Modal>
    </div>
  );
};

export default Mesas;
