import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  TrendingUp,
  Calendar,
  Download,
  Filter,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  Area,
  AreaChart,
} from "recharts";

// dados mofados/ficticios pra testar o visual dos graficos
const prescriberData = [
  { name: "Dr. Carlos Mendes", value: 12450, specialty: "Cardiologia" },
  { name: "Dra. Ana Paula", value: 9870, specialty: "Clínica Geral" },
  { name: "Dr. Roberto Silva", value: 8340, specialty: "Endocrinologia" },
  { name: "Dra. Fernanda Lima", value: 7650, specialty: "Psiquiatria" },
  { name: "Dr. João Santos", value: 6890, specialty: "Geriatria" },
  { name: "Dra. Maria Costa", value: 5430, specialty: "Neurologia" },
  { name: "Dr. Pedro Oliveira", value: 4780, specialty: "Ortopedia" },
];

// aqui eu simulei a sazonalidade. no inverno (jun/jul) xarope vende muito mais
const seasonalityData = [
  { month: "Jan", xaropes: 45, antigripais: 38, antialergicos: 65 },
  { month: "Fev", xaropes: 42, antigripais: 35, antialergicos: 72 },
  { month: "Mar", xaropes: 55, antigripais: 48, antialergicos: 58 },
  { month: "Abr", xaropes: 68, antigripais: 62, antialergicos: 45 },
  { month: "Mai", xaropes: 85, antigripais: 78, antialergicos: 35 },
  { month: "Jun", xaropes: 120, antigripais: 115, antialergicos: 28 },
  { month: "Jul", xaropes: 145, antigripais: 138, antialergicos: 25 },
  { month: "Ago", xaropes: 125, antigripais: 118, antialergicos: 32 },
  { month: "Set", xaropes: 95, antigripais: 88, antialergicos: 48 },
  { month: "Out", xaropes: 68, antigripais: 62, antialergicos: 62 },
  { month: "Nov", xaropes: 52, antigripais: 45, antialergicos: 75 },
  { month: "Dez", xaropes: 48, antigripais: 42, antialergicos: 68 },
];

const revenueData = [
  { month: "Jan", receita: 45000, meta: 42000 },
  { month: "Fev", receita: 48000, meta: 45000 },
  { month: "Mar", receita: 52000, meta: 48000 },
  { month: "Abr", receita: 49000, meta: 50000 },
  { month: "Mai", receita: 55000, meta: 52000 },
  { month: "Jun", receita: 68000, meta: 55000 },
  { month: "Jul", receita: 72000, meta: 60000 },
  { month: "Ago", receita: 65000, meta: 62000 },
  { month: "Set", receita: 58000, meta: 58000 },
  { month: "Out", receita: 54000, meta: 55000 },
  { month: "Nov", receita: 62000, meta: 58000 },
];

const categoryPerformance = [
  { category: "Genéricos", current: 85, previous: 78 },
  { category: "Controlados", current: 72, previous: 68 },
  { category: "Referência", current: 45, previous: 52 },
  { category: "Similares", current: 38, previous: 35 },
  { category: "Perfumaria", current: 28, previous: 25 },
];

export function AnalisesAvancadasScreen() {
  return (
    <div className="h-full flex flex-col gap-6 p-6 overflow-auto">
      {/* cabecalho da tela */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Análises Avançadas
          </h1>
          <p className="text-sm text-muted-foreground">
            Business Intelligence - Visão Estratégica
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Calendar className="w-4 h-4" />
            Últimos 12 meses
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            Filtros
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* kpis - esses quadradinhos dão um resumo rápido do dinheiro */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Receita Total (Ano)
                </p>
                <p className="text-2xl font-bold">R$ 628.000</p>
              </div>
              <Badge className="bg-success/10 text-success">+12.5%</Badge>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-success">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ticket Médio</p>
                <p className="text-2xl font-bold">R$ 78,50</p>
              </div>
              <Badge className="bg-success/10 text-success">+5.2%</Badge>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-info">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Margem Média</p>
                <p className="text-2xl font-bold">32.8%</p>
              </div>
              <Badge className="bg-warning/10 text-warning">-1.2%</Badge>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-warning">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Giro de Estoque</p>
                <p className="text-2xl font-bold">4.2x</p>
              </div>
              <Badge className="bg-success/10 text-success">+0.3x</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* linha 1 de graficos */}
      <div className="grid grid-cols-2 gap-6">
        {/* importante saber qual médico mais indica a farmacia */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Vendas por Prescritor/Médico
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Receita gerada por profissional de saúde
            </p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart
                data={prescriberData}
                layout="vertical"
                margin={{ left: 20, right: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                  horizontal={true}
                  vertical={false}
                />
                <XAxis
                  type="number"
                  tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  width={120}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value: number) => [
                    `R$ ${value.toLocaleString("pt-BR")}`,
                    "Receita",
                  ]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar
                  dataKey="value"
                  fill="hsl(var(--primary))"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* grafico de linha pra ver as tendencias ao longo dos meses */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-success" />
              Análise de Sazonalidade
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Vendas por categoria ao longo do ano
            </p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart
                data={seasonalityData}
                margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="xaropes"
                  name="Xaropes"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                />
                <Line
                  type="monotone"
                  dataKey="antigripais"
                  name="Antigripais"
                  stroke="hsl(var(--success))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--success))", strokeWidth: 2 }}
                />
                <Line
                  type="monotone"
                  dataKey="antialergicos"
                  name="Antialérgicos"
                  stroke="hsl(var(--warning))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--warning))", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* linha 2 de graficos */}
      <div className="grid grid-cols-3 gap-6">
        {/* esse aqui é pra saber se a farmacia bateu a meta ou se ta no preju */}
        <Card className="col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-info" />
              Receita vs. Meta Mensal
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Acompanhamento de performance
            </p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart
                data={revenueData}
                margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="hsl(var(--success))"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="hsl(var(--success))"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(value: number) => [
                    `R$ ${value.toLocaleString("pt-BR")}`,
                    "",
                  ]}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="receita"
                  name="Receita"
                  stroke="hsl(var(--success))"
                  fillOpacity={1}
                  fill="url(#colorReceita)"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="meta"
                  name="Meta"
                  stroke="hsl(var(--muted-foreground))"
                  strokeDasharray="5 5"
                  strokeWidth={2}
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* aqui é pra ver se os genericos estao vendendo mais que ano passado */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Performance por Categoria</CardTitle>
            <p className="text-sm text-muted-foreground">
              Comparativo vs. período anterior
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryPerformance.map((item) => {
                const growth = item.current - item.previous;
                const isPositive = growth >= 0;
                return (
                  <div key={item.category} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        {item.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold">
                          {item.current}%
                        </span>
                        <Badge
                          className={`text-xs ${
                            isPositive
                              ? "bg-success/10 text-success"
                              : "bg-destructive/10 text-destructive"
                          }`}
                        >
                          {isPositive ? "+" : ""}
                          {growth}%
                        </Badge>
                      </div>
                    </div>
                    {/* barrinhas de progresso personalizadas */}
                    <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="absolute h-full bg-primary rounded-full transition-all"
                        style={{ width: `${item.current}%` }}
                      />
                      <div
                        className="absolute h-full border-r-2 border-muted-foreground/50"
                        style={{ left: `${item.previous}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
