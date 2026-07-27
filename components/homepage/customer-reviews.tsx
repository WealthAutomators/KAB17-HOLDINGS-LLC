import Image from "next/image";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";
import { Badge } from "@/components/ui/badge";

export function CustomerReviews() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading
          title="Customer Reviews"
          subtitle="Verified shoppers on the KAB17 experience — curated, warm, and thoughtfully delivered."
          centered
        />
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/30 hover:shadow-[0_8px_24px_rgba(34,34,34,0.06)]"
            >
              <div className="mb-4 flex items-center gap-3">
                <Image
                  src={`/reviews/review-${((Number(t.id) - 1) % 8) + 1}.jpg`}
                  alt={t.name}
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium tracking-wide">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <StarRating rating={t.rating} showCount={false} size="sm" />
                <Badge variant="outline" className="border-accent/40 text-[10px] text-accent">
                  Verified Purchase
                </Badge>
              </div>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{t.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
