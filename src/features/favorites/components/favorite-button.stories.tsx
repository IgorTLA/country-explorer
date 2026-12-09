import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { FavoriteButton } from "./favorite-button";

const meta = {
  title: "Favorites/FavoriteButton",
  component: FavoriteButton,
  args: { country: { code: "BRA", name: "Brazil" } },
} satisfies Meta<typeof FavoriteButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Icon: Story = {};

export const Full: Story = { args: { appearance: "full" } };

/** O clique salva no localStorage e mostra um toast de confirmação. */
export const Toggle: Story = {
  args: { appearance: "full" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);

    await userEvent.click(canvas.getByRole("button", { name: "Save to favorites" }));

    await expect(canvas.getByRole("button", { name: "Saved to favorites" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    // O toast entra com animação: espera até ficar visível.
    await waitFor(() => expect(body.getByText("Saved Brazil to favorites")).toBeVisible());
    await expect(window.localStorage.getItem("favorites")).toContain("BRA");
  },
};
