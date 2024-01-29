import type { Meta, StoryObj } from '@storybook/react';

import FacilitiesCard from '../../../components/listings/details/FacilitiesCard';

const meta = {
  title: 'Listings/FacilitiesCard',
  component: FacilitiesCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof FacilitiesCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {},
};
