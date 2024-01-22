import type { Meta, StoryObj } from '@storybook/react';

import Footer from '../../components/common/footer/Footer';

const meta = {
  title: 'Common/Footer/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {};
