import { Button } from "@/components/ui/button";
import PageContainer from "@/components/page-container";

export function RestaurantMenuCategories({
  restaurantId,
}: {
  restaurantId: string;
}) {
  console.log(restaurantId);

  return (
    <div className="sticky top-16 z-40 bg-card/95 backdrop-blur-md border-y border-accent my-4 lg:px-12 shadow-sm overflow-hidden">
      <PageContainer className="py-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          <Button variant="default">Signature Tastings (Autumn 2025)</Button>
          <Button variant="secondary">Curated A La Carte</Button>
          <Button variant="secondary">Grand Cru Wine Pairings</Button>
          <Button variant="secondary">Chef's Reserve Desserts</Button>
        </div>
      </PageContainer>
    </div>
  );
}
