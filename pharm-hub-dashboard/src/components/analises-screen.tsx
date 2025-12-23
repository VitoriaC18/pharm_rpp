import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Package,
  Calendar,
  Download,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// dados dos medicos que mais mandam receita pra ca
const salesByPrescriberData = [
  { name: "Dr. Carlos Silva", vendas: 4250, receitas: 89 },
  { name: "Dra. Ana Costa", vendas: 3800, receitas: 76 },
  { name: "Dr. Roberto Lima", vendas: 3200, receitas: 64 },
  { name: "Dra. Lucia Mendes", vendas: 2900, receitas: 58 },
  { name: "Dr. Paulo Santos", vendas: 2400, receitas: 48 },
  { name: "Dra. Maria Oliveira", vendas: 1800, receitas: 36 },
];

// ruptura é quando o cliente quer comprar e nao tem. o grafico ajuda a prever a falta
const stockRuptureData = [
  { month: "Jul", ruptura: 12, previsao: 8 },
  { month: "Ago", ruptura: 8, previsao: 10 },
  { month: "Set", ruptura: 15, previsao: 12 },
  { month: "Out", ruptura: 10, previsao: 14 },
  { month: "Nov", ruptura: 18, previsao: 16 },
  { month: "Dez", ruptura: null, previsao: 20 }, // null pq o mes nao chegou ainda
  { month: "Jan", ruptura: null, previsao: 18 },
];

const categoryPerformance = [
  { name: "Analgésicos", value: 28, growth: 12 },
  { name: "Antibióticos", value: 22, growth: -3 },
  { name: "Anti-hipertensivos", value: 18, growth: 8 },
  { name: "Controlados", value: 15, growth: 5 },
  { name: "Dermocosméticos", value: 10, growth: 25 },
  { name: "Outros", value: 7, growth: 2 },
];

const COLORS = [
  "#22c55e",
  "#3b82f6",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#6b7280",
];

// ranking dos que mais saem no balcao
const topProducts = [
  {
    rank: 1,
    product: "Dipirona 500mg",
    sales: 342,
    revenue: 3042.6,
    trend: "up",
  },
  {
    rank: 2,
    product: "Paracetamol 750mg",
    sales: 298,
    revenue: 3842.2,
    trend: "up",
  },
  {
    rank: 3,
    product: "Omeprazol 20mg",
    sales: 256,
    revenue: 6272.0,
    trend: "down",
  },
  {
    rank: 4,
    product: "Losartana 50mg",
    sales: 234,
    revenue: 4914.0,
    trend: "up",
  },
  {
    rank: 5,
    product: "Rivotril 2mg",
    sales: 189,
    revenue: 5481.0,
    trend: "stable",
  },
];

