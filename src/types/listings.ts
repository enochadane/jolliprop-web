export interface IListing {
    uuid: string;
    totalParkingSpaces: string;
    hasLink: string;
    realtor: string;
    heatingSystem: string;
    laundryLevel: string;
    legalDescription: string;
    levels: {
        level1: string;
        level2: string;
        level3: string;
        level4: string;
        level5: string;
        level6: string;
        level7: string;
        level8: string;
        level9: string;
        level10: string;
        level11: string;
        level12: string;
    };
    lotSizeCode: string;
    price: number;
    mlsNumber: string;
    additionalText: string;
    address: string;
    saleOrRent: string;
    squareFeet: string;
    street: string;
    bedrooms: number;
    additionalBedrooms: number;
    municipalityDistrict: string;
    municipality: string;
    picturesUpdated: string;
    insuranceBuilding: string | null;
    municipalityCode: string;
    sharePercentage: string | null;
    area: string;
    rooms: number;
    additionalRooms: number;
    photos: string[];
}

export interface IListingsListProps {
  listings: IListing[];
}

export interface IListingItemProps {
  listing: IListing;
  liked: boolean;
}
