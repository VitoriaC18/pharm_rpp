import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, AlertTriangle, ChevronRight, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

// dados de teste pra ver se o alerta de cores ta funcionando
const expirationData = [
  {
    id: 1,
    name: "Dipirona 500mg",
    batch: "LOT-2024-001",
    quantity: 150,
    expirationDate: "15/12/2024",
    daysToExpire: 17,
    status: "critical" as const, // crítico é menos de 30 dias
  },
  {
    id: 2,
    name: "Amoxicilina 875mg",
    batch: "LOT-2024-089",
    quantity: 80,
    expirationDate: "22/12/2024",
    daysToExpire: 24,
    status: "critical" as const,
  },
  {
    id: 3,
    name: "Omeprazol 20mg",
    batch: "LOT-2024-112",
    quantity: 200,
    expirationDate: "28/12/2024",
    daysToExpire: 30,
    status: "critical" as const,
  },
  {
    id: 4,
    name: "Losartana 50mg",
    batch: "LOT-2024-156",
    quantity: 120,
    expirationDate: "10/01/2025",
    daysToExpire: 43,
    status: "warning" as const, // warning é entre 30 e 60 dias
  },
  {
    id: 5,
    name: "Metformina 850mg",
    batch: "LOT-2024-178",
    quantity: 300,
    expirationDate: "18/01/2025",
    daysToExpire: 51,
    status: "warning" as const,
  },
  {
    id: 6,
    name: "Atorvastatina 20mg",
    batch: "LOT-2024-201",
    quantity: 90,
    expirationDate: "25/01/2025",
    daysToExpire: 58,
    status: "warning" as const,
  },
];

export function ExpirationTable() {
  return (
    <Card className="border border-border bg-card h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* usei um icone vermelho pra chamar atenção pros vencimentos */}
            <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-destructive" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold text-foreground">
                Aba de Vencimentos (PVPS)
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Gestão FEFO - Primeiro a Vencer
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          {expirationData.map((item) => (
            <div
              key={item.id}
              // usei o cn pra mudar a cor do fundo dependendo do perigo do vencimento
              className={cn(
                "p-3 rounded-lg border transition-colors hover:bg-accent/50 cursor-pointer",
                item.status === "critical"
                  ? "border-destructive/30 bg-destructive/5"
                  : "border-warning/30 bg-warning/5"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm text-foreground truncate">
                      {item.name}
                    </span>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[10px] px-1.5 py-0 h-5 shrink-0",
                        item.status === "critical"
                          ? "border-destructive/50 text-destructive bg-destructive/10"
                          : "border-warning/50 text-warning bg-warning/10"
                      )}
                    >
                      {item.status === "critical" ? (
                        <>
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          {"< 30 dias"}
                        </>
                      ) : (
                        <>
                          <Clock className="w-3 h-3 mr-1" />
                          {"< 60 dias"}
                        </>
                      )}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Lote: {item.batch}</span>
                    <span>Qtd: {item.quantity}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  {/* mostra os dias que faltam bem grande pro farmaceutico ver */}
                  <p
                    className={cn(
                      "font-semibold text-sm",
                      item.status === "critical"
                        ? "text-destructive"
                        : "text-warning"
                    )}
                  >
                    {item.daysToExpire} dias
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.expirationDate}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Button
          variant="ghost"
          className="w-full mt-4 text-primary hover:text-primary hover:bg-primary/10"
        >
          Ver todos os vencimentos
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  );
}
