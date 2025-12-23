import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

// aqui eu inventei uns valores pra mostrar como o estoque tá dividido
const stockData = [
  { name: "Medicamentos", value: 45, color: "#22c55e" }, // o forte da farmacia né, verde de saude
  { name: "Higiene Pessoal", value: 20, color: "#0ea5e9" },
  { name: "Dermocosméticos", value: 15, color: "#a855f7" },
  { name: "Suplementos", value: 12, color: "#f59e0b" },
  { name: "Outros", value: 8, color: "#94a3b8" },
];

export function StockPieChart() {
  return (
    <Card className="border border-border bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-foreground">
          Estoque por Categoria
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Distribuição atual do inventário (em %)
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-[250px]">
          {/* o container responsivo ajuda a nao quebrar o grafico no celular */}
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={stockData}
                cx="50%"
                cy="50%"
                innerRadius={60} // deixei esse raio menor pra ele virar um circulo com furo
                outerRadius={90}
                paddingAngle={3} // esse espacinho entre as fatias fica bem chique
                dataKey="value"
              >
                {/* fazendo um loop pra pintar cada fatia com a cor que eu escolhi ali em cima */}
                {stockData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              {/* o tooltip mostra o valor exato quando a gente passa o mouse */}
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
                formatter={(value: number) => [`${value}%`, "Percentual"]}
              />
              <Legend
                verticalAlign="bottom"
                align="center"
                layout="horizontal"
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
