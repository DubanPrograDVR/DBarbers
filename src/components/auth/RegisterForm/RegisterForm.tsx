import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import { Button, Input } from "../../ui";
import { useAuth } from "../../../hooks";
import type { RegisterCredentials } from "../../../types";

/**
 * Errores del formulario de registro
 */
interface FormErrors extends Partial<RegisterCredentials> {
  confirmPassword?: string;
}

/**
 * Componente de formulario de registro
 * Single Responsibility: Solo maneja el formulario de registro
 */
export function RegisterForm() {
  const { signUp, loading, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});

  /**
   * Validar formulario
   */
  const validate = (): boolean => {
    const errors: FormErrors = {};

    if (!formData.full_name.trim()) {
      errors.full_name = "El nombre es requerido";
    } else if (formData.full_name.length < 2) {
      errors.full_name = "Mínimo 2 caracteres";
    }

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

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Las contraseñas no coinciden";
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
    if (formErrors[name as keyof FormErrors]) {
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
      await signUp({
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password,
      });
    } catch {
      // Error manejado por el contexto
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-zinc-900">Crear cuenta</h2>
        <p className="text-zinc-500 mt-2">Comienza a gestionar tus clientes</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Error general */}
        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Nombre */}
        <Input
          name="full_name"
          type="text"
          label="Nombre completo"
          placeholder="Tu nombre"
          value={formData.full_name}
          onChange={handleChange}
          error={formErrors.full_name}
          leftIcon={<User className="w-5 h-5" />}
          autoComplete="name"
        />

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
          placeholder="Mínimo 6 caracteres"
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
          autoComplete="new-password"
        />

        {/* Confirm Password */}
        <Input
          name="confirmPassword"
          type={showPassword ? "text" : "password"}
          label="Confirmar contraseña"
          placeholder="Repite tu contraseña"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={formErrors.confirmPassword}
          leftIcon={<Lock className="w-5 h-5" />}
          autoComplete="new-password"
        />

        {/* Submit */}
        <Button type="submit" fullWidth loading={loading} size="lg">
          Crear cuenta
        </Button>
      </form>

      {/* Login link */}
      <p className="mt-6 text-center text-zinc-500">
        ¿Ya tienes cuenta?{" "}
        <Link
          to="/login"
          className="text-amber-600 font-medium hover:text-amber-700">
          Inicia sesión
        </Link>
      </p>
    </div>
  );
}
