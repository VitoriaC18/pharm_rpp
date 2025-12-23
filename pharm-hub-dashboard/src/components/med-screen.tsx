import { useState, useEffect } from "react";
import { api } from "@/services/api";
import type { Client } from "@/types";
import {
  Search,
  Plus,
  User,
  Phone,
  X,
  RefreshCw,
  CheckCircle,
  Loader2,
  Mail,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";

// usei essa interface pq o banco so tem nome e cpf.
// adicionei telefone e email aqui so pra deixar o layout bonito no tcc
interface CustomerUI {
  id: number;
  name: string;
  document: string;
  phone: string;
  email: string;
  birthDate: string;
}

export function ClientesScreen() {
  // --- guardando as coisas que mudam na tela ---

  // a lista de clientes que vem do python
  const [customers, setCustomers] = useState<CustomerUI[]>([]);

  // o que o usuario escreve na busca
  const [searchQuery, setSearchQuery] = useState("");

  // qual cliente eu cliquei pra ver os detalhes na direita
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerUI | null>(
    null
  );

  // o icone de girar enquanto carrega os dados
  const [loading, setLoading] = useState(false);

  // controles do modal de cadastro
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    document: "",
    phone: "",
    email: "",
    birthDate: "",
  });

  // rodando a busca assim que abre a tela
  useEffect(() => {
    loadData();
  }, []);

  // função que vai lá no python buscar os clientes
  const loadData = async () => {
    setLoading(true);
    try {
      // chama a api que a gente configurou
      const clientsData = await api.getClients();

      // como no sqlite so tem nome e cpf, mapeei o resto com dados fixos
      // so pra preencher os espacos na ficha do cliente
      const mappedCustomers: CustomerUI[] = clientsData.map(
        (client: Client) => ({
          id: client.id,
          name: client.name,
          document: client.document,
          phone: "(11) 98888-7777",
          email: "contato@email.com.br",
          birthDate: "01/01/1990",
        })
      );

      setCustomers(mappedCustomers);
    } catch (error) {
      console.error("erro ao carregar clientes:", error);
      alert("vish, deu erro. o backend python ta ligado?");
    } finally {
      // para de girar o icone de loading
      setLoading(false);
    }
  };

  // salvar o cliente novo no banco
  const handleCreateClient = async () => {
    // validação simples: se nao tiver nome e cpf nem adianta tentar
    if (!formData.name || !formData.document) {
      alert("preenche o nome e o cpf ai!");
      return;
    }

    try {
      // manda pro python salvar no sqlite
      await api.createClient({
        name: formData.name,
        document: formData.document,
      });

      alert("cliente salvo com sucesso!");

      // fecha o modal e limpa o formulario pra proxima vez
      setIsModalOpen(false);
      setFormData({
        name: "",
        document: "",
        phone: "",
        email: "",
        birthDate: "",
      });

      // atualiza a lista pra aparecer o cliente novo na hora
      loadData();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      alert("erro ao criar cliente!");
    }
  };

  // filtrando os clientes conforme a gente digita na busca
  const filteredData = customers.filter((item) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(searchLower) ||
      (item.document && item.document.includes(searchQuery))
    );
  });

  // funcao pra pegar a primeira letra do nome e do sobrenome pro circulo do avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="h-full flex gap-6 p-6">
      {/* --- LADO ESQUERDO: LISTA E BUSCA --- */}
      <div className="flex-1 flex flex-col gap-6">
        {/* card que mostra o total de clientes cadastrados */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-l-4 border-l-primary">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{customers.length}</p>
                  <p className="text-sm text-muted-foreground">
                    Clientes na Base
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* controles de busca e botão de novo cliente */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="procurar por nome ou cpf..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* botão de atualizar a lista caso tenha mudado no banco */}
              <Button variant="outline" size="icon" onClick={loadData}>
                <RefreshCw
                  className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
                />
              </Button>

              {/* modal que abre pra cadastrar cliente novo */}
              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white">
                    <Plus className="w-4 h-4" />
                    Novo Cliente
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Cadastro de Cliente</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <Label>Nome do Paciente</Label>
                      <Input
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>CPF</Label>
                        <Input
                          value={formData.document}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              document: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Nascimento</Label>
                        <Input
                          type="date"
                          value={formData.birthDate}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              birthDate: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        onClick={handleCreateClient}
                        className="bg-emerald-600 text-white"
                      >
                        Salvar no Sistema
                      </Button>
                    </DialogFooter>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        {/* lista onde aparecem todos os clientes cadastrados */}
        <Card className="flex-1 overflow-hidden">
          <CardHeader className="py-4 border-b">
            <CardTitle className="text-lg flex items-center gap-2">
              <User className="w-5 h-5" />
              Lista de Clientes
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[calc(100vh-420px)]">
              {loading ? (
                <div className="flex justify-center items-center p-8">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              ) : (
                <div className="divide-y">
                  {filteredData.map((customer) => (
                    <button
                      key={customer.id}
                      onClick={() => setSelectedCustomer(customer)}
                      className={`w-full p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors text-left ${
                        selectedCustomer?.id === customer.id
                          ? "bg-primary/5 border-l-4 border-l-primary"
                          : ""
                      }`}
                    >
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                          {getInitials(customer.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium truncate">{customer.name}</p>
                        <p className="text-sm text-muted-foreground">
                          CPF: {customer.document || "não tem"}
                        </p>
                      </div>
                      <Badge variant="outline">Ativo</Badge>
                    </button>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* --- LADO DIREITO: FICHA DO CLIENTE SELECIONADO --- */}
      <div className="w-[400px]">
        <Card className="h-full shadow-lg">
          {selectedCustomer ? (
            <>
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Ficha do Paciente</CardTitle>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedCustomer(null)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-col items-center gap-4 mb-8">
                  <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
                    <AvatarFallback className="bg-primary text-white text-3xl font-bold">
                      {getInitials(selectedCustomer.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-center">
                    <h3 className="font-bold text-xl">
                      {selectedCustomer.name}
                    </h3>
                    <Badge className="mt-2">{selectedCustomer.document}</Badge>
                  </div>
                </div>

                {/* informações de contato que a gente simulou no front */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-muted/20 rounded-lg">
                    <Phone className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs font-bold uppercase text-muted-foreground">
                        Telefone
                      </p>
                      <p className="text-sm">{selectedCustomer.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted/20 rounded-lg">
                    <Mail className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs font-bold uppercase text-muted-foreground">
                        E-mail
                      </p>
                      <p className="text-sm">{selectedCustomer.email}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-blue-50 text-blue-800 rounded-lg text-sm flex gap-2">
                  <CheckCircle className="w-5 h-5 shrink-0" />
                  <p>
                    paciente cadastrado e autorizado para comprar remedio
                    controlado.
                  </p>
                </div>
              </CardContent>
            </>
          ) : (
            // mensagem que aparece quando nao tem ninguem selecionado
            <div className="h-full flex items-center justify-center text-center p-6 bg-muted/5 text-muted-foreground">
              <div>
                <User className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>
                  seleciona um cliente ai do lado pra ver a ficha completa dele!
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
