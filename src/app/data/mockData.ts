export type DeliveryStatus = 'pending' | 'in_progress' | 'delivered' | 'problem';
export type RouteStatus = 'scheduled' | 'in_progress' | 'completed';

export interface VehicleInfo {
  routeId: string;
  initialKm?: number;
  initialFuel?: number; // Porcentagem 0-100
  finalKm?: number;
  finalFuel?: number; // Porcentagem 0-100
  refueled?: boolean;
  refueledAmount?: number; // Litros
  refueledCost?: number; // Reais
  notes?: string;
}

export interface Delivery {
  id: string;
  routeId: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  address: string;
  city: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  status: DeliveryStatus;
  scheduledTime: string;
  deliveredAt?: string;
  notes?: string;
  photoUrl?: string;
  occurrenceType?: string;
  occurrenceDescription?: string;
  sequence: number;
}

export interface Route {
  id: string;
  date: string;
  vehiclePlate: string;
  vehicleType: string;
  status: RouteStatus;
  driverId: string;
  driverName: string;
  totalDeliveries: number;
  completedDeliveries: number;
  startTime: string;
  endTime?: string;
}

export const mockRoutes: Route[] = [
  {
    id: 'route-001',
    date: '2026-02-10',
    vehiclePlate: 'ABC-1234',
    vehicleType: 'Van',
    status: 'in_progress',
    driverId: 'driver-1',
    driverName: 'João Silva',
    totalDeliveries: 8,
    completedDeliveries: 3,
    startTime: '08:00',
  },
  {
    id: 'route-002',
    date: '2026-02-10',
    vehiclePlate: 'XYZ-5678',
    vehicleType: 'Caminhão',
    status: 'scheduled',
    driverId: 'driver-1',
    driverName: 'João Silva',
    totalDeliveries: 12,
    completedDeliveries: 0,
    startTime: '14:00',
  },
  {
    id: 'route-003',
    date: '2026-02-09',
    vehiclePlate: 'ABC-1234',
    vehicleType: 'Van',
    status: 'completed',
    driverId: 'driver-1',
    driverName: 'João Silva',
    totalDeliveries: 10,
    completedDeliveries: 10,
    startTime: '08:00',
    endTime: '17:30',
  },
  {
    id: 'route-004',
    date: '2026-02-08',
    vehiclePlate: 'ABC-1234',
    vehicleType: 'Van',
    status: 'completed',
    driverId: 'driver-1',
    driverName: 'João Silva',
    totalDeliveries: 9,
    completedDeliveries: 8,
    startTime: '08:00',
    endTime: '16:45',
  },
];

