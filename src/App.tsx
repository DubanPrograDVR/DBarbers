import { AuthProvider, ToastProvider } from "./contexts";
import { ToastContainer } from "./components/ui";
import { AppRouter } from "./router";

/**
 * Componente principal de la aplicación
 * Composition Pattern: Compone los providers y el router
 */
function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppRouter />
        <ToastContainer />
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
