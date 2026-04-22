import { Lightbulb, MessageSquare, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader } from "../../components/ui/card";

const NoteCard = ({ type, content, projectNumber, date }) => {
  const typeConfig = {
    nota: {
      icon: MessageSquare,
      label: "Nota",
      bgClass: "bg-secondary/50",
      iconClass: "text-muted-foreground",
    },
    tip: {
      icon: Lightbulb,
      label: "Tip",
      bgClass: "bg-project-3/10",
      iconClass: "text-project-3",
    },
    comentario: {
      icon: AlertCircle,
      label: "Comentario",
      bgClass: "bg-primary/10",
      iconClass: "text-primary",
    },
  };

  const projectColorClass = {
    1: "border-l-project-1",
    2: "border-l-project-2",
    3: "border-l-project-3",
  };

  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <Card
      className={`overflow-hidden border-l-4 ${projectColorClass[projectNumber]} bg-card transition-all duration-200 hover:shadow-card hover:bg-secondary/20`}
    >
      <CardHeader className="pb-2 pt-3 px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`rounded-md p-1.5 ${config.bgClass}`}>
              <Icon className={`h-3.5 w-3.5 ${config.iconClass}`} />
            </div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {config.label}
            </span>
          </div>
          <span className="font-mono text-[10px] text-muted-foreground">
            P#{projectNumber}
          </span>
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-3">
        <p className="text-sm text-foreground leading-relaxed">{content}</p>
        {date && (
          <p className="mt-2 font-mono text-[10px] text-muted-foreground">
            {date}
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default NoteCard;