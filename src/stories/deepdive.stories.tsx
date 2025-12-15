import type { Meta, StoryObj } from '@storybook/react';
import { DeepDive } from '@/components/DeepDive';

const meta = {
  title: 'Components/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'The main heading for the deep dive section',
    },
    description: {
      control: { type: 'text' },
      description: 'Optional subtitle or description text',
    },
    variant: {
      control: { type: 'radio' },
      options: ['default', 'elevated', 'bordered'],
      description: 'Visual style variant of the container',
    },
    children: {
      control: { type: 'text' },
      description: 'Content to display within the deep dive container',
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Understanding React Components',
    children: 'React components are the building blocks of React applications. They encapsulate reusable pieces of UI and logic, making it easier to build and maintain complex user interfaces.',
  },
};

export const WithDescription: Story = {
  args: {
    title: 'Advanced State Management',
    description: 'Learn how to effectively manage complex application state',
    children: 'State management becomes crucial as your React application grows. This section covers various patterns and tools like Redux, Zustand, and React Context to help you choose the right approach for your needs.',
  },
};

export const ElevatedVariant: Story = {
  args: {
    title: 'Performance Optimization',
    description: 'Essential techniques for building fast React apps',
    variant: 'elevated',
    children: 'Performance optimization in React involves several key strategies: memoization with React.memo, optimizing re-renders with useMemo and useCallback, code splitting with lazy loading, and proper state management to avoid unnecessary updates.',
  },
};

export const BorderedVariant: Story = {
  args: {
    title: 'Testing Strategies',
    description: 'Comprehensive guide to testing React applications',
    variant: 'bordered',
    children: 'Effective testing ensures your React components work as expected. This includes unit testing with Jest and React Testing Library, integration testing for component interactions, and end-to-end testing with tools like Cypress or Playwright.',
  },
};
