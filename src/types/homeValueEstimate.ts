export interface HomeDetails {
  latitude: number;
  longitude: number;
  squareFootage: number;
  lotSize: number;
  yearBuilt: number;
  hasPool: boolean;
  neighborhood: string;
  street: string;
  numberOfStories: number;
}

export interface ComparableSale {
  salePrice: number;
  squareFootage: number;
  lotSize: number;
  yearBuilt: number;
  pool: boolean;
  neighborhood: string;
  street: string;
}

export interface MarketTrend {
  changePercentage: number;
}
