import { faker } from '@faker-js/faker';
import { Mesa, Categoria, ItemCardapio, Reserva, User } from '../types';

// Configurar faker para português brasileiro
faker.locale = 'pt_BR';

export const mockCategorias: Categoria[] = [
  {
    id: 1,
    nome: 'Café da Manhã',
    descricao: 'Deliciosos pratos para começar bem o dia',
    ativa: true,
    ordem: 1,
    created_at: '2024-01-01T10:00:00Z'
  },
  {
    id: 2,
    nome: 'Salgados',
    descricao: 'Salgados frescos e saborosos',
    ativa: true,
    ordem: 2,
    created_at: '2024-01-01T10:00:00Z'
  },
  {
    id: 3,
    nome: 'Doces',
    descricao: 'Doces artesanais irresistíveis',
    ativa: true,
    ordem: 3,
    created_at: '2024-01-01T10:00:00Z'
  },
  {
    id: 4,
    nome: 'Bebidas',
    descricao: 'Cafés, sucos e bebidas especiais',
    ativa: true,
    ordem: 4,
    created_at: '2024-01-01T10:00:00Z'
  }
];

export const mockItensCardapio: ItemCardapio[] = [
  // Café da Manhã
  {
    id: 1,
    nome: 'Café Colonial Completo',
    descricao: 'Café, pães variados, frios, geleias, queijo colonial, ovos, frutas da época',
    preco: 35.90,
    categoria_id: 1,
    categoria: mockCategorias[0],
    disponivel: true,
    imagem_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&h=300',
    tempo_preparo: 15,
    created_at: '2024-01-01T10:00:00Z'
  },
  {
    id: 2,
    nome: 'Pão na Chapa com Linguiça',
    descricao: 'Pão francês na chapa com linguiça artesanal e queijo',
    preco: 18.50,
    categoria_id: 1,
    categoria: mockCategorias[0],
    disponivel: true,
    imagem_url: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=400&h=300',
    tempo_preparo: 10,
    created_at: '2024-01-01T10:00:00Z'
  },
  // Salgados
  {
    id: 3,
    nome: 'Pastel de Queijo',
    descricao: 'Pastel frito na hora com queijo colonial derretido',
    preco: 8.90,
    categoria_id: 2,
    categoria: mockCategorias[1],
    disponivel: true,
    imagem_url: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=400&h=300',
    tempo_preparo: 8,
    created_at: '2024-01-01T10:00:00Z'
  },
  {
    id: 4,
    nome: 'Coxinha de Frango',
    descricao: 'Coxinha tradicional com frango desfiado e catupiry',
    preco: 7.50,
    categoria_id: 2,
    categoria: mockCategorias[1],
    disponivel: true,
    imagem_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&h=300',
    tempo_preparo: 5,
    created_at: '2024-01-01T10:00:00Z'
  },
  // Doces
  {
    id: 5,
    nome: 'Torta de Banana',
    descricao: 'Torta artesanal de banana com canela e açúcar cristal',
    preco: 12.90,
    categoria_id: 3,
    categoria: mockCategorias[2],
    disponivel: true,
    imagem_url: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=400&h=300',
    tempo_preparo: 3,
    created_at: '2024-01-01T10:00:00Z'
  },
  {
    id: 6,
    nome: 'Pudim de Leite',
    descricao: 'Pudim caseiro cremoso com calda de caramelo',
    preco: 9.90,
    categoria_id: 3,
    categoria: mockCategorias[2],
    disponivel: true,
    imagem_url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=400&h=300',
    tempo_preparo: 2,
    created_at: '2024-01-01T10:00:00Z'
  },
  // Bebidas
  {
    id: 7,
    nome: 'Café Expresso',
    descricao: 'Café expresso encorpado e aromático',
    preco: 4.50,
    categoria_id: 4,
    categoria: mockCategorias[3],
    disponivel: true,
    imagem_url: 'https://images.unsplash.com/photo-1510707577091-a855c85455e9?auto=format&fit=crop&w=400&h=300',
    tempo_preparo: 3,
    created_at: '2024-01-01T10:00:00Z'
  },
  {
    id: 8,
    nome: 'Suco de Laranja Natural',
    descricao: 'Suco de laranja natural coado na hora',
    preco: 8.90,
    categoria_id: 4,
    categoria: mockCategorias[3],
    disponivel: true,
    imagem_url: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=400&h=300',
    tempo_preparo: 5,
    created_at: '2024-01-01T10:00:00Z'
  }
];

export const mockMesas: Mesa[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  numero: i + 1,
  capacidade: [2, 4, 6, 8][Math.floor(Math.random() * 4)],
  localizacao: ['Salão Principal', 'Varanda', 'Jardim'][Math.floor(Math.random() * 3)],
  disponivel: true,
  status: ['livre', 'ocupada', 'reservada'][Math.floor(Math.random() * 3)] as Mesa['status'],
  observacoes: Math.random() > 0.7 ? 'Vista para o jardim' : undefined,
  created_at: faker.date.past().toISOString()
}));

export const mockReservas: Reserva[] = Array.from({ length: 20 }, (_, i) => {
  const mesa = mockMesas[Math.floor(Math.random() * mockMesas.length)];
  const dataReserva = faker.date.future();
  const horaInicio = faker.date.between({
    from: new Date(dataReserva.setHours(8, 0, 0)),
    to: new Date(dataReserva.setHours(20, 0, 0))
  });
  const horaFim = new Date(horaInicio.getTime() + 2 * 60 * 60 * 1000); // 2 horas depois
  
  return {
    id: i + 1,
    codigo: `CF${String(i + 1).padStart(4, '0')}`,
    nome_contato: faker.person.fullName(),
    telefone: faker.phone.number('(##) #####-####'),
    email: faker.internet.email(),
    data_reserva: dataReserva.toISOString().split('T')[0],
    horario_inicio: horaInicio.toTimeString().slice(0, 5),
    horario_fim: horaFim.toTimeString().slice(0, 5),
    num_pessoas: faker.number.int({ min: 2, max: mesa.capacidade }),
    mesa_id: mesa.id,
    mesa,
    valor_garantia: parseFloat((faker.number.int({ min: 2, max: mesa.capacidade }) * 10).toFixed(2)),
    status: ['pendente', 'confirmada', 'cancelada', 'finalizada'][Math.floor(Math.random() * 4)] as Reserva['status'],
    stripe_payment_id: faker.string.alphanumeric(27),
    observacoes: Math.random() > 0.8 ? faker.lorem.sentence() : undefined,
    created_at: faker.date.past().toISOString()
  };
});

export const mockUsers: User[] = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@cafecolonial.com',
    role: 'admin',
    ativo: true,
    created_at: '2024-01-01T10:00:00Z'
  },
  {
    id: 2,
    username: 'manager',
    email: 'manager@cafecolonial.com',
    role: 'manager',
    ativo: true,
    created_at: '2024-01-01T10:00:00Z'
  },
  {
    id: 3,
    username: 'funcionario1',
    email: 'funcionario1@cafecolonial.com',
    role: 'staff',
    ativo: true,
    created_at: '2024-01-01T10:00:00Z'
  }
];
