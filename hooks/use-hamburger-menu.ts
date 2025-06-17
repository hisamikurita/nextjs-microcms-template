import { useContext } from "react";
import { HamburgerMenuContext } from "@/context/hamburger-menu";

export const useHamburgerMenu = () => {
  const context = useContext(HamburgerMenuContext);

  return context;
};
