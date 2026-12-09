import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { brazil, canada, japan } from "../__fixtures__/countries";
import { toSummary } from "../types";
import { CountryCard } from "./country-card";

const meta = {
  title: "Countries/CountryCard",
  component: CountryCard,
  args: { country: toSummary(canada) },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CountryCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: "Canada" })).toHaveAttribute(
      "href",
      "/countries/CAN",
    );
  },
};

export const WithoutFlagImage: Story = { args: { country: toSummary(japan) } };

export const LongName: Story = {
  args: {
    country: {
      ...toSummary(brazil),
      name: "South Georgia and the South Sandwich Islands",
      capitals: [],
    },
  },
};

/** Favoritar pelo cartão alterna o estado do botão. */
export const ToggleFavorite: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Save Canada to favorites" });
    await expect(button).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(button);

    await expect(
      canvas.getByRole("button", { name: "Remove Canada from favorites" }),
    ).toHaveAttribute("aria-pressed", "true");
  },
};
