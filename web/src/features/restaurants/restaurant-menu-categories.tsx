import { Button } from "@/components/ui/button";
import PageContainer from "@/components/page-container";
import type { MenuCategory } from "@/features/restaurants/types";

export function RestaurantMenuCategories({
  data,
  category,
  setCategory,
}: {
  data: MenuCategory[];
  category: string | null;
  setCategory: (key: string, value: string) => void;
}) {
  return (
    <div className="sticky top-16 z-40 bg-card/95 backdrop-blur-md border-y border-accent my-4 lg:px-12 shadow-sm overflow-hidden">
      <PageContainer className="py-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {data?.map((cat, i) => (
            <Button
              key={cat.id}
              onClick={() => setCategory("category", cat.id)}
              variant={
                !category && i === 0
                  ? "default"
                  : category === cat.id
                    ? "default"
                    : "secondary"
              }
            >
              {cat.name}
            </Button>
          ))}
        </div>
      </PageContainer>
    </div>
  );
}
