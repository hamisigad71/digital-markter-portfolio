"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Layers,
  Palette,
  FileText,
  MessageSquare,
} from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  showIndicator?: boolean;
}

const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "/#home", icon: Home },
  { id: "services", label: "Services", href: "/#services", icon: Layers },
  { id: "portfolio", label: "Work", href: "/#portfolio", icon: Palette },
  { id: "resume", label: "Resume", href: "/#resume", icon: FileText },
  {
    id: "contact",
    label: "Contact",
    href: "/#contact",
    icon: MessageSquare,
    showIndicator: true,
  },
];

export default function BottomNav() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const pathname = usePathname();

  useEffect(() => {
    // Only track scroll on the home page
    if (pathname !== "/") return;

    const sectionIds = ["home", "services", "portfolio", "resume", "contact"];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 220;

      // Check if at the very bottom of the page
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100
      ) {
        setActiveSection("contact");
        return;
      }

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          return;
        }
      }

      // Default to home if near the top
      if (window.scrollY < 300) {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    // Subtle tactile haptic on devices that support it
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(8);
      } catch {
        // Ignore vibration errors
      }
    }

    if (pathname === "/") {
      e.preventDefault();
      const el = document.getElementById(targetId);
      if (el) {
        const offset = 70;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: targetId === "home" ? 0 : offsetPosition,
          behavior: "smooth",
        });
        setActiveSection(targetId);

        // Update URL hash without jump
        window.history.pushState(null, "", `#${targetId}`);
      }
    }
  };

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/90 dark:bg-card/95 backdrop-blur-xl border-t border-border/80 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.45)] pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-1 px-2 select-none"
    >
      <div className="grid grid-cols-5 items-center justify-around gap-1 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.id)}
              className="group relative flex flex-col items-center justify-center py-1.5 px-1 rounded-2xl active:scale-90 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]"
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              {/* Active top pill indicator */}
              {isActive && (
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-1 w-6 rounded-full bg-primary shadow-xs shadow-primary/50 animate-in fade-in zoom-in-75 duration-200" />
              )}

              {/* Icon Container with subtle pill background */}
              <div
                className={`relative flex items-center justify-center px-3 py-1 rounded-full transition-[background-color,color,transform] duration-200 ${
                  isActive
                    ? "bg-primary/10 text-primary scale-105"
                    : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                <Icon className="h-5 w-5 stroke-[2.2]" />

                {/* Available pulse indicator (e.g. for Contact / Hire) */}
                {item.showIndicator && (
                  <span className="absolute top-0 right-1 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                  </span>
                )}
              </div>

              {/* Text Label */}
              <span
                className={`text-[10px] tracking-tight mt-0.5 transition-colors duration-150 ${
                  isActive
                    ? "text-primary font-bold"
                    : "text-muted-foreground font-medium"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
