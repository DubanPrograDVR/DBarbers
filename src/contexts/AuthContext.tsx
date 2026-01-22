import {
  createContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { authService } from "../services";
import type { User, LoginCredentials, RegisterCredentials } from "../types";

/**
 * Interface del contexto de autenticación
 */
export interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  signIn: (credentials: LoginCredentials) => Promise<void>;
  signUp: (credentials: RegisterCredentials) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

/**
 * Contexto de autenticación
 * Dependency Inversion: Provee la implementación a través de contexto
 */
export const AuthContext = createContext<AuthContextType | null>(null);

/**
 * Props del AuthProvider
 */
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Provider de autenticación
 * Single Responsibility: Solo maneja el estado de autenticación global
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Inicializar sesión al montar
  useEffect(() => {
    const initAuth = async () => {
      try {
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
      } catch (err) {
        console.error("Error initializing auth:", err);
      } finally {
        setLoading(false);
      }
    };

    initAuth();

    // Escuchar cambios de autenticación
    const {
      data: { subscription },
    } = authService.onAuthStateChange((user) => {
      setUser(user);
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  /**
   * Iniciar sesión
   */
  const signIn = useCallback(async (credentials: LoginCredentials) => {
    try {
      setLoading(true);
      setError(null);
      await authService.signIn(credentials);
      const user = await authService.getCurrentUser();
      setUser(user);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al iniciar sesión";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Registrar usuario
   */
  const signUp = useCallback(async (credentials: RegisterCredentials) => {
    try {
      setLoading(true);
      setError(null);
      await authService.signUp(credentials);
      // Después del registro, iniciar sesión automáticamente
      await authService.signIn({
        email: credentials.email,
        password: credentials.password,
      });
      const user = await authService.getCurrentUser();
      setUser(user);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al registrarse";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Iniciar sesión con Google
   */
  const signInWithGoogle = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      await authService.signInWithGoogle();
      // El redirect de OAuth manejará el resto
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Error al iniciar sesión con Google";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Cerrar sesión
   */
  const signOut = useCallback(async () => {
    try {
      setLoading(true);
      await authService.signOut();
      setUser(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al cerrar sesión";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Limpiar errores
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value: AuthContextType = {
    user,
    loading,
    error,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
