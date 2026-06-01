/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Vehicle {
  id: string;
  name: string;
  jpName?: string;
  type: 'van' | 'sedan' | 'minibus';
  image: string;
  capacityPassengers: number;
  capacityLuggage: number;
  description: string;
  features: string[];
  basePricePerKm: number;
  baseHourlyRate: number;
}

export interface AirportRoute {
  id: string;
  name: string;
  from: string;
  to: string;
  basePriceYen: number;
  originalPriceYen?: number;
  estimatedDurationMin: number;
  features: string[];
}

export interface TourStop {
  name: string;
  description: string;
  durationHours: number;
}

export interface CharteredTour {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  durationHours: number;
  tags: string[];
  description: string;
  itinerary: TourStop[];
  basePriceYen: number;
}

export interface TrustFactor {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  verifiedBy?: string;
}

export interface EditorialFeature {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  photoUrl: string;
  highlightText: string;
  badge: string;
}

export interface Voucher {
  id: string;
  title: string;
  code: string;
  description: string;
  benefit: string;
  expiry: string;
}

export interface ServiceInquiry {
  id: string;
  type: 'personal' | 'corporate' | 'partnership';
  fullName: string;
  email: string;
  company?: string;
  phone: string;
  serviceDate?: string;
  details: string;
  submittedAt: string;
}
