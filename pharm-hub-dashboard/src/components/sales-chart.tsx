import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  Legend,
} from "recharts";

// esses dados eu inventei pra ver se o grafico subia e descia certo
const salesData = [
  { month: "Jan", vendas: 32000, sazonalidade: 28000 },
  { month: "Fev", vendas: 28000, sazonalidade: 30000 },
  { month: "Mar", vendas: 35000, sazonalidade: 32000 },
  { month: "Abr", vendas: 42000, sazonalidade: 35000 },
  { month: "Mai", vendas: 38000, sazonalidade: 38000 },
  { month: "Jun", vendas: 48000, sazonalidade: 42000 },
  { month: "Jul", vendas: 52000, sazonalidade: 48000 },
  { month: "Ago", vendas: 45000, sazonalidade: 45000 },
  { month: "Set", vendas: 50000, sazonalidade: 42000 },
  { month: "Out", vendas: 55000, sazonalidade: 48000 },
  { month: "Nov", vendas: 58000, sazonalidade: 52000 },
  { month: "Dez", vendas: 65000, sazonalidade: 60000 },
];

export function SalesChart() {
  return (
    <Card className="border border-border bg-card">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold text-foreground">
            Curva de Vendas vs. Sazonalidade
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Análise comparativa mensal
          </p>
        </div>
        {/* um selectzinho so pra fingir que da pra trocar o ano, mas os dados sao fixos por enquanto */}
        <Select defaultValue="2024">
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2024">2024</SelectItem>
            <SelectItem value="2023">2023</SelectItem>
            <SelectItem value="2022">2022</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="h-[300px]">
          {/* o responsive container é vida, ele ajusta o grafico sozinho se a tela diminuir */}
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={salesData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                {/* esses gradientes deixam o grafico com aquele efeito de sombra bonito */}
                <linearGradient id="colorVendas" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
                <linearGradient
                  id="colorSazonalidade"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="month"
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `R$${value / 1000}k`}
              />
              {/* tooltip é o que aparece quando a gente passa o mouse em cima da linha */}
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
                formatter={(value: number) => [
                  `R$ ${value.toLocaleString("pt-BR")}`,
                  "",
                ]}
              />
              <Legend
                verticalAlign="top"
                align="right"
                wrapperStyle={{ paddingBottom: "20px" }}
              />
              {/* area das vendas reais (verde) */}
              <Area
                type="monotone"
                dataKey="vendas"
                name="Vendas Reais"
                stroke="#22c55e"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorVendas)"
              />
              {/* projeção tracejada (azul) pra saber se tamo vendendo o esperado */}
              <Area
                type="monotone"
                dataKey="sazonalidade"
                name="Projeção Sazonal"
                stroke="#0ea5e9"
                strokeWidth={2}
                strokeDasharray="5 5"
                fillOpacity={1}
                fill="url(#colorSazonalidade)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
