import type { Meta, StoryObj } from '@storybook/react';

import NeighborhoodCard from '../../../components/listings/details/NeighborhoodCard';

const meta = {
  title: 'Listings/NeighborhoodCard',
  component: NeighborhoodCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof NeighborhoodCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
