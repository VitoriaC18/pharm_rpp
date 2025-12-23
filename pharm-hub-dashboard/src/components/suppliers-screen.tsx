import { useState } from "react";
import {
  Search,
  Plus,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// como eu montei o objeto de fornecedor pra caber tudo
interface Supplier {
  id: string;
  name: string;
  cnpj: string;
  contact: string;
  email: string;
  phone: string;
  address: string;
  lastDeliveryStatus: "delivered" | "pending" | "delayed";
  lastDeliveryDate: string;
  totalOrders: number;
  rating: number;
}

// dados de teste pra ver se o layout dos cards ficou bom
const suppliersData: Supplier[] = [
  {
    id: "1",
    name: "Distribuidora Pharma Sul",
    cnpj: "12.345.678/0001-90",
    contact: "Carlos Silva",
    email: "carlos@pharmasul.com.br",
    phone: "(11) 99999-1234",
    address: "Rua das Farmácias, 100 - São Paulo/SP",
    lastDeliveryStatus: "delivered", // entregue
    lastDeliveryDate: "28/11/2024",
    totalOrders: 156,
    rating: 4.8,
  },
  {
    id: "3",
    name: "Saúde & Bem-Estar Distribuidora",
    cnpj: "34.567.890/0001-12",
    contact: "Roberto Lima",
    email: "roberto@saudebemestar.com.br",
    phone: "(21) 97777-9012",
    address: "Rua da Saúde, 250 - Rio de Janeiro/RJ",
    lastDeliveryStatus: "delayed", // atrasado, esse aqui o dr. carlos tem que ligar!
    lastDeliveryDate: "Atrasado (25/11/2024)",
    totalOrders: 45,
    rating: 3.9,
  },
];

export function FornecedoresScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // filtro pra achar a empresa pelo nome ou cnpj rapidinho
  const filteredData = suppliersData.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.cnpj.includes(searchQuery) ||
      item.contact.toLowerCase().includes(searchQuery.toLowerCase());

    if (statusFilter === "all") return matchesSearch;
    return matchesSearch && item.lastDeliveryStatus === statusFilter;
  });

  // função que escolhe o selinho colorido conforme a situação da entrega
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "delivered":
        return (
          <Badge className="bg-success/10 text-success border-success/20 gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Entregue
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-warning/10 text-warning border-warning/20 gap-1">
            <Clock className="w-3 h-3" />
            Pendente
          </Badge>
        );
      case "delayed":
        return (
          <Badge className="bg-destructive/10 text-destructive border-destructive/20 gap-1">
            <AlertCircle className="w-3 h-3" />
            Atrasado
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  // iniciais pro avatar se nao tiver foto
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="h-full flex flex-col gap-6 p-6 overflow-auto">
      {/* cards de resumo lá no topo */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{suppliersData.length}</p>
            <p className="text-sm text-muted-foreground">Total Fornecedores</p>
          </CardContent>
        </Card>
        {/* card de atrasados em vermelho pra chamar atenção */}
        <Card className="border-l-4 border-l-destructive">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-destructive">
              {
                suppliersData.filter((i) => i.lastDeliveryStatus === "delayed")
                  .length
              }
            </p>
            <p className="text-sm text-muted-foreground">Entregas Atrasadas</p>
          </CardContent>
        </Card>
      </div>

      {/* busca e filtros por status */}
      <Card>
        <CardContent className="p-4 flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="buscar fornecedor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={statusFilter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter("all")}
            >
              Todos
            </Button>
            <Button
              variant={statusFilter === "delayed" ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter("delayed")}
            >
              Atrasados
            </Button>
          </div>

          {/* modal de cadastro - usei o dialog do shadcn/ui */}
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-success text-white">
                <Plus className="w-4 h-4" />
                Novo Fornecedor
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Cadastrar Fornecedor</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <Input placeholder="Nome da Empresa" />
                <Input placeholder="CNPJ" />
                <Input placeholder="E-mail" />
                <Input placeholder="Telefone" />
                <Button className="bg-success text-white col-span-2">
                  Salvar Cadastro
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      {/* lista de fornecedores em formato de grid de cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredData.map((supplier) => (
          <Card key={supplier.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {getInitials(supplier.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold">{supplier.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {supplier.cnpj}
                    </p>
                  </div>
                </div>
              </div>

              {/* informações de contato direto no card */}
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  {supplier.phone}
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  {supplier.email}
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4" />
                  {supplier.address}
                </div>
              </div>

              <div className="pt-4 border-t flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">
                    Situação
                  </p>
                  {getStatusBadge(supplier.lastDeliveryStatus)}
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">
                    Pedidos
                  </p>
                  <p className="text-xl font-bold text-primary">
                    {supplier.totalOrders}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
