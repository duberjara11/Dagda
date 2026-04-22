import { createContext, useContext, useState, useEffect, useCallback } from "react";

const AuthContext = createContext(null);

const TOKEN_KEY = "dagda_token";
const USER_KEY = "dagda_user";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY)) || null;
    } catch {
      return null;
    }
  });

  // Sincronizar token en localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  }, [token]);

  // Sincronizar user en localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  }, [user]);

  /** Login de administrador — recibe token y datos del usuario del backend */
  const loginAsAdmin = useCallback((authToken, userData) => {
    setToken(authToken);
    setUser({
      name: userData.name,
      email: userData.email,
      role: "ADMIN",
      developerId: userData.developerId ?? 1,
    });
  }, []);

  /** Acceso como invitado — sin token, solo navegación de lectura */
  const loginAsGuest = useCallback(() => {
    setToken(null);
    setUser({ role: "GUEST" });
  }, []);

  /** Cerrar sesión */
  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  const isAuthenticated = !!user;
  const isAdmin = user?.role === "ADMIN";
  const isGuest = user?.role === "GUEST";
  const developerId = user?.developerId ?? 1;

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        developerId,
        loginAsAdmin,
        loginAsGuest,
        logout,
        isAuthenticated,
        isAdmin,
        isGuest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}
