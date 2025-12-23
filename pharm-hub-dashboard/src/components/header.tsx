import {
  Bell,
  Search,
  ShoppingBag,
  User,
  ChevronDown,
  ScanBarcode,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  activeScreen: string;
  onNavigate: (screen: string) => void;
}

export function Header({ activeScreen, onNavigate }: HeaderProps) {
  // criei essa função pra mudar o nome lá em cima toda vez que eu trocar de tela
  const getScreenTitle = () => {
    const titles: Record<string, string> = {
      dashboard: "Dashboard",
      pdv: "PDV - Frente de Caixa",
      estoque: "Controle de Estoque",
      vencimentos: "Controle de Vencimentos",
      sngpc: "SNGPC - Conformidade",
      analises: "Análises e BI",
      relatorios: "Relatórios",
      medicamentos: "Medicamentos",
      fornecedores: "Fornecedores",
      clientes: "Clientes",
    };
    return titles[activeScreen] || "Dashboard";
  };

  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
      <div className="flex items-center gap-6 flex-1">
        <h2 className="text-lg font-semibold text-foreground min-w-[200px]">
          {getScreenTitle()}
        </h2>
        {/* barra de busca global - o placeholder ajuda o usuario a saber o que procurar */}
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar produtos, medicamentos, clientes..."
            className="pl-9 bg-secondary border-0 focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>
      </div>

      {/* botões de ação rápida que ficam na direita */}
      <div className="flex items-center gap-3">
        {/* simulação de scanner - joga direto pro pdv pq é o que mais usa */}
        <Button
          variant="outline"
          size="sm"
          className="gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          onClick={() => onNavigate("pdv")}
        >
          <ScanBarcode className="w-4 h-4" />
          <span className="hidden sm:inline">Scan Código</span>
        </Button>

        <Button
          className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
          onClick={() => onNavigate("pdv")}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Acesso Rápido PDV</span>
        </Button>

        {/* sininho de notificações com o badge vermelho pra dar urgência */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-destructive text-destructive-foreground text-[10px]">
                5
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notificações</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {/* as notificações mandam pra telas específicas quando clica nelas */}
            <DropdownMenuItem
              className="flex flex-col items-start gap-1 py-3 cursor-pointer"
              onClick={() => onNavigate("vencimentos")}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-destructive" />
                <span className="font-medium text-sm">
                  Alerta de Vencimento
                </span>
              </div>
              <p className="text-xs text-muted-foreground pl-4">
                5 produtos vencem em menos de 30 dias
              </p>
            </DropdownMenuItem>

            <DropdownMenuItem
              className="flex flex-col items-start gap-1 py-3 cursor-pointer"
              onClick={() => onNavigate("estoque")}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-warning" />
                <span className="font-medium text-sm">Estoque Baixo</span>
              </div>
              <p className="text-xs text-muted-foreground pl-4">
                12 itens abaixo do estoque mínimo
              </p>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* menu do usuario - fixei o nome do dr carlos pra simular o login */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
              <div className="text-left hidden md:block">
                <p className="text-sm font-medium">Dr. Carlos Silva</p>
                <p className="text-xs text-muted-foreground">Farmacêutico</p>
              </div>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Perfil</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
