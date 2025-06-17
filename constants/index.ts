import { gsap } from "gsap";
import { CustomEase } from "gsap/all";
gsap.registerPlugin(CustomEase);

export const DURATION = {
  long: 2.4,
  base: 1.2,
  short: 0.6,
} as const;

export const EASING = {
  transform: CustomEase.create("transform", "M0,0 C0.44,0.05 0.17,1 1,1"),
  material: CustomEase.create("material", "M0,0 C0.26,0.16 0.1,1 1,1"),
} as const;

export const SITE_TITLE = "microCMSで作る！モダンポートフォリオサイトテンプレート🚀" as const;
export const SITE_DESCRIPTION =
  "microCMSと最新のフロントエンド技術（例: Next.js/Nuxt.js）で構築された、美しく管理しやすいポートフォリオサイトテンプレートです。コンテンツ管理の煩わしさから解放され、あなたの作品を最大限にアピールできます。デモサイトで動作をご確認ください。" as const;

export const NAV = {
  id: "global-navigation",
  label: "グローバルナビゲーション",
} as const;

export const URL_HOME = "/" as const;
export const URL_ABOUT = "/about/" as const;
export const URL_BLOG = "/blog/" as const;

export const MENUS = [
  { name: "About", url: URL_ABOUT },
  { name: "Blog", url: URL_HOME },
] as const;

export const MENU = {
  label: {
    open: "メニューを開く",
    close: "メニューを閉じる",
  },
  text: {
    open: "OPEN",
    close: "CLOSE",
  },
} as const;

export const MOBILE_BREAKPOINT = 768 as const;
