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
      squareFootage: sqft,
    } = homeDetails;

    const retsRepo = new RetsRepository();
    const soldListings = await retsRepo.getSoldListings({
      neighborhood,
      bedroom,
      bathroom,
      sqft,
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

    console.log(prices, 'prices');

    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);

    let medianPrice;
    const mid = Math.floor(prices.length / 2);

    if (prices.length % 2 === 0) {
      medianPrice = (prices[mid - 1] + prices[mid]) / 2;
    } else {
      medianPrice = prices[mid];
    }

    return NextResponse.json(
      { minPrice, maxPrice, medianPrice, soldListings },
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
