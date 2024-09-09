import { NextRequest, NextResponse } from 'next/server';
import { RetsRepository } from '@/repositories/RetsRepository';
import { HomeDetails } from '@/types/homeValueEstimate';

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  try {
    const { homeDetails }: { homeDetails: HomeDetails } = await request.json();
    const {
      neighborhood,
      bedroom,
      bathroom,
      radiusInKm,
      squareFootage: sqft,
      latitude,
      longitude,
      propertyType,
    } = homeDetails;

    const retsRepo = new RetsRepository();
    const soldListings = await retsRepo.getSoldListings({
      neighborhood,
      bedroom,
      bathroom,
      sqft,
      lat: latitude,
      lng: longitude,
      propertyType,
      radiusInKm,
    });

    if (soldListings.length === 0) {
      console.log('No sold listings found.');
      return NextResponse.json(
        { message: 'No sold listings found for the given criteria.' },
        { status: 200 }
      );
    }

    const prices = soldListings
      .map((listing) => listing.sp_dol)
      .filter((price): price is number => price !== null);

    if (prices.length === 0) {
      console.log('No valid prices available for calculations.');
      return NextResponse.json(
        { message: 'No valid prices available for calculations.' },
        { status: 200 }
      );
    }

    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);

    const averagePrice =
      prices.reduce((sum, price) => sum + price, 0) / prices.length;

    return NextResponse.json(
      { minPrice, maxPrice, averagePrice, soldListings },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error calculating home estimate:', error);
    return NextResponse.json(
      { error: 'Error calculating home estimate.' },
      { status: 500 }
    );
  }
};
