import { HeroBanner } from "@/components/homepage/hero-banner";
import { FeaturedCollections } from "@/components/homepage/featured-collections";
import { FeaturedProducts } from "@/components/homepage/featured-products";
import { LifestyleInspiration } from "@/components/homepage/lifestyle-inspiration";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { ShopByCategory } from "@/components/homepage/shop-by-category";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { InstagramGallery } from "@/components/homepage/instagram-gallery";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturedCollections />
      <FeaturedProducts />
      <LifestyleInspiration />
      <NewArrivals />
      <ShopByCategory />
      <CustomerReviews />
      <InstagramGallery />
      <Newsletter />
    </>
  );
}
