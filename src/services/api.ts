import { mockMesas, mockItensCardapio, mockCategorias, mockReservas } from '../data/mockData';
import { Mesa, ItemCardapio, Categoria, Reserva } from '../types';

// NOTE: This is a temporary API layer using mock data.
// Once Supabase is connected, these functions will be updated
// to fetch data from the Supabase client.

export const getMesas = async (): Promise<Mesa[]> => {
  // Replace with Supabase call:
  // const { data, error } = await supabase.from('mesas').select('*');
  // if (error) throw error;
  // return data;
  return Promise.resolve(mockMesas);
};

export const getItensCardapio = async (): Promise<ItemCardapio[]> => {
  return Promise.resolve(mockItensCardapio);
};

export const getCategorias = async (): Promise<Categoria[]> => {
  return Promise.resolve(mockCategorias);
};

export const getReservas = async (): Promise<Reserva[]> => {
  return Promise.resolve(mockReservas);
};

// Example of a CRUD operation for Mesas
export const addMesa = async (newMesaData: Omit<Mesa, 'id' | 'created_at'>): Promise<Mesa> => {
  console.log("Adding new mesa (mock):", newMesaData);
  const newMesa: Mesa = {
    id: Math.max(...mockMesas.map(m => m.id)) + 1,
    ...newMesaData,
    created_at: new Date().toISOString(),
  };
  mockMesas.push(newMesa);
  return Promise.resolve(newMesa);
};

export const updateMesa = async (mesaId: number, updatedMesaData: Partial<Mesa>): Promise<Mesa> => {
  console.log(`Updating mesa ${mesaId} (mock):`, updatedMesaData);
  const mesaIndex = mockMesas.findIndex(m => m.id === mesaId);
  if (mesaIndex === -1) throw new Error("Mesa not found");
  
  const updatedMesa = { ...mockMesas[mesaIndex], ...updatedMesaData };
  mockMesas[mesaIndex] = updatedMesa;
  return Promise.resolve(updatedMesa);
};

export const deleteMesa = async (mesaId: number): Promise<{ success: boolean }> => {
  console.log(`Deleting mesa ${mesaId} (mock)`);
  const mesaIndex = mockMesas.findIndex(m => m.id === mesaId);
  if (mesaIndex === -1) throw new Error("Mesa not found");
  
  mockMesas.splice(mesaIndex, 1);
  return Promise.resolve({ success: true });
};
