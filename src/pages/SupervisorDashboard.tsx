import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const mockCases = [
  { id: "AL-1201", pnr: "PNR123", estado: "Prioritario", asignado: "Analista 1" },
  { id: "AL-1202", pnr: "PNR456", estado: "En revisión", asignado: "Analista 2" },
  { id: "AL-1203", pnr: "PNR789", estado: "Sin asignar", asignado: "-" },
];

const SupervisorDashboard = () => {
  const asignar = (id: string) => toast.success(`Asignación masiva ejecutada para ${id}`);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Panel de Supervisor</h1>
        <p className="text-muted-foreground">
          Control de casos prioritarios, asignación masiva e individual y seguimiento.
        </p>
      </div>

      <Card className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Reservas prioritarias</h3>
          <Button onClick={() => toast.success("Asignación masiva completada")}>Asignar masivamente</Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Case ID</TableHead>
              <TableHead>PNR</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Asignado a</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockCases.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-medium">{c.id}</TableCell>
                <TableCell>{c.pnr}</TableCell>
                <TableCell>
                  <Badge variant="outline">{c.estado}</Badge>
                </TableCell>
                <TableCell>{c.asignado}</TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="outline" onClick={() => asignar(c.id)}>
                    Asignar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default SupervisorDashboard;






