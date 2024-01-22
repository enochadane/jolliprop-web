import type { Meta, StoryObj } from '@storybook/react';

import NewsLetterSubscription from '../../components/common/footer/NewsLetterSubscription';

const meta = {
  title: 'Common/Footer/NewsLetterSubscription',
  component: NewsLetterSubscription,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof NewsLetterSubscription>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {};
