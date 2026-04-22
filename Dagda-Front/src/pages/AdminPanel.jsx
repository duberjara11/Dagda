import { useState } from "react";
import { Settings, Briefcase, GraduationCap, Code2, BookOpen } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { ExperienciaTab } from "@/features/Admin/ExperienciaTab";
import { EducacionTab } from "@/features/Admin/EducacionTab";
import { TecnologiasTab } from "@/features/Admin/TecnologiasTab";
import { NotasTab } from "@/features/Admin/NotasTab";

const TABS = [
  { id: "experiencia", label: "Experiencia", icon: Briefcase },
  { id: "educacion", label: "Educación", icon: GraduationCap },
  { id: "tecnologias", label: "Tecnologías", icon: Code2 },
  { id: "notas", label: "Notas", icon: BookOpen },
];

const TAB_COMPONENTS = {
  experiencia: ExperienciaTab,
  educacion: EducacionTab,
  tecnologias: TecnologiasTab,
  notas: NotasTab,
};

const AdminPanel = () => {
  const { isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState("experiencia");

  if (!isAdmin) return <Navigate to="/login" replace />;

  const ActiveComponent = TAB_COMPONENTS[activeTab];

  return (
    <div className="py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-1">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20">
          <Settings className="h-4 w-4 text-accent" />
        </div>
        <span className="text-sm font-medium text-accent">Administración</span>
      </div>

      <h1 className="text-4xl font-bold text-foreground mb-2">
        Panel <span className="text-primary">Developer</span>
      </h1>
      <p className="text-muted-foreground mb-6">
        Gestiona tu perfil, experiencia, educación, tecnologías y notas.
      </p>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-8 flex-wrap">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-primary/10 text-primary border border-primary/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50 border border-transparent"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <ActiveComponent />
    </div>
  );
};

export default AdminPanel;
