export const constructUrl = (data: any) => {
  const { address, city, county, mlsNumber } = data;
  const addressSlug = address.replace(/\s+/g, '-');
  const encodedCity = encodeURIComponent(city);
  const encodedCounty = encodeURIComponent(county);
  return `/for-sale/${mlsNumber}/${encodedCity}-${encodedCounty}-${addressSlug}`;
};
