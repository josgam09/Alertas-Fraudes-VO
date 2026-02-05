import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

const analystCases = [
  { id: "AL-2001", estado: "En revisión", detalle: "PNR998 - Pago mixto" },
  { id: "AL-2002", estado: "Pendiente info", detalle: "PNR877 - Riesgo medio" },
  { id: "AL-2003", estado: "Cerrado", detalle: "PNR655 - Aprobado" },
];

const AnalystDashboard = () => {
  const [filter, setFilter] = useState<string>("todos");
  const filtered =
    filter === "todos" ? analystCases : analystCases.filter((c) => c.estado === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Panel de Analista</h1>
        <p className="text-muted-foreground">
          Solo ves las reservas asignadas a tu usuario y puedes gestionarlas hasta cierre.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Filtrar por estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos</SelectItem>
            <SelectItem value="En revisión">En revisión</SelectItem>
            <SelectItem value="Pendiente info">Pendiente info</SelectItem>
            <SelectItem value="Cerrado">Cerrado</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-3">
        {filtered.map((c) => (
          <Card key={c.id} className="p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">{c.detalle}</p>
              <p className="text-xs text-muted-foreground">Case: {c.id}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">{c.estado}</Badge>
              <Button size="sm" variant="outline">
                Abrir
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AnalystDashboard;






