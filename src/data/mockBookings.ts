import { Booking } from "@/types/booking";

export const mockBookings: Booking[] = [
  {
    id: "1",
    pnr: "XYZ123",
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    status: "flagged",
    riskScore: 95,
    route: "MAD-BCN",
    departureDate: "2025-12-15",
    totalAmount: 250,
    velocityAttempts: 3,
    passenger: {
      name: "María García López",
      email: "maria.garcia@email.com",
      phone: "+34 612 345 678",
      ipAddress: "185.23.45.67"
    },
    paymentMethods: [
      {
        type: "VOUCHER",
        amount: 200,
        details: {
          code: "VOUCHER2024ABC",
          issuingDate: "2024-10-15",
          origin: "Compensación retraso"
        }
      },
      {
        type: "CREDIT_CARD",
        amount: 50,
        details: {
          last4: "4532",
          bin: "453267",
          holder: "M GARCIA"
        }
      }
    ],
    matchCriteria: [
      {
        field: "Email",
        confidence: 98,
        description: "Email coincide con delincuente conocido"
      },
      {
        field: "Tarjeta BIN",
        confidence: 85,
        description: "BIN usado en chargeback previo"
      },
      {
        field: "Teléfono",
        confidence: 92,
        description: "Vinculado a 3 cuentas diferentes"
      }
    ],
    suspectProfile: {
      id: "SUSP-001",
      totalFraudValue: 3500,
      previousPNRs: ["ABC456", "DEF789", "GHI012"],
      firstSeen: "2024-08-10",
      lastSeen: "2024-11-18",
      totalAttempts: 7
    }
  },
  {
    id: "2",
    pnr: "ABC789",
    createdAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    status: "flagged",
    riskScore: 78,
    route: "BCN-VLC",
    departureDate: "2025-12-20",
    totalAmount: 180,
    velocityAttempts: 2,
    passenger: {
      name: "Carlos Rodríguez",
      email: "carlos.r@mail.com",
      phone: "+34 698 765 432",
      ipAddress: "92.45.178.23"
    },
    paymentMethods: [
      {
        type: "VOUCHER",
        amount: 150,
        details: {
          code: "GIFT2024XYZ",
          issuingDate: "2024-09-20",
          origin: "Tarjeta regalo corporativa"
        }
      },
      {
        type: "CREDIT_CARD",
        amount: 30,
        details: {
          last4: "8765",
          bin: "876543",
          holder: "C RODRIGUEZ"
        }
      }
    ],
    matchCriteria: [
      {
        field: "Teléfono",
        confidence: 75,
        description: "Número asociado a intentos previos"
      }
    ],
    suspectProfile: {
      id: "SUSP-002",
      totalFraudValue: 890,
      previousPNRs: ["JKL345"],
      firstSeen: "2024-10-01",
      lastSeen: "2024-11-19",
      totalAttempts: 2
    }
  },
  {
    id: "3",
    pnr: "DEF456",
    createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    status: "pending",
    riskScore: 45,
    route: "SVQ-MAD",
    departureDate: "2025-12-18",
    totalAmount: 220,
    passenger: {
      name: "Ana Martínez",
      email: "ana.martinez@company.es",
      phone: "+34 645 123 987",
      ipAddress: "213.45.89.12"
    },
    paymentMethods: [
      {
        type: "VOUCHER",
        amount: 180,
        details: {
          code: "CORP2024DEF",
          issuingDate: "2024-11-01",
          origin: "Voucher corporativo"
        }
      },
      {
        type: "CREDIT_CARD",
        amount: 40,
        details: {
          last4: "3421",
          bin: "342156",
          holder: "ANA MARTINEZ"
        }
      }
    ]
  },
  {
    id: "4",
    pnr: "GHI789",
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    status: "approved",
    riskScore: 12,
    route: "AGP-PMI",
    departureDate: "2025-12-22",
    totalAmount: 195,
    passenger: {
      name: "Pedro Sánchez",
      email: "pedro.s@email.com",
      phone: "+34 677 888 999",
      ipAddress: "78.123.45.67"
    },
    paymentMethods: [
      {
        type: "VOUCHER",
        amount: 150,
        details: {
          code: "LOYAL2024GHI",
          issuingDate: "2024-10-10",
          origin: "Programa fidelización"
        }
      },
      {
        type: "CREDIT_CARD",
        amount: 45,
        details: {
          last4: "9012",
          bin: "901234",
          holder: "PEDRO SANCHEZ"
        }
      }
    ]
  },
  {
    id: "5",
    pnr: "JKL012",
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    status: "flagged",
    riskScore: 88,
    route: "VLC-IBZ",
    departureDate: "2025-12-25",
    totalAmount: 280,
    velocityAttempts: 5,
    passenger: {
      name: "Laura Fernández",
      email: "laura.f@hotmail.com",
      phone: "+34 622 333 444",
      ipAddress: "195.78.90.123"
    },
    paymentMethods: [
      {
        type: "VOUCHER",
        amount: 250,
        details: {
          code: "PROMO2024JKL",
          issuingDate: "2024-08-15",
          origin: "Campaña promocional"
        }
      },
      {
        type: "CREDIT_CARD",
        amount: 30,
        details: {
          last4: "5678",
          bin: "567891",
          holder: "L FERNANDEZ"
        }
      }
    ],
    matchCriteria: [
      {
        field: "IP Address",
        confidence: 88,
        description: "IP vinculada a múltiples fraudes"
      },
      {
        field: "Email",
        confidence: 82,
        description: "Patrón sospechoso en dominio"
      }
    ],
    suspectProfile: {
      id: "SUSP-003",
      totalFraudValue: 2100,
      previousPNRs: ["MNO678", "PQR901"],
      firstSeen: "2024-09-05",
      lastSeen: "2024-11-19",
      totalAttempts: 4
    }
  }
];
