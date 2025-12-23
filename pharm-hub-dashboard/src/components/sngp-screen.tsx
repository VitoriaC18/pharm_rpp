import { useState } from "react";
import {
  FileText,
  CheckCircle,
  AlertTriangle,
  History,
  Shield,
  FileCode,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// aqui eu defini como cada linha da tabela de remedio controlado tem que ser
interface Movement {
  id: string;
  date: string;
  time: string;
  type: "entrada" | "saida";
  product: string;
  lot: string;
  quantity: number;
  prescription?: string; // receita so tem se for saida
  prescriber?: string; // medico que receitou
  patient?: string;
  operator: string;
  status: "ok" | "pending" | "divergence";
}

// dados de teste pra ver se o sngpc ta funcionando
const movements: Movement[] = [
  {
    id: "1",
    date: "28/11/2024",
    time: "14:32",
    type: "saida",
    product: "Rivotril 2mg - 20 comp",
    lot: "LT2024-078",
    quantity: 1,
    prescription: "REC-2024-1892",
    prescriber: "Dr. Carlos Silva - CRM 12345",
    patient: "Maria Santos",
    operator: "João Operador",
    status: "ok",
  },
  {
    id: "4",
    date: "27/11/2024",
    time: "09:20",
    type: "saida",
    product: "Lexotan 6mg - 20 comp",
    lot: "LT2024-234",
    quantity: 1,
    prescription: "REC-2024-1889",
    prescriber: "Dr. Roberto Lima - CRM 98765",
    patient: "Ana Paula Souza",
    operator: "João Operador",
    status: "divergence", // aqui deu erro, talvez o lote nao bate
  },
];

const complianceStats = {
  totalMovements: 156,
  pendingSync: 3,
  divergences: 1,
  lastSync: "28/11/2024 às 14:00",
};

export function SNGPCScreen() {
  //const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("movements");

  // essa função coloca o selinho colorido na tabela
  const getStatusBadge = (status: Movement["status"]) => {
    switch (status) {
      case "ok":
        return (
          <Badge className="bg-success/10 text-success">
            <CheckCircle className="w-3 h-3 mr-1" /> Sincronizado
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-warning/10 text-warning">
            <History className="w-3 h-3 mr-1" /> Pendente
          </Badge>
        );
      case "divergence":
        return (
          <Badge variant="destructive">
            <AlertTriangle className="w-3 h-3 mr-1" /> Divergência
          </Badge>
        );
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 p-6">
      {/* titulo da tela com icone de escudo pra passar segurança */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            SNGPC - Conformidade Regulatória
          </h1>
          <p className="text-muted-foreground mt-1">
            Sistema Nacional de Gerenciamento de Produtos Controlados (ANVISA)
          </p>
        </div>
        <div className="flex gap-2">
          {/* botão principal que o farmaceutico usa pra mandar os dados pro governo */}
          <Button className="gap-2 bg-primary">
            <FileCode className="w-4 h-4" />
            Gerar XML
          </Button>
        </div>
      </div>

      {/* cards de estatisticas pra ver o resumo rapido */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Movimentações</p>
            <p className="text-2xl font-bold">
              {complianceStats.totalMovements}
            </p>
          </CardContent>
        </Card>
        {/* card de divergencia fica em destaque pra ninguem esquecer de arrumar */}
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Divergências</p>
            <p className="text-2xl font-bold text-destructive">
              {complianceStats.divergences}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* abas pra organizar o historico e o inventario */}
      <Card className="flex-1 overflow-hidden">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="h-full flex flex-col"
        >
          <CardHeader className="py-0 pt-4 border-b">
            <TabsList className="bg-transparent border-b-0 p-0 h-auto gap-4">
              <TabsTrigger value="movements" className="px-4 pb-3">
                <History className="w-4 h-4 mr-2" />
                Histórico de Movimentações
              </TabsTrigger>
              <TabsTrigger value="inventory" className="px-4 pb-3">
                <FileText className="w-4 h-4 mr-2" />
                Inventário Atual
              </TabsTrigger>
            </TabsList>
          </CardHeader>

          <TabsContent value="movements" className="flex-1 m-0 overflow-hidden">
            <div className="overflow-auto h-full">
              {/* tabela com os dados que a gente definiu lá em cima */}
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Data/Hora</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Produto</TableHead>
                    <TableHead>Lote</TableHead>
                    <TableHead className="text-center">Qtd</TableHead>
                    <TableHead>Prescritor/Paciente</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {movements.map((mov) => (
                    <TableRow
                      key={mov.id}
                      className={
                        mov.status === "divergence" ? "bg-destructive/5" : ""
                      }
                    >
                      <TableCell>
                        <p className="font-medium">{mov.date}</p>
                        <p className="text-xs text-muted-foreground">
                          {mov.time}
                        </p>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            mov.type === "entrada" ? "default" : "secondary"
                          }
                        >
                          {mov.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">
                        {mov.product}
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        {mov.lot}
                      </TableCell>
                      <TableCell className="text-center">
                        {mov.quantity}
                      </TableCell>
                      <TableCell>
                        <p className="text-xs font-bold">{mov.prescriber}</p>
                        <p className="text-xs text-muted-foreground">
                          {mov.patient}
                        </p>
                      </TableCell>
                      <TableCell className="text-center">
                        {getStatusBadge(mov.status)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
