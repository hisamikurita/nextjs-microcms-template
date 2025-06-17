"use client";

import { useEffect, useState, useCallback } from "react";
import { HamburgerMenuContext } from "@/context/hamburger-menu";
import { usePathname } from "next/navigation";
import { useIsMobile } from "@/hooks/use-mobile";
import { useBackfaceFixed } from "@/hooks/use-backface-fixed";

type Props = {
  children: React.ReactNode;
};

export const HamburgerMenuProvider = ({ children }: Props) => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const backfaceFixed = useBackfaceFixed();

  /**
   * @description メニューの開閉を切り替える
   */
  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  /**
   * @description メニューを閉じる
   */
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  // ページ遷移時にメニューを閉じる
  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  // PC/SPで切り替えが発生した時に初期化
  useEffect(() => {
    if (!isMobile) {
      closeMenu();
    }
  }, [isMobile, closeMenu, backfaceFixed]);

  // 背景固定の切り替え
  useEffect(() => {
    backfaceFixed(isMenuOpen);
  }, [isMenuOpen, backfaceFixed]);

  const value = {
    isMenuOpen,
    toggleMenu,
    closeMenu,
  };

  return <HamburgerMenuContext.Provider value={value}>{children}</HamburgerMenuContext.Provider>;
};
