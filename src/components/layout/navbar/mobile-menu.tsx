"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "iconsax-reactjs";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/shared";
import { NavLink } from "./nav-link";
import { ThemeToggle } from "../theme-toggle";
import { mainNavigation } from "@/data/navigation";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:w-80">
        <SheetHeader>
          <SheetTitle className="text-left">
            <Logo size="sm" />
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-6 mt-8">
          {/* Navigation Links */}
          <nav className="flex flex-col gap-4">
            {mainNavigation.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                className="text-base py-2"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Divider */}
          <div className="border-t" />

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3">
            <Button className="w-full" asChild>
              <Link href="/#download-app" onClick={() => setOpen(false)}>
                <Download className="h-4 w-4" />
                Download App
              </Link>
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              Learn More
            </Button>
          </div>

          {/* Theme Toggle */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
