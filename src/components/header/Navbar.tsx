"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { WebSettings } from "@/features/settings/types";
import { DataNav } from "@/data/dataNav";
import { AuthDropdown } from "@/features/auth/component/AuthDropdown";
import { SearchDialog } from "./SearchPopover";

export function Navbar({
  data,
  pathname,
}: {
  data: WebSettings;
  pathname: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-background/80 backdrop-blur-2xl border-b border-border shadow-sm"
            : "bg-background/60 backdrop-blur-md",
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a
              href="/"
              className="flex items-center gap-3 group"
              aria-label="Home"
            >
              <div className="relative">
                <div className="absolute -inset-2 bg-primary/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <img
                  src={data.logo_url}
                  alt="Logo"
                  width={140}
                  height={45}
                  className="relative h-11 w-auto transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </a>

            {/* Center Navigation - Desktop */}
            <nav className="hidden md:flex items-center gap-2 absolute left-1/2 -translate-x-1/2">
              {DataNav.map((item) => {
                const isActive = pathname === item.link;
                return (
                  <a
                    key={item.link}
                    href={item.link}
                    className={[
                      "relative px-6 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                      isActive
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent",
                    ].join(" ")}
                  >
                    {item.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-primary rounded-full" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <SearchDialog />
              <AuthDropdown />

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-accent text-foreground transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
            <nav className="px-4 py-4 space-y-1">
              {DataNav.map((item) => {
                const isActive = pathname === item.link;
                return (
                  <a
                    key={item.link}
                    href={item.link}
                    onClick={() => setMobileMenuOpen(false)}
                    className={[
                      "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-accent",
                    ].join(" ")}
                  >
                    {item.name}
                  </a>
                );
              })}
              <div className="pt-2 border-t border-border mt-2">
                <SearchDialog />
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Spacer to prevent content jumping */}
      <div className="h-16" aria-hidden="true" />
    </>
  );
}
