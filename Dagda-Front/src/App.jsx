import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "./components/common/ThemeProvider";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Proyectos from "./pages/Proyectos";
import Notas from "./pages/Notas";
import Login from "./pages/Login";
import AdminPanel from "./pages/AdminPanel";
import NotFound from "./pages/NotFound";
import ExperienciaPage from "./pages/Experiencia";
import { Toaster } from "./components/ui/toaster";
import SonnerToaster from "./components/ui/sonner";
import TooltipProvider from "./components/ui/tooltip";
import Navbar from "./layout/Navbar";
import Layout from "./layout/Layout";

const queryClient = new QueryClient();

/** Redirige a /login si el usuario no está autenticado */
function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

const AppRoutes = () => (
  <>
    <Toaster />
    <SonnerToaster />
    <Navbar />
    <Layout>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Index />} />
        <Route path="/proyectos" element={<Proyectos />} />
        <Route path="/notas" element={<Notas />} />
        <Route path="/experiencia" element={<ExperienciaPage />} />
        <Route path="/admin" element={<RequireAuth><AdminPanel /></RequireAuth>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  </>
);

const App = () => (
  <ThemeProvider>
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <AppRoutes />
        </TooltipProvider>
      </QueryClientProvider>
    </AuthProvider>
  </ThemeProvider>
);

export default App;