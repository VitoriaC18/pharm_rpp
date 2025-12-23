import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  FileText,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Pill,
  AlertTriangle,
  Truck,
  ClipboardList,
} from "lucide-react";
import { cn } from "@/lib/utils";

// aqui eu listei todos os icones e nomes das telas que eu criei
const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: ShoppingCart, label: "PDV / Vendas", id: "pdv" },
  { icon: Package, label: "Estoque", id: "estoque" },
  { icon: Pill, label: "Medicamentos", id: "medicamentos" },
  { icon: AlertTriangle, label: "Vencimentos", id: "vencimentos" },
  { icon: Truck, label: "Fornecedores", id: "fornecedores" },
  { icon: Users, label: "Clientes", id: "clientes" },
  { icon: ClipboardList, label: "SNGPC", id: "sngpc" },
  { icon: FileText, label: "Relatórios", id: "relatorios" },
  { icon: BarChart3, label: "Análises", id: "analises" },
];

const bottomItems = [
  { icon: Settings, label: "Configurações", id: "config" },
  { icon: HelpCircle, label: "Suporte", id: "suporte" },
];

interface SidebarProps {
  activeScreen: string;
  onNavigate: React.Dispatch<React.SetStateAction<string>>;
}

export function Sidebar({ activeScreen, onNavigate }: SidebarProps) {
  // esse state serve pra encolher a barra lateral, achei que fica mais moderno
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "relative bg-sidebar text-sidebar-foreground flex flex-col transition-all duration-300 border-r border-sidebar-border",
        collapsed ? "w-[72px]" : "w-[260px]" // muda a largura dependendo se ta aberto ou fechado
      )}
    >
      {/* logo do PharmaGestão */}
      <div className="h-16 flex items-center px-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-sidebar-primary flex items-center justify-center shrink-0">
            <Pill className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          {!collapsed && ( // se tiver fechado, nao mostra o nome da empresa
            <div>
              <h1 className="font-bold text-lg text-sidebar-foreground">
                PharmaGestão
              </h1>
              <p className="text-[10px] text-sidebar-muted uppercase tracking-wider">
                Sistema Farmacêutico
              </p>
            </div>
          )}
        </div>
      </div>

      {/* navegação principal */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <p
          className={cn(
            "text-[10px] uppercase tracking-wider text-sidebar-muted px-3 mb-3",
            collapsed && "sr-only"
          )}
        >
          Menu Principal
        </p>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)} // quando clica, o app muda a tela la no componente pai
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
              activeScreen === item.id
                ? "bg-sidebar-primary text-sidebar-primary-foreground" // fica azul se for a tela ativa
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            )}
          >
            <item.icon className="w-5 h-5 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* itens que ficam la embaixo (config e ajuda) */}
      <div className="py-4 px-3 border-t border-sidebar-border space-y-1">
        {bottomItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
              activeScreen === item.id
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            )}
          >
            <item.icon className="w-5 h-5 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </div>

      {/* o botãozinho de seta pra abrir e fechar o menu */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-20 -right-3 w-6 h-6 rounded-full bg-sidebar border border-sidebar-border flex items-center justify-center text-sidebar-foreground hover:bg-sidebar-accent transition-colors z-10"
      >
        {collapsed ? (
          <ChevronRight className="w-3.5 h-3.5" />
        ) : (
          <ChevronLeft className="w-3.5 h-3.5" />
        )}
      </button>
    </aside>
  );
}
