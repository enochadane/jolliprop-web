import type { Meta, StoryObj } from '@storybook/react';

import ListingDetails from '../../../components/listings/details/ListingDetails';

const meta = {
  title: 'Listings/ListingDetails',
  component: ListingDetails,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ListingDetails>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
