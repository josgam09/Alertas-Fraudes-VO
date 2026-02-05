export interface PaymentMethod {
  type: 'VOUCHER' | 'CREDIT_CARD' | 'DEBIT_CARD';
  amount: number;
  details?: {
    code?: string;
    last4?: string;
    bin?: string;
    holder?: string;
    issuingDate?: string;
    origin?: string;
  };
}

export interface Passenger {
  name: string;
  email: string;
  phone: string;
  ipAddress: string;
}

export interface MatchCriteria {
  field: string;
  confidence: number;
  description: string;
}

export interface SuspectProfile {
  id: string;
  totalFraudValue: number;
  previousPNRs: string[];
  firstSeen: string;
  lastSeen: string;
  totalAttempts: number;
}

export interface Booking {
  id: string;
  pnr: string;
  createdAt: string;
  status: 'pending' | 'approved' | 'rejected' | 'flagged';
  riskScore: number;
  passenger: Passenger;
  paymentMethods: PaymentMethod[];
  matchCriteria?: MatchCriteria[];
  suspectProfile?: SuspectProfile;
  route: string;
  departureDate: string;
  totalAmount: number;
  velocityAttempts?: number;
}
