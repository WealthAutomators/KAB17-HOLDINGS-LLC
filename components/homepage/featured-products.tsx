"use client";

import { homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function FeaturedProducts() {
  const products = getProductsBySlugs(homepageFeaturedSlugs).slice(0, 8);

  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading
          title="Featured Products"
          subtitle="A rotating selection of pieces our buyers are loving right now."
          viewMoreLink="/shop?sort=featured"
          centered
        />
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
