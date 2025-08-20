export interface Country {
  name: {
    common: string;
    official: string;
  };
  capital?: string[];
  population: number;
  area: number;
  region: string;
  subregion?: string;
  languages?: {
    [key: string]: string
  };
  currencies?: {
    [key: string]: { name: string; symbol: string }
  };
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
  maps: {
    googleMaps: string;
    openStreetMaps: string;
  };
  independent?: boolean;
  cca3: string;
}
