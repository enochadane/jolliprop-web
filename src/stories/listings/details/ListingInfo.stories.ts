import type { Meta, StoryObj } from '@storybook/react';

import ListingInfo from '../../../components/listings/details/ListingInfo';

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
  args: {},
};
