import { useLayoutEffect, useState } from "react";
import { MOBILE_BREAKPOINT } from "../constants/";

/**
 * Hook to determine if the current viewport is mobile.
 *
 * @returns {boolean} - True if the viewport is mobile, false otherwise.
 *
 * @example
 * const isMobile = useIsMobile();
 * console.log(isMobile); // true or false
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined);

  useLayoutEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}
