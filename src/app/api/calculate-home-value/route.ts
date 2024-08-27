import { NextRequest, NextResponse } from 'next/server';

import { RetsRepository } from '@/repositories/RetsRepository';
import { HomeDetails } from '@/types/homeValueEstimate';
import { calculateAdjustments } from '@/utils/homeValueCalculator';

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
