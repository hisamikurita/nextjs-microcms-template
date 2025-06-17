"use client";

import { HamburgerMenu } from "@/components/hamburger-menu";
import { MENUS, MENU, NAV } from "@/constants";
import { useHamburgerMenu } from "@/hooks/use-hamburger-menu";
import Link from "next/link";

export const Header = () => {
  const { isMenuOpen } = useHamburgerMenu();

  return (
    <header className="flex justify-between">
      <h1 className="font-bold">microCMSで作る! モダンポートフォリオサイトテンプレート 🚀</h1>
      <nav aria-label={NAV.label}>
        <HamburgerMenu.Trigger className={`${isMenuOpen ? "text-black" : ""}`}>
          {!isMenuOpen ? MENU.text.open : MENU.text.close}
        </HamburgerMenu.Trigger>
        <HamburgerMenu.Content className="bg-white text-black">
          <ul className="px-[30px] py-[20px]">
            {MENUS.map((menu, index) => (
              <li key={index}>
                <Link href={menu.url} className="flex items-center justify-between py-[10px]">
                  {menu.name}
                </Link>
              </li>
            ))}
          </ul>
        </HamburgerMenu.Content>
      </nav>
    </header>
  );
};