export function AnalisesScreen() {
  const [period, setPeriod] = useState("30d");

  return (
    <div className="h-full flex flex-col gap-6 p-6 overflow-auto">
      {/* cabecalho com o filtro de tempo que o prof pediu */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            Análises e Business Intelligence
          </h1>
          <p className="text-muted-foreground mt-1">
            Insights e métricas avançadas para tomada de decisão
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[180px]">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Últimos 7 dias</SelectItem>
              <SelectItem value="30d">Últimos 30 dias</SelectItem>
              <SelectItem value="90d">Últimos 90 dias</SelectItem>
              <SelectItem value="365d">Último ano</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* cartões com os números principais (kpis) */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Receita Total</p>
                <p className="text-2xl font-bold">R$ 48.250</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-success" />
                  <span className="text-xs text-success">+12.5%</span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ticket Médio</p>
                <p className="text-2xl font-bold">R$ 67,50</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-success" />
                  <span className="text-xs text-success">+3.2%</span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Package className="w-5 h-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Clientes Atendidos
                </p>
                <p className="text-2xl font-bold">715</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingDown className="w-3 h-3 text-destructive" />
                  <span className="text-xs text-destructive">-2.1%</span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Itens em Ruptura
                </p>
                <p className="text-2xl font-bold text-destructive">18</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-destructive" />
                  <span className="text-xs text-destructive">+6 itens</span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <Package className="w-5 h-5 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* graficos do meio */}
      <div className="grid grid-cols-2 gap-6">
        {/* grafico de barras na horizontal pra nao ficar apertado o nome dos medicos */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              Vendas por Prescritor/Médico
            </CardTitle>
            <CardDescription>
              Receitas e faturamento por profissional
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                vendas: { label: "Vendas (R$)", color: "hsl(var(--chart-1))" },
                receitas: { label: "Receitas", color: "hsl(var(--chart-2))" },
              }}
              className="h-[280px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={salesByPrescriberData}
                  layout="vertical"
                  margin={{ left: 20 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    horizontal={true}
                    vertical={false}
                  />
                  <XAxis type="number" tickFormatter={(v) => `R$${v}`} />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={120}
                    tick={{ fontSize: 12 }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="vendas"
                    fill="var(--color-vendas)"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* tendencia de falta de produto. a linha tracejada é o que o sistema preve */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              Tendência de Ruptura de Estoque
            </CardTitle>
            <CardDescription>
              Histórico e previsão de itens em falta
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                ruptura: {
                  label: "Itens em Ruptura",
                  color: "hsl(var(--chart-5))",
                },
                previsao: { label: "Previsão", color: "hsl(var(--chart-3))" },
              }}
              className="h-[280px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stockRuptureData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="ruptura"
                    stroke="var(--color-ruptura)"
                    strokeWidth={2}
                    dot={{ fill: "var(--color-ruptura)" }}
                    connectNulls={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="previsao"
                    stroke="var(--color-previsao)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ fill: "var(--color-previsao)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* parte de baixo: categorias e o ranking de produtos */}
      <div className="grid grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Performance por Categoria</CardTitle>
            <CardDescription>Distribuição de vendas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryPerformance}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryPerformance.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {categoryPerformance.slice(0, 4).map((cat, idx) => (
                <div key={cat.name} className="flex items-center gap-2 text-sm">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[idx] }}
                  />
                  <span className="truncate">{cat.name}</span>
                  <Badge
                    variant={cat.growth > 0 ? "default" : "destructive"}
                    className={`ml-auto text-xs ${
                      cat.growth > 0 ? "bg-success/10 text-success" : ""
                    }`}
                  >
                    {cat.growth > 0 ? "+" : ""}
                    {cat.growth}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* lista dos top 5. usei cores diferentes pros medalhistas (ouro, prata, bronze) */}
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">
              Top 5 Produtos Mais Vendidos
            </CardTitle>
            <CardDescription>Ranking de vendas do período</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topProducts.map((product) => (
                <div
                  key={product.rank}
                  className="flex items-center gap-4 p-3 rounded-lg bg-muted/30"
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      product.rank === 1
                        ? "bg-yellow-500 text-yellow-950"
                        : product.rank === 2
                        ? "bg-gray-300 text-gray-700"
                        : product.rank === 3
                        ? "bg-amber-600 text-amber-50"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {product.rank}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{product.product}</p>
                    <p className="text-sm text-muted-foreground">
                      {product.sales} unidades vendidas
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">
                      R${" "}
                      {product.revenue.toLocaleString("pt-BR", {
                        minimumFractionDigits: 2,
                      })}
                    </p>
                    <div className="flex items-center justify-end gap-1">
                      {product.trend === "up" && (
                        <TrendingUp className="w-3 h-3 text-success" />
                      )}
                      {product.trend === "down" && (
                        <TrendingDown className="w-3 h-3 text-destructive" />
                      )}
                      <span
                        className={`text-xs ${
                          product.trend === "up"
                            ? "text-success"
                            : product.trend === "down"
                            ? "text-destructive"
                            : "text-muted-foreground"
                        }`}
                      >
                        {product.trend === "up"
                          ? "Em alta"
                          : product.trend === "down"
                          ? "Em queda"
                          : "Estável"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
