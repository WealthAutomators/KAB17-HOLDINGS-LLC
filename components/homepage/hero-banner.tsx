"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroProductStripSlugs, heroSlides } from "@/data/homepage";
import { company } from "@/data/company";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";

export function HeroBanner() {
  const slide = heroSlides[0];
  const stripProducts = getProductsBySlugs(heroProductStripSlugs);
  const headlineLines = slide.headline.split("\n");

  return (
    <section className="bg-background">
      <div className="relative h-[65vh] min-h-[420px] w-full overflow-hidden">
        <Image
          src={slide.image}
          alt={headlineLines.join(" ")}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

        <Container className="relative flex h-full items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl py-10"
          >
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75">
              {company.tagline}
            </p>
            <h1 className="font-display text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              {headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/90 sm:text-lg">
              {slide.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="min-w-[160px] border border-white bg-white text-primary hover:border-secondary hover:bg-secondary hover:text-white"
              >
                <Link href={slide.ctaLink}>{slide.ctaText}</Link>
              </Button>
              {slide.secondaryCtaText && slide.secondaryCtaLink && (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="min-w-[180px] border-white bg-transparent text-white hover:border-white hover:bg-white hover:text-primary"
                >
                  <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
                </Button>
              )}
            </div>
          </motion.div>
        </Container>
      </div>

      <Container className="py-8 md:py-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {stripProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 + index * 0.06 }}
            >
              <Link
                href={`/product/${product.slug}`}
                className="group flex items-center gap-3 border border-border bg-card p-2.5 transition-colors hover:border-secondary/40"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-muted sm:h-[72px] sm:w-[72px]">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="72px"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground group-hover:text-secondary">
                    {product.name}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatPrice(product.salePrice ?? product.price)}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
