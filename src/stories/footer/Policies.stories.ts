import type { Meta, StoryObj } from '@storybook/react';

import Policies from '../../components/common/footer/Policies';

const meta = {
  title: 'Common/Footer/Policies',
  component: Policies,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Policies>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {};
