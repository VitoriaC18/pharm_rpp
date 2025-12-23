/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect } from "react";
import { api } from "@/services/api";
import type { Client } from "@/types";
import {
  Search,
  Plus,
  User,
  Phone,
  Calendar,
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

// criei essa interface pq no banco so tem nome e cpf, mas no front fica bonito ter mais campos
interface CustomerUI {
  id: number;
  name: string;
  document: string;
  phone: string;
  email: string;
  birthDate: string;
}

export function ClientesScreen() {
  const [customers, setCustomers] = useState<CustomerUI[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerUI | null>(
    null
  );
  const [loading, setLoading] = useState(false);

  // states pra controlar o modal de novo cliente
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    document: "",
    phone: "",
    email: "",
    birthDate: "",
  });

  // rodando assim que a tela abre
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // busca os clientes que estao la no sqlite
      const clientsData = await api.getClients();

      // como o banco é simples, coloquei uns dados fixos pros campos que nao existem la
      const mappedCustomers: CustomerUI[] = clientsData.map(
        (client: Client) => ({
          id: client.id,
          name: client.name,
          document: client.document,
          phone: "(11) 99999-9999",
          email: "contato@email.com",
          birthDate: "01/01/1990",
        })
      );

      setCustomers(mappedCustomers);
    } catch (error) {
      console.error("erro ao carregar:", error);
      alert("nao consegui carregar os clientes. o servidor ta ligado?");
    } finally {
      setLoading(false);
    }
  };

  // funcao pra salvar o cliente novo
  const handleCreateClient = async () => {
    // validação basica pra nao salvar vazio
    if (!formData.name || !formData.document) {
      alert("tem que colocar o nome e o cpf!");
      return;
    }

    try {
      await api.createClient({
        name: formData.name,
        document: formData.document,
      });

      alert("cliente salvo!");
      setIsModalOpen(false); // fecha o modal
      setFormData({
        name: "",
        document: "",
        phone: "",
        email: "",
        birthDate: "",
      }); // limpa tudo
      loadData(); // recarrega a lista pra aparecer o novo
    } catch (err) {
      alert("erro ao criar cliente!");
    }
  };

  // logica da busca: filtra por nome ou cpf
  const filteredData = customers.filter((item) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(searchLower) ||
      (item.document && item.document.includes(searchQuery))
    );
  });

  // pra mostrar as iniciais no circulo (avatar)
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
      {/* parte da esquerda: busca e lista */}
      <div className="flex-1 flex flex-col gap-6">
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
                    Total de Clientes
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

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

              <Button variant="outline" size="icon" onClick={loadData}>
                <RefreshCw
                  className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
                />
              </Button>

              {/* modal de cadastro usando shadcn/ui */}
              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white">
                    <Plus className="w-4 h-4" />
                    Novo Cliente
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Novo Cadastro</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <Label>Nome</Label>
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
                        Salvar
                      </Button>
                    </DialogFooter>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        {/* lista de clientes com scroll */}
        <Card className="flex-1 overflow-hidden">
          <ScrollArea className="h-[calc(100vh-400px)]">
            {loading ? (
              <div className="flex justify-center p-10">
                <Loader2 className="animate-spin" />
              </div>
            ) : (
              <div className="divide-y">
                {filteredData.map((customer) => (
                  <button
                    key={customer.id}
                    onClick={() => setSelectedCustomer(customer)}
                    className={`w-full p-4 flex items-center gap-4 hover:bg-muted/50 ${
                      selectedCustomer?.id === customer.id
                        ? "bg-primary/5 border-l-4 border-l-primary"
                        : ""
                    }`}
                  >
                    <Avatar>
                      <AvatarFallback>
                        {getInitials(customer.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">{customer.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {customer.document}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </ScrollArea>
        </Card>
      </div>

      {/* ficha detalhada na direita */}
      <div className="w-[400px]">
        <Card className="h-full shadow-lg">
          {selectedCustomer ? (
            <div className="p-6 text-center">
              <Avatar className="h-24 w-24 mx-auto mb-4 border-4 border-background shadow">
                <AvatarFallback className="text-2xl">
                  {getInitials(selectedCustomer.name)}
                </AvatarFallback>
              </Avatar>
              <h3 className="font-bold text-xl mb-6">
                {selectedCustomer.name}
              </h3>

              <div className="space-y-4 text-left">
                <div className="p-3 bg-muted/20 rounded-lg flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase">
                      Telefone
                    </p>
                    <p>{selectedCustomer.phone}</p>
                  </div>
                </div>
                <div className="p-3 bg-muted/20 rounded-lg flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase">
                      E-mail
                    </p>
                    <p>{selectedCustomer.email}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-blue-50 text-blue-800 rounded-lg flex gap-2 text-sm">
                <CheckCircle className="w-5 h-5" />
                <p>cliente pronto para comprar remedios controlados (sngpc)</p>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              <p>escolha um cliente pra ver os detalhes</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
