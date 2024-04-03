import type { Meta, StoryObj } from '@storybook/react';

import ListingInfo from '../../../components/listings/details/ListingInfo';
import { dummyListings } from '@/utils/placeholder-data';

const meta = {
  title: 'Listings/ListingInfo',
  component: ListingInfo,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ListingInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    listingInfo: {
      address: dummyListings[0].address,
      municipality: dummyListings[0].municipality,
      county: dummyListings[0].county,
      bedrooms: dummyListings[0].bedrooms,
      bathrooms: dummyListings[0].bathrooms,
      additionalBedrooms: dummyListings[0].additionalBedrooms,
      price: dummyListings[0].price,
      squareFeet: dummyListings[0].squareFeet,
    },
  },
};
