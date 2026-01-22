import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Button, Input } from "../../ui";
import { useAuth } from "../../../hooks";
import type { LoginCredentials } from "../../../types";

/**
 * Componente de formulario de login
 * Single Responsibility: Solo maneja el formulario de inicio de sesión
 */
export function LoginForm() {
  const { signIn, loading, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<LoginCredentials>({
    email: "",
    password: "",
  });
  const [formErrors, setFormErrors] = useState<Partial<LoginCredentials>>({});

  /**
   * Validar formulario
   */
  const validate = (): boolean => {
    const errors: Partial<LoginCredentials> = {};

    if (!formData.email) {
      errors.email = "El email es requerido";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Email inválido";
    }

    if (!formData.password) {
      errors.password = "La contraseña es requerida";
    } else if (formData.password.length < 6) {
      errors.password = "Mínimo 6 caracteres";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  /**
   * Manejar cambios en inputs
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Limpiar error del campo
    if (formErrors[name as keyof LoginCredentials]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    // Limpiar error general
    if (error) clearError();
  };

  /**
   * Manejar envío del formulario
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await signIn(formData);
    } catch {
      // Error manejado por el contexto
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-zinc-900">
          Bienvenido de vuelta
        </h2>
        <p className="text-zinc-500 mt-2">
          Ingresa tus credenciales para continuar
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Error general */}
        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Email */}
        <Input
          name="email"
          type="email"
          label="Email"
          placeholder="tu@email.com"
          value={formData.email}
          onChange={handleChange}
          error={formErrors.email}
          leftIcon={<Mail className="w-5 h-5" />}
          autoComplete="email"
        />

        {/* Password */}
        <Input
          name="password"
          type={showPassword ? "text" : "password"}
          label="Contraseña"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          error={formErrors.password}
          leftIcon={<Lock className="w-5 h-5" />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="focus:outline-none">
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          }
          autoComplete="current-password"
        />

        {/* Forgot password */}
        <div className="text-right">
          <Link
            to="/forgot-password"
            className="text-sm text-amber-600 hover:text-amber-700">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        {/* Submit */}
        <Button type="submit" fullWidth loading={loading} size="lg">
          Iniciar sesión
        </Button>
      </form>

      {/* Register link */}
      <p className="mt-6 text-center text-zinc-500">
        ¿No tienes cuenta?{" "}
        <Link
          to="/register"
          className="text-amber-600 font-medium hover:text-amber-700">
          Regístrate
        </Link>
      </p>
    </div>
  );
}
