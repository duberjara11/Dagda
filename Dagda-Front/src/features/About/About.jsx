import { User, Mail, MapPin, Briefcase, GraduationCap, Code, Heart } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const AboutSection = () => {
  const skills = [
    "React", "TypeScript", "Node.js", "Python", "Go", "PostgreSQL", "MongoDB", "Docker", "AWS"
  ];

  const experience = [
    {
      role: "Full Stack Developer",
      company: "Tech Solutions",
      period: "2022 - Presente",
    },
    {
      role: "Frontend Developer",
      company: "Digital Agency",
      period: "2020 - 2022",
    },
  ];

  const education = [
    {
      degree: "Ingeniería en Sistemas",
      institution: "Universidad Tecnológica",
      year: "2020",
    },
  ];

  return (
    <section className="mb-16 animate-fade-in">
      <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
        <span className="h-1 w-1 rounded-full bg-project-2" />
        Sobre Mí
      </h2>
      
      <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-card">
        {/* Header with Avatar */}
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center mb-8 pb-8 border-b border-border">
          <Avatar className="h-24 w-24 ring-4 ring-primary/20">
            <AvatarImage src="/placeholder.svg" alt="Foto de perfil" />
            <AvatarFallback className="bg-gradient-primary text-primary-foreground text-2xl font-bold">
              DN
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Desarrollador <span className="text-gradient-primary">Full Stack</span>
            </h3>
            <p className="text-muted-foreground mb-4 max-w-2xl">
              Apasionado por crear experiencias digitales excepcionales. Con más de 4 años de experiencia 
              en desarrollo web, me especializo en construir aplicaciones modernas, escalables y con 
              un enfoque en la experiencia del usuario.
            </p>
            
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="h-4 w-4 text-project-1" />
                Ciudad, País
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Mail className="h-4 w-4 text-project-2" />
                contacto@email.com
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Briefcase className="h-4 w-4 text-project-3" />
                Disponible para proyectos
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Experience */}
          <div>
            <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-4">
              <Briefcase className="h-4 w-4 text-project-1" />
              Experiencia
            </h4>
            <div className="space-y-4">
              {experience.map((exp, index) => (
                <div key={index} className="relative pl-4 border-l-2 border-project-1/30">
                  <p className="font-medium text-foreground text-sm">{exp.role}</p>
                  <p className="text-muted-foreground text-sm">{exp.company}</p>
                  <p className="text-xs text-muted-foreground/70 font-mono">{exp.period}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-4">
              <GraduationCap className="h-4 w-4 text-project-2" />
              Educación
            </h4>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div key={index} className="relative pl-4 border-l-2 border-project-2/30">
                  <p className="font-medium text-foreground text-sm">{edu.degree}</p>
                  <p className="text-muted-foreground text-sm">{edu.institution}</p>
                  <p className="text-xs text-muted-foreground/70 font-mono">{edu.year}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="md:col-span-2 lg:col-span-1">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-4">
              <Code className="h-4 w-4 text-project-3" />
              Tecnologías
            </h4>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-lg bg-secondary text-foreground text-xs font-mono border border-border hover:border-primary/50 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer - Personal Note */}
        <div className="mt-8 pt-6 border-t border-border">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-secondary/50">
            <Heart className="h-5 w-5 text-project-1 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-muted-foreground italic">
              "Creo en el poder del código para transformar ideas en realidad. Cada proyecto es una 
              oportunidad para aprender, crecer y crear algo que impacte positivamente a los usuarios."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
