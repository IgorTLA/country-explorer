import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { sampleSummaries } from "../__fixtures__/countries";
import { CountryExplorer } from "./country-explorer";

const meta = {
  title: "Countries/CountryExplorer",
  component: CountryExplorer,
  args: { countries: sampleSummaries },
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CountryExplorer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A busca filtra na hora, sem acentos, e informa quantos países sobraram. */
export const Search: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("searchbox", { name: "Search countries" }), "brasilia");

    await waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent("1 of 4 countries"));
    await expect(canvas.getByRole("link", { name: "Brazil" })).toBeVisible();
  },
};

export const NoResults: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("searchbox", { name: "Search countries" }), "atlantis");

    await expect(await canvas.findByText("No countries match your search")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Clear search and filters" }));
    await waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent("4 countries"));
  },
};

export const FilteredByRegion: Story = {
  args: { initialFilters: { query: "", region: "Americas", sort: "population-desc" } },
};
