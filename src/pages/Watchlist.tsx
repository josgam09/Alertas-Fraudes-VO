import { Database } from "lucide-react";

const Watchlist = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Database className="h-6 w-6 text-primary" />
        <div>
          <h2 className="text-2xl font-bold text-foreground">Watchlist Manager</h2>
          <p className="text-sm text-muted-foreground">
            Base de datos de delincuentes conocidos
          </p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <Database className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Gestión de Watchlist
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Esta sección permitirá gestionar la base de datos de perfiles sospechosos,
          agregar nuevos registros y mantener la información actualizada.
        </p>
      </div>
    </div>
  );
};

export default Watchlist;
