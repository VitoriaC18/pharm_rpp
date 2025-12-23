import type {
  Product,
  CreateProductDTO,
  CreateBatchDTO,
  CreateSaleDTO,
  Client,
  CreateClientDTO,
  Sale,
} from "@/types";

// url de onde o python ta rodando. deixei o link do render pq ja subi o back
const API_URL = "https://pharm-dashboard-api.onrender.com";

// criei esse objeto api pra nao precisar escrever fetch em todo lugar
export const api = {
  // pegando os produtos. o back ja manda os lotes juntos pra eu fazer o fefo
  getProducts: async (): Promise<Product[]> => {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) throw new Error("vish, deu erro ao buscar produtos");
    return response.json();
  },

  // lista de clientes pro select do pdv
  getClients: async (): Promise<Client[]> => {
    const response = await fetch(`${API_URL}/clients`);
    if (!response.ok) throw new Error("erro ao buscar clientes");
    return response.json();
  },

  // historico de vendas pro dashboard
  getSales: async (): Promise<Sale[]> => {
    const response = await fetch(`${API_URL}/sales`);
    // se der erro retorna vazio pro site nao travar tudo
    if (!response.ok) return [];
    return response.json();
  },

  // cadastrar o nome do produto no catalogo
  createProduct: async (
    data: CreateProductDTO
  ): Promise<{ id: number; message: string }> => {
    const response = await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // cadastrando o lote novo que o fornecedor entregou
  addBatch: async (
    productId: number,
    data: CreateBatchDTO
  ): Promise<{ id: number; message: string }> => {
    const response = await fetch(`${API_URL}/products/${productId}/batches`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // finaliza o carrinho. se o back disser que o lote venceu, o erro cai aqui
  createSale: async (
    saleData: CreateSaleDTO
  ): Promise<{ sale_id: number; message: string }> => {
    const response = await fetch(`${API_URL}/sales`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(saleData),
    });

    // se o python barrar a venda (vencimento/estoque), eu pego a mensagem de erro aqui
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "erro ao realizar venda");
    }
    return response.json();
  },

  // salvar cliente novo com documento e tudo
  createClient: async (
    data: CreateClientDTO
  ): Promise<{ id: number; message: string }> => {
    const response = await fetch(`${API_URL}/clients`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error || "erro ao criar cliente");
    }
    return response.json();
  },
};
