export type CampanyaId = 'rifa' | 'sopar' | 'samar' | 'aports' | 'empreses';

export interface Campanya {
  id: CampanyaId;
  monto: number;
  color: string;
}

export const CAMPANYES: Campanya[] = [
  { id: 'rifa', monto: 920000, color: '#5DA684' },
  { id: 'sopar', monto: 1480000, color: '#5DA66C' },
  { id: 'samar', monto: 640000, color: '#5DA69E' },
  { id: 'aports', monto: 1280000, color: '#5D97A6' },
  { id: 'empreses', monto: 1380000, color: '#5D80A6' },
];

export const DEFAULT_RECAUDADO = 5700000;
export const DEFAULT_META = 14000000;

export interface FxConfig {
  currency: 'EUR' | 'CLP';
  rate: number;
}

export const FX: Record<'ca' | 'es', FxConfig> = {
  ca: { currency: 'EUR', rate: 1 / 1050 },
  es: { currency: 'CLP', rate: 1 },
};
