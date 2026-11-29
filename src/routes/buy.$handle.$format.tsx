import { createFileRoute } from "@tanstack/react-router";
import { BuyPage } from "@/components/buy-page";

export const Route = createFileRoute("/buy/$handle/$format")({
  component: function BuyRoute() {
    const { handle, format } = Route.useParams();
    return <BuyPage product={handle} size={format} />;
  },
});
