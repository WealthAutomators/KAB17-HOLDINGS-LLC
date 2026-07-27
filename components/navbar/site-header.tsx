"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { company } from "@/data/company";
import { leftNavLinks, navigationLinks } from "@/data/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FullscreenSearch } from "@/components/navbar/fullscreen-search";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen || searchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b border-border bg-white transition-shadow duration-300",
          scrolled && "shadow-[0_1px_8px_rgba(34,34,34,0.06)]"
        )}
      >
        <Container>
          <div className="relative flex h-16 items-center md:h-[72px]">
            {/* Left nav — desktop */}
            <nav className="hidden flex-1 items-center gap-6 xl:gap-7 lg:flex">
              {leftNavLinks.map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  className={cn(
                    "text-[13px] font-medium tracking-wide text-foreground/80 transition-colors hover:text-secondary",
                    pathname === link.href && "text-primary"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile menu toggle */}
            <div className="flex flex-1 items-center lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 text-foreground"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>

            {/* Centered logo */}
            <Link
              href="/"
              className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
            >
              <Image
                src="/logo/logo.svg"
                alt={company.name}
                width={260}
                height={40}
                priority
                className="h-8 w-auto md:h-9"
              />
            </Link>

            {/* Right icons */}
            <div className="ml-auto flex flex-1 items-center justify-end gap-0.5">
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-foreground"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
              >
                <Search className="h-[18px] w-[18px]" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                asChild
                className="relative h-9 w-9 text-foreground"
              >
                <Link href="/wishlist" aria-label="Wishlist">
                  <Heart className="h-[18px] w-[18px]" />
                  {wishlist.length > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                asChild
                className="hidden h-9 w-9 text-foreground sm:inline-flex"
              >
                <Link href="/profile" aria-label="Account">
                  <User className="h-[18px] w-[18px]" />
                </Link>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                asChild
                className="relative h-9 w-9 text-foreground"
              >
                <Link href="/cart" aria-label="Cart">
                  <ShoppingBag className="h-[18px] w-[18px]" />
                  {itemCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </Button>
            </div>
          </div>

          {mobileOpen && (
            <div className="border-t border-border pb-5 pt-3 lg:hidden">
              <ul className="space-y-1">
                {navigationLinks.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="block rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-secondary"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </header>

      <FullscreenSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
