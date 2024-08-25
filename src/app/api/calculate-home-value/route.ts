import { NextRequest, NextResponse } from 'next/server';

import { RetsRepository } from '@/repositories/RetsRepository';
import { HomeDetails } from '@/types/homeValueEstimate';

const calculateAdjustments = (homeDetails: HomeDetails, nearHomes: any) => {
  const { yearBuilt, hasPool } = homeDetails;

  const validComparables = nearHomes.filter(
    (home: any) => home.sqft && home.lp_dol
  );

  const totalPrice = validComparables.reduce(
    (sum: any, home: any) => sum + home.lp_dol,
    0
  );

  const totalSquareFootage = validComparables.reduce(
    (sum: number, home: any) => {
      const areaRange = home.sqft.split('-').map(Number);
      if (areaRange.some(isNaN)) {
        console.warn(`Invalid sqft value: ${home.sqft}`);
        return sum;
      }
      const avgArea = (areaRange[0] + (areaRange[1] || areaRange[0])) / 2;
      return sum + avgArea;
    },
    0
  );

  const avgPricePerSqFt =
    totalSquareFootage > 0 ? totalPrice / totalSquareFootage : 0;

  const ageAdjustment = yearBuilt >= 2000 ? 1.05 : 0.95;

  const poolAdjustment = hasPool ? 1.1 : 1;

  const neighborhoodAdjustment = 1;
  const streetAdjustment = 1;
  const lotSizeAdjustment = 1;

  return {
    avgPricePerSqFt,
    lotSizeAdjustment,
    ageAdjustment,
    neighborhoodAdjustment,
    streetAdjustment,
    poolAdjustment,
  };
};

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const { homeDetails }: { homeDetails: HomeDetails } = await request.json();
    const { latitude, longitude } = homeDetails;

    const retsRepo = new RetsRepository();
    const nearbyHomes = await retsRepo.getHomesInRadius(latitude, longitude, 1);

    const {
      avgPricePerSqFt,
      lotSizeAdjustment,
      ageAdjustment,
      neighborhoodAdjustment,
      streetAdjustment,
      poolAdjustment,
    } = calculateAdjustments(homeDetails, nearbyHomes);

    const estimatedHomeValue =
      avgPricePerSqFt *
      homeDetails.squareFootage *
      lotSizeAdjustment *
      ageAdjustment *
      neighborhoodAdjustment *
      streetAdjustment *
      poolAdjustment;

    return NextResponse.json({ estimatedHomeValue }, { status: 200 });
  } catch (error) {
    console.error('Error calculating home estimate:', error);
    return NextResponse.json(
      { error: 'Error calculating home estimate.' },
      { status: 500 }
    );
  }
}
