/**
 * @description 背面固定のロジック
 * @docs https://zenn.dev/tak_dcxi/articles/bbdb6cd9305ba4
 */

import { useCallback, useRef } from "react";

// ドキュメントの書字方向を取得し、縦書きかどうかを判定
const isVerticalWritingMode = () => {
  const writingMode = window.getComputedStyle(document.documentElement).writingMode;
  return writingMode.includes("vertical");
};

// スクロールバーの幅を計算する
const getScrollBarSize = () => {
  const scrollBarXSize = window.innerHeight - document.body.clientHeight;
  const scrollBarYSize = window.innerWidth - document.body.clientWidth;
  return isVerticalWritingMode() ? scrollBarXSize : scrollBarYSize;
};

// スクロール位置を取得する
const getScrollPosition = (fixed: boolean) => {
  if (fixed) {
    return isVerticalWritingMode()
      ? (document.scrollingElement?.scrollLeft ?? 0)
      : (document.scrollingElement?.scrollTop ?? 0);
  }
  const insetBlockStartValue = parseInt(document.body.style.insetBlockStart || "0", 10);
  return isVerticalWritingMode() ? insetBlockStartValue : insetBlockStartValue * -1;
};

// 背面固定のスタイルを適用する
const applyStyles = (scrollPosition: number, apply: boolean): void => {
  const styles = {
    blockSize: "100dvb",
    inlineSize: "100dvi",
    insetInlineStart: "0",
    position: "fixed",
    insetBlockStart: isVerticalWritingMode() ? `${scrollPosition}px` : `${scrollPosition * -1}px`,
  };

  Object.keys(styles).forEach((key) => {
    const styleKey = key as keyof typeof styles;
    document.body.style[styleKey] = apply ? styles[styleKey] : "";
  });
};

// スクロール位置を元に戻す
const restorePosition = (scrollPosition: number): void => {
  const options: ScrollToOptions = {
    behavior: "instant",
    [isVerticalWritingMode() ? "left" : "top"]: isVerticalWritingMode()
      ? scrollPosition
      : scrollPosition,
  };
  window.scrollTo(options);
};

export const useBackfaceFixed = () => {
  const scrollPositionRef = useRef(0);
  const scrollBarWidthRef = useRef(0);

  const backfaceFixed = useCallback((fixed: boolean): void => {
    scrollBarWidthRef.current = getScrollBarSize();
    scrollPositionRef.current = getScrollPosition(fixed);
    document.body.style.paddingInlineEnd = fixed ? `${scrollBarWidthRef.current}px` : "";
    applyStyles(scrollPositionRef.current, fixed);

    if (!fixed) {
      restorePosition(scrollPositionRef.current);
    }
  }, []);

  return backfaceFixed;
};
