/**
 * ASAA MOTORS — Vehicle Data Contract
 *
 * Designed so the Phase 3 local TypeScript/JSON catalog can later be swapped
 * cleanly for a REST/GraphQL API or database-backed repository without
 * rewriting page or component interfaces.
 */

export type VehicleCondition = 'New' | 'Foreign Used' | 'Certified Pre-Owned' | 'Locally Used';
export type VehicleTransmission = 'Automatic' | 'Manual' | 'CVT' | 'Dual-Clutch';
export type VehicleFuelType = 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
export type VehicleBodyType = 'SUV' | 'Sedan' | 'Coupe' | 'Crossover' | 'Luxury' | 'Family';
export type VehicleAvailability = 'Available' | 'Reserved' | 'Sold';

export interface VehicleSpecification {
  mileageKm?: number;
  engineCapacity: string;
  transmission: VehicleTransmission;
  fuelType: VehicleFuelType;
  bodyType: VehicleBodyType;
  exteriorColor?: string;
  interiorColor?: string;
  drivetrain?: string;
  seating?: number;
}

export interface VehicleImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Vehicle {
  id: string;
  slug: string;
  make: string;
  model: string;
  trim?: string;
  year: number;
  /** Numeric price for sorting/filtering; formatted by utility */
  price: number;
  currency: string;
  condition: VehicleCondition;
  availability: VehicleAvailability;
  featured: boolean;
  latestArrival: boolean;
  summary: string;
  description: string;
  features: string[];
  specs: VehicleSpecification;
  images: VehicleImage[];
  /** Explicit flag ensuring sample listings are clearly labeled */
  isDemonstration: true;
}
