import { Settings as SettingsIcon } from "lucide-react";

const Settings = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <SettingsIcon className="h-6 w-6 text-primary" />
        <div>
          <h2 className="text-2xl font-bold text-foreground">Configuración</h2>
          <p className="text-sm text-muted-foreground">
            Configuración de API y parámetros del sistema
          </p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <SettingsIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Configuración del Sistema
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Gestiona la configuración de API, umbrales de detección,
          y parámetros de seguridad del sistema.
        </p>
      </div>
    </div>
  );
};

export default Settings;
