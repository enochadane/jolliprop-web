import type { Meta, StoryObj } from '@storybook/react';

import PopularSearchList from '../../components/common/footer/PopularSearchList';

const meta = {
  title: 'Common/Footer/PopularSearchList',
  component: PopularSearchList,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof PopularSearchList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {};
