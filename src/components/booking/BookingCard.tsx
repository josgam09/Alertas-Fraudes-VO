import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Booking } from "@/types/booking";
import { AlertTriangle, Clock, CheckCircle, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface BookingCardProps {
  booking: Booking;
}

export function BookingCard({ booking }: BookingCardProps) {
  const navigate = useNavigate();

  const getStatusIcon = () => {
    switch (booking.status) {
      case "flagged":
        return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case "pending":
        return <Clock className="h-4 w-4 text-warning" />;
      case "approved":
        return <CheckCircle className="h-4 w-4 text-success" />;
      case "rejected":
        return <XCircle className="h-4 w-4 text-destructive" />;
    }
  };

  const getStatusBadge = () => {
    switch (booking.status) {
      case "flagged":
        return <Badge variant="destructive">Sospechoso</Badge>;
      case "pending":
        return <Badge className="bg-warning text-warning-foreground">Pendiente</Badge>;
      case "approved":
        return <Badge className="bg-success text-success-foreground">Aprobado</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rechazado</Badge>;
    }
  };

  const getRiskColor = () => {
    if (booking.riskScore >= 80) return "text-destructive";
    if (booking.riskScore >= 50) return "text-warning";
    return "text-success";
  };

  const voucherPayment = booking.paymentMethods.find(p => p.type === "VOUCHER");
  const voucherPercentage = voucherPayment ? Math.round((voucherPayment.amount / booking.totalAmount) * 100) : 0;

  const timeAgo = () => {
    const minutes = Math.floor((Date.now() - new Date(booking.createdAt).getTime()) / 60000);
    if (minutes < 1) return "Ahora mismo";
    if (minutes === 1) return "Hace 1 minuto";
    if (minutes < 60) return `Hace ${minutes} minutos`;
    const hours = Math.floor(minutes / 60);
    return hours === 1 ? "Hace 1 hora" : `Hace ${hours} horas`;
  };

  return (
    <Card 
      className="p-4 hover:bg-accent/50 cursor-pointer transition-colors"
      onClick={() => navigate(`/booking/${booking.id}`)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {getStatusIcon()}
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-semibold text-foreground">{booking.pnr}</span>
              {getStatusBadge()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">{timeAgo()}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Score de Riesgo</p>
          <p className={`text-2xl font-bold ${getRiskColor()}`}>{booking.riskScore}</p>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Pasajero:</span>
          <span className="font-medium text-foreground">{booking.passenger.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Ruta:</span>
          <span className="font-medium text-foreground">{booking.route}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Voucher:</span>
          <span className="font-medium text-foreground">{voucherPercentage}%</span>
        </div>
        {booking.velocityAttempts && booking.velocityAttempts > 1 && (
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Intentos:</span>
            <Badge variant="destructive" className="text-xs">
              {booking.velocityAttempts}x en 1h
            </Badge>
          </div>
        )}
      </div>
    </Card>
  );
}
