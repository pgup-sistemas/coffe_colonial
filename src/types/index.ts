import { Database } from './supabase';

export type Mesa = Omit<Database['public']['Tables']['mesas']['Row'], 'status'> & {
  disponivel: boolean;
  status: Database['public']['Enums']['mesa_status'];
};

export type Categoria = Database['public']['Tables']['categorias']['Row'];

export type ItemCardapio = Omit<Database['public']['Tables']['itens_cardapio']['Row'], 'categoria_id'> & {
  categoria_id: number;
  categoria?: Categoria;
};

export type Reserva = Omit<Database['public']['Tables']['reservas']['Row'], 'mesa_id'> & {
  mesa_id: number;
  mesa?: Mesa;
};

export type User = {
  id: string;
  username: string;
  email: string;
  role: Database['public']['Enums']['user_role'];
  ativo: boolean;
  created_at: string;
};

export interface CartItem {
  item: ItemCardapio;
  quantidade: number;
}
