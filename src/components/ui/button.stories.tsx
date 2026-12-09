import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Star } from "lucide-react";
import { fn } from "storybook/test";
import { Button } from "./button";

const meta = {
  title: "UI/Button",
  component: Button,
  args: { children: "Browse countries", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "outline", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md", "icon"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Clear search and filters" },
};

export const Outline: Story = { args: { variant: "outline", children: "Read on Wikipedia" } };

export const Ghost: Story = { args: { variant: "ghost", children: "Cancel" } };

export const Small: Story = { args: { size: "sm" } };

export const IconOnly: Story = {
  args: {
    size: "icon",
    variant: "secondary",
    "aria-label": "Add to favorites",
    children: <Star aria-hidden className="size-5" />,
  },
};

export const Disabled: Story = { args: { disabled: true } };
