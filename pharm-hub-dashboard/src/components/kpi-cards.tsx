import { Card, CardContent } from "@/components/ui/card";
import {
  AlertTriangle,
  TrendingUp,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

// esses são os dados que aparecem nos quadradinhos lá no topo
const kpis = [
  {
    title: "Itens Críticos (Ruptura)",
    value: "12",
    change: "+3",
    trend: "up" as const,
    icon: AlertTriangle,
    color: "destructive" as const, // vermelho pra avisar que o estoque acabou
    description: "Produtos em falta ou estoque crítico",
  },
  {
    title: "Vendas do Dia",
    value: "R$ 8.450,00",
    change: "+12.5%",
    trend: "up" as const,
    icon: TrendingUp,
    color: "success" as const, // verde pq dinheiro entrando é bom kkk
    description: "Comparado ao mesmo dia semana passada",
  },
  {
    title: "Próximos Vencimentos",
    value: "28",
    change: "-5",
    trend: "down" as const,
    icon: Clock,
    color: "warning" as const, // amarelão pra ficar de olho na validade
    description: "Produtos vencendo em 30 dias",
  },
];

// criei esse objeto pra não precisar ficar repetindo as classes de cor do tailwind
const colorClasses = {
  destructive: {
    bg: "bg-destructive/10",
    icon: "text-destructive",
    badge: "bg-destructive/10 text-destructive",
  },
  success: {
    bg: "bg-primary/10",
    icon: "text-primary",
    badge: "bg-primary/10 text-primary",
  },
  warning: {
    bg: "bg-warning/10",
    icon: "text-warning",
    badge: "bg-warning/10 text-warning",
  },
};

export function KPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* fazendo um map pra criar os 3 cards de uma vez sem copiar codigo */}
      {kpis.map((kpi) => {
        const colors = colorClasses[kpi.color];

        return (
          <Card
            key={kpi.title}
            className="border border-border bg-card hover:shadow-md transition-shadow"
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="space-y-3">
                  <p className="text-sm font-medium text-muted-foreground">
                    {kpi.title}
                  </p>
                  <p className="text-3xl font-bold text-foreground">
                    {kpi.value}
                  </p>
                  <div className="flex items-center gap-2">
                    {/* essa parte mostra a setinha pra cima ou pra baixo dependendo da tendencia */}
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${colors.badge}`}
                    >
                      {kpi.trend === "up" ? (
                        <ArrowUpRight className="w-3 h-3" />
                      ) : (
                        <ArrowDownRight className="w-3 h-3" />
                      )}
                      {kpi.change}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {kpi.description}
                    </span>
                  </div>
                </div>
                {/* o icone bonitinho que fica na direita */}
                <div
                  className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center`}
                >
                  <kpi.icon className={`w-6 h-6 ${colors.icon}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
