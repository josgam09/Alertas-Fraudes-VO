import { BookingCard } from "@/components/booking/BookingCard";
import { mockBookings } from "@/data/mockBookings";
import { AlertTriangle } from "lucide-react";

const Alerts = () => {
  const flaggedBookings = mockBookings
    .filter(b => b.status === "flagged")
    .sort((a, b) => b.riskScore - a.riskScore);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <AlertTriangle className="h-6 w-6 text-destructive" />
        <div>
          <h2 className="text-2xl font-bold text-foreground">Cola de Alertas</h2>
          <p className="text-sm text-muted-foreground">
            Reservas marcadas para revisión prioritaria
          </p>
        </div>
      </div>

      <div className="bg-destructive/10 border border-destructive rounded-lg p-4">
        <p className="text-sm font-medium text-destructive">
          {flaggedBookings.length} reservas requieren atención inmediata
        </p>
      </div>

      <div className="space-y-3">
        {flaggedBookings.length > 0 ? (
          flaggedBookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No hay alertas pendientes en este momento</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Alerts;
