// Navbar centralizado en App.jsx
import ProjectCard from "../features/Proyectos/ProjectedCard";
import { FolderKanban } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Plataforma de comercio electrónico con carrito de compras y pasarela de pagos.",
    frontend: "React",
    backend: "Node.js",
    startDate: "15/01/2024",
    endDate: "30/03/2024",
    projectNumber: 1,
    status: "completado",
  },
  {
    title: "Dashboard Analytics",
    description: "Panel de análisis con visualización de datos en tiempo real.",
    frontend: "Vue.js",
    backend: "Python",
    startDate: "01/04/2024",
    endDate: "15/06/2024",
    projectNumber: 2,
    status: "en-progreso",
  },
  {
    title: "Social Media App",
    description: "Aplicación de redes sociales con mensajería y feed personalizado.",
    frontend: "Next.js",
    backend: "Go",
    startDate: "01/07/2024",
    endDate: "30/09/2024",
    projectNumber: 3,
    status: "planificado",
  },
];

const Proyectos = () => {
  return (
    <>
      <section className="mb-12 animate-fade-in pt-3">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-accent">
            <FolderKanban className="h-5 w-5 text-accent-foreground" />
          </div>
          <span className="font-mono text-sm text-accent">Gestión</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Todos los <span className="text-gradient-primary">Proyectos</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Vista detallada de todos los proyectos con su stack tecnológico y fechas.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 pb-16">
        {projects.map((project, index) => (
          <div
            key={project.title}
            className="animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <ProjectCard {...project} />
          </div>
        ))}
      </div>
    </>
  );
};

export default Proyectos;
