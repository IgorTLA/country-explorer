import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SearchX, Star } from "lucide-react";
import { Badge } from "./badge";
import { Button } from "./button";
import { EmptyState } from "./empty-state";
import { Skeleton } from "./skeleton";

const meta = {
  title: "UI/Feedback",
  component: EmptyState,
  args: {
    icon: <Star />,
    title: "No favorites yet",
    description: "Tap the star on any country to keep it here for later.",
    action: <Button>Browse countries</Button>,
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const NoResults: Story = {
  args: {
    icon: <SearchX />,
    title: "No countries match your search",
    description: "Check the spelling, or search by capital or three-letter code instead.",
    action: <Button variant="secondary">Clear search and filters</Button>,
  },
};

export const ErrorMessage: Story = {
  args: {
    role: "alert",
    icon: undefined,
    title: "Country data couldn't be loaded",
    description:
      "The REST Countries service didn't respond as expected. Wait a moment and try again.",
    action: <Button>Try again</Button>,
  },
};

export const Loading: Story = {
  render: () => (
    <div className="grid max-w-md grid-cols-2 gap-4">
      <Skeleton className="aspect-[4/5] rounded-lg" />
      <Skeleton className="aspect-[4/5] rounded-lg" />
    </div>
  ),
};

export const CountBadge: Story = {
  render: () => <Badge aria-label="3 saved">3</Badge>,
};
