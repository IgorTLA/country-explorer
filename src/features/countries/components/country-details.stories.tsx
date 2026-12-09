import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { brazil, canada, japan, switzerland } from "../__fixtures__/countries";
import { toSummary } from "../types";
import { CountryDetails } from "./country-details";
import { FlagPalette } from "./flag-palette";

const meta = {
  title: "Countries/CountryDetails",
  component: CountryDetails,
  args: { country: canada, neighbours: [] },
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-6xl p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CountryDetails>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Canada: Story = {};

export const WithNeighbours: Story = {
  args: { country: brazil, neighbours: [canada, japan, switzerland].map(toSummary) },
};

export const Palette: Story = {
  render: () => (
    <FlagPalette palette={brazil.flag.palette} countryName="Brazil" className="max-w-md" />
  ),
};
