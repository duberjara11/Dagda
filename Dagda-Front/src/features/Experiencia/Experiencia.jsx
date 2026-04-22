import { Briefcase, Building2, CalendarDays } from "lucide-react";
import { useExperiencia } from "./hooks/useExperiencia.js";

const Experiencia = () => {
  const { items, loading, error } = useExperiencia();

  /* Datos por defecto cuando no hay nada en la API */
  const defaultItems = [
    { id: "d1", role: "Full Stack Developer", company: "Tech Solutions", startDate: "2022", endDate: "Presente" },
    { id: "d2", role: "Frontend Developer", company: "Digital Agency", startDate: "2020", endDate: "2022" },
  ];

  const experiencia = items.length > 0 ? items : defaultItems;

  if (loading) {
    return (
      <section className="py-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-project-1/20">
            <Briefcase className="h-4 w-4 text-project-1" />
          </div>
          <span className="text-sm font-medium text-project-1">Trayectoria Profesional</span>
        </div>
        <p className="text-muted-foreground mt-4">Cargando experiencias...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-8 animate-fade-in">
        <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4 text-sm text-destructive">
          Error al cargar experiencias: {error}
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 mb-1">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-project-1/20">
          <Briefcase className="h-4 w-4 text-project-1" />
        </div>
        <span className="text-sm font-medium text-project-1">Trayectoria Profesional</span>
      </div>

      <h1 className="text-4xl font-bold text-foreground mb-2">
        Mi <span className="text-gradient-primary">Experiencia</span>
      </h1>
      <p className="text-muted-foreground mb-10 max-w-2xl">
        Resumen de mi recorrido profesional, roles desempeñados y empresas con las que he colaborado.
      </p>

      {/* Timeline */}
      <div className="relative">
        {/* Línea vertical */}
        <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />

        <div className="space-y-8">
          {experiencia.map((exp, index) => (
            <div
              key={exp.id}
              className="relative pl-12 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Punto del timeline */}
              <div className="absolute left-2.5 top-1.5 h-4 w-4 rounded-full border-[3px] border-project-1 bg-background" />

              <div className="rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-lg transition-shadow duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-secondary/50 rounded-full px-3 py-1">
                    <CalendarDays className="h-3 w-3" />
                    {exp.startDate}{exp.endDate ? ` - ${exp.endDate}` : " - Presente"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 className="h-4 w-4 text-project-1/70" />
                  {exp.company}
                </div>
                {exp.description && (
                  <p className="mt-2 text-sm text-muted-foreground">{exp.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {items.length === 0 && (
        <p className="mt-6 text-center text-sm text-muted-foreground italic">
          Los datos mostrados son de ejemplo. Agrega tu experiencia real desde el Panel Developer.
        </p>
      )}
    </section>
  );
};

export default Experiencia;
