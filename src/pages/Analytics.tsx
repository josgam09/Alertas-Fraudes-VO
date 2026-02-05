import { BarChart3 } from "lucide-react";

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <BarChart3 className="h-6 w-6 text-primary" />
        <div>
          <h2 className="text-2xl font-bold text-foreground">Voucher Analytics</h2>
          <p className="text-sm text-muted-foreground">
            Análisis y estadísticas de vouchers
          </p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Analytics Dashboard
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Aquí se mostrarán gráficos y métricas sobre el uso de vouchers,
          patrones de fraude, y tendencias de detección.
        </p>
      </div>
    </div>
  );
};

export default Analytics;