export const mockDeliveries: Delivery[] = [
  {
    id: 'delivery-001',
    routeId: 'route-001',
    orderNumber: 'ORD-2024-0045',
    customerName: 'Nova Peças Autopeças',
    customerPhone: '+55 11 98765-4321',
    address: 'Av. Atlântica, 1702',
    city: 'Rio de Janeiro',
    postalCode: '22021-001',
    latitude: -22.9714,
    longitude: -43.1889,
    status: 'delivered',
    scheduledTime: '09:00',
    deliveredAt: '2026-02-10T09:15:00',
    sequence: 1,
  },
  {
    id: 'delivery-002',
    routeId: 'route-001',
    orderNumber: 'ORD-2024-0046',
    customerName: 'Alpha Rio Distribuidora',
    customerPhone: '+55 11 91234-5678',
    address: 'Av. Rio Branco, 156',
    city: 'Rio de Janeiro',
    postalCode: '20040-003',
    latitude: -22.9035,
    longitude: -43.1729,
    status: 'delivered',
    scheduledTime: '10:00',
    deliveredAt: '2026-02-10T10:05:00',
    sequence: 2,
  },
  {
    id: 'delivery-003',
    routeId: 'route-001',
    orderNumber: 'ORD-2024-0047',
    customerName: 'Auto Sul Distribuidora',
    customerPhone: '+55 11 99876-5432',
    address: 'Rua Augusta, 2000',
    city: 'Rio de Janeiro',
    postalCode: '22210-030',
    latitude: -22.9360,
    longitude: -43.1770,
    status: 'delivered',
    scheduledTime: '11:00',
    deliveredAt: '2026-02-10T11:20:00',
    notes: 'Entregue na portaria',
    sequence: 3,
  },
  {
    id: 'delivery-004',
    routeId: 'route-001',
    orderNumber: 'ORD-2024-0048',
    customerName: 'Suporte Autopeças RJ',
    customerPhone: '+55 11 97654-3210',
    address: 'Rua Voluntários da Pátria, 250',
    city: 'Rio de Janeiro',
    postalCode: '22270-010',
    latitude: -22.9519,
    longitude: -43.1857,
    status: 'in_progress',
    scheduledTime: '12:00',
    sequence: 4,
  },
  {
    id: 'delivery-005',
    routeId: 'route-001',
    orderNumber: 'ORD-2024-0049',
    customerName: 'G&B Distribuição Automotiva',
    customerPhone: '+55 11 96543-2109',
    address: 'Rua Conde de Bonfim, 344',
    city: 'Rio de Janeiro',
    postalCode: '20520-054',
    latitude: -22.9248,
    longitude: -43.2327,
    status: 'pending',
    scheduledTime: '13:00',
    sequence: 5,
  },
  {
    id: 'delivery-006',
    routeId: 'route-001',
    orderNumber: 'ORD-2024-0050',
    customerName: 'Autoglass Rio de Janeiro',
    customerPhone: '+55 11 95432-1098',
    address: 'Av. das Américas, 500',
    city: 'Rio de Janeiro',
    postalCode: '22640-100',
    latitude: -23.0003,
    longitude: -43.3659,
    status: 'pending',
    scheduledTime: '14:00',
    sequence: 6,
  },
  {
    id: 'delivery-007',
    routeId: 'route-001',
    orderNumber: 'ORD-2024-0051',
    customerName: '15 de Novembro Autopeças',
    customerPhone: '+55 11 94321-0987',
    address: 'Estrada do Portela, 222',
    city: 'Rio de Janeiro',
    postalCode: '21350-050',
    latitude: -22.8719,
    longitude: -43.3400,
    status: 'pending',
    scheduledTime: '15:00',
    sequence: 7,
  },
  {
    id: 'delivery-008',
    routeId: 'route-001',
    orderNumber: 'ORD-2024-0052',
    customerName: 'Centro Automotivo Rio Branco',
    customerPhone: '+55 11 93210-9876',
    address: 'Rua Visconde de Pirajá, 450',
    city: 'Rio de Janeiro',
    postalCode: '22410-003',
    latitude: -22.9836,
    longitude: -43.2141,
    status: 'pending',
    scheduledTime: '16:00',
    sequence: 8,
  },
];

// Helper functions
export const getRoutesByDate = (date: string): Route[] => {
  return mockRoutes.filter(route => route.date === date);
};

export const getRouteById = (id: string): Route | undefined => {
  return mockRoutes.find(route => route.id === id);
};

export const getDeliveriesByRouteId = (routeId: string): Delivery[] => {
  return mockDeliveries
    .filter(delivery => delivery.routeId === routeId)
    .sort((a, b) => a.sequence - b.sequence);
};

export const getNextPendingDelivery = (routeId: string): Delivery | undefined => {
  const deliveries = getDeliveriesByRouteId(routeId);
  return deliveries.find(d => d.status === 'pending' || d.status === 'in_progress');
};

export const getCurrentRoute = (): Route | undefined => {
  return mockRoutes.find(route => route.status === 'in_progress');
};

export const getCompletedRoutes = (): Route[] => {
  return mockRoutes.filter(route => route.status === 'completed').sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};

// Mock vehicle info
export const mockVehicleInfo: Record<string, VehicleInfo> = {
  'route-001': {
    routeId: 'route-001',
    initialKm: 45230,
    initialFuel: 95,
  },
  'route-003': {
    routeId: 'route-003',
    initialKm: 45000,
    initialFuel: 100,
    finalKm: 45230,
    finalFuel: 50,
    refueled: false,
  },
};

export const getVehicleInfo = (routeId: string): VehicleInfo | undefined => {
  return mockVehicleInfo[routeId];
};