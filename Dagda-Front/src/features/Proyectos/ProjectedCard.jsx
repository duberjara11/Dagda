import { Calendar, Code, Server, Github, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";

const COLOR_COUNT = 3;

const colorClasses = {
  1: "border-project-1/30 hover:border-project-1/60",
  2: "border-project-2/30 hover:border-project-2/60",
  3: "border-project-3/30 hover:border-project-3/60",
};

const accentClasses = {
  1: "bg-project-1",
  2: "bg-project-2",
  3: "bg-project-3",
};

const statusConfig = {
  "en-progreso": { label: "En Progreso", variant: "default" },
  completado: { label: "Completado", variant: "secondary" },
  planificado: { label: "Planificado", variant: "outline" },
};

const ProjectCard = ({
  id,
  name,
  description,
  frontendTech,
  backendTech,
  startDate,
  endDate,
  status,
  githubUrl,
  liveUrl,
}) => {
  const slot = ((id - 1) % COLOR_COUNT) + 1;
  const resolvedStatus = statusConfig[status] ?? { label: status ?? "—", variant: "outline" };

  return (
    <Card
      className={`group relative overflow-hidden bg-gradient-card border-2 ${colorClasses[slot]} transition-all duration-300 hover:shadow-card hover:-translate-y-1`}
    >
      {/* Accent line */}
      <div className={`absolute top-0 left-0 right-0 h-1 ${accentClasses[slot]}`} />

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <span className="font-mono text-xs text-muted-foreground">
              Proyecto #{id}
            </span>
            <h3 className="mt-1 text-xl font-bold text-foreground">{name}</h3>
          </div>
          <Badge variant={resolvedStatus.variant} className="text-xs">
            {resolvedStatus.label}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground mt-2">{description}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Tech Stack */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 rounded-lg bg-secondary/50 px-3 py-2">
            <Code className="h-4 w-4 text-primary" />
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                Frontend
              </span>
              <span className="font-mono text-sm font-medium text-foreground">
                {frontendTech ?? "—"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-secondary/50 px-3 py-2">
            <Server className="h-4 w-4 text-accent" />
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                Backend
              </span>
              <span className="font-mono text-sm font-medium text-foreground">
                {backendTech ?? "—"}
              </span>
            </div>
          </div>
        </div>

        {/* Dates */}
        <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 px-3 py-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div className="text-xs">
              <span className="text-muted-foreground">Inicio: </span>
              <span className="font-mono font-medium text-foreground">{startDate ?? "—"}</span>
            </div>
          </div>
          <div className="h-4 w-px bg-border" />
          <div className="text-xs">
            <span className="text-muted-foreground">Fin: </span>
            <span className="font-mono font-medium text-foreground">{endDate ?? "—"}</span>
          </div>
        </div>

        {/* Links */}
        {(githubUrl || liveUrl) && (
          <div className="flex items-center gap-3 pt-1">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Demo
              </a>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProjectCard;