"use client";

import { MENU, NAV } from "@/constants";
import { useHamburgerMenu } from "@/hooks/use-hamburger-menu";
import { cn } from "@/libs/tailwind-merge";

type HamburgerMenuTriggerProps = {
  children: React.ReactNode;
  className?: string;
} & React.ComponentPropsWithoutRef<"button">;

const HamburgerMenuTrigger = ({ children, className, ...props }: HamburgerMenuTriggerProps) => {
  const { isMenuOpen, toggleMenu } = useHamburgerMenu();

  return (
    <button
      type="button"
      aria-label={!isMenuOpen ? MENU.label.open : MENU.label.close}
      aria-expanded={isMenuOpen}
      aria-controls={NAV.id}
      onClick={toggleMenu}
      className={cn("relative z-10", className)}
      {...props}
    >
      {children}
    </button>
  );
};

type HamburgerMenuContentProps = {
  children: React.ReactNode;
  className?: string;
} & React.ComponentPropsWithoutRef<"div">;

const HamburgerMenuContent = ({ children, className, ...props }: HamburgerMenuContentProps) => {
  const { isMenuOpen } = useHamburgerMenu();

  return (
    <div
      id={NAV.id}
      className={cn(
        `${isMenuOpen ? "block" : "hidden"} fixed top-0 left-0 h-screen w-full`,
        className,
      )}
      aria-hidden={!isMenuOpen}
      {...props}
    >
      {children}
    </div>
  );
};

export const HamburgerMenu = {
  Trigger: HamburgerMenuTrigger,
  Content: HamburgerMenuContent,
};
