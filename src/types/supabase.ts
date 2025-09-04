export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      categorias: {
        Row: {
          ativa: boolean
          created_at: string
          descricao: string | null
          id: number
          nome: string
          ordem: number | null
        }
        Insert: {
          ativa?: boolean
          created_at?: string
          descricao?: string | null
          id?: number
          nome: string
          ordem?: number | null
        }
        Update: {
          ativa?: boolean
          created_at?: string
          descricao?: string | null
          id?: number
          nome?: string
          ordem?: number | null
        }
        Relationships: []
      }
      itens_cardapio: {
        Row: {
          categoria_id: number | null
          created_at: string
          descricao: string | null
          disponivel: boolean
          id: number
          imagem_url: string | null
          nome: string
          preco: number
          tempo_preparo: number | null
        }
        Insert: {
          categoria_id?: number | null
          created_at?: string
          descricao?: string | null
          disponivel?: boolean
          id?: number
          imagem_url?: string | null
          nome: string
          preco: number
          tempo_preparo?: number | null
        }
        Update: {
          categoria_id?: number | null
          created_at?: string
          descricao?: string | null
          disponivel?: boolean
          id?: number
          imagem_url?: string | null
          nome?: string
          preco?: number
          tempo_preparo?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "itens_cardapio_categoria_id_fkey"
            columns: ["categoria_id"]
            referencedRelation: "categorias"
            referencedColumns: ["id"]
          }
        ]
      }
      mesas: {
        Row: {
          capacidade: number
          created_at: string
          id: number
          localizacao: string | null
          numero: number
          observacoes: string | null
          status: Database["public"]["Enums"]["mesa_status"]
        }
        Insert: {
          capacidade: number
          created_at?: string
          id?: number
          localizacao?: string | null
          numero: number
          observacoes?: string | null
          status?: Database["public"]["Enums"]["mesa_status"]
        }
        Update: {
          capacidade?: number
          created_at?: string
          id?: number
          localizacao?: string | null
          numero?: number
          observacoes?: string | null
          status?: Database["public"]["Enums"]["mesa_status"]
        }
        Relationships: []
      }
      profiles: {
        Row: {
          ativo: boolean
          id: string
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string | null
          username: string | null
        }
        Insert: {
          ativo?: boolean
          id: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          ativo?: boolean
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string | null
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey"
            columns: ["id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      reservas: {
        Row: {
          codigo: string
          created_at: string
          data_reserva: string
          email: string
          horario_fim: string
          horario_inicio: string
          id: number
          mesa_id: number | null
          nome_contato: string
          num_pessoas: number
          observacoes: string | null
          status: Database["public"]["Enums"]["reserva_status"]
          stripe_payment_id: string | null
          telefone: string
          user_id: string | null
          valor_garantia: number | null
        }
        Insert: {
          codigo: string
          created_at?: string
          data_reserva: string
          email: string
          horario_fim: string
          horario_inicio: string
          id?: number
          mesa_id?: number | null
          nome_contato: string
          num_pessoas: number
          observacoes?: string | null
          status?: Database["public"]["Enums"]["reserva_status"]
          stripe_payment_id?: string | null
          telefone: string
          user_id?: string | null
          valor_garantia?: number | null
        }
        Update: {
          codigo?: string
          created_at?: string
          data_reserva?: string
          email?: string
          horario_fim?: string
          horario_inicio?: string
          id?: number
          mesa_id?: number | null
          nome_contato?: string
          num_pessoas?: number
          observacoes?: string | null
          status?: Database["public"]["Enums"]["reserva_status"]
          stripe_payment_id?: string | null
          telefone?: string
          user_id?: string | null
          valor_garantia?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "reservas_mesa_id_fkey"
            columns: ["mesa_id"]
            referencedRelation: "mesas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reservas_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_role: {
        Args: {
          user_id: string
        }
        Returns: Database["public"]["Enums"]["user_role"]
      }
    }
    Enums: {
      mesa_status: "livre" | "ocupada" | "reservada" | "indisponivel"
      reserva_status: "pendente" | "confirmada" | "cancelada" | "finalizada"
      user_role: "admin" | "manager" | "staff"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
