"use client";

import { DialogContext } from "@/context/dialog";
import { useBackfaceFixed } from "@/hooks/use-backface-fixed";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
};

export const DialogProvider = ({ children }: Props) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // const [triggerEl, setTriggerEl] = useState<HTMLButtonElement>();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [titleId, setTitleId] = useState("");
  const [descriptionId, setDescriptionId] = useState("");
  const [openId, setOpenId] = useState("");
  const [closeId, setCloseId] = useState("");
  const pathname = usePathname();
  const backfaceFixed = useBackfaceFixed();

  const handleKeyDown = useCallback((event: KeyboardEvent): void => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeDialog();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openDialog = useCallback(() => {
    if (dialogRef.current) {
      dialogRef.current.showModal();
      setIsDialogOpen(true);
      backfaceFixed(true);
      window.addEventListener("keydown", handleKeyDown, false);
      // setTriggerEl(e.currentTarget)
    }
  }, [backfaceFixed, handleKeyDown]);

  const closeDialog = useCallback(() => {
    if (dialogRef.current) {
      dialogRef.current.close();
      setIsDialogOpen(false);
      backfaceFixed(false);
      window.addEventListener("keydown", handleKeyDown);

      // if (triggerEl) {
      //   console.log(triggerEl)
      //   triggerEl.focus()
      // }
    }
  }, [backfaceFixed, handleKeyDown]);

  useEffect(() => {
    setTitleId(crypto.randomUUID());
    setDescriptionId(crypto.randomUUID());
    setOpenId(crypto.randomUUID());
    setCloseId(crypto.randomUUID());
  }, []);

  // ページ遷移時にダイアログを閉じる
  useEffect(() => {
    closeDialog();
  }, [pathname, closeDialog]);

  const value = {
    dialogRef,
    isDialogOpen,
    titleId,
    descriptionId,
    openId,
    openDialog,
    closeId,
    closeDialog,
  };

  return <DialogContext.Provider value={value}>{children}</DialogContext.Provider>;
};
