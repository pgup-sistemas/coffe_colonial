import { supabase } from '../lib/supabaseClient';
import { Mesa, ItemCardapio, Categoria, Reserva } from '../types';
import { Database } from '../types/supabase';

type MesaInsert = Database['public']['Tables']['mesas']['Insert'];
type MesaUpdate = Database['public']['Tables']['mesas']['Update'];
type ReservaInsert = Database['public']['Tables']['reservas']['Insert'];

// --- Mesas ---
export const getMesas = async (): Promise<Mesa[]> => {
  const { data, error } = await supabase.from('mesas').select('*').order('numero', { ascending: true });
  if (error) throw new Error(error.message);
  // O status 'livre' implica que está disponível. Adicionamos a propriedade para compatibilidade.
  return data.map(m => ({ ...m, disponivel: m.status === 'livre' }));
};

export const addMesa = async (newMesaData: MesaInsert): Promise<Mesa> => {
  const { data, error } = await supabase.from('mesas').insert(newMesaData).select().single();
  if (error) throw new Error(error.message);
  return { ...data, disponivel: data.status === 'livre' };
};

export const updateMesa = async (mesaId: number, updatedMesaData: MesaUpdate): Promise<Mesa> => {
  const { data, error } = await supabase.from('mesas').update(updatedMesaData).eq('id', mesaId).select().single();
  if (error) throw new Error(error.message);
  return { ...data, disponivel: data.status === 'livre' };
};

export const deleteMesa = async (mesaId: number): Promise<{ success: boolean }> => {
  const { error } = await supabase.from('mesas').delete().eq('id', mesaId);
  if (error) throw new Error(error.message);
  return { success: true };
};

// --- Cardápio ---
export const getItensCardapio = async (): Promise<ItemCardapio[]> => {
  const { data, error } = await supabase.from('itens_cardapio').select('*, categorias(*)');
  if (error) throw new Error(error.message);
  
  return data.map(item => ({
    ...item,
    preco: item.preco,
    categoria: item.categorias as Categoria,
  })) as ItemCardapio[];
};

export const getCategorias = async (): Promise<Categoria[]> => {
  const { data, error } = await supabase.from('categorias').select('*').order('ordem');
  if (error) throw new Error(error.message);
  return data;
};

// --- Reservas ---
export const getReservas = async (): Promise<Reserva[]> => {
  const { data, error } = await supabase.from('reservas').select('*, mesas(*)');
  if (error) throw new Error(error.message);
  return data.map(r => ({
    ...r,
    mesa: r.mesas ? { ...r.mesas, disponivel: r.mesas.status === 'livre' } : undefined
  })) as unknown as Reserva[];
};

export const addReserva = async (newReservaData: ReservaInsert): Promise<Reserva> => {
    const { data, error } = await supabase.from('reservas').insert(newReservaData).select().single();
    if (error) throw new Error(error.message);
    return data as unknown as Reserva;
};
