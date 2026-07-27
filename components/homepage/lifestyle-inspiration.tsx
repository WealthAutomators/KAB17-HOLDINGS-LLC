"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { lifestyleBlocks } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LifestyleInspiration() {
  return (
    <section className="section-alt py-24 md:py-32">
      <Container className="space-y-20 md:space-y-28">
        {lifestyleBlocks.map((block, index) => (
          <motion.div
            key={block.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className={cn(
              "grid items-center gap-10 lg:grid-cols-2 lg:gap-20",
              block.reverse && "lg:[&>*:first-child]:order-2"
            )}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-muted lg:aspect-[5/6]">
              <Image
                src={block.image}
                alt={block.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className={cn("max-w-lg lg:py-10", index % 2 === 1 && "lg:justify-self-end")}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-secondary">
                {block.label}
              </p>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-foreground md:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                {block.title}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                {block.description}
              </p>
              <Button asChild size="lg" className="mt-10">
                <Link href={block.ctaLink}>{block.ctaText}</Link>
              </Button>
            </div>
          </motion.div>
        ))}
      </Container>
    </section>
  );
}
