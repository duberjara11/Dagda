import { Link, useLocation, useNavigate } from "react-router-dom";
import { Code2, Home, FolderKanban, BookOpen, Briefcase, Sun, Moon, Settings, LogOut } from "lucide-react";
import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { useAuth } from "@/contexts/AuthContext";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const navRef = useRef(null);
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const { theme, setTheme } = useTheme();

  // Publicar --navbar-height en :root para que Layout y otros componentes lo usen
  useEffect(() => {
    const updateNavbarHeight = () => {
      if (navRef.current) {
        const height = navRef.current.offsetHeight;
        document.documentElement.style.setProperty('--navbar-height', `${height}px`);
      }
    };
    updateNavbarHeight();
    window.addEventListener('resize', updateNavbarHeight);
    return () => window.removeEventListener('resize', updateNavbarHeight);
  }, []);

  const navItems = [
    { path: "/", label: "Inicio", icon: Home },
    { path: "/proyectos", label: "Proyectos", icon: FolderKanban },
    { path: "/notas", label: "Notas", icon: BookOpen },
    { path: "/experiencia", label: "Experiencia", icon: Briefcase },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // No mostrar navbar en la página de login
  if (location.pathname === "/login") return null;

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-navbar border-b border-border bg-background/80 backdrop-blur-xl"
    >
      <div className="flex h-16 items-center px-6 w-full">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary">
            <Code2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
            Nodo
          </span>
        </Link>

        {/* spacer */}
        <div className="flex-1" />

        {/* Navigation Links */}
        <div className="flex items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-secondary text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {/* Admin link — solo visible para admin */}
          {isAdmin && (
            <Link
              to="/admin"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                location.pathname === "/admin"
                  ? "bg-accent/15 text-accent border border-accent/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
            >
              <Settings className="h-4 w-4" />
              <span>Admin</span>
            </Link>
          )}

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="relative h-9 w-9 rounded-full border border-border hover:bg-secondary/50 dark:hover:bg-secondary/20 transition-colors duration-200 overflow-hidden"
            aria-label="Toggle theme"
          >
            <Sun className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rotate-0 scale-100 transition-transform duration-200 dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rotate-90 scale-0 transition-transform duration-200 dark:rotate-0 dark:scale-100" />
          </button>

          {/* Role Badge */}
          {isAuthenticated && (
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold border ${
                isAdmin
                  ? "border-accent/40 bg-accent/15 text-accent"
                  : "border-muted bg-secondary text-muted-foreground"
              }`}
            >
              {isAdmin ? "Admin" : "Guest"}
            </span>
          )}

          {/* Logout */}
          {isAuthenticated && (
            <button
              onClick={handleLogout}
              className="relative h-9 w-9 rounded-full border border-border hover:bg-secondary/50 transition-colors duration-200 flex items-center justify-center"
              aria-label="Cerrar sesión"
            >
              <LogOut className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;