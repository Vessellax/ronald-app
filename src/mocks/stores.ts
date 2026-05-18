export interface Store {
  id: string;
  name: string;
  city: string;
  state: string;
  region: string;
  manager: string;
  salesToday: number;
  salesYesterday: number;
  laborPct: number;
  laborTarget: number;
  foodCostPct: number;
  foodCostTarget: number;
  throughput: number;
  driveThruTime: number;
  orderAccuracy: number;
  healthScore: number;
  status: "open" | "closed" | "limited";
  openedAt: string;
  lastSync: string;
}

export const stores: Store[] = [
  { id: "184", name: "Store #184", city: "Miami", state: "FL", region: "Southeast", manager: "Carlos Mendez", salesToday: 24561, salesYesterday: 22100, laborPct: 39.6, laborTarget: 28.5, foodCostPct: 31.2, foodCostTarget: 29.0, throughput: 123, driveThruTime: 3.2, orderAccuracy: 94.1, healthScore: 62, status: "open", openedAt: "7:00 AM", lastSync: "2m ago" },
  { id: "22", name: "Store #22", city: "Orlando", state: "FL", region: "Southeast", manager: "Maria Santos", salesToday: 21345, salesYesterday: 19800, laborPct: 24.1, laborTarget: 28.5, foodCostPct: 28.1, foodCostTarget: 29.0, throughput: 115, driveThruTime: 2.1, orderAccuracy: 97.8, healthScore: 88, status: "open", openedAt: "6:00 AM", lastSync: "1m ago" },
  { id: "45", name: "Store #45", city: "Tampa", state: "FL", region: "Southeast", manager: "James Williams", salesToday: 18742, salesYesterday: 20100, laborPct: 31.3, laborTarget: 28.5, foodCostPct: 30.6, foodCostTarget: 29.0, throughput: 98, driveThruTime: 3.1, orderAccuracy: 95.5, healthScore: 71, status: "open", openedAt: "6:30 AM", lastSync: "3m ago" },
  { id: "12", name: "Store #12", city: "Atlanta", state: "GA", region: "Southeast", manager: "Tanya Davis", salesToday: 17892, salesYesterday: 18500, laborPct: 26.8, laborTarget: 28.5, foodCostPct: 27.5, foodCostTarget: 29.0, throughput: 105, driveThruTime: 2.4, orderAccuracy: 98.2, healthScore: 90, status: "open", openedAt: "6:00 AM", lastSync: "2m ago" },
  { id: "31", name: "Store #31", city: "Dallas", state: "TX", region: "Southwest", manager: "Roberto Garcia", salesToday: 16231, salesYesterday: 17800, laborPct: 29.6, laborTarget: 28.5, foodCostPct: 32.1, foodCostTarget: 29.0, throughput: 87, driveThruTime: 2.8, orderAccuracy: 93.7, healthScore: 65, status: "open", openedAt: "7:00 AM", lastSync: "5m ago" },
  { id: "67", name: "Store #67", city: "Houston", state: "TX", region: "Southwest", manager: "Amanda Chen", salesToday: 22180, salesYesterday: 21400, laborPct: 27.2, laborTarget: 28.5, foodCostPct: 28.8, foodCostTarget: 29.0, throughput: 118, driveThruTime: 2.3, orderAccuracy: 96.9, healthScore: 85, status: "open", openedAt: "6:00 AM", lastSync: "1m ago" },
  { id: "103", name: "Store #103", city: "Charlotte", state: "NC", region: "Southeast", manager: "Derek Johnson", salesToday: 19450, salesYesterday: 18900, laborPct: 28.9, laborTarget: 28.5, foodCostPct: 29.4, foodCostTarget: 29.0, throughput: 108, driveThruTime: 2.6, orderAccuracy: 97.1, healthScore: 82, status: "open", openedAt: "6:30 AM", lastSync: "4m ago" },
  { id: "56", name: "Store #56", city: "Nashville", state: "TN", region: "Southeast", manager: "Lisa Park", salesToday: 15620, salesYesterday: 16200, laborPct: 32.1, laborTarget: 28.5, foodCostPct: 31.5, foodCostTarget: 29.0, throughput: 82, driveThruTime: 3.4, orderAccuracy: 92.8, healthScore: 58, status: "open", openedAt: "7:00 AM", lastSync: "2m ago" },
  { id: "78", name: "Store #78", city: "Phoenix", state: "AZ", region: "Southwest", manager: "Michael Torres", salesToday: 20840, salesYesterday: 19600, laborPct: 25.8, laborTarget: 28.5, foodCostPct: 28.2, foodCostTarget: 29.0, throughput: 111, driveThruTime: 2.2, orderAccuracy: 97.4, healthScore: 87, status: "open", openedAt: "6:00 AM", lastSync: "1m ago" },
  { id: "91", name: "Store #91", city: "Denver", state: "CO", region: "Mountain", manager: "Sarah Mitchell", salesToday: 14320, salesYesterday: 14800, laborPct: 30.4, laborTarget: 28.5, foodCostPct: 30.1, foodCostTarget: 29.0, throughput: 76, driveThruTime: 2.9, orderAccuracy: 95.0, healthScore: 74, status: "open", openedAt: "7:00 AM", lastSync: "6m ago" },
  { id: "17", name: "Store #17", city: "Jacksonville", state: "FL", region: "Southeast", manager: "Kevin Brown", salesToday: 12890, salesYesterday: 13500, laborPct: 27.6, laborTarget: 28.5, foodCostPct: 29.8, foodCostTarget: 29.0, throughput: 68, driveThruTime: 2.5, orderAccuracy: 96.3, healthScore: 79, status: "open", openedAt: "7:30 AM", lastSync: "3m ago" },
  { id: "39", name: "Store #39", city: "Las Vegas", state: "NV", region: "Southwest", manager: "Jessica Lee", salesToday: 28960, salesYesterday: 26400, laborPct: 26.1, laborTarget: 28.5, foodCostPct: 27.9, foodCostTarget: 29.0, throughput: 143, driveThruTime: 2.0, orderAccuracy: 98.5, healthScore: 93, status: "open", openedAt: "5:00 AM", lastSync: "1m ago" },
];

export function getStore(id: string): Store | undefined {
  return stores.find(s => s.id === id);
}
