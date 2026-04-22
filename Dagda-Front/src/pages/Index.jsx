// Navbar centralizado en App.jsx
import ProjectCard from "../features/Proyectos/ProjectedCard";
import NoteCard from "../features/Notas/NoteCard";
import AboutSection from "../features/About/About";
import { Sparkles } from "lucide-react";
import { useProyectos } from "../features/Proyectos/hooks/useProyectos";
import { useNotas } from "../features/Notas/hooks/useNotas";

const Index = () => {
  const { items: projects, loading: loadingProjects } = useProyectos();
  const { items: notes, loading: loadingNotes } = useNotas();

  return (
    <>
      {/* Hero Section */}
      <section className="mb-16 animate-fade-in pt-3">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-mono text-sm text-primary">Portfolio de Desarrollo</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Mis <span className="text-gradient-primary">Proyectos</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Registro de proyectos en desarrollo con notas, tips y comentarios sobre cada proceso de construcción.
        </p>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Projects Grid */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
          <span className="h-1 w-1 rounded-full bg-primary" />
          Proyectos Principales
        </h2>
        {loadingProjects ? (
          <p className="text-sm text-muted-foreground">Cargando proyectos...</p>
        ) : projects.length === 0 ? (
          <p className="text-sm text-muted-foreground">No hay proyectos registrados aún.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProjectCard {...project} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Notes Section */}
      <section className="pb-16">
        <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
          <span className="h-1 w-1 rounded-full bg-accent" />
          Notas y Comentarios
        </h2>
        {loadingNotes ? (
          <p className="text-sm text-muted-foreground">Cargando notas...</p>
        ) : notes.length === 0 ? (
          <p className="text-sm text-muted-foreground">No hay notas registradas aún.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {notes.map((note, index) => (
              <div
                key={note.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <NoteCard
                  type={note.type ?? "nota"}
                  content={note.content}
                  projectNumber={note.projectId ?? 1}
                  date={note.createdAt}
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Index;

