export const formatAddress = (
  address?: string,
  area?: string,
  country?: string
) => {
  let formattedAddress = '';

  if (address) {
    formattedAddress += address;
  }

  if (area) {
    if (formattedAddress) {
      formattedAddress += ', ';
    }
    formattedAddress += area;
  }

  if (country) {
    if (formattedAddress) {
      formattedAddress += ', ';
    }
    formattedAddress += country.slice(0, 2).toUpperCase();
  }

  return formattedAddress;
};
