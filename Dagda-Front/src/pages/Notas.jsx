// Navbar centralizado en App.jsx
import NoteCard from "../features/Notas/NoteCard";
import { BookOpen } from "lucide-react";

const notes = [
  {
    type: "tip",
    content: "Usar React Query para el manejo de estado del servidor mejora significativamente el rendimiento.",
    projectNumber: 1,
    date: "20/02/2024",
  },
  {
    type: "nota",
    content: "La integración con Stripe requiere configurar webhooks para manejar eventos de pago.",
    projectNumber: 1,
    date: "25/02/2024",
  },
  {
    type: "comentario",
    content: "El sistema de autenticación debe soportar OAuth para Google y GitHub.",
    projectNumber: 1,
    date: "01/03/2024",
  },
  {
    type: "comentario",
    content: "Considerar usar Chart.js en lugar de D3 para gráficos más simples y mejor rendimiento.",
    projectNumber: 2,
    date: "10/04/2024",
  },
  {
    type: "tip",
    content: "FastAPI es excelente para crear endpoints RESTful rápidamente con documentación automática.",
    projectNumber: 2,
    date: "15/04/2024",
  },
  {
    type: "nota",
    content: "Los dashboards deben ser responsivos y funcionar bien en tablets para usuarios móviles.",
    projectNumber: 2,
    date: "20/04/2024",
  },
  {
    type: "nota",
    content: "Planificar la arquitectura de microservicios antes de comenzar el desarrollo.",
    projectNumber: 3,
    date: "28/06/2024",
  },
  {
    type: "comentario",
    content: "Evaluar WebSocket vs Server-Sent Events para las actualizaciones en tiempo real.",
    projectNumber: 3,
    date: "29/06/2024",
  },
  {
    type: "tip",
    content: "Goroutines son perfectas para manejar múltiples conexiones de chat simultáneas.",
    projectNumber: 3,
    date: "30/06/2024",
  },
];

const Notas = () => {
  return (
    <>
      <section className="mb-12 animate-fade-in pt-3">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-warm">
            <BookOpen className="h-5 w-5 text-foreground" />
          </div>
          <span className="font-mono text-sm text-project-3">Documentación</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Notas y <span className="text-gradient-primary">Tips</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Colección de notas, tips y comentarios sobre el desarrollo de cada proyecto.
        </p>
      </section>

      {/* Filter by project */}
      <div className="flex gap-2 mb-8 flex-wrap">
        <button className="px-4 py-2 rounded-lg bg-secondary text-foreground text-sm font-medium hover:bg-muted transition-colors">
          Todos
        </button>
        <button className="px-4 py-2 rounded-lg bg-project-1/20 text-project-1 text-sm font-medium hover:bg-project-1/30 transition-colors border border-project-1/30">
          Proyecto #1
        </button>
        <button className="px-4 py-2 rounded-lg bg-project-2/20 text-project-2 text-sm font-medium hover:bg-project-2/30 transition-colors border border-project-2/30">
          Proyecto #2
        </button>
        <button className="px-4 py-2 rounded-lg bg-project-3/20 text-project-3 text-sm font-medium hover:bg-project-3/30 transition-colors border border-project-3/30">
          Proyecto #3
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 pb-16">
        {notes.map((note, index) => (
          <div
            key={index}
            className="animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <NoteCard {...note} />
          </div>
        ))}
      </div>
    </>
  );
};

export default Notas;
