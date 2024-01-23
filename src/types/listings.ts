export interface IListing {
  [key: string]: any;
  uuid: string;
  lp_dol: number;
  addr: string;
  municipality: string;
  br: number;
  bath_tot: number;
  RetsDataRoom: {
    rms: number;
  };
  sqft: string;
  ad_text: string;
  extras: string;
  photos: IPhoto[];
  openHouse: boolean;
  tag: string;
  createdAt: string;
  timestamp_sql: string;
}

export interface IPhoto {
  Key: string;
  LastModified: string;
  ETag: string;
  CheckSumAlgorithm: [];
  Size: number;
  StorageClass: String;
  url: string;
}

export interface IListingsListProps {
  listings: IListing[];
}

export interface IListingItemProps {
  listing: IListing;
  liked: boolean;
}
