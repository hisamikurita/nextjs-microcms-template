"use client";

/**
 * @description ダイアログコンポーネント
 * @docs https://www.tak-dcxi.com/article/implementation-example-of-a-modal-created-using-the-dialog-element/
 */

import { useDialog } from "@/hooks/use-dialog";
import { DialogProvider } from "@/providers/dialog";

type DialogRootProps = {
  children: React.ReactNode;
};

export const DialogRoot = ({ children }: DialogRootProps) => {
  return <DialogProvider>{children}</DialogProvider>;
};

type DialogOpenProps = {
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<"button">;

export const DialogOpen = ({ children, ...props }: DialogOpenProps) => {
  const { openId, openDialog } = useDialog();

  return (
    <button type="button" aria-labelledby={openId} {...props} onClick={openDialog}>
      <span id={openId} className="sr-only">
        ダイアログを開く
      </span>
      {children}
    </button>
  );
};

type DialogCloseProps = {
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<"button">;

export const DialogClose = ({ children, ...props }: DialogCloseProps) => {
  const { closeId, closeDialog } = useDialog();

  return (
    <button type="button" aria-labelledby={closeId} {...props} onClick={closeDialog}>
      <span id={closeId} className="sr-only">
        ダイアログを閉じる
      </span>
      {children}
    </button>
  );
};

type DialogContentProps = {
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<"dialog">;

export const DialogContent = ({ children, ...props }: DialogContentProps) => {
  const { dialogRef, titleId, descriptionId } = useDialog();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      autoFocus
      {...props}
    >
      {children}
    </dialog>
  );
};

type DialogTitleProps = {
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<"h2">;

export const DialogTitle = ({ children }: DialogTitleProps) => {
  const { titleId } = useDialog();

  return <h2 id={titleId}>{children}</h2>;
};

type DialogDescriptionProps = {
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<"p">;

export const DialogDescription = ({ children }: DialogDescriptionProps) => {
  const { descriptionId } = useDialog();

  return <p id={descriptionId}>{children}</p>;
};

export const Dialog = {
  Root: DialogRoot,
  Open: DialogOpen,
  Close: DialogClose,
  Content: DialogContent,
  Title: DialogTitle,
  Description: DialogDescription,
};
