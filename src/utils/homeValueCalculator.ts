import { HomeDetails } from '@/types/homeValueEstimate';

export function parseAreaRange(sqft: any) {
  if (!sqft || sqft === '') return null;

  if (sqft.includes('-')) {
    const [min, max] = sqft.split('-').map(Number);
    return { min, max };
  } else if (sqft.startsWith('>')) {
    const min = Number(sqft.replace('>', '').trim());
    return { min, max: 3500 };
  }

  return null;
}

export function isWithinRange(parsedRange: any, inputSqft: any) {
  if (!parsedRange) return false;
  const { min, max } = parsedRange;

  return inputSqft >= min && inputSqft <= max;
}

// const calculateAverageLotSize = (homes: any) => {
//   const lotSizes = homes.map((home: any) => {
//     const depth = parseFloat(home.depth) || 1;
//     const front = parseFloat(home.front_ft) || 1;

//     let lotSize = depth * front;
//     return lotSize;
//   });

//   const totalLotSize = lotSizes.reduce((sum: any, size: any) => sum + size, 0);
//   const averageLotSize = totalLotSize / lotSizes.length;

//   return averageLotSize;
// };

// const applyLotSizeAdjustment = (homeLotSize: number, avgLotSize: number) => {
//   if (avgLotSize === 0) {
//     console.warn('Average lot size is zero, adjustment is set to default');
//     return 1;
//   }
//   return homeLotSize / avgLotSize;
// };

export const calculateNeighborhoodAdjustment = (
  homeDetails: HomeDetails,
  homes: any
) => {
  const { neighborhood } = homeDetails;

  const neighborhoodHomes = homes.filter(
    (home: any) => home.community?.toLowerCase() === neighborhood?.toLowerCase()
  );

  const overallAvgPricePerSqFt =
    homes.reduce((sum: number, home: any) => {
      if (home.sqft && home.lp_dol) {
        const areaRange = home.sqft.split('-').map(Number);
        if (!areaRange.some(isNaN)) {
          const avgArea = (areaRange[0] + (areaRange[1] || areaRange[0])) / 2;
          const pricePerSqFt = home.lp_dol / avgArea;
          return sum + pricePerSqFt;
        }
      }
      return sum;
    }, 0) / homes.length;

  const neighborhoodAvgPricePerSqFt =
    neighborhoodHomes.length > 0
      ? neighborhoodHomes.reduce((sum: number, home: any) => {
          if (home.sqft && home.lp_dol) {
            const areaRange = home.sqft.split('-').map(Number);
            if (!areaRange.some(isNaN)) {
              const avgArea =
                (areaRange[0] + (areaRange[1] || areaRange[0])) / 2;
              const pricePerSqFt = home.lp_dol / avgArea;
              return sum + pricePerSqFt;
            }
          }
          return sum;
        }, 0) / neighborhoodHomes.length
      : 0;

  const neighborhoodAdjustment =
    neighborhoodAvgPricePerSqFt > 0 && overallAvgPricePerSqFt > 0
      ? neighborhoodAvgPricePerSqFt / overallAvgPricePerSqFt
      : 1;

  return neighborhoodAdjustment;
};

const calculateStreetAdjustment = (
  homeDetails: HomeDetails,
  nearHomes: any
) => {
  const { street } = homeDetails;

  const streetSales = nearHomes.filter((home: any) => {
    return (
      home.st === street &&
      new Date(home.soldDate) >=
        new Date(new Date().setFullYear(new Date().getFullYear() - 2))
    );
  });

  if (streetSales.length === 0) {
    return 1;
  }

  const avgStreetPricePerSqFt =
    streetSales.reduce((sum: number, home: any) => {
      const areaRange = home.sqft.split('-').map(Number);
      if (!areaRange.some(isNaN)) {
        const avgArea = (areaRange[0] + (areaRange[1] || areaRange[0])) / 2;
        const pricePerSqFt = home.sp_dol / avgArea;
        return sum + pricePerSqFt;
      }
      return sum;
    }, 0) / streetSales.length;

  const overallAvgPricePerSqFt =
    nearHomes.reduce((sum: number, home: any) => {
      const areaRange = home.sqft.split('-').map(Number);
      if (!areaRange.some(isNaN)) {
        const avgArea = (areaRange[0] + (areaRange[1] || areaRange[0])) / 2;
        const pricePerSqFt = home.lp_dol / avgArea;
        return sum + pricePerSqFt;
      }
      return sum;
    }, 0) / nearHomes.length;

  const streetAdjustment = avgStreetPricePerSqFt / overallAvgPricePerSqFt;

  return streetAdjustment;
};

export const calculateAdjustments = (
  homeDetails: HomeDetails,
  nearHomes: any
) => {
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

  const neighborhoodAdjustment = calculateNeighborhoodAdjustment(
    homeDetails,
    nearHomes
  );

  const streetAdjustment = calculateStreetAdjustment(homeDetails, nearHomes);

  // const avgLotSize = calculateAverageLotSize(nearHomes);
  // const lotSizeAdjustment = applyLotSizeAdjustment(
  //   homeDetails.lotSize,
  //   avgLotSize
  // );

  return {
    avgPricePerSqFt,
    // lotSizeAdjustment,
    ageAdjustment,
    neighborhoodAdjustment,
    streetAdjustment,
    poolAdjustment,
  };
};
