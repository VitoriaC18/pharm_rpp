/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect } from "react";
import { api } from "@/services/api"; 
import type { Product } from "@/types"; 
import {
  Search,
  Plus,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React from "react";

// como eu quero que cada linha da minha tabela apareça
interface StockItem {
  id: string;
  product: string;
  category: string;
  lot: string;
  quantity: number;
  minStock: number;
  expiry: string;
  daysToExpiry: number;
  status: "critical" | "warning" | "regular" | "expired";
}

const filterOptions = [
  { label: "Todos", value: "all" },
  { label: "Próximos a Vencer", value: "expiring" },
  { label: "Estoque Mínimo", value: "low-stock" },
  { label: "Vencidos", value: "expired" },
];

export function EstoqueScreen() {
  // --- estados pra controlar a tela ---

  const [stockData, setStockData] = useState<StockItem[]>([]); // lista prontinha pra tabela
  const [rawProducts, setRawProducts] = useState<Product[]>([]); // produtos crus pro select do modal
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  // campos do formulario de nova entrada
  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);
  const [entryForm, setEntryForm] = useState({
    productId: "",
    lot_number: "",
    expiry_date: "",
    quantity: "",
  });

  // funcao principal que carrega tudo e faz os calculos de data
  async function loadData() {
    // pegando os produtos la do servidor python
    const products = await api.getProducts();
    const flatList: StockItem[] = [];

    // aqui eu tive que fazer um loop dentro do outro pq o produto tem varios lotes
    products.forEach((product) => {
      product.batches.forEach((b) => {
        // calculando quantos dias faltam pra vencer
        const today = new Date();
        const expiryDate = new Date(b.expiry);
        const days = Math.ceil(
          (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );

        // definindo a cor do alerta (o famoso semáforo)
        let status: StockItem["status"] = "regular";
        if (days < 0) status = "expired";
        else if (days < 30) status = "critical"; 
        else if (days < 60) status = "warning";

        flatList.push({
          id: b.id.toString(),
          product: product.name,
          lot: b.lot,
          quantity: b.qty,
          category: "Medicamento",
          minStock: product.min_stock ?? 0,
          expiry: b.expiry,
          daysToExpiry: days,
          status,
        });
      });
    });

    return { products, flatList };
  }

  // atualizando a tela sem travar o navegador
  const refreshData = async () => {
    try {
      const { products, flatList } = await loadData();
      React.startTransition(() => {
        setRawProducts(products);
        setStockData(flatList);
      });
    } catch (error) {
      console.error("erro ao carregar estoque:", error);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // filtrando a tabela conforme o que o usuario escolheu nos botoes ou na busca
  const filteredData = stockData.filter((item) => {
    const matchesSearch =
      item.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.lot.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeFilter === "all") return matchesSearch;
    if (activeFilter === "expiring") return matchesSearch && item.daysToExpiry <= 60;
    if (activeFilter === "low-stock") return matchesSearch && item.quantity <= item.minStock;
    if (activeFilter === "expired") return matchesSearch && item.status === "expired";

    return matchesSearch;
  });

  // mandando o lote novo pro banco de dados
  const handleEntrySubmit = async () => {
    if (!entryForm.productId || !entryForm.lot_number || !entryForm.expiry_date || !entryForm.quantity) {
      alert("preenche tudo ai!");
      return;
    }

    try {
      // adicionando o lote no produto selecionado
      await api.addBatch(Number(entryForm.productId), {
        lot_number: entryForm.lot_number,
        expiry_date: entryForm.expiry_date,
        quantity: Number(entryForm.quantity),
      });

      alert("lote registrado com sucesso!");
      setIsEntryModalOpen(false);
      setEntryForm({ productId: "", lot_number: "", expiry_date: "", quantity: "" });
      refreshData(); // atualiza a tabela pra mostrar o novo estoque
    } catch (error) {
      alert("erro ao salvar lote!");
    }
  };

  // selinho colorido pra validade
  const getStatusBadge = (item: StockItem) => {
    if (item.status === "expired") return <Badge variant="destructive">Vencido</Badge>;
    if (item.daysToExpiry < 30) return <Badge variant="destructive">Crítico ({item.daysToExpiry}d)</Badge>;
    if (item.daysToExpiry < 60) return <Badge className="bg-warning text-white">Alerta ({item.daysToExpiry}d)</Badge>;
    return <Badge className="bg-success/10 text-success">Regular</Badge>;
  };

  // selinho pra avisar se o estoque ta acabando
  const getStockBadge = (item: StockItem) => {
    if (item.quantity <= item.minStock * 0.5) return <Badge variant="destructive">Crítico</Badge>;
    if (item.quantity <= item.minStock) return <Badge className="bg-warning text-white">Baixo</Badge>;
    return <Badge className="bg-success/10 text-success">OK</Badge>;
  };

  return (
    <div className="h-full flex flex-col gap-6 p-6 overflow-auto">
      {/* cabecalho com botao de entrada */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Gestão de Estoque e Validade</h1>
        <Button onClick={() => setIsEntryModalOpen(true)} className="gap-2 bg-primary">
          <Plus className="w-4 h-4" /> Nova Entrada (Lote)
        </Button>
      </div>

      {/* cards de resumo (kpis) */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{stockData.length}</p>
            <p className="text-sm text-muted-foreground">Lotes Ativos</p>
          </CardContent>
        </Card>
        {/* card de vencendo logo */}
        <Card className="border-l-4 border-l-destructive">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-destructive">
              {stockData.filter(i => i.daysToExpiry <= 30 && i.daysToExpiry >= 0).length}
            </p>
            <p className="text-sm text-muted-foreground">Vencendo (30d)</p>
          </CardContent>
        </Card>
      </div>

      {/* busca e filtros rapidos */}
      <Card>
        <CardContent className="p-4 flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="buscar remedio ou lote..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            {filterOptions.map((f) => (
              <Button
                key={f.value}
                variant={activeFilter === f.value ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(f.value)}
              >
                {f.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* tabela de controle de lotes fefo */}
      <Card className="flex-1 overflow-hidden">
        <div className="overflow-auto max-h-[500px]">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Produto</TableHead>
                <TableHead>Lote</TableHead>
                <TableHead className="text-center">Qtd</TableHead>
                <TableHead className="text-center">Estoque</TableHead>
                <TableHead>Validade</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((item) => (
                <TableRow key={item.id} className={item.status === "expired" ? "bg-red-50" : ""}>
                  <TableCell className="font-medium">{item.product}</TableCell>
                  <TableCell className="font-mono text-xs">{item.lot}</TableCell>
                  <TableCell className="text-center font-bold">{item.quantity}</TableCell>
                  <TableCell className="text-center">{getStockBadge(item)}</TableCell>
                  <TableCell className="font-mono text-xs">{item.expiry}</TableCell>
                  <TableCell className="text-center">{getStatusBadge(item)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* modal de nova entrada de mercadoria */}
      <Dialog open={isEntryModalOpen} onOpenChange={setIsEntryModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar Novo Lote</DialogTitle>
            <DialogDescription>escolha o produto e coloque os dados da caixa.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label className="text-xs font-bold">Produto</label>
              <Select onValueChange={(val) => setEntryForm({ ...entryForm, productId: val })}>
                <SelectTrigger><SelectValue placeholder="selecione..." /></SelectTrigger>
                <SelectContent>
                  {rawProducts.map((p) => (
                    <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <label className="text-xs font-bold">Lote</label>
                <Input value={entryForm.lot_number} onChange={(e) => setEntryForm({ ...entryForm, lot_number: e.target.value })} />
              </div>
              <div className="grid gap-2">
                <label className="text-xs font-bold">Qtd</label>
                <Input type="number" value={entryForm.quantity} onChange={(e) => setEntryForm({ ...entryForm, quantity: e.target.value })} />
              </div>
            </div>
            <div className="grid gap-2">
              <label className="text-xs font-bold">Data de Validade</label>
              <Input type="date" value={entryForm.expiry_date} onChange={(e) => setEntryForm({ ...entryForm, expiry_date: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleEntrySubmit} className="w-full">Salvar Lote no Estoque</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}