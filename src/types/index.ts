export interface Mesa {
  id: number;
  numero: number;
  capacidade: number;
  localizacao: string;
  disponivel: boolean;
  status: 'livre' | 'ocupada' | 'reservada' | 'indisponivel';
  observacoes?: string;
  created_at: string;
}

export interface Categoria {
  id: number;
  nome: string;
  descricao: string;
  ativa: boolean;
  ordem: number;
  created_at: string;
}

export interface ItemCardapio {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  categoria_id: number;
  categoria?: Categoria;
  disponivel: boolean;
  imagem_url: string;
  tempo_preparo: number;
  created_at: string;
}

export interface Reserva {
  id: number;
  codigo: string;
  nome_contato: string;
  telefone: string;
  email: string;
  data_reserva: string;
  horario_inicio: string;
  horario_fim: string;
  num_pessoas: number;
  mesa_id: number;
  mesa?: Mesa;
  valor_garantia: number;
  status: 'pendente' | 'confirmada' | 'cancelada' | 'finalizada';
  stripe_payment_id?: string;
  observacoes?: string;
  created_at: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'manager' | 'staff';
  ativo: boolean;
  created_at: string;
}

export interface CartItem {
  item: ItemCardapio;
  quantidade: number;
}
