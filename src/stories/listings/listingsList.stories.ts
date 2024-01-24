import type { Meta, StoryObj } from '@storybook/react';

import ListingsList from '../../components/listings/ListingsList';
import { dummyListingData } from '../../utils/placeholder-data';

const meta = {
  title: 'Listings/ListingsList',
  component: ListingsList,
//   tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ListingsList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    listings: dummyListingData,
  },
};
