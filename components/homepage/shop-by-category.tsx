"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { shopByCategoryCards } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function ShopByCategory() {
  return (
    <section className="section-alt py-24 md:py-32">
      <Container>
        <SectionHeading
          title="Shop By Category"
          subtitle="Image-led departments for a clearer, more curated browse."
          centered
        />
        <div className="mt-12 grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-3 lg:gap-6">
          {shopByCategoryCards.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
            >
              <Link
                href={category.href}
                className="group relative block aspect-[4/3] overflow-hidden bg-muted"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <h3 className="font-display text-xl tracking-tight text-white md:text-2xl">
                    {category.name}
                  </h3>
                  <span className="mt-1 inline-block text-xs font-medium uppercase tracking-[0.16em] text-white/80 transition-transform group-hover:translate-x-1">
                    Shop →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
