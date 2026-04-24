export type CurrencyType = 
  | "medical"
  | "bfr"
  | "ipc"
  | "flight_review"
  | "insurance"
  | "renter_checkout";

export interface CurrencyItem {
  id: string;
  name: string;
  type: CurrencyType;
  expirationDate: string;
  notes?: string;
}

export interface AlertStatus {
  days: number;
  label: "green" | "yellow" | "red";
}

export function getAlertStatus(dateStr: string): AlertStatus {
  const expiration = new Date(dateStr);
  const now = new Date();
  const diffTime = expiration.getTime() - now.getTime();
  const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (days < 30) return { days, label: "red" };
  if (days < 90) return { days, label: "yellow" };
  return { days, label: "green" };
}
