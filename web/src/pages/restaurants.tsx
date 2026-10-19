import PageContainer from "@/components/page-container";
import RestaurantsList from "@/features/restaurants/restaurantsList";

export default function Restaurants() {
  return (
    <PageContainer>
      <section className="">
        <h1 className="text-2xl font-semibold pb-4">Restaurants</h1>
      </section>

      <RestaurantsList />
    </PageContainer>
  );
}
