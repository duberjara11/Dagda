import { useNavigate } from "react-router-dom";
import { Code2, Eye, User, Lock, Mail } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { loginAdmin } from "@/features/Auth/services/authService.js";
import { useState } from "react";

const Login = () => {
  const { loginAsAdmin, loginAsGuest } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showDevInput, setShowDevInput] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleGuest = () => {
    loginAsGuest();
    navigate("/");
  };

  const handleDeveloper = async () => {
    if (!showDevInput) {
      setShowDevInput(true);
      return;
    }

    if (!email.trim() || !password.trim()) {
      setError("Email y contraseña son obligatorios");
      setTimeout(() => setError(""), 2500);
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      const data = await loginAdmin({ email, password });
      loginAsAdmin(data.token, {
        name: data.name,
        email: data.email,
        developerId: data.developerId,
      });
      navigate("/admin");
    } catch (err) {
      const msg = err.response?.data?.message || "Credenciales incorrectas";
      setError(msg);
      setTimeout(() => setError(""), 3000);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md flex flex-col items-center gap-6">
        {/* Logo */}
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
          <Code2 className="h-7 w-7 text-primary-foreground" />
        </div>

        {/* Title */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground">
            Bienvenido a <span className="text-primary">Nodo</span>
          </h1>
          <p className="mt-2 text-muted-foreground text-sm">
            Selecciona cómo deseas acceder
          </p>
        </div>

        {/* Cards */}
        <div className="w-full flex flex-col gap-4">
          {/* Guest card */}
          <button
            onClick={handleGuest}
            className="w-full flex items-center gap-4 rounded-xl border border-border bg-card p-5 text-left transition-all duration-200 hover:border-primary/40 hover:shadow-glow/20 group"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary">
              <Eye className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Invitado</p>
              <p className="text-sm text-muted-foreground">
                Explora todos los proyectos y notas en modo lectura
              </p>
            </div>
          </button>

          {/* Developer card */}
          <div className="w-full rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-accent/40">
            <button
              onClick={handleDeveloper}
              disabled={submitting}
              className="w-full flex items-center gap-4 text-left disabled:opacity-60"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/20">
                <User className="h-5 w-5 text-accent" />
              </div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-foreground">
                  {submitting ? "Autenticando..." : "Developer"}
                </p>
                <Lock className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
            </button>

            {!showDevInput && (
              <p className="mt-1 ml-[3.75rem] text-sm text-muted-foreground">
                Accede al panel de administración para gestionar contenido
              </p>
            )}

            {showDevInput && (
              <div className="mt-3 ml-[3.75rem] flex flex-col gap-2">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={submitting}
                    autoFocus
                    className="w-full rounded-lg border border-border bg-secondary/50 pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                  />
                </div>
                <input
                  type="password"
                  placeholder="Contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleDeveloper()}
                  disabled={submitting}
                  className="w-full rounded-lg border border-border bg-secondary/50 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
                {error && (
                  <p className="text-xs text-destructive">{error}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
