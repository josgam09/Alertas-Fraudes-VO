import { useParams, useNavigate } from "react-router-dom";
import { mockBookings } from "@/data/mockBookings";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { toast } from "sonner";

const BookingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const booking = mockBookings.find(b => b.id === id);

  if (!booking) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Reserva no encontrada</h2>
          <Button onClick={() => navigate("/")}>Volver al Live Stream</Button>
        </div>
      </div>
    );
  }

  const paymentData = booking.paymentMethods.map(pm => ({
    name: pm.type === "VOUCHER" ? "Voucher" : pm.type === "CREDIT_CARD" ? "Tarjeta Crédito" : "Tarjeta Débito",
    value: pm.amount,
    percentage: Math.round((pm.amount / booking.totalAmount) * 100)
  }));

  const COLORS = {
    Voucher: "hsl(var(--chart-1))",
    "Tarjeta Crédito": "hsl(var(--chart-3))",
    "Tarjeta Débito": "hsl(var(--chart-4))"
  };

  const handleApprove = () => {
    toast.success("Reserva aprobada correctamente", {
      description: `PNR ${booking.pnr} liberado para procesamiento`
    });
    navigate("/");
  };

  const handleReject = () => {
    toast.error("Reserva rechazada", {
      description: `Voucher anulado y PNR ${booking.pnr} cancelado`
    });
    navigate("/");
  };

  const voucherPayment = booking.paymentMethods.find(p => p.type === "VOUCHER");
  const cardPayment = booking.paymentMethods.find(p => p.type === "CREDIT_CARD" || p.type === "DEBIT_CARD");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Análisis de Coincidencia</h2>
          <p className="text-sm text-muted-foreground">PNR: {booking.pnr}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Column 1: Current Booking */}
        <Card className="p-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
            Reserva Actual
          </h3>
          
          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground mb-1">PNR</p>
              <p className="font-mono font-bold text-lg text-foreground">{booking.pnr}</p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground mb-2">División de Pago</p>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={paymentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {paymentData.map((entry) => (
                      <Cell key={entry.name} fill={COLORS[entry.name as keyof typeof COLORS]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => `€${value}`}
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "#fff"
                    }}
                    itemStyle={{ color: "#fff" }}
                    labelStyle={{ color: "#fff" }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 pt-2">
              <div className="bg-accent/50 p-3 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Detalles del Voucher</p>
                <p className="font-mono text-sm text-foreground">{voucherPayment?.details?.code}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Emisión: {voucherPayment?.details?.issuingDate}
                </p>
                <p className="text-xs text-muted-foreground">
                  Origen: {voucherPayment?.details?.origin}
                </p>
              </div>

              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Nombre:</span>
                  <span className="font-medium text-foreground">{booking.passenger.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-mono text-xs text-foreground">{booking.passenger.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Teléfono:</span>
                  <span className="font-mono text-xs text-foreground">{booking.passenger.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">IP:</span>
                  <span className="font-mono text-xs text-foreground">{booking.passenger.ipAddress}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Column 2: Match Trigger */}
        <Card className="p-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
            Disparador de Coincidencia
          </h3>

          {booking.matchCriteria ? (
            <>
              <div className="bg-destructive/10 border border-destructive rounded-lg p-4 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-destructive">COINCIDENCIA EN WATCHLIST</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Se encontraron {booking.matchCriteria.length} coincidencias con registros sospechosos
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium text-foreground">Criterios de Coincidencia:</p>
                {booking.matchCriteria.map((criteria, index) => (
                  <div key={index} className="bg-accent/50 rounded-lg p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">{criteria.field}</span>
                      <Badge 
                        variant={criteria.confidence >= 90 ? "destructive" : "default"}
                        className={criteria.confidence >= 90 ? "" : "bg-warning text-warning-foreground"}
                      >
                        {criteria.confidence}% confianza
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{criteria.description}</p>
                  </div>
                ))}
              </div>

              {booking.velocityAttempts && booking.velocityAttempts > 1 && (
                <div className="bg-warning/10 border border-warning rounded-lg p-4">
                  <p className="font-semibold text-warning mb-1">Control de Velocidad</p>
                  <p className="text-sm text-foreground">
                    Este voucher ha sido intentado <span className="font-bold">{booking.velocityAttempts} veces</span> en la última hora
                  </p>
                </div>
              )}

              {cardPayment && (
                <div className="bg-accent/50 rounded-lg p-4">
                  <p className="text-sm font-medium text-foreground mb-2">Inspector de Pago Adicional</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tipo:</span>
                      <span className="font-medium text-foreground">
                        {cardPayment.type === "CREDIT_CARD" ? "Tarjeta Crédito" : "Tarjeta Débito"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">BIN:</span>
                      <span className="font-mono text-foreground">{cardPayment.details?.bin}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Últimos 4:</span>
                      <span className="font-mono text-foreground">{cardPayment.details?.last4}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Titular:</span>
                      <span className="font-medium text-foreground">{cardPayment.details?.holder}</span>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="bg-success/10 border border-success rounded-lg p-4 flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-success">Sin Coincidencias</p>
                <p className="text-xs text-muted-foreground mt-1">
                  No se encontraron registros sospechosos para esta reserva
                </p>
              </div>
            </div>
          )}
        </Card>

        {/* Column 3: Suspect Profile */}
        <Card className="p-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
            Perfil del Sospechoso
          </h3>

          {booking.suspectProfile ? (
            <div className="space-y-4">
              <div className="bg-destructive/10 border border-destructive rounded-lg p-4">
                <p className="text-xs text-muted-foreground mb-1">ID de Sospechoso</p>
                <p className="font-mono font-bold text-destructive">{booking.suspectProfile.id}</p>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Valor Total de Fraude</p>
                  <p className="text-2xl font-bold text-destructive">
                    €{booking.suspectProfile.totalFraudValue.toLocaleString()}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total de Intentos</p>
                  <p className="text-xl font-bold text-foreground">{booking.suspectProfile.totalAttempts}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-2">PNRs Anteriores</p>
                  <div className="flex flex-wrap gap-2">
                    {booking.suspectProfile.previousPNRs.map((pnr) => (
                      <Badge key={pnr} variant="outline" className="font-mono">
                        {pnr}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Primera Detección</p>
                    <p className="text-sm font-medium text-foreground">
                      {new Date(booking.suspectProfile.firstSeen).toLocaleDateString('es-ES')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Última Actividad</p>
                    <p className="text-sm font-medium text-foreground">
                      {new Date(booking.suspectProfile.lastSeen).toLocaleDateString('es-ES')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-sm text-muted-foreground text-center">
                No hay datos históricos disponibles para este pasajero
              </p>
            </div>
          )}
        </Card>
      </div>

      {/* Action Bar */}
      <div className="sticky bottom-0 bg-card border border-border rounded-lg p-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Score de Riesgo</p>
            <p className="text-2xl font-bold text-destructive">{booking.riskScore}</p>
          </div>
          <div className="h-12 w-px bg-border" />
          <div>
            <p className="text-xs text-muted-foreground">Estado</p>
            <p className="text-sm font-medium text-foreground capitalize">{booking.status}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            size="lg"
            onClick={handleApprove}
            className="gap-2"
          >
            <CheckCircle className="h-4 w-4" />
            Liberar Reserva (Falso Positivo)
          </Button>
          <Button
            variant="destructive"
            size="lg"
            onClick={handleReject}
            className="gap-2"
          >
            <XCircle className="h-4 w-4" />
            Anular Voucher & Cancelar PNR
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookingDetail;
