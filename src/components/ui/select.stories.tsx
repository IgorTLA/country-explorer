import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Select } from "./select";

const meta = {
  title: "UI/Select",
  component: Select,
  args: {
    "aria-label": "Sort countries",
    children: (
      <>
        <option value="name">Name (A–Z)</option>
        <option value="population-desc">Population (largest first)</option>
      </>
    ),
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
