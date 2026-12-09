import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Search } from "lucide-react";
import { Input } from "./input";

const meta = {
  title: "UI/Input",
  component: Input,
  args: { "aria-label": "Search countries", placeholder: "Search by country, capital or code" },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcon: Story = { args: { icon: <Search className="size-5" /> } };

export const Filled: Story = {
  args: { icon: <Search className="size-5" />, defaultValue: "Brazil" },
};
