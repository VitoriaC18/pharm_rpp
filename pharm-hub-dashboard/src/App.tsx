import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { KPICards } from "@/components/kpi-cards";
import { SalesChart } from "@/components/sales-chart";
import { StockPieChart } from "@/components/stock-pie-charts";
import { QuickActions } from "@/components/quick-actions";
import { ExpirationTable } from "@/components/expiration-table";
import { PDVScreen } from "@/components/pvd-screen";
import { EstoqueScreen } from "@/components/stok-screen";
import { SNGPCScreen } from "@/components/sngp-screen";
import { ClientesScreen } from "@/components/customers-screen";
//import { MedicatosScreen } from "@/components/med-screen";
import { FornecedoresScreen } from "@/components/suppliers-screen";
import { AnalisesAvancadasScreen } from "@/components/analises-advanced-screen";
import { AnalisesScreen } from "./components/analises-screen";

export default function App() {
  const [activeScreen, setActiveScreen] = useState("dashboard");

  const renderScreen = () => {
    switch (activeScreen) {
      case "pdv":
        return <PDVScreen />;
      case "estoque":
      case "vencimentos":
        return <EstoqueScreen />;
      case "sngpc":
        return <SNGPCScreen />;
      //case "medicamentos":
        //return <MedicamentosScreen />;
      case "fornecedores":
        return <FornecedoresScreen />;
      case "clientes":
        return <ClientesScreen />;
      case "analises":
       return <AnalisesScreen />;
      case "relatorios":
        return <AnalisesAvancadasScreen />;
      default:
        return (
          <main className="flex-1 p-6 overflow-auto">
            <div className="max-w-[1600px] mx-auto space-y-6">
              <KPICards />
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 space-y-6">
                  <SalesChart />
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <StockPieChart />
                    <QuickActions />
                  </div>
                </div>
                <div className="xl:col-span-1">
                  <ExpirationTable />
                </div>
              </div>
            </div>
          </main>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeScreen={activeScreen} onNavigate={setActiveScreen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeScreen={activeScreen} onNavigate={setActiveScreen} />
        {activeScreen === "dashboard" ? (
          renderScreen()
        ) : (
          <div className="flex-1 overflow-hidden">{renderScreen()}</div>
        )}
      </div>
    </div>
  );
}
