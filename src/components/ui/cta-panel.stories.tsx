import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";
import { CtaPanel } from "./cta-panel";

const meta = {
  title: "UI/CtaPanel",
  component: CtaPanel,
  args: {
    title: "Keep exploring the Americas",
    description: "55 more countries share this region with Brazil.",
    action: <Button>Browse the Americas</Button>,
  },
} satisfies Meta<typeof CtaPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const KeepExploring: Story = {};

export const NoFavorites: Story = {
  args: {
    role: "status",
    title: "No favorites yet",
    description: "Tap the star on any country to keep it here for later.",
    action: <Button>Browse countries</Button>,
  },
};
