import type { Meta, StoryObj } from '@storybook/react';

import ListingItem from '../../components/listings/ListingItem';
import { dummyListingData } from '../../utils/placeholder-data';

const meta = {
  title: 'Listings/ListingItem',
  component: ListingItem,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ListingItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    liked: false,
    listing: dummyListingData[0],
  },
};

export const LikedListing: Story = {
  args: {
    liked: true,
    listing: dummyListingData[0],
  },
};
