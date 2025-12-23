import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ScanBarcode,
  Package,
  FileText,
  Truck,
  AlertCircle,
  ClipboardCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

// aqui eu criei uma lista com as funções que o pessoal mais usa na farmácia
const actions = [
  {
    icon: ScanBarcode,
    label: "Scan Webcam",
    description: "Leitura de código de barras",
    primary: true, // esse vai ser o botão grandão principal
  },
  {
    icon: Package,
    label: "Nova Entrada",
    description: "Registrar mercadoria",
    primary: false,
  },
  {
    icon: Truck,
    label: "Pedido Fornecedor",
    description: "Realizar novo pedido",
    primary: false,
  },
  {
    icon: FileText,
    label: "Gerar SNGPC",
    description: "Exportar relatório",
    primary: false,
  },
  {
    icon: AlertCircle,
    label: "Alertas Estoque",
    description: "Ver itens críticos",
    primary: false,
  },
  {
    icon: ClipboardCheck,
    label: "Inventário",
    description: "Conferência rápida",
    primary: false,
  },
];

export function QuickActions() {
  return (
    <Card className="border border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground">
          Ações Rápidas
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Acesso direto às funções principais
        </p>
      </CardHeader>
      <CardContent>
        {/* usei um grid de 2 colunas pra ficar bem organizado no dashboard */}
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => (
            <Button
              key={action.label}
              variant="ghost"
              className={cn(
                "h-auto flex-col items-start gap-2 p-4 rounded-xl transition-all",
                // se for o primário, ele ocupa as duas colunas e fica com a cor do sistema
                action.primary
                  ? "bg-primary hover:bg-primary/90 text-primary-foreground col-span-2"
                  : "bg-secondary hover:bg-accent text-secondary-foreground"
              )}
            >
              <action.icon
                className={cn(
                  "w-5 h-5",
                  action.primary ? "text-primary-foreground" : "text-primary"
                )}
              />
              <div className="text-left">
                <p className="font-medium text-sm">{action.label}</p>
                <p
                  className={cn(
                    "text-xs",
                    action.primary
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground"
                  )}
                >
                  {action.description}
                </p>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
