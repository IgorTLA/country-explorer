import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { RegionFilter } from "./region-filter";

const meta = {
  title: "Countries/RegionFilter",
  component: RegionFilter,
  args: {
    total: 250,
    value: null,
    onChange: fn(),
    regions: [
      { name: "Africa", count: 59 },
      { name: "Americas", count: 56 },
      { name: "Antarctic", count: 5 },
      { name: "Asia", count: 50 },
      { name: "Europe", count: 53 },
      { name: "Oceania", count: 27 },
    ],
  },
} satisfies Meta<typeof RegionFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllRegions: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: /All regions/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await userEvent.click(canvas.getByRole("button", { name: /Europe/ }));
    await expect(args.onChange).toHaveBeenCalledWith("Europe");
  },
};

export const RegionSelected: Story = { args: { value: "Asia" } };
