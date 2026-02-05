import { BookingCard } from "@/components/booking/BookingCard";
import { mockBookings } from "@/data/mockBookings";
import { Radio } from "lucide-react";

const LiveStream = () => {
  const sortedBookings = [...mockBookings].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const flaggedCount = mockBookings.filter(b => b.status === "flagged").length;
  const pendingCount = mockBookings.filter(b => b.status === "pending").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Radio className="h-6 w-6 text-primary animate-pulse" />
        <div>
          <h2 className="text-2xl font-bold text-foreground">Live Stream</h2>
          <p className="text-sm text-muted-foreground">
            Reservas entrantes en tiempo real
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Total Reservas</p>
          <p className="text-3xl font-bold text-foreground">{mockBookings.length}</p>
        </div>
        <div className="bg-card border border-destructive/50 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Sospechosas</p>
          <p className="text-3xl font-bold text-destructive">{flaggedCount}</p>
        </div>
        <div className="bg-card border border-warning/50 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Pendientes</p>
          <p className="text-3xl font-bold text-warning">{pendingCount}</p>
        </div>
      </div>

      <div className="space-y-3">
        {sortedBookings.map((booking) => (
          <BookingCard key={booking.id} booking={booking} />
        ))}
      </div>
    </div>
  );
};

export default LiveStream;
