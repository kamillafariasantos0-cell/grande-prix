import { useState } from "react";
import { Leaf, LayoutDashboard, Package, Lightbulb, FileBarChart } from "lucide-react";
import OverviewTab from "@/components/OverviewTab";
import MaterialsTab from "@/components/MaterialsTab";
import RecommendationsTab from "@/components/RecommendationsTab";
import ReportTab from "@/components/ReportTab";

const tabs = [
  { id: "overview", label: "Visão Geral", icon: LayoutDashboard },
  { id: "materials", label: "Materiais", icon: Package },
  { id: "recommendations", label: "Recomendações", icon: Lightbulb },
  { id: "report", label: "Relatório Semanal", icon: FileBarChart },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function Index() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-primary p-1.5">
              <Leaf className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-base leading-tight">EcoDecision AI</h1>
              <p className="text-[10px] text-muted-foreground leading-tight">Análise de Impacto Ambiental</p>
            </div>
          </div>
          <span className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-md font-medium">MVP v1.0</span>
        </div>
      </header>

      <nav className="border-b bg-card/80 backdrop-blur-sm sticky top-14 z-40">
        <div className="container flex gap-1 px-4 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="container px-4 py-6">
        {activeTab === "overview" && <OverviewTab />}
        {activeTab === "materials" && <MaterialsTab />}
        {activeTab === "recommendations" && <RecommendationsTab />}
        {activeTab === "report" && <ReportTab />}
      </main>
    </div>
  );
}
