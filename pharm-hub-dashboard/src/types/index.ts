export interface Batch {
  id: number;
  lot: string; // O backend manda como lot na rota list_products
  expiry: string; // Vem como string 
  qty: number; // Quantidade disponível no lote
}

export interface Product {
  id: number;
  name: string;
  price: number;
  ean?: string; // Pode ser opcional/null
  min_stock: number;
  max_stock: number;
  batches: Batch[]; // Array de lotes associados a esse produto
}

export interface Client {
  id: number;
  name: string;
  document: string;
}

// --- Tipos para ENVIO API ---

export interface CreateProductDTO {
  name: string;
  ean: string;
  price: number;
  min_stock?: number;
  max_stock?: number;
}

export interface CreateBatchDTO {
  lot_number: string;
  expiry_date: string; // Formato data dos estados unidos pq ta em ingles 
  quantity: number;
}

export interface SaleItemDTO {
  batch_id: number; // O ID do lote 
  quantity: number;
}

export interface CreateSaleDTO {
  user_id: number;
  client_id?: number | null;
  items: SaleItemDTO[];
}

// --- Tipos da Aplicação  ---

export interface CartItem {
  id: string; // ID único para o item no carrinho
  tempId: string; // ID temporário para a lista  
  productId: number;
  batchId: number; // Necessário para finalizar a venda
  name: string;
  price: number;
  quantity: number;
  lotName: string; // Para exibir na tabela
  expiry: string; // Para exibir o alerta de validade
  daysToExpiry: number; // Calculado no front para a cor do Badge
}

export interface Client {
  id: number;
  name: string;
  document: string;
}

export interface Sale {
  id: number;
  client_id: number | null;
  total: number;
  date: string;       // O Python manda data como string ISO
  products: string[]; // Lista de nomes formatados
  lot: string;
}

export interface CustomerUI extends Client {
  // Campos visuais
  phone: string;
  email: string;
  birthDate: string;
  
  // Campos calculados
  totalPurchases: number;
  totalSpent: number;
  lastPurchase: string;
  purchases: Sale[]; 
}

export interface CreateClientDTO {
  name: string;
  document: string;
}