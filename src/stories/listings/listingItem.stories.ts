import type { Meta, StoryObj } from '@storybook/react';

import ListingItem from '../../components/listings/ListingItem';
import { dummyListings } from '../../utils/placeholder-data';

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
    listing: dummyListings[0],
    userIsLoggedIn: false,
  },
};

export const LikedListing: Story = {
  args: {
    liked: true,
    listing: dummyListings[0],
    userIsLoggedIn: true,
  },
};
